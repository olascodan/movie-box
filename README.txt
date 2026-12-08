MOVIEBOX DESKTOP - HOW EVERYTHING WAS DONE (PLAIN TEXT)
========================================================

WHAT THIS IS
------------
MovieBox Desktop is a functional desktop movie discovery app. It lets you:
- Browse movies (Home, Trending, Top Rated, Upcoming)
- Search movies by title or keyword
- Open movie details (poster, rating, release date, language, popularity, overview, genres)
- Watch trailers (opens a YouTube trailer search for the selected movie)
- Save and remove movies in a personal Watchlist (stored locally on your computer)
- Use built-in demo movie data immediately, or switch to live TMDB data by adding a TMDB API key

The app works in two ways:
1. Desktop mode (Electron) - a real desktop window.
2. Web mode - open index.html directly in a browser (also works).

PROJECT FILES
-------------
movie-box-desktop/
  index.html    - The app structure (sidebar, top bar, hero, movie grid, modal, settings panel).
  styles.css    - The visual design (dark cinematic theme, layout, responsive rules, animations).
  app.js        - All app logic (data loading, rendering, search, filters, modal, watchlist, settings).
  main.js       - Electron main process (creates the desktop window and loads index.html).
  package.json  - Project metadata and scripts for running with Electron.
  README.txt    - This explanation.

HOW TO RUN IT
-------------

Option A: Quickest (no install, works immediately)
1. Open the folder: movie-box-desktop
2. Double-click index.html
3. The app opens in your browser and works in demo mode.

Option B: Desktop app with Electron (real desktop window)
1. Install Node.js (LTS) if you don't have it.
2. Open a terminal in the movie-box-desktop folder.
3. Run: npm install
4. Run: npm start
5. MovieBox opens as a desktop window.

Option C: Local web server (optional)
1. Open a terminal in the movie-box-desktop folder.
2. Run: npx serve .
3. Open the shown local address in your browser.

HOW THE APP WORKS (STEP BY STEP)
--------------------------------

1. APP STARTUP
   - When the page loads, app.js runs init().
   - init() binds all button/input events, loads saved watchlist and saved API key from localStorage, updates the UI, then loads the Home view.
   - If a TMDB API key is already saved, the app tries to fetch the genre list from TMDB.

2. DATA MODES (DEMO vs LIVE)
   - Demo mode (default): No API key needed. The app uses a built-in DEMO_MOVIES list inside app.js. This guarantees the app is functional immediately.
   - Live mode: When you save a TMDB v3 API key in Settings, the app fetches real movie data from TMDB.
   - The sidebar shows which mode is active.

3. GETTING LIVE MOVIE DATA (TMDB)
   - The app uses TMDB v3 endpoints:
     /movie/popular      (Home)
     /trending/movie/week (Trending)
     /movie/top_rated    (Top Rated)
     /movie/upcoming     (Upcoming)
     /search/movie       (Search)
     /genre/movie/list   (Genre names)
   - Requests are made with fetch() from the browser/Electron window.
   - The API key is stored only in localStorage on your computer (key: moviebox_tmdb_api_key).
   - If a request fails, the app shows an error message and keeps the UI usable.

4. NAVIGATION
   - The sidebar buttons switch views: Home, Trending, Top Rated, Upcoming, My Watchlist, Settings.
   - The active view is highlighted.
   - Switching a view resets genre filter to "All" and loads the correct movie list.

5. HERO (FEATURED MOVIE)
   - For movie views, the first movie with an image is shown as the featured hero.
   - The hero shows backdrop, poster, title, rating, year, genres, and overview.
   - "View details" opens the details modal.
   - "Add to watchlist" saves/removes the featured movie.

6. MOVIE GRID
   - Movies are rendered as cards with poster, rating badge, title, year, and main genre.
   - Clicking a card opens the details modal.
   - Clicking the bookmark icon on a card adds/removes the movie from the watchlist without opening the modal.

7. GENRE FILTERS
   - Genre chips are built from the genres present in the currently loaded movie list.
   - Clicking a chip filters the grid to that genre.
   - "All" shows every movie in the current view.

8. SEARCH
   - Typing in the search bar triggers a debounced search (400ms delay) so it doesn't fire on every keystroke.
   - In demo mode, search filters the built-in demo movies by title/overview.
   - In live mode, search calls TMDB /search/movie.
   - Pressing Escape clears search and returns to Home.
   - Pressing "/" on the keyboard focuses the search box (when not already typing in an input).

9. MOVIE DETAILS MODAL
   - Clicking a movie opens a modal with full details:
     title, year, rating, vote count, language, popularity, release date, genres, overview, poster, backdrop.
   - "Add/Remove watchlist" toggles the saved state.
   - "Watch trailer" opens YouTube search results for "<movie title> <year> official trailer" in a new tab/browser. This works without any API key.
   - "Open on TMDB" opens the movie's TMDB page (for real TMDB movies).
   - The modal closes by clicking X, clicking outside the modal, or pressing Escape.

10. WATCHLIST (LOCAL SAVE)
    - Watchlist is stored in localStorage under the key: moviebox_watchlist.
    - Data is saved as JSON (movie id, title, poster, etc.).
    - The watchlist count badge in the sidebar updates automatically.
    - The "My Watchlist" view shows saved movies (newest saved first).
    - "Clear watchlist" in Settings removes all saved movies after confirmation.

11. SETTINGS
    - You can paste a TMDB v3 API key and save it.
    - The key can be shown/hidden.
    - Removing the key switches the app back to demo mode.
    - The key is stored locally only (localStorage). It is not sent anywhere except TMDB API requests.

12. DESKTOP BEHAVIOR (ELECTRON)
    - main.js creates a BrowserWindow (1360x860) and loads index.html.
    - External links (trailers, TMDB pages) open in the system default browser, not inside the app window.
    - The menu bar is hidden for a clean desktop-app feel.
    - contextIsolation is enabled and nodeIntegration is disabled for safer defaults.

13. DESIGN / UI
    - Dark cinematic theme with warm amber accent.
    - Typography: Playfair Display for headings, DM Sans for UI/body text (loaded from Google Fonts).
    - Responsive layout: works on desktop and smaller windows.
    - Accessible basics: labeled buttons, aria labels, keyboard support (/, Escape, Enter/Space on bookmark), focus-visible styles, reduced-motion support.

HOW TO GET A TMDB API KEY (FREE)
--------------------------------
1. Go to https://www.themoviedb.org/
2. Create a free account and sign in.
3. Go to Settings > API.
4. Request an API key (Developer option) and copy the API Key (v3 auth).
5. Paste it into MovieBox > Settings > TMDB API key and click "Save key".

NOTES AND LIMITS
----------------
- This app does not stream or download copyrighted movies. It is a movie discovery/browsing app.
- Trailer playback opens YouTube search results (or a trailer page) in your browser.
- Movie posters/backdrops in demo mode are loaded from TMDB's public image CDN.
- If you open index.html directly as a file, live TMDB API calls still work as long as you have internet access.
- All personal data (watchlist and API key) stays on your device in localStorage.
