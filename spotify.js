
// ============================================
// LITTLE LISTENING ROOM - SPOTIFY INTEGRATION
// Authorization Code + PKCE
// No client secret required
// ============================================

export const CONFIG = {
    clientId: '0b1292bff92a4ef192308971e7b96b97',

    // Automatically detects the current website URL.
    // GitHub Pages: https://jokervarun.github.io/tame-impala/
    redirectUri: location.origin + location.pathname,

    scopes: [
        'streaming',
        'user-read-email',
        'user-read-private',
        'user-read-playback-state',
        'user-modify-playback-state',
        'playlist-read-private',
        'user-library-read'
    ].join(' ')
};

const AUTH = 'https://accounts.spotify.com';
const API = 'https://api.spotify.com/v1';
const KEY = 'llr_tok';

export const bus = new EventTarget();

export const emit = (name, data) =>
    bus.dispatchEvent(new CustomEvent(name, { detail: data }));

export const state = {
    connected: false,
    ready: false,
    playing: false,
    track: null,
    deviceId: null,
    pos: 0,
    dur: 0,
    stamp: 0,
    user: null,
    volume: 60
};

export const isConfigured = () =>
    !CONFIG.clientId.startsWith('YOUR_');

// ============================================
// PKCE HELPERS
// ============================================

const b64 = bytes =>
    btoa(String.fromCharCode(...new Uint8Array(bytes)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/g, '');

const rand = length =>
    b64(crypto.getRandomValues(new Uint8Array(length)));

const load = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY));
    } catch {
        return null;
    }
};

const save = token =>
    localStorage.setItem(KEY, JSON.stringify(token));

// ============================================
// AUTHENTICATION
// ============================================

let player = null;
let transferred = false;

export async function login() {

    const verifier = rand(64);
    const loginState = rand(16);

    sessionStorage.llr_verifier = verifier;
    sessionStorage.llr_state = loginState;

    const challenge = b64(
        await crypto.subtle.digest(
            'SHA-256',
            new TextEncoder().encode(verifier)
        )
    );

    const params = new URLSearchParams({
        client_id: CONFIG.clientId,
        response_type: 'code',
        redirect_uri: CONFIG.redirectUri,
        scope: CONFIG.scopes,
        state: loginState,
        code_challenge_method: 'S256',
        code_challenge: challenge
    });

    location.href = AUTH + '/authorize?' + params;
}

// ============================================
// TOKEN REQUEST
// ============================================

async function tokenReq(params) {

    const response = await fetch(AUTH + '/api/token', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },

        body: new URLSearchParams({
            client_id: CONFIG.clientId,
            ...params
        })
    });

    if (!response.ok) {
        throw new Error(
            'Spotify authentication failed (' + response.status + ')'
        );
    }

    const data = await response.json();

    save({
        access: data.access_token,
        refresh: data.refresh_token || load()?.refresh,
        exp: Date.now() + data.expires_in * 1000
    });
}

// ============================================
// ACCESS TOKEN MANAGEMENT
// ============================================

async function token() {

    let stored = load();

    if (!stored) {
        throw new Error('Not connected to Spotify');
    }

    if (stored.exp - 30000 < Date.now()) {

        if (!stored.refresh) {
            disconnect();
            throw new Error('Please reconnect your Spotify account');
        }

        try {

            await tokenReq({
                grant_type: 'refresh_token',
                refresh_token: stored.refresh
            });

            stored = load();

        } catch (error) {

            disconnect();

            throw new Error(
                'Spotify session expired. Please reconnect.'
            );
        }
    }

    return stored.access;
}

// ============================================
// SPOTIFY WEB API
// ============================================

async function api(path, options = {}) {

    const request = async () => {

        const accessToken = await token();

        return fetch(API + path, {
            ...options,

            headers: {
                Authorization: 'Bearer ' + accessToken,
                'Content-Type': 'application/json',
                ...options.headers
            }
        });
    };

    let response = await request();

    // Retry once after refreshing an expired token.
    if (response.status === 401) {

        const stored = load();

        if (stored) {
            stored.exp = 0;
            save(stored);
        }

        response = await request();
    }

    if (response.status === 401) {
        disconnect();
        throw new Error('Session expired. Please reconnect.');
    }

    if (response.status === 429) {
        throw new Error('Spotify is rate limiting requests. Try again shortly.');
    }

    if (!response.ok) {

        let message = '';

        try {
            message = (await response.json()).error.message;
        } catch {}

        throw new Error(message || 'Spotify error ' + response.status);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json().catch(() => null);
}

// ============================================
// INITIALIZE SPOTIFY
// ============================================

export async function init() {

    const query = new URLSearchParams(location.search);

    if (query.get('error')) {

        emit('error', 'Spotify: ' + query.get('error'));

        history.replaceState({}, '', CONFIG.redirectUri);
    }

    else if (query.get('code')) {

        try {

            if (query.get('state') !== sessionStorage.llr_state) {
                throw new Error('Spotify login state mismatch');
            }

            await tokenReq({
                grant_type: 'authorization_code',
                code: query.get('code'),
                redirect_uri: CONFIG.redirectUri,
                code_verifier: sessionStorage.llr_verifier
            });

            sessionStorage.removeItem('llr_verifier');
            sessionStorage.removeItem('llr_state');

        } catch (error) {

            emit('error', error.message);
        }

        history.replaceState({}, '', CONFIG.redirectUri);
    }

    if (load()) {

        state.connected = true;

        emit('auth');

        startPlayer();

        api('/me')
            .then(user => {
                state.user = user;
                emit('state');
            })
            .catch(error => emit('error', error.message));
    }
}

// ============================================
// DISCONNECT
// ============================================

export function disconnect() {

    player?.disconnect();

    player = null;
    transferred = false;

    localStorage.removeItem(KEY);

    Object.assign(state, {
        connected: false,
        ready: false,
        playing: false,
        track: null,
        deviceId: null,
        user: null,
        pos: 0,
        dur: 0
    });

    emit('auth');
    emit('state');
}

// ============================================
// SPOTIFY WEB PLAYBACK SDK
// ============================================

function startPlayer() {

    if (player) return;

    window.onSpotifyWebPlaybackSDKReady = makePlayer;

    if (window.Spotify) {

        makePlayer();

    } else {

        const script = document.createElement('script');

        script.src = 'https://sdk.scdn.co/spotify-player.js';
        script.async = true;

        script.onerror = () =>
            emit('error', 'Unable to load Spotify playback SDK');

        document.head.append(script);
    }
}

function makePlayer() {

    if (player || !window.Spotify) return;

    player = new Spotify.Player({

        name: 'Little Listening Room',

        volume: state.volume / 100,

        getOAuthToken: callback => {

            token()
                .then(callback)
                .catch(error => emit('error', error.message));
        }
    });

    // Device ready
    player.addListener('ready', ({ device_id }) => {

        state.deviceId = device_id;
        state.ready = true;

        emit('state');
    });

    // Device disconnected
    player.addListener('not_ready', () => {

        state.ready = false;

        emit('state');
    });

    // Playback updates
    player.addListener('player_state_changed', playback => {

        if (!playback) {

            state.playing = false;

            emit('state');

            return;
        }

        const track = playback.track_window.current_track;

        state.playing = !playback.paused;

        state.pos = playback.position;
        state.dur = playback.duration;

        state.stamp = performance.now();

        state.track = {
            name: track.name,
            artist: track.artists.map(a => a.name).join(', '),
            art: track.album.images?.[0]?.url || null,
            album: track.album.name
        };

        emit('state');
    });

    // Playback errors
    for (const event of [
        'initialization_error',
        'authentication_error',
        'account_error',
        'playback_error'
    ]) {

        player.addListener(event, ({ message }) => {

            emit(
                'error',
                event === 'account_error'
                    ? 'Spotify Premium is required for playback.'
                    : message
            );
        });
    }

    player.connect();
}

// ============================================
// PLAY MUSIC
// ============================================

export async function play(uri) {

    if (!state.deviceId) {
        throw new Error('Spotify player is still starting. Try again.');
    }

    player?.activateElement?.();

    // Transfer playback to the Little Listening Room device.
    if (!transferred) {

        await api('/me/player', {
            method: 'PUT',

            body: JSON.stringify({
                device_ids: [state.deviceId],
                play: false
            })
        });

        transferred = true;
    }

    // Play track or playlist.
    await api(
        '/me/player/play?device_id=' + state.deviceId,
        {
            method: 'PUT',

            body: JSON.stringify(
                uri.startsWith('spotify:track:')
                    ? { uris: [uri] }
                    : { context_uri: uri }
            )
        }
    );
}

// ============================================
// PLAYER CONTROLS
// ============================================

export const toggle = () => {
    player?.activateElement?.();
    return player?.togglePlay();
};

export const next = () =>
    player?.nextTrack();

export const prev = () =>
    player?.previousTrack();

export async function setVolume(value) {
    const volume = Math.max(0, Math.min(100, Number(value) || 0));
    state.volume = volume;
    if (player) await player.setVolume(volume / 100);
    emit('state');
}

// ============================================
// MUSIC LIBRARY
// ============================================

export const playlists = () =>
    api('/me/playlists?limit=30');

// Load the songs inside an album so the vinyl popup can show its full tracklist.
export const albumTracks = albumUri =>
    api('/albums/' + encodeURIComponent(albumUri.split(':').pop()) + '/tracks?limit=50')
        .then(data => data.items || []);

export const search = query =>
    api(
        '/search?type=track,album,artist&limit=8&q=' +
        encodeURIComponent(query)
    );
