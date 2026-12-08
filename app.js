/**
 * MovieBox Desktop - App Logic
 * --------------------------------------------
 * Handles:
 * - Demo movie data (works without an API key)
 * - Live TMDB data when an API key is provided
 * - Navigation, search, genre filtering
 * - Movie details modal
 * - Watchlist persistence via localStorage
 * - Settings (API key management)
 */

(function () {
  'use strict';

  // --------------------------------------------------
  // Constants & Storage Keys
  // --------------------------------------------------
  const STORAGE_KEYS = {
    apiKey: 'moviebox_tmdb_api_key',
    watchlist: 'moviebox_watchlist'
  };

  const TMDB_BASE = 'https://api.themoviedb.org/3';
  const TMDB_IMG = 'https://image.tmdb.org/t/p';
  const POSTER = TMDB_IMG + '/w500';
  const BACKDROP = TMDB_IMG + '/w1280';

  // --------------------------------------------------
  // Demo Data (used when no API key is configured)
  // --------------------------------------------------
  const GENRES = [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 18, name: 'Drama' },
    { id: 14, name: 'Fantasy' },
    { id: 878, name: 'Science Fiction' },
    { id: 53, name: 'Thriller' }
  ];

  const DEMO_MOVIES = [
    {
      id: 27205,
      title: 'Inception',
      overview: 'A skilled thief who steals secrets through dream-sharing technology is given a chance at redemption if he can plant an idea into a target\'s subconscious. A layered heist unfolds across shifting dream worlds where time and reality bend.',
      poster_path: '/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg',
      backdrop_path: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg',
      release_date: '2010-07-15',
      vote_average: 8.4,
      vote_count: 37100,
      popularity: 155.2,
      original_language: 'en',
      genre_ids: [28, 878, 53]
    },
    {
      id: 155,
      title: 'The Dark Knight',
      overview: 'Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and District Attorney Harvey Dent. Their alliance is tested when the Joker unleashes chaos across Gotham, forcing Batman to confront the line between hero and vigilante.',
      poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      backdrop_path: '/dqK9Hag1054tghRQSqLSfrkvQnA.jpg',
      release_date: '2008-07-16',
      vote_average: 8.5,
      vote_count: 33500,
      popularity: 142.8,
      original_language: 'en',
      genre_ids: [18, 28, 80, 53]
    },
    {
      id: 157336,
      title: 'Interstellar',
      overview: 'A team of explorers travels through a wormhole in space in an attempt to ensure humanity\'s survival. As Earth becomes uninhabitable, a former pilot must leave his family behind to search for a new home among the stars.',
      poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      backdrop_path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
      release_date: '2014-11-05',
      vote_average: 8.4,
      vote_count: 36600,
      popularity: 168.5,
      original_language: 'en',
      genre_ids: [12, 18, 878]
    },
    {
      id: 438631,
      title: 'Dune',
      overview: 'Paul Atreides, a brilliant young man born into a great destiny, must travel to the most dangerous planet in the universe to ensure the future of his family and his people. Only those who can conquer their fear will survive.',
      poster_path: '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
      backdrop_path: '/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg',
      release_date: '2021-09-15',
      vote_average: 7.8,
      vote_count: 13100,
      popularity: 98.4,
      original_language: 'en',
      genre_ids: [878, 12]
    },
    {
      id: 496243,
      title: 'Parasite',
      overview: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan. A darkly comic thriller about two families on opposite sides of the social divide.',
      poster_path: '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
      backdrop_path: '/hiKmpZMGZsrkA3cdce8a7Dpos1j.jpg',
      release_date: '2019-05-30',
      vote_average: 8.5,
      vote_count: 19100,
      popularity: 88.1,
      original_language: 'ko',
      genre_ids: [35, 53, 18]
    },
    {
      id: 299536,
      title: 'Avengers: Infinity War',
      overview: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe.',
      poster_path: '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
      backdrop_path: '/lmZFxXgJE3vgrciwuDib0N8CfQo.jpg',
      release_date: '2018-04-25',
      vote_average: 8.2,
      vote_count: 30500,
      popularity: 210.6,
      original_language: 'en',
      genre_ids: [12, 28, 878]
    },
    {
      id: 603,
      title: 'The Matrix',
      overview: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers. What he discovers shatters everything he thought he knew about the world.',
      poster_path: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
      backdrop_path: '/icmmSD4vTTDKOq2vvdulafOGw93.jpg',
      release_date: '1999-03-30',
      vote_average: 8.2,
      vote_count: 26000,
      popularity: 95.3,
      original_language: 'en',
      genre_ids: [28, 878]
    },
    {
      id: 475557,
      title: 'Joker',
      overview: 'During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous psychopathic crime figure.',
      poster_path: '/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
      backdrop_path: '/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg',
      release_date: '2019-10-01',
      vote_average: 8.1,
      vote_count: 25800,
      popularity: 92.7,
      original_language: 'en',
      genre_ids: [80, 53, 18]
    },
    {
      id: 424,
      title: 'Schindler\'s List',
      overview: 'The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory during World War II.',
      poster_path: '/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg',
      backdrop_path: '/zb6fM1CX41D9rF9hdgclu0peUmy.jpg',
      release_date: '1993-12-15',
      vote_average: 8.6,
      vote_count: 16300,
      popularity: 76.4,
      original_language: 'en',
      genre_ids: [18, 36]
    },
    {
      id: 240,
      title: 'The Godfather Part II',
      overview: 'In the continuing saga of the Corleone crime family, a young Vito Corleone grows up in Sicily and in 1910s New York, while Michael Corleone attempts to expand the family business into Las Vegas, Hollywood, and Cuba.',
      poster_path: '/hek3koDUyRQk7FIhPXsa6mT2Zc3.jpg',
      backdrop_path: '/kGzFbGhp99zva6oZODW5atUtnqi.jpg',
      release_date: '1974-12-20',
      vote_average: 8.6,
      vote_count: 12800,
      popularity: 84.9,
      original_language: 'en',
      genre_ids: [18, 80]
    },
    {
      id: 550,
      title: 'Fight Club',
      overview: 'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground fight clubs forming in every town.',
      poster_path: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
      backdrop_path: '/hZkgoQYus5vegHoetLkCJzb17zJ.jpg',
      release_date: '1999-10-15',
      vote_average: 8.4,
      vote_count: 29800,
      popularity: 101.2,
      original_language: 'en',
      genre_ids: [18, 53]
    },
    {
      id: 680,
      title: 'Pulp Fiction',
      overview: 'A burger-loving hit man, his philosophical partner, a drug-addled gangster\'s moll and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfurl in three stories that ingeniously trip back and forth in time.',
      poster_path: '/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg',
      backdrop_path: '/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',
      release_date: '1994-09-10',
      vote_average: 8.5,
      vote_count: 28400,
      popularity: 110.0,
      original_language: 'en',
      genre_ids: [53, 80]
    },
    {
      id: 569094,
      title: 'Spider-Man: Across the Spider-Verse',
      overview: 'After reuniting with Gwen Stacy, Brooklyn\'s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
      poster_path: '/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
      backdrop_path: '/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
      release_date: '2023-05-31',
      vote_average: 8.4,
      vote_count: 7400,
      popularity: 180.3,
      original_language: 'en',
      genre_ids: [16, 28, 12, 878]
    },
    {
      id: 278,
      title: 'The Shawshank Redemption',
      overview: 'Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden.',
      poster_path: '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg',
      backdrop_path: '/zfbjgQE1uSd9wiPTX4VzsLi0rGG.jpg',
      release_date: '1994-09-23',
      vote_average: 8.7,
      vote_count: 28000,
      popularity: 140.2,
      original_language: 'en',
      genre_ids: [18, 80]
    },
    {
      id: 238,
      title: 'The Godfather',
      overview: 'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch Vito Corleone barely survives an attempt on his life, his youngest son Michael steps in to take care of the would-be killers.',
      poster_path: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
      backdrop_path: '/tmU7GeKVybMWFButWEGl2M4GeiP.jpg',
      release_date: '1972-03-14',
      vote_average: 8.7,
      vote_count: 21200,
      popularity: 130.5,
      original_language: 'en',
      genre_ids: [18, 80]
    },
    {
      id: 693134,
      title: 'Dune: Part Two',
      overview: 'Paul Atreides unites with the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.',
      poster_path: '/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',
      backdrop_path: '/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
      release_date: '2024-02-27',
      vote_average: 8.2,
      vote_count: 6700,
      popularity: 220.9,
      original_language: 'en',
      genre_ids: [878, 12]
    }
  ];

  // A small "upcoming" set for the Upcoming view in demo mode
  const DEMO_UPCOMING = [
    {
      id: 900001,
      title: 'The Last Horizon',
      overview: 'A veteran pilot leads a daring mission beyond the edge of the known solar system, where the crew discovers a signal that could rewrite humanity\'s place in the universe.',
      poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      backdrop_path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
      release_date: '2026-08-14',
      vote_average: 0,
      vote_count: 0,
      popularity: 55.0,
      original_language: 'en',
      genre_ids: [878, 12]
    },
    {
      id: 900002,
      title: 'Midnight in Kyoto',
      overview: 'A quiet bookseller becomes entangled in a city-wide mystery after finding a letter hidden inside a first edition, pulling her into a night of secrets and unexpected alliances.',
      poster_path: '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
      backdrop_path: '/hiKmpZMGZsrkA3cdce8a7Dpos1j.jpg',
      release_date: '2026-10-02',
      vote_average: 0,
      vote_count: 0,
      popularity: 42.1,
      original_language: 'en',
      genre_ids: [18, 53]
    },
    {
      id: 900003,
      title: 'Neon Run',
      overview: 'In a near-future megacity, a courier with a strict code has one night to deliver a package that every syndicate in town is willing to kill for.',
      poster_path: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
      backdrop_path: '/icmmSD4vTTDKOq2vvdulafOGw93.jpg',
      release_date: '2026-12-05',
      vote_average: 0,
      vote_count: 0,
      popularity: 61.4,
      original_language: 'en',
      genre_ids: [28, 878, 53]
    }
  ].concat(DEMO_MOVIES.slice(0, 5));

  // --------------------------------------------------
  // State
  // --------------------------------------------------
  const state = {
    view: 'home',            // home | trending | top_rated | upcoming | watchlist | settings | search
    movies: [],              // currently displayed movies
    allMovies: [],           // movies for current view before genre filter
    featured: null,
    activeGenre: 'all',
    searchQuery: '',
    watchlist: loadWatchlist(),
    apiKey: loadApiKey(),
    genres: GENRES.slice(),
    isLoading: false
  };

  // --------------------------------------------------
  // DOM refs
  // --------------------------------------------------
  const refs = {
    navItems: Array.from(document.querySelectorAll('.nav-item[data-view]')),
    pageTitle: document.getElementById('pageTitle'),
    eyebrow: document.getElementById('eyebrow'),
    sectionTitle: document.getElementById('sectionTitle'),
    sectionSub: document.getElementById('sectionSub'),
    searchInput: document.getElementById('searchInput'),
    searchKbd: document.getElementById('searchKbd'),
    heroSection: document.getElementById('heroSection'),
    heroBackdrop: document.getElementById('heroBackdrop'),
    heroTitle: document.getElementById('heroTitle'),
    heroMeta: document.getElementById('heroMeta'),
    heroOverview: document.getElementById('heroOverview'),
    heroPoster: document.getElementById('heroPoster'),
    heroDetailsBtn: document.getElementById('heroDetailsBtn'),
    heroWatchlistBtn: document.getElementById('heroWatchlistBtn'),
    heroWatchlistLabel: document.getElementById('heroWatchlistLabel'),
    genreFilters: document.getElementById('genreFilters'),
    movieGrid: document.getElementById('movieGrid'),
    emptyState: document.getElementById('emptyState'),
    emptyTitle: document.getElementById('emptyTitle'),
    emptyText: document.getElementById('emptyText'),
    settingsPanel: document.getElementById('settingsPanel'),
    apiKeyInput: document.getElementById('apiKeyInput'),
    toggleKeyBtn: document.getElementById('toggleKeyBtn'),
    saveKeyBtn: document.getElementById('saveKeyBtn'),
    clearKeyBtn: document.getElementById('clearKeyBtn'),
    clearWatchlistBtn: document.getElementById('clearWatchlistBtn'),
    watchlistCount: document.getElementById('watchlistCount'),
    dataModeLabel: document.getElementById('dataModeLabel'),
    dataModeText: document.getElementById('dataModeText'),
    footerStatus: document.getElementById('footerStatus'),
    // Modal
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalPoster: document.getElementById('modalPoster'),
    modalEyebrow: document.getElementById('modalEyebrow'),
    modalTitle: document.getElementById('modalTitle'),
    modalMeta: document.getElementById('modalMeta'),
    modalGenres: document.getElementById('modalGenres'),
    modalOverview: document.getElementById('modalOverview'),
    modalRelease: document.getElementById('modalRelease'),
    modalRating: document.getElementById('modalRating'),
    modalLang: document.getElementById('modalLang'),
    modalPopularity: document.getElementById('modalPopularity'),
    modalWatchlistBtn: document.getElementById('modalWatchlistBtn'),
    modalWatchlistLabel: document.getElementById('modalWatchlistLabel'),
    modalTrailerBtn: document.getElementById('modalTrailerBtn'),
    modalTmdbBtn: document.getElementById('modalTmdbBtn'),
    toast: document.getElementById('toast')
  };

  // --------------------------------------------------
  // Storage helpers
  // --------------------------------------------------
  function loadApiKey() {
    try {
      return localStorage.getItem(STORAGE_KEYS.apiKey) || '';
    } catch (e) {
      return '';
    }
  }

  function saveApiKey(key) {
    try {
      if (key) localStorage.setItem(STORAGE_KEYS.apiKey, key);
      else localStorage.removeItem(STORAGE_KEYS.apiKey);
    } catch (e) {
      // ignore storage errors
    }
  }

  function loadWatchlist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.watchlist);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveWatchlist() {
    try {
      localStorage.setItem(STORAGE_KEYS.watchlist, JSON.stringify(state.watchlist));
    } catch (e) {
      // ignore storage errors
    }
  }

  // --------------------------------------------------
  // Utility helpers
  // --------------------------------------------------
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getYear(dateStr) {
    if (!dateStr) return 'N/A';
    const y = String(dateStr).slice(0, 4);
    return /^\d{4}$/.test(y) ? y : 'N/A';
  }

  function formatDate(dateStr) {
    if (!dateStr) return 'Unknown';
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function formatRating(vote) {
    if (vote === 0 || vote === '0' || vote === null || vote === undefined) return 'NR';
    return Number(vote).toFixed(1);
  }

  function ratingNumber(vote) {
    if (!vote) return 0;
    return Number(vote);
  }

  function getLanguageName(code) {
    const map = {
      en: 'English',
      ko: 'Korean',
      ja: 'Japanese',
      fr: 'French',
      es: 'Spanish',
      de: 'German',
      hi: 'Hindi',
      it: 'Italian',
      pt: 'Portuguese',
      zh: 'Chinese'
    };
    return map[code] || (code ? code.toUpperCase() : 'Unknown');
  }

  function posterUrl(path) {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return POSTER + path;
  }

  function backdropUrl(path) {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return BACKDROP + path;
  }

  function getGenreNames(ids) {
    if (!Array.isArray(ids)) return [];
    return ids
      .map(function (id) { return state.genres.find(function (g) { return g.id === id; }); })
      .filter(Boolean)
      .map(function (g) { return g.name; });
  }

  function isInWatchlist(id) {
    return state.watchlist.some(function (m) { return m.id === id; });
  }

  function setStatus(text) {
    refs.footerStatus.textContent = text;
  }

  function showToast(message) {
    refs.toast.textContent = message;
    refs.toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      refs.toast.classList.remove('show');
    }, 2400);
  }

  function debounce(fn, delay) {
    let timer = null;
    return function () {
      const args = arguments;
      const ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, delay);
    };
  }

  // --------------------------------------------------
  // TMDB API
  // --------------------------------------------------
  function hasApiKey() {
    return Boolean(state.apiKey && state.apiKey.trim());
  }

  async function tmdbFetch(endpoint, params) {
    const url = new URL(TMDB_BASE + endpoint);
    url.searchParams.set('api_key', state.apiKey.trim());
    url.searchParams.set('language', 'en-US');
    if (params) {
      Object.keys(params).forEach(function (k) {
        if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
          url.searchParams.set(k, params[k]);
        }
      });
    }

    const res = await fetch(url.toString());
    if (!res.ok) {
      let msg = 'TMDB request failed (' + res.status + ')';
      try {
        const data = await res.json();
        if (data && data.status_message) msg = data.status_message;
      } catch (e) {
        // ignore
      }
      throw new Error(msg);
    }
    return res.json();
  }

  async function fetchGenresFromApi() {
    if (!hasApiKey()) return;
    try {
      const data = await tmdbFetch('/genre/movie/list');
      if (data && Array.isArray(data.genres) && data.genres.length) {
        // Merge with known genres, keeping unique ids
        const merged = GENRES.slice();
        data.genres.forEach(function (g) {
          if (!merged.some(function (m) { return m.id === g.id; })) merged.push(g);
        });
        state.genres = merged;
      }
    } catch (e) {
      // keep default genres
    }
  }

  // --------------------------------------------------
  // Data loading per view
  // --------------------------------------------------
  async function loadMoviesForView(view, query) {
    state.isLoading = true;
    setStatus('Loading...');

    try {
      let movies = [];
      let title = 'Discover';
      let titleAccent = 'great films';
      let eyebrow = 'Your personal movie hub';
      let sectionTitle = 'Popular right now';
      let sectionSub = 'Movies people are watching and talking about.';

      if (view === 'search') {
        eyebrow = 'Search results';
        title = 'Results for';
        titleAccent = query || '...';
        sectionTitle = 'Search results';
        sectionSub = query ? 'Showing matches for "' + query + '".' : 'Type a movie name to search.';
        if (!query) {
          movies = [];
        } else if (hasApiKey()) {
          const data = await tmdbFetch('/search/movie', { query: query, page: 1, include_adult: false });
          movies = (data.results || []).filter(function (m) { return m && m.title; });
        } else {
          const q = query.toLowerCase();
          movies = DEMO_MOVIES.filter(function (m) {
            return m.title.toLowerCase().indexOf(q) !== -1 ||
              (m.overview && m.overview.toLowerCase().indexOf(q) !== -1);
          });
        }
      } else if (view === 'watchlist') {
        eyebrow = 'Your library';
        title = 'My';
        titleAccent = 'watchlist';
        sectionTitle = 'Saved movies';
        sectionSub = 'Movies you bookmarked to watch later.';
        movies = state.watchlist.slice().reverse();
      } else if (view === 'trending') {
        eyebrow = 'What is hot';
        title = 'Trending';
        titleAccent = 'this week';
        sectionTitle = 'Trending movies';
        sectionSub = 'The movies getting the most attention right now.';
        if (hasApiKey()) {
          const data = await tmdbFetch('/trending/movie/week');
          movies = data.results || [];
        } else {
          movies = DEMO_MOVIES.slice().sort(function (a, b) { return b.popularity - a.popularity; });
        }
      } else if (view === 'top_rated') {
        eyebrow = 'Critically acclaimed';
        title = 'Top rated';
        titleAccent = 'movies';
        sectionTitle = 'Highest rated';
        sectionSub = 'Movies loved by audiences and critics alike.';
        if (hasApiKey()) {
          const data = await tmdbFetch('/movie/top_rated', { page: 1 });
          movies = data.results || [];
        } else {
          movies = DEMO_MOVIES.slice().sort(function (a, b) { return b.vote_average - a.vote_average; });
        }
      } else if (view === 'upcoming') {
        eyebrow = 'Coming soon';
        title = 'Upcoming';
        titleAccent = 'releases';
        sectionTitle = 'Upcoming movies';
        sectionSub = 'New releases to keep on your radar.';
        if (hasApiKey()) {
          const data = await tmdbFetch('/movie/upcoming', { page: 1 });
          movies = data.results || [];
        } else {
          movies = DEMO_UPCOMING.slice();
        }
      } else {
        // home
        eyebrow = 'Your personal movie hub';
        title = 'Discover';
        titleAccent = 'great films';
        sectionTitle = 'Popular right now';
        sectionSub = 'Movies people are watching and talking about.';
        if (hasApiKey()) {
          const data = await tmdbFetch('/movie/popular', { page: 1 });
          movies = data.results || [];
        } else {
          movies = DEMO_MOVIES.slice();
        }
      }

      state.allMovies = movies;
      state.view = view;
      refs.eyebrow.textContent = eyebrow;
      refs.pageTitle.innerHTML = escapeHtml(title) + ' <span class="title-accent">' + escapeHtml(titleAccent) + '</span>';
      refs.sectionTitle.textContent = sectionTitle;
      refs.sectionSub.textContent = sectionSub;

      // Pick a featured movie (first with backdrop)
      const featuredCandidate = movies.find(function (m) { return m.backdrop_path || m.poster_path; }) || movies[0] || DEMO_MOVIES[0];
      state.featured = featuredCandidate;

      applyGenreFilter();
      renderHero();
      updateDataModeUI();
      setStatus(hasApiKey() ? 'Live data from TMDB' : 'Demo mode');
    } catch (err) {
      console.error(err);
      state.allMovies = [];
      state.movies = [];
      renderMovies();
      renderHero();
      setStatus('Error loading movies');
      showToast(err.message || 'Could not load movies.');
    } finally {
      state.isLoading = false;
    }
  }
  // --------------------------------------------------
  // Genre filtering
  // --------------------------------------------------
  function applyGenreFilter() {
    const genreId = state.activeGenre;
    if (genreId === 'all') {
      state.movies = state.allMovies.slice();
    } else {
      const gid = Number(genreId);
      state.movies = state.allMovies.filter(function (m) {
        return Array.isArray(m.genre_ids) && m.genre_ids.indexOf(gid) !== -1;
      });
    }
    renderGenreFilters();
    renderMovies();
  }

  function buildGenreOptions() {
    // Build chips from genres that appear in the current list (plus All)
    const present = new Map();
    state.allMovies.forEach(function (m) {
      (m.genre_ids || []).forEach(function (id) {
        if (!present.has(id)) {
          const g = state.genres.find(function (x) { return x.id === id; });
          if (g) present.set(id, g.name);
        }
      });
    });
    // Keep a stable, readable order based on GENRES list
    const options = [{ id: 'all', name: 'All' }];
    state.genres.forEach(function (g) {
      if (present.has(g.id)) options.push({ id: g.id, name: g.name });
    });
    // Limit chips to avoid overflow
    return options.slice(0, 8);
  }

  function renderGenreFilters() {
    // Hide filters on settings view
    if (state.view === 'settings') {
      refs.genreFilters.innerHTML = '';
      return;
    }
    const options = buildGenreOptions();
    // If the active genre is no longer present, reset
    const exists = options.some(function (o) { return String(o.id) === String(state.activeGenre); });
    if (!exists) state.activeGenre = 'all';

    refs.genreFilters.innerHTML = options.map(function (o) {
      const active = String(o.id) === String(state.activeGenre);
      return '<button class="filter-chip' + (active ? ' active' : '') + '" data-genre="' + escapeHtml(String(o.id)) + '">' + escapeHtml(o.name) + '</button>';
    }).join('');
  }

  // --------------------------------------------------
  // Rendering
  // --------------------------------------------------
  function renderHero() {
    const movie = state.featured;
    const showHero = state.view !== 'settings' && state.view !== 'watchlist' && movie;
    refs.heroSection.hidden = !showHero;

    if (!movie || !showHero) return;

    const title = movie.title || 'Untitled';
    const year = getYear(movie.release_date);
    const rating = formatRating(movie.vote_average);
    const genres = getGenreNames(movie.genre_ids).slice(0, 2).join(', ');
    const overview = movie.overview || 'No description available.';

    refs.heroTitle.textContent = title;
    refs.heroOverview.textContent = overview;

    // Meta
    const metaParts = [];
    metaParts.push('<span class="meta-item"><span class="meta-star">&#9733;</span><strong>' + escapeHtml(rating) + '</strong></span>');
    metaParts.push('<span class="meta-dot"></span>');
    metaParts.push('<span class="meta-item">' + escapeHtml(year) + '</span>');
    if (genres) {
      metaParts.push('<span class="meta-dot"></span>');
      metaParts.push('<span class="meta-item">' + escapeHtml(genres) + '</span>');
    }
    refs.heroMeta.innerHTML = metaParts.join('');

    // Images
    const bg = backdropUrl(movie.backdrop_path) || posterUrl(movie.poster_path);
    refs.heroBackdrop.style.backgroundImage = bg ? 'url("' + bg + '")' : 'none';
    const p = posterUrl(movie.poster_path);
    if (p) {
      refs.heroPoster.src = p;
      refs.heroPoster.alt = title + ' poster';
      refs.heroPoster.style.display = 'block';
    } else {
      refs.heroPoster.removeAttribute('src');
      refs.heroPoster.alt = '';
      refs.heroPoster.style.display = 'none';
    }

    syncHeroWatchlistButton();
  }

  function syncHeroWatchlistButton() {
    const movie = state.featured;
    if (!movie) return;
    const saved = isInWatchlist(movie.id);
    refs.heroWatchlistLabel.textContent = saved ? 'Saved to watchlist' : 'Add to watchlist';
    refs.heroWatchlistBtn.classList.toggle('btn-primary', saved);
    refs.heroWatchlistBtn.classList.toggle('btn-secondary', !saved);
  }

  function renderMovies() {
    const grid = refs.movieGrid;
    const movies = state.movies;

    // Settings view: hide grid and show settings
    if (state.view === 'settings') {
      grid.hidden = true;
      grid.innerHTML = '';
      refs.emptyState.hidden = true;
      refs.settingsPanel.hidden = false;
      refs.heroSection.hidden = true;
      refs.genreFilters.innerHTML = '';
      return;
    }

    refs.settingsPanel.hidden = true;
    grid.hidden = false;

    if (!movies || movies.length === 0) {
      grid.innerHTML = '';
      refs.emptyState.hidden = false;
      if (state.view === 'watchlist') {
        refs.emptyTitle.textContent = 'Your watchlist is empty';
        refs.emptyText.textContent = 'Browse movies and tap the bookmark icon to save them here for later.';
      } else if (state.view === 'search') {
        refs.emptyTitle.textContent = 'No movies found';
        refs.emptyText.textContent = state.searchQuery
          ? 'No results for "' + state.searchQuery + '". Try a different title or keyword.'
          : 'Type a movie name in the search bar to find movies.';
      } else {
        refs.emptyTitle.textContent = 'No movies to show';
        refs.emptyText.textContent = 'Try a different filter or check your connection and API key.';
      }
      return;
    }

    refs.emptyState.hidden = true;
    grid.innerHTML = movies.map(function (movie) {
      return buildMovieCard(movie);
    }).join('');
  }

  function buildMovieCard(movie) {
    const id = movie.id;
    const title = escapeHtml(movie.title || 'Untitled');
    const year = escapeHtml(getYear(movie.release_date));
    const rating = escapeHtml(formatRating(movie.vote_average));
    const genre = escapeHtml(getGenreNames(movie.genre_ids)[0] || 'Movie');
    const poster = posterUrl(movie.poster_path);
    const saved = isInWatchlist(id);
    const posterImg = poster
      ? '<img class="card-poster" src="' + escapeHtml(poster) + '" alt="' + title + ' poster" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'no-poster\');">'
      : '<div class="card-poster card-poster-fallback" aria-hidden="true"></div>';

    return (
      '<button class="movie-card" data-movie-id="' + escapeHtml(String(id)) + '" aria-label="Open details for ' + title + '">' +
        '<div class="card-poster-wrap">' +
          posterImg +
          '<div class="card-rating"><span class="card-rating-star">&#9733;</span><span>' + rating + '</span></div>' +
          '<span class="card-bookmark' + (saved ? ' saved' : '') + '" data-bookmark-id="' + escapeHtml(String(id)) + '" role="button" tabindex="0" aria-label="' + (saved ? 'Remove from watchlist' : 'Add to watchlist') + '" title="' + (saved ? 'Remove from watchlist' : 'Add to watchlist') + '">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="' + (saved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>' +
          '</span>' +
          '<div class="card-overlay">' +
            '<span class="card-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="m9 7 8 5-8 5z"/></svg></span>' +
          '</div>' +
        '</div>' +
        '<h3 class="card-title">' + title + '</h3>' +
        '<div class="card-meta">' +
          '<span>' + year + '</span>' +
          '<span class="card-meta-dot"></span>' +
          '<span>' + genre + '</span>' +
        '</div>' +
      '</button>'
    );
  }
  // --------------------------------------------------
  // Modal
  // --------------------------------------------------
  let currentModalMovie = null;

  function openModal(movieId) {
    const movie = findMovieById(movieId);
    if (!movie) return;
    currentModalMovie = movie;

    const title = movie.title || 'Untitled';
    const year = getYear(movie.release_date);
    const rating = formatRating(movie.vote_average);
    const voteCount = movie.vote_count ? Number(movie.vote_count).toLocaleString() : '0';
    const genres = getGenreNames(movie.genre_ids);
    const overview = movie.overview || 'No description available for this title.';
    const lang = getLanguageName(movie.original_language);
    const popularity = movie.popularity ? Math.round(Number(movie.popularity)).toLocaleString() : 'N/A';
    const release = formatDate(movie.release_date);

    refs.modalTitle.textContent = title;
    refs.modalEyebrow.textContent = year + ' \u00B7 Movie';
    refs.modalOverview.textContent = overview;
    refs.modalRelease.textContent = release;
    refs.modalRating.textContent = (rating === 'NR' ? 'Not rated' : rating + ' / 10') + (voteCount !== '0' ? ' (' + voteCount + ' votes)' : '');
    refs.modalLang.textContent = lang;
    refs.modalPopularity.textContent = popularity;

    // Meta
    refs.modalMeta.innerHTML =
      '<span class="meta-item"><span class="meta-star">&#9733;</span><strong>' + escapeHtml(rating) + '</strong></span>' +
      '<span class="meta-dot"></span>' +
      '<span class="meta-item">' + escapeHtml(year) + '</span>' +
      '<span class="meta-dot"></span>' +
      '<span class="meta-item">' + escapeHtml(lang) + '</span>';

    // Genres
    refs.modalGenres.innerHTML = genres.length
      ? genres.map(function (g) { return '<span class="genre-pill">' + escapeHtml(g) + '</span>'; }).join('')
      : '<span class="genre-pill">Movie</span>';

    // Images
    const bg = backdropUrl(movie.backdrop_path) || posterUrl(movie.poster_path);
    refs.modalBackdrop.style.backgroundImage = bg ? 'url("' + bg + '")' : 'none';
    const p = posterUrl(movie.poster_path);
    if (p) {
      refs.modalPoster.src = p;
      refs.modalPoster.alt = title + ' poster';
      refs.modalPoster.style.display = 'block';
    } else {
      refs.modalPoster.removeAttribute('src');
      refs.modalPoster.alt = '';
      refs.modalPoster.style.display = 'none';
    }

    // Trailer link: YouTube search for the trailer (works without API key)
    const trailerQuery = encodeURIComponent(title + ' ' + year + ' official trailer');
    refs.modalTrailerBtn.href = 'https://www.youtube.com/results?search_query=' + trailerQuery;

    // TMDB link (for real TMDB movies)
    if (movie.id && movie.id < 900000) {
      refs.modalTmdbBtn.href = 'https://www.themoviedb.org/movie/' + encodeURIComponent(String(movie.id));
      refs.modalTmdbBtn.style.display = '';
    } else {
      refs.modalTmdbBtn.href = '#';
      refs.modalTmdbBtn.style.display = 'none';
    }

    syncModalWatchlistButton();
    refs.modalOverlay.classList.add('open');
    refs.modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    refs.modalOverlay.classList.remove('open');
    refs.modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentModalMovie = null;
  }

  function syncModalWatchlistButton() {
    if (!currentModalMovie) return;
    const saved = isInWatchlist(currentModalMovie.id);
    refs.modalWatchlistLabel.textContent = saved ? 'Remove from watchlist' : 'Add to watchlist';
  }

  function findMovieById(id) {
    const numId = Number(id);
    let found = state.allMovies.find(function (m) { return m.id === numId; });
    if (found) return found;
    found = state.watchlist.find(function (m) { return m.id === numId; });
    if (found) return found;
    found = DEMO_MOVIES.find(function (m) { return m.id === numId; });
    if (found) return found;
    found = DEMO_UPCOMING.find(function (m) { return m.id === numId; });
    if (found) return found;
    if (state.featured && state.featured.id === numId) return state.featured;
    return null;
  }

  // --------------------------------------------------
  // Watchlist
  // --------------------------------------------------
  function toggleWatchlist(movieId) {
    const movie = findMovieById(movieId);
    if (!movie) return;

    const idx = state.watchlist.findIndex(function (m) { return m.id === movie.id; });
    if (idx >= 0) {
      state.watchlist.splice(idx, 1);
      saveWatchlist();
      showToast('Removed from watchlist.');
    } else {
      // Store a compact copy
      state.watchlist.push({
        id: movie.id,
        title: movie.title,
        overview: movie.overview,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average,
        vote_count: movie.vote_count,
        popularity: movie.popularity,
        original_language: movie.original_language,
        genre_ids: movie.genre_ids || []
      });
      saveWatchlist();
      showToast('Added to watchlist.');
    }

    updateWatchlistCount();
    syncHeroWatchlistButton();
    syncModalWatchlistButton();

    // Re-render grid if we're on watchlist view so removed items disappear
    if (state.view === 'watchlist') {
      state.allMovies = state.watchlist.slice().reverse();
      applyGenreFilter();
    } else {
      // Update bookmark icons in place
      renderMovies();
    }
  }

  function updateWatchlistCount() {
    refs.watchlistCount.textContent = String(state.watchlist.length);
  }

  function clearWatchlist() {
    if (state.watchlist.length === 0) {
      showToast('Watchlist is already empty.');
      return;
    }
    const ok = window.confirm('Clear all movies from your watchlist?');
    if (!ok) return;
    state.watchlist = [];
    saveWatchlist();
    updateWatchlistCount();
    syncHeroWatchlistButton();
    syncModalWatchlistButton();
    if (state.view === 'watchlist') {
      state.allMovies = [];
      applyGenreFilter();
    } else {
      renderMovies();
    }
    showToast('Watchlist cleared.');
  }
  // --------------------------------------------------
  // Navigation & views
  // --------------------------------------------------
  function setActiveNav(view) {
    refs.navItems.forEach(function (btn) {
      const isActive = btn.getAttribute('data-view') === view;
      btn.classList.toggle('active', isActive);
    });
  }

  async function goToView(view) {
    // Close modal if open
    closeModal();

    // Reset search when navigating via sidebar (except when searching)
    if (view !== 'search') {
      // keep search text but don't force; only clear if leaving search context
    }

    setActiveNav(view);
    state.activeGenre = 'all';

    if (view === 'settings') {
      state.view = 'settings';
      refs.eyebrow.textContent = 'App configuration';
      refs.pageTitle.innerHTML = 'App <span class="title-accent">settings</span>';
      refs.sectionTitle.textContent = 'Settings';
      refs.sectionSub.textContent = 'Manage your API key and local data.';
      refs.heroSection.hidden = true;
      refs.genreFilters.innerHTML = '';
      renderMovies(); // will show settings panel
      updateDataModeUI();
      setStatus('Settings');
      return;
    }

    await loadMoviesForView(view, state.searchQuery);
  }

  function updateDataModeUI() {
    if (hasApiKey()) {
      refs.dataModeLabel.textContent = 'Live mode';
      refs.dataModeText.textContent = 'Connected to TMDB. You are browsing live movie data.';
    } else {
      refs.dataModeLabel.textContent = 'Demo mode';
      refs.dataModeText.textContent = 'Showing built-in movies. Add a TMDB API key in Settings for live data.';
    }
    refs.apiKeyInput.value = state.apiKey || '';
  }

  // --------------------------------------------------
  // Settings actions
  // --------------------------------------------------
  function saveApiKeyFromInput() {
    const key = refs.apiKeyInput.value.trim();
    state.apiKey = key;
    saveApiKey(key);
    updateDataModeUI();
    if (key) {
      showToast('API key saved. Loading live movies...');
      // Refresh genres and current view
      fetchGenresFromApi().then(function () {
        if (state.view === 'settings') {
          setStatus('Live data from TMDB');
        } else {
          loadMoviesForView(state.view === 'search' ? 'search' : state.view, state.searchQuery);
        }
      });
    } else {
      showToast('API key removed. Demo mode enabled.');
      state.genres = GENRES.slice();
      if (state.view !== 'settings') {
        loadMoviesForView(state.view === 'search' ? 'search' : state.view, state.searchQuery);
      }
    }
  }

  function clearApiKey() {
    refs.apiKeyInput.value = '';
    state.apiKey = '';
    saveApiKey('');
    state.genres = GENRES.slice();
    updateDataModeUI();
    showToast('API key removed. Demo mode enabled.');
    if (state.view !== 'settings') {
      loadMoviesForView(state.view, state.searchQuery);
    }
  }

  function toggleKeyVisibility() {
    const isPassword = refs.apiKeyInput.type === 'password';
    refs.apiKeyInput.type = isPassword ? 'text' : 'password';
    refs.toggleKeyBtn.textContent = isPassword ? 'Hide' : 'Show';
  }

  // --------------------------------------------------
  // Search
  // --------------------------------------------------
  const handleSearch = debounce(function () {
    const query = refs.searchInput.value.trim();
    state.searchQuery = query;
    state.activeGenre = 'all';

    if (!query) {
      // Return to home when search cleared
      goToView('home');
      return;
    }

    setActiveNav(''); // no nav active during search
    loadMoviesForView('search', query);
  }, 400);

  // --------------------------------------------------
  // Event wiring
  // --------------------------------------------------
  function bindEvents() {
    // Sidebar nav
    refs.navItems.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const view = btn.getAttribute('data-view');
        if (view) goToView(view);
      });
    });

    // Search
    refs.searchInput.addEventListener('input', handleSearch);
    refs.searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        refs.searchInput.value = '';
        state.searchQuery = '';
        goToView('home');
        refs.searchInput.blur();
      }
    });

    // Keyboard shortcut: "/" focuses search
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && !isTypingContext(document.activeElement)) {
        e.preventDefault();
        refs.searchInput.focus();
      }
      if (e.key === 'Escape' && refs.modalOverlay.classList.contains('open')) {
        closeModal();
      }
    });

    // Genre filters (delegated)
    refs.genreFilters.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-genre]');
      if (!btn) return;
      state.activeGenre = btn.getAttribute('data-genre');
      applyGenreFilter();
    });

    // Movie grid click (delegated)
    refs.movieGrid.addEventListener('click', function (e) {
      const bookmark = e.target.closest('[data-bookmark-id]');
      if (bookmark) {
        e.preventDefault();
        e.stopPropagation();
        toggleWatchlist(bookmark.getAttribute('data-bookmark-id'));
        return;
      }
      const card = e.target.closest('[data-movie-id]');
      if (card) {
        openModal(card.getAttribute('data-movie-id'));
      }
    });

    // Support keyboard activation for bookmark icons inside cards
    refs.movieGrid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const bookmark = e.target.closest('[data-bookmark-id]');
      if (bookmark) {
        e.preventDefault();
        e.stopPropagation();
        toggleWatchlist(bookmark.getAttribute('data-bookmark-id'));
      }
    });

    // Hero buttons
    refs.heroDetailsBtn.addEventListener('click', function () {
      if (state.featured) openModal(state.featured.id);
    });
    refs.heroWatchlistBtn.addEventListener('click', function () {
      if (state.featured) toggleWatchlist(state.featured.id);
    });

    // Modal
    refs.modalClose.addEventListener('click', closeModal);
    refs.modalOverlay.addEventListener('click', function (e) {
      if (e.target === refs.modalOverlay) closeModal();
    });
    refs.modalWatchlistBtn.addEventListener('click', function () {
      if (currentModalMovie) toggleWatchlist(currentModalMovie.id);
    });

    // Settings
    refs.saveKeyBtn.addEventListener('click', saveApiKeyFromInput);
    refs.clearKeyBtn.addEventListener('click', clearApiKey);
    refs.toggleKeyBtn.addEventListener('click', toggleKeyVisibility);
    refs.clearWatchlistBtn.addEventListener('click', clearWatchlist);
    refs.apiKeyInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') saveApiKeyFromInput();
    });
  }

  function isTypingContext(el) {
    if (!el) return false;
    const tag = (el.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
    if (el.isContentEditable) return true;
    return false;
  }

  // --------------------------------------------------
  // Init
  // --------------------------------------------------
  async function init() {
    bindEvents();
    updateWatchlistCount();
    updateDataModeUI();

    // If an API key exists, try to load genres
    if (hasApiKey()) {
      await fetchGenresFromApi();
    }

    // Load default view
    await loadMoviesForView('home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
