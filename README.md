# MovieBox Desktop

MovieBox Desktop is a functional open-source movie discovery app for desktop. Browse movies, search titles, view details, watch trailers, and save a personal watchlist.

It works in two modes:
- Demo mode (default): works immediately with built-in movie data, no API key needed.
- Live mode: add a free TMDB API key to load real movie data.

## Features

- Browse Home, Trending, Top Rated, and Upcoming movies
- Search movies by title or keyword
- Movie details modal (poster, rating, release date, language, popularity, overview, genres)
- Watchlist saved locally on your device (localStorage)
- Trailer button (opens YouTube trailer search)
- Optional TMDB live data via your own API key
- Desktop window mode with Electron
- No backend, no database, no build step

## Quick Start (No Install)

1. Download or clone this repository.
2. Open `index.html` in your browser.
3. The app runs in demo mode.

## Run as Desktop App (Electron)

Requirements:
- Node.js 18+ (LTS recommended)

Steps:

```bash
npm install
npm start
```

## Enable Live TMDB Data (Optional)

1. Create a free account at https://www.themoviedb.org/
2. Go to Settings > API and copy your API Key (v3 auth)
3. Open MovieBox > Settings
4. Paste the key and click "Save key"

The key is stored only in your browser/local app storage on your device.

## Project Structure

```text
movie-box-desktop/
  index.html      App UI structure
  styles.css      Styling and responsive layout
  app.js          App logic (data, search, filters, modal, watchlist, settings)
  main.js         Electron main process
  package.json    Scripts and Electron dependency
  README.md       Project documentation
  README.txt      Plain-text explanation
  LICENSE         MIT license
```

## How It Works

- The UI is built with plain HTML/CSS/JS.
- Demo movie data is included in `app.js` so the app works out of the box.
- When a TMDB key is set, the app fetches live data from TMDB endpoints:
  - `/movie/popular`
  - `/trending/movie/week`
  - `/movie/top_rated`
  - `/movie/upcoming`
  - `/search/movie`
  - `/genre/movie/list`
- Watchlist and API key are stored in localStorage.
- In Electron mode, external links open in the system browser.

## Notes

- This project does not stream or download copyrighted movies. It is a movie discovery app.
- Movie data/images are provided by TMDB when live mode is enabled.
- This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

MIT License. See `LICENSE`.
