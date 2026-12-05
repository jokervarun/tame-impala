# Little Listening Room

A pixel-art room you can walk around, with a vinyl shelf, a weather window and an iPod that plays through Spotify.
Everything in the room is drawn on a canvas, so there are no image assets and no build step.

## Run it

ES modules need a server (don't open `index.html` as a file):

```bash
python3 -m http.server 5173 --bind 127.0.0.1
```

Then open <http://127.0.0.1:5173/>.

## Connect Spotify (optional, Premium needed for playback)

1. Create an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) with **Web API** and **Web Playback SDK** enabled.
2. Add this exact redirect URI: `http://127.0.0.1:5173/`
3. Put the **Client ID** in `CONFIG.clientId` in `spotify.js`. It uses PKCE, so there is no client secret.
4. In development mode, add your account under **User Management**.
5. Click the iPod, then **CONNECT SPOTIFY**.

For GitHub Pages, also add the deployed redirect URI shown by `CONFIG.redirectUri` in `spotify.js` to the Spotify dashboard.

## Controls

| Action | Input |
| --- | --- |
| Open album / iPod | Click or tap |
| Walk | WASD / arrow keys |
| Play / pause | Space |
| Close | Esc |

## Customise

- Add records in `vinyl.js` (`VINYLS`). Entries with `decor: true` are shelf dressing only.
- Use real cover art with `image: 'assets/vinyl/currents.png'` on an entry.
- Colours, fonts and spacing live in the `:root` tokens at the top of `style.css`.

## File map

`index.html` markup · `style.css` / `animations.css` UI · `main.js` loop and input · `room.js` scenery · `character.js` sprite · `vinyl.js` records · `interactions.js` panels · `spotify.js` auth and playback.
