# Little Listening Room — setup

1. Create an app at https://developer.spotify.com/dashboard. Enable **Web API** and **Web Playback SDK**.
2. Add this exact Redirect URI: `http://127.0.0.1:5173/` (Spotify requires the loopback IP, not `localhost`, for http).
3. Copy the **Client ID** into `CONFIG.clientId` in `js/spotify.js`. No Client Secret is used or needed (PKCE).
4. If your app is in development mode, add your Spotify account under **User Management**. Playback needs Premium.
5. Serve the folder (ES modules need a server): `cd little-listening-room && python3 -m http.server 5173 --bind 127.0.0.1`
6. Open http://127.0.0.1:5173/ → click the iPod → CONNECT SPOTIFY.

Controls: click vinyl/iPod · WASD/arrows walk · Space play/pause · Esc close.
Add records in `js/vinyl.js` (`VINYLS`). To use real cover art, set `image: 'assets/vinyl/currents.png'` on an entry (48×48 or larger, then add the file).
Spotify API limits and endpoints change; check the current docs if a call fails.
