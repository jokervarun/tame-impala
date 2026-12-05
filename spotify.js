// Spotify: Authorization Code + PKCE (no client secret) and the Web Playback SDK. Requires Premium for playback.
export const CONFIG={clientId:'0b1292bff92a4ef192308971e7b96b97',redirectUri:location.origin+location.pathname,
 scopes:'streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state playlist-read-private user-library-read'};
const AUTH='https://accounts.spotify.com',API='https://api.spotify.com/v1',KEY='llr_tok';
export const bus=new EventTarget(),emit=(n,d)=>bus.dispatchEvent(new CustomEvent(n,{detail:d}));
export const state={connected:false,ready:false,playing:false,track:null,deviceId:null,pos:0,dur:0,stamp:0,user:null};
export const isConfigured=()=>!CONFIG.clientId.startsWith('YOUR_');
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const rand=n=>b64(crypto.getRandomValues(new Uint8Array(n)));
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}},save=t=>localStorage.setItem(KEY,JSON.stringify(t));
let player=null,transferred=false;
export async function login(){const v=rand(64),s=rand(16);sessionStorage.llr_verifier=v;sessionStorage.llr_state=s;
 const ch=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 location.href=AUTH+'/authorize?'+new URLSearchParams({client_id:CONFIG.clientId,response_type:'code',redirect_uri:CONFIG.redirectUri,scope:CONFIG.scopes,state:s,code_challenge_method:'S256',code_challenge:ch})}
async function tokenReq(p){const r=await fetch(AUTH+'/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:CONFIG.clientId,...p})});
 if(!r.ok)throw new Error('Spotify auth failed ('+r.status+')');const j=await r.json();
 save({access:j.access_token,refresh:j.refresh_token||load()?.refresh,exp:Date.now()+j.expires_in*1000})}
async function token(){let t=load();if(!t)throw new Error('Not connected to Spotify');
 if(t.exp-30000<Date.now()){try{await tokenReq({grant_type:'refresh_token',refresh_token:t.refresh});t=load()}catch{disconnect();throw new Error('Session expired — please reconnect')}}
 return t.access}
async function api(path,opt={}){const go=async()=>fetch(API+path,{...opt,headers:{Authorization:'Bearer '+await token(),'Content-Type':'application/json'}});
 let r=await go();if(r.status===401){const t=load();if(t){t.exp=0;save(t)}r=await go()}
 if(r.status===401){disconnect();throw new Error('Session expired — please reconnect')}
 if(r.status===429)throw new Error('Spotify is rate limiting — wait a moment');
 if(!r.ok){let m='';try{m=(await r.json()).error.message}catch{}throw new Error(m||'Spotify error '+r.status)}
 return r.status===204?null:r.json().catch(()=>null)}
export async function init(){const q=new URLSearchParams(location.search);
 if(q.get('error')){emit('error','Spotify: '+q.get('error'));history.replaceState({},'',CONFIG.redirectUri)}
 else if(q.get('code')){try{if(q.get('state')!==sessionStorage.llr_state)throw new Error('Login state mismatch');
  await tokenReq({grant_type:'authorization_code',code:q.get('code'),redirect_uri:CONFIG.redirectUri,code_verifier:sessionStorage.llr_verifier})}catch(e){emit('error',e.message)}
  history.replaceState({},'',CONFIG.redirectUri)}
 if(load()){state.connected=true;emit('auth');startPlayer();api('/me').then(u=>state.user=u).catch(()=>{})}}
export function disconnect(){player?.disconnect();player=null;transferred=false;localStorage.removeItem(KEY);
 Object.assign(state,{connected:false,ready:false,playing:false,track:null,deviceId:null});emit('auth');emit('state')}
function startPlayer(){if(player)return;window.onSpotifyWebPlaybackSDKReady=makePlayer;
 if(window.Spotify)makePlayer();else{const s=document.createElement('script');s.src='https://sdk.scdn.co/spotify-player.js';s.async=true;document.head.append(s)}}
function makePlayer(){if(player)return;player=new Spotify.Player({name:'Little Listening Room',volume:.6,getOAuthToken:cb=>token().then(cb).catch(e=>emit('error',e.message))});
 player.addListener('ready',({device_id})=>{state.deviceId=device_id;state.ready=true;emit('state')});
 player.addListener('not_ready',()=>{state.ready=false;emit('state')});
 player.addListener('player_state_changed',s=>{if(!s){state.playing=false;return emit('state')}
  const t=s.track_window.current_track;state.playing=!s.paused;state.pos=s.position;state.dur=s.duration;state.stamp=performance.now();
  state.track={name:t.name,artist:t.artists.map(a=>a.name).join(', '),art:t.album.images[0]?.url,album:t.album.name};emit('state')});
 for(const k of['initialization_error','authentication_error','account_error','playback_error'])
  player.addListener(k,({message})=>emit('error',k==='account_error'?'Spotify Premium is required for playback.':message));
 player.connect()}
export async function play(uri){if(!state.deviceId)throw new Error('Player still starting — try again in a moment');
 player.activateElement?.();
 if(!transferred){await api('/me/player',{method:'PUT',body:JSON.stringify({device_ids:[state.deviceId],play:false})});transferred=true}
 await api('/me/player/play?device_id='+state.deviceId,{method:'PUT',body:JSON.stringify(uri.startsWith('spotify:track:')?{uris:[uri]}:{context_uri:uri})})}
export const toggle=()=>{player?.activateElement?.();return player?.togglePlay()};
export const next=()=>player?.nextTrack(),prev=()=>player?.previousTrack();
export const playlists=()=>api('/me/playlists?limit=30');
export const search=q=>api('/search?type=track,album,artist&limit=8&q='+encodeURIComponent(q));
