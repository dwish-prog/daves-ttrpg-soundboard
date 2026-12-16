# Dave's TTRPG Soundboard Readme

A browser-based soundboard for tabletop RPG sessions built with React and Vite.  
Search the [Freesound](https://freesound.org/) library, play back audio, check Creative Commons licensing details, and save custom sound collections locally in the browser.

**Live Demo:** [GitHub Pages](https://dwish-prog.github.io/daves-ttrpg-soundboard/).

## Features

- **Freesound OAuth2 Authentication:** Authenticates client-side using Authorization Code flow with PKCE (`S256`) and `state` verification. No client secret in browser code.
- **Sound Search & Metadata:** Searches Freesound text search and displays sound titles (linked to Freesound), author usernames, durations, categories, and licenses.
- **Audio Previews:** Plays Freesound MP3 previews directly in the browser (`preview-hq-mp3` with fallback to `preview-lq-mp3`).
- **Collection Builder & `localStorage` Persistence:** Add or remove sounds, rename collections, and save, reload, or delete named collections locally in `localStorage`.

## Tech Stack

- **Frontend:** React, Vite, CSS
- **API & Auth:** Freesound APIv2, Web Crypto API (SHA-256 PKCE)
- **Persistence & Hosting:** Browser `localStorage` / `sessionStorage`, GitHub Pages

## Project Overview

```
├── index.html
├── vite.config.js
└── src/
    ├── components/
    │   ├── App/            # Main application state, OAuth callback handling, and saved collections
    │   ├── Collection/     # Active soundboard collection editor
    │   ├── SearchBar/      # Keyword search form
    │   ├── SearchResults/  # Scrollable search results container
    │   ├── Track/          # Individual sound metadata, link, audio preview, and add/remove control
    │   └── TrackList/      # Reusable list renderer for results and active collections
    ├── util/
    │   └── Freesound.js    # PKCE OAuth2 flow and Freesound APIv2 search client
    ├── index.css
    └── main.jsx
```

## Local Development

### 1. Clone the repository and install dependencies:

```
git clone https://github.com/dwish-prog/daves-ttrpg-soundboard.git
cd daves-ttrpg-soundboard
npm install
```

### 2. Register a Freesound APIv2 application:

- Create an API credential at freesound.org/apiv2/apply.

- Set your clientId in src/util/Freesound.js.

- Set the application's Redirect URI to match your active environment (e.g., `http://localhost:5173/daves-ttrpg-soundboard/` for local Vite dev, or `https://dwish-prog.github.io/daves-ttrpg-soundboard/` for GitHub Pages).

### 3. Start the development server:

```
npm run dev
```

## Deployment (GitHub Pages)

`vite.config.js` is configured with `base: '/daves-ttrpg-soundboard/'`, and `Freesound.js` derives the OAuth `redirect_uri` dynamically from `window.location.origin` + `import.meta.env.BASE_URL`.

To test a production build locally before deploying:

```
npm run build
npm run preview
```

## Licensing & Attribution

All sound files and metadata are retrieved from [Freesound](https://freesound.org/) via the Freesound APIv2. Each sound is governed by the Creative Commons license chosen by its uploader (such as CC0, CC-BY, or CC-BY-NC); verify each track's license and attribution requirements on its linked Freesound page before using audio in streams, podcasts, or published projects.
