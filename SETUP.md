# Little Listening Room

A full-window, hand-built pixel-art bedroom you can explore, with an animated headphone-wearing character, a vinyl shelf, a custom iPod player, and optional Spotify browsing/playback. All room art is drawn in Canvas and CSS; there are no missing image assets or build dependencies.

## Run locally

Spotify's browser authentication requires a secure context: `localhost` is supported for local development. From the project root, run one of:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Or use `npx serve .` and open the local address it prints. Do not open `index.html` directly as a `file://` URL. For deployment, use HTTPS.

## Spotify setup (optional)

1. Create an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
2. In the app settings, add the exact redirect URL you will use, for local development: `http://localhost:8000/`. Redirect URI matching is exact. Use the same URL for `spotifyRedirectUri` below and in the dashboard. Spotify may require the app owner/test users to be listed in its app settings, depending on current account/app access rules.
3. Copy the app's **Client ID** (not a client secret) into `js/config.js`:

   ```js
   window.ROOM_CONFIG = {
     spotifyClientId: "YOUR_CLIENT_ID",
     spotifyRedirectUri: "http://localhost:8000/"
   };
   ```

   With an empty redirect setting, the app uses the current page URL. Set it explicitly if that URL is not the same as the dashboard entry.
4. Open the site and choose **CONNECT SPOTIFY**. Sign-in uses Authorization Code with PKCE, the browser's Web Crypto API, and session-scoped tokens. No client secret is used or shipped.
5. A Spotify Premium account is required for playback using Spotify's Web Playback SDK. Connect your account, choose a playlist or search for a track/album/artist, and click a result to send it to the room's Spotify player. Spotify may also make its official embed available for a selected result.

### Spotify behavior and limitations

- The room calls Spotify's official Web API and Web Playback SDK. Availability, playback and library access are controlled by Spotify, the account, device availability and current developer-platform policies. Authorization or playback can fail if Spotify denies the app, the account is not eligible, or a requested item is unavailable; the room displays an error so you can reconnect or try again.
- OAuth access/refresh tokens are kept in `sessionStorage` for this browser tab and cleared when you disconnect. Redirect URI, SDK, browser, device and app access requirements can change; consult current Spotify Developer documentation if the dashboard rejects setup.
- The character reacts to playback state only. It does not read, analyze, visualize, or synchronize animation to copyrighted audio.
- The pixel sleeve is an original hand-drawn tribute, not copied album artwork. Spotify search can show Spotify-provided artwork for items returned by its API.

## Interactions

- Hover or focus the Currents sleeve and click to open the album view.
- Click the iPod, the music button, or the top-right Spotify shortcut to open the music panel.
- WASD / arrow keys move the little character around the room. Escape closes overlays. Space toggles playback while the room itself has keyboard focus.
- On mobile, tap the labeled record/iPod hotspots; the art retains crisp pixel rendering.

## Project map

- `index.html` – room shell, accessible controls, overlays.
- `css/style.css`, `css/animations.css` – responsive layout and UI transitions.
- `js/config.js` – public Spotify Client ID and optional redirect URI.
- `js/room.js` – procedural pixel bedroom rendering.
- `js/character.js` – character sprite poses and idle/listening animations.
- `js/vinyl.js` – record shelf and original pixel sleeve.
- `js/spotify.js` – PKCE, token refresh, Web API and Web Playback SDK.
- `js/interactions.js` – room controls, browsing UI and keyboard input.
