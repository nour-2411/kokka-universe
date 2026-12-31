# THE 365TH UNIVERSE

An atmospheric, interactive New Year experience built with HTML, CSS and vanilla JavaScript. No build step, API key, backend, or paid service is required.

## Run
1. Extract the project.
2. Open `index.html` in a modern browser.
3. For local serving, run `python -m http.server 8000` from this folder and open `http://localhost:8000`.

## Personalize
Edit `personalization.js`:
- `recipientName`, `senderName`
- `finalMessage`
- `memories` (five editable story fragments)
- `constellation` (five hidden messages)
- `capsule` (five time-capsule notes)
- `dayWishes` (a reusable pool for the 365 orbital points)
- `language`: `ar` or `en`

Replace every placeholder with real details. No personal memories are invented by the app.

## Interactions
- Star-touch opening sequence and chapter navigation
- Five clickable memory fragments
- Keyboard-accessible constellation stars and completion reveal
- Openable time capsule with five notes
- Canvas-rendered 365-point orbital year; click/tap a point to select a day
- Optional synthesized interaction tones (off by default)
- Reduced-motion toggle and OS `prefers-reduced-motion` support
- Replay/reset experience

## Structure
- `index.html` — semantic page structure
- `style.css` — visual identity, responsive layout and motion
- `app.js` — interactions and rendering
- `personalization.js` — all editable personal content

## Audit and implementation note
No local Claude Code installation, filesystem, plugin registry, or installed skills were accessible during this build. Therefore no local skills/plugins/agents are claimed as audited or used. The implementation uses native browser technologies and no third-party runtime dependencies.

## Known limitations
- Google Fonts are optional network-loaded typography; system fallbacks are provided.
- The audio control creates short synthesized UI tones, not a continuous music track.
- The 365-day orbit is an artistic year representation and does not map dates to a specific calendar year.
- `language: "en"` switches document language/direction, but the supplied editable content remains whatever language you enter in `personalization.js`.
\n\n## Personal photos\nThe project includes `kokka-portrait.webp` and `our-photobooth.webp`, copied from the two images supplied for this customization. Keep these files beside `index.html`.\n
## Kokka edition
This edition is written primarily in English and includes a dedicated Arabic prose-poem chapter. The recipient is referred to only as **Kokka** in the personalized content. The poem is original and uses elevated romantic imagery without reproducing another poet's work.


## Music
The music control plays the supplied `assets/until-i-found-you.mp4` file directly inside the website using the browser's native audio player. Playback starts after the visitor presses the music button, and it continues while moving between chapters because the player is outside the chapter content. Closing the player pauses playback. Keep the `assets` folder alongside the HTML file when deploying the site.
