/* Cinematic Music — browser edition.
 * Ported from the Android app's screens (Home, Songs, Folders, Library, Player)
 * so the web page is the same product, not a lookalike.
 * Everything stays on the device: imported files live in IndexedDB as blobs.
 */

const DB_NAME = 'cinematic-music';
const DB_VERSION = 1;
const STORE = 'tracks';
const FAVOURITES_KEY = 'cm.favs';
const PREFS_KEY = 'cm.prefs';

const ICON_PLAY = '<path d="M8 5v14l11-7z"/>';
const ICON_PAUSE = '<path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z"/>';

const els = {
  view: document.getElementById('view'),
  search: document.getElementById('search'),
  mini: document.getElementById('mini'),
  miniArt: document.getElementById('mini-art'),
  miniTitle: document.getElementById('mini-title'),
  miniArtist: document.getElementById('mini-artist'),
  miniToggle: document.getElementById('mini-toggle'),
  player: document.getElementById('player'),
  playerArt: document.getElementById('player-art'),
  playerTitle: document.getElementById('player-title'),
  playerArtist: document.getElementById('player-artist'),
  playerNote: document.getElementById('player-note'),
  favBtn: document.getElementById('fav-btn'),
  seek: document.getElementById('seek'),
  seekPlayed: document.getElementById('seek-played'),
  seekKnob: document.getElementById('seek-knob'),
  timeNow: document.getElementById('time-now'),
  timeTotal: document.getElementById('time-total'),
  playBtn: document.getElementById('play-btn'),
  shuffleBtn: document.getElementById('shuffle-btn'),
  repeatBtn: document.getElementById('repeat-btn'),
  about: document.getElementById('about'),
  fileInput: document.getElementById('file-input'),
  dirInput: document.getElementById('dir-input'),
  toast: document.getElementById('toast'),
  nav: [...document.querySelectorAll('.nav-item')],
};

const prefs = readPrefs();

const state = {
  tracks: [],
  byId: new Map(),
  favourites: new Set(readFavourites()),
  view: 'home',
  query: '',
  chip: 'auto',
  libraryTab: 'albums',
  folder: null,
  album: null,
  artist: null,
  queue: [],
  index: -1,
  shuffle: prefs.shuffle === true,
  repeat: prefs.repeat === 'all' || prefs.repeat === 'one' ? prefs.repeat : 'off',
  playing: false,
  visibleIds: [],
};

const audio = new Audio();
audio.preload = 'metadata';

let currentUrl = null;
let toastTimer = 0;

/* ------------------------------------------------------------------ storage */

function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ shuffle: state.shuffle, repeat: state.repeat }));
  } catch {
    /* Private modes can refuse storage; playback still works. */
  }
}

function readFavourites() {
  try {
    const value = JSON.parse(localStorage.getItem(FAVOURITES_KEY) || '[]');
    return Array.isArray(value) ? value.filter(item => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function saveFavourites() {
  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify([...state.favourites]));
  } catch {
    /* Ignore quota/private-mode failures. */
  }
}

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

let dbPromise = null;

function db() {
  if (!dbPromise) dbPromise = openDb();
  return dbPromise;
}

async function dbGetAll() {
  const database = await db();
  return new Promise((resolve, reject) => {
    const request = database.transaction(STORE, 'readonly').objectStore(STORE).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

async function dbPut(record) {
  const database = await db();
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function dbClear() {
  const database = await db();
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/* ------------------------------------------------------------------ helpers */

const escapeHtml = value =>
  String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const hueFor = (value = '') => {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) hash = (hash * 31 + value.charCodeAt(i)) % 360;
  return hash;
};

const artworkStyle = track => `background:hsl(${hueFor(track.album || track.title)} 38% 30%)`;

const initialOf = track => (track.title || '?').trim().charAt(0).toUpperCase() || '?';

const formatTime = seconds => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

function toast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 4200);
}

function uid() {
  return `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

const AUDIO_EXTENSIONS = /\.(mp3|m4a|m4b|aac|flac|ogg|oga|opus|wav|weba|webm)$/i;

const isAudioFile = file => (file.type && file.type.startsWith('audio/')) || AUDIO_EXTENSIONS.test(file.name || '');

function parseTrackName(fileName) {
  const base = String(fileName).replace(AUDIO_EXTENSIONS, '').replace(/_/g, ' ').trim();
  const cleaned = base.replace(/^\d{1,3}[\s.\-–]+/, '').trim();
  const dash = cleaned.split(/\s+[-–—]\s+/);
  if (dash.length >= 2) {
    const artist = dash[0].trim();
    const title = dash.slice(1).join(' - ').trim();
    if (artist && title) return { artist, title };
  }
  return { artist: 'Unknown artist', title: cleaned || base };
}

function readDuration(file) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const probe = new Audio();
    let settled = false;
    const finish = value => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(url);
      resolve(value);
    };
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => finish(Number.isFinite(probe.duration) ? probe.duration : 0);
    probe.onerror = () => finish(0);
    setTimeout(() => finish(0), 8000);
    probe.src = url;
  });
}

/* ------------------------------------------------------------------ import */

async function importFiles(fileList) {
  const files = [...fileList].filter(isAudioFile);
  if (!files.length) {
    toast('That selection had no audio files.');
    return;
  }

  toast(`Importing ${files.length} file${files.length === 1 ? '' : 's'}…`);

  const known = new Set(state.tracks.map(track => `${track.fileName}:${track.size}`));
  let added = 0;

  for (const file of files) {
    const key = `${file.name}:${file.size}`;
    if (known.has(key)) continue;
    known.add(key);
    const meta = parseTrackName(file.name);
    const folder = (file.webkitRelativePath || '').split('/')[0] || 'Imported';
    try {
      await dbPut({
        id: uid(),
        fileName: file.name,
        size: file.size,
        title: meta.title,
        artist: meta.artist,
        album: folder,
        folder,
        duration: await readDuration(file),
        addedAt: Date.now(),
        blob: file,
      });
      added += 1;
    } catch (error) {
      toast(`Could not store ${file.name}: ${error?.message || 'storage error'}`);
    }
  }

  await reloadLibrary();
  toast(added ? `Added ${added} track${added === 1 ? '' : 's'} to the library.` : 'Those files are already in the library.');
  render();
}

async function reloadLibrary() {
  try {
    const records = await dbGetAll();
    state.tracks = records.sort((a, b) => b.addedAt - a.addedAt);
    state.byId = new Map(state.tracks.map(track => [track.id, track]));
  } catch (error) {
    toast(`Library storage is unavailable: ${error?.message || 'unknown error'}`);
  }
}

/* ------------------------------------------------------------------ views */

function trackSubtitle(track) {
  return track.artist && track.artist !== 'Unknown artist' ? track.artist : track.album || 'Imported audio';
}

function matchesQuery(track, query) {
  if (!query) return true;
  const haystack = `${track.title} ${track.artist} ${track.album} ${track.folder}`.toLowerCase();
  return haystack.includes(query);
}

function activeFilter() {
  let list = state.tracks;
  if (state.folder) list = list.filter(track => track.folder === state.folder);
  if (state.album) list = list.filter(track => track.album === state.album);
  if (state.artist) list = list.filter(track => track.artist === state.artist);
  return list.filter(track => matchesQuery(track, state.query.trim().toLowerCase()));
}

function rowHtml(track) {
  const playing = state.index >= 0 && state.queue[state.index] === track.id;
  return `
    <button class="row${playing ? ' is-playing' : ''}" type="button" data-play="${escapeHtml(track.id)}">
      <span class="row-art" style="${artworkStyle(track)}">${escapeHtml(initialOf(track))}</span>
      <span class="row-text">
        <span class="row-title">${escapeHtml(track.title)}</span>
        <span class="row-sub">${escapeHtml(trackSubtitle(track))}</span>
      </span>
      <span class="row-more" aria-hidden="true">⋮</span>
    </button>`;
}

function rowsHtml(list) {
  return `<div class="rows">${list.map(rowHtml).join('')}</div>`;
}

function shortcut(icon, label, action) {
  return `<button class="shortcut" type="button" data-action="${action}"><span class="circle">${icon}</span><span>${label}</span></button>`;
}

const ICONS = {
  import: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10.2l3.6-3.6 1.4 1.4-6 6-6-6 1.4-1.4L10 13.2V3zM4 19h16v2H4z"/></svg>',
  folder: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>',
  shuffle: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 3H21v4.5h-2V6.4l-4.6 4.6-1.4-1.4L17.6 5h-1.1zM3 5h4.2l3.3 3.3-1.4 1.4L6.4 7H3zm0 12h4.2l8.7-8.7 1.4 1.4L7.6 19H3zm13.5-3.2 1.4-1.4 1.1 1.1V12h2v4.5H16.5z"/></svg>',
  search: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4a6 6 0 1 0 3.7 10.7l4.3 4.3 1.4-1.4-4.3-4.3A6 6 0 0 0 10 4Zm0 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/></svg>',
  settings: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L14.9 3h-4l-.4 2.5a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1c.5.4 1.1.7 1.7 1l.4 2.5h4l.4-2.5c.6-.3 1.2-.6 1.7-1l2.4 1 2-3.4-2.2-1.6ZM12.9 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/></svg>',
};

function shortcutRow() {
  return `<div class="shortcuts">
    ${shortcut(ICONS.import, 'Import<br>files', 'pick-files')}
    ${shortcut(ICONS.folder, 'Import<br>folder', 'pick-folder')}
    ${shortcut(ICONS.shuffle, 'Shuffle<br>all', 'shuffle-all')}
    ${shortcut(ICONS.search, 'Search', 'focus-search')}
    ${shortcut(ICONS.settings, 'About', 'about')}
  </div>`;
}

function emptyLibraryHtml() {
  return `<div class="empty">
    <h2>Your library is empty</h2>
    <p>Add audio from this device — the app's player and screens are all here, and nothing is uploaded.</p>
    <button class="primary-btn" type="button" data-action="pick-files">Import files</button>
    <button class="ghost-btn" type="button" data-action="pick-folder">Import a folder</button>
  </div>`;
}

function homeView() {
  if (!state.tracks.length) {
    return `${shortcutRow()}${emptyLibraryHtml()}`;
  }

  const chips = [
    ['auto', 'Auto'],
    ['recent', 'Recently added'],
    ['favourites', 'Favourites'],
    ['alpha', 'A–Z'],
  ];

  let picks = [...state.tracks];
  if (state.chip === 'recent') picks.sort((a, b) => b.addedAt - a.addedAt);
  else if (state.chip === 'alpha') picks.sort((a, b) => a.title.localeCompare(b.title));
  else if (state.chip === 'favourites') picks = picks.filter(track => state.favourites.has(track.id));
  else picks.sort((a, b) => hueFor(a.id) - hueFor(b.id));

  const quick = picks.slice(0, 6);
  const discover = [...state.tracks]
    .filter(track => !quick.includes(track))
    .sort((a, b) => hueFor(b.title) - hueFor(a.title))
    .slice(0, 5);

  state.visibleIds = quick.map(track => track.id);

  return `
    ${shortcutRow()}
    <div class="chips">
      ${chips.map(([value, label]) => `<button class="chip${state.chip === value ? ' is-active' : ''}" type="button" data-chip="${value}">${label}</button>`).join('')}
    </div>
    <section class="section">
      <div class="section-head"><h2>Quick picks</h2></div>
      ${quick.length ? rowsHtml(quick) : '<div class="empty"><p>No favourites yet — tap the heart in the player.</p></div>'}
    </section>
    ${discover.length ? `<section class="section">
      <div class="section-head"><h2>Discover something new</h2></div>
      ${rowsHtml(discover)}
    </section>` : ''}
  `;
}

function songsView() {
  const list = activeFilter();
  state.visibleIds = list.map(track => track.id);
  const heading = state.folder ? state.folder : state.album ? state.album : state.artist ? state.artist : 'Songs';
  const back = state.folder || state.album || state.artist
    ? '<button class="ghost-btn" type="button" data-action="clear-filter">All songs</button>'
    : '';
  return `
    <div class="section-head"><h2>${escapeHtml(heading)}</h2>${back}</div>
    ${list.length ? rowsHtml(list) : `<div class="empty"><p>No tracks match${state.query ? ` “${escapeHtml(state.query)}”` : ''}.</p></div>`}
  `;
}

function foldersView() {
  const groups = new Map();
  for (const track of state.tracks) {
    const key = track.folder || 'Imported';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(track);
  }
  state.visibleIds = state.tracks.map(track => track.id);
  if (!groups.size) return `<h1 class="view-head">Folders</h1>${emptyLibraryHtml()}`;
  return `<h1 class="view-head">Folders</h1>
    <div class="grid">
      ${[...groups.entries()]
        .map(
          ([name, tracks]) => `<button class="card" type="button" data-folder="${escapeHtml(name)}">
            <span class="card-art" style="background:hsl(${hueFor(name)} 34% 28%)">${escapeHtml(name.charAt(0).toUpperCase())}</span>
            <span class="card-name">${escapeHtml(name)}</span>
            <span class="card-sub">${tracks.length} track${tracks.length === 1 ? '' : 's'}</span>
          </button>`,
        )
        .join('')}
    </div>`;
}

function libraryView() {
  const tabs = [
    ['albums', 'Albums'],
    ['artists', 'Artists'],
    ['playlists', 'Playlists'],
  ];
  let body = '';

  if (!state.tracks.length) {
    body = emptyLibraryHtml();
  } else if (state.libraryTab === 'albums') {
    const albums = new Map();
    for (const track of state.tracks) {
      const key = track.album || 'Imported';
      if (!albums.has(key)) albums.set(key, []);
      albums.get(key).push(track);
    }
    body = `<div class="grid">${[...albums.entries()]
      .map(
        ([name, tracks]) => `<button class="card" type="button" data-album="${escapeHtml(name)}">
          <span class="card-art" style="background:hsl(${hueFor(name)} 38% 30%)">${escapeHtml(name.charAt(0).toUpperCase())}</span>
          <span class="card-name">${escapeHtml(name)}</span>
          <span class="card-sub">${tracks.length} track${tracks.length === 1 ? '' : 's'}</span>
        </button>`,
      )
      .join('')}</div>`;
  } else if (state.libraryTab === 'artists') {
    const artists = new Map();
    for (const track of state.tracks) {
      const key = track.artist || 'Unknown artist';
      if (!artists.has(key)) artists.set(key, []);
      artists.get(key).push(track);
    }
    body = `<div class="grid">${[...artists.entries()]
      .map(
        ([name, tracks]) => `<button class="card" type="button" data-artist="${escapeHtml(name)}">
          <span class="card-art" style="background:hsl(${hueFor(name)} 36% 32%);border-radius:999px">${escapeHtml(name.charAt(0).toUpperCase())}</span>
          <span class="card-name">${escapeHtml(name)}</span>
          <span class="card-sub">${tracks.length} track${tracks.length === 1 ? '' : 's'}</span>
        </button>`,
      )
      .join('')}</div>`;
  } else {
    const liked = state.tracks.filter(track => state.favourites.has(track.id));
    body = `<div class="grid">
      <button class="card" type="button" data-liked="1">
        <span class="card-art" style="background:linear-gradient(160deg,#3a3350,#241f31);color:#cfc3ff">♥</span>
        <span class="card-name">Liked songs</span>
        <span class="card-sub">${liked.length} track${liked.length === 1 ? '' : 's'}</span>
      </button>
    </div>`;
  }

  return `<h1 class="view-head">Library</h1>
    <div class="chips">
      ${tabs.map(([value, label]) => `<button class="chip${state.libraryTab === value ? ' is-active' : ''}" type="button" data-lib-tab="${value}">${label}</button>`).join('')}
    </div>
    ${body}`;
}

function render() {
  els.nav.forEach(button => button.classList.toggle('is-active', button.dataset.view === state.view));
  if (state.view === 'home') els.view.innerHTML = homeView();
  else if (state.view === 'songs') els.view.innerHTML = songsView();
  else if (state.view === 'folders') els.view.innerHTML = foldersView();
  else els.view.innerHTML = libraryView();
  updatePlayerUi();
}

/* ------------------------------------------------------------------ playback */

function setAccent(track) {
  // The app takes its accent from the artwork; local files have none, so keep
  // the family the app uses (violet through pink) instead of any random hue.
  const hue = 250 + (hueFor(track.album || track.title) % 90);
  document.documentElement.style.setProperty('--accent', `hsl(${hue} 68% 82%)`);
  document.documentElement.style.setProperty('--on-primary', `hsl(${hue} 45% 16%)`);
}

function updatePlayerUi() {
  const track = state.index >= 0 ? state.byId.get(state.queue[state.index]) : null;
  const hasTrack = Boolean(track);

  els.mini.hidden = !hasTrack;
  els.player.hidden = els.player.dataset.open !== '1';
  els.about.hidden = els.about.dataset.open !== '1';

  const playPath = state.playing ? ICON_PAUSE : ICON_PLAY;
  els.playBtn.innerHTML = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${playPath}</svg>`;
  els.playBtn.setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
  els.miniToggle.innerHTML = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${playPath}</svg>`;

  els.shuffleBtn.setAttribute('aria-pressed', String(state.shuffle));
  els.repeatBtn.setAttribute('aria-pressed', String(state.repeat !== 'off'));
  els.repeatBtn.setAttribute('aria-label', `Repeat: ${state.repeat}`);

  if (!track) {
    els.miniTitle.textContent = 'Nothing playing';
    els.miniArtist.textContent = '';
    els.playerTitle.textContent = 'Nothing playing';
    els.playerArtist.textContent = '';
    els.favBtn.setAttribute('aria-pressed', 'false');
    return;
  }

  setAccent(track);

  els.miniArt.textContent = initialOf(track);
  els.miniArt.style.cssText = artworkStyle(track);
  els.miniTitle.textContent = track.title;
  els.miniArtist.textContent = trackSubtitle(track);

  els.playerArt.textContent = initialOf(track);
  els.playerArt.style.cssText = artworkStyle(track);
  els.playerTitle.textContent = track.title;
  els.playerArtist.textContent = trackSubtitle(track);
  els.playerNote.textContent = `Playing from this device · ${track.fileName}`;
  els.favBtn.setAttribute('aria-pressed', String(state.favourites.has(track.id)));
  updateProgress();
}

function updateProgress() {
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const position = audio.currentTime || 0;
  const ratio = duration ? Math.min(1, position / duration) : 0;
  els.seekPlayed.style.width = `${ratio * 100}%`;
  els.seekKnob.style.left = `${ratio * 100}%`;
  els.timeNow.textContent = formatTime(position);
  els.timeTotal.textContent = formatTime(duration);
}

function startTrack(id, queue) {
  const track = state.byId.get(id);
  if (!track) return;

  state.queue = queue && queue.length ? queue : [id];
  state.index = Math.max(0, state.queue.indexOf(id));

  if (currentUrl) URL.revokeObjectURL(currentUrl);
  currentUrl = URL.createObjectURL(track.blob);
  audio.src = currentUrl;

  audio
    .play()
    .then(() => {
      state.playing = true;
      updatePlayerUi();
    })
    .catch(error => {
      state.playing = false;
      updatePlayerUi();
      toast(`Playback failed: ${error?.message || 'the browser blocked audio'}`);
    });

  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist,
      album: track.album,
    });
  }

  updatePlayerUi();
  if (state.view !== 'home' || state.query) render();
}

function togglePlayback() {
  if (state.index < 0) {
    const first = state.visibleIds[0] || state.tracks[0]?.id;
    if (first) startTrack(first, state.visibleIds);
    return;
  }
  if (audio.paused) {
    audio
      .play()
      .then(() => {
        state.playing = true;
        updatePlayerUi();
      })
      .catch(error => {
        toast(`Playback failed: ${error?.message || 'the browser blocked audio'}`);
      });
  } else {
    audio.pause();
    state.playing = false;
    updatePlayerUi();
  }
}

function step(delta) {
  if (!state.queue.length) return;
  if (state.shuffle && delta > 0) {
    const pool = state.queue.filter(id => id !== state.queue[state.index]);
    const nextId = (pool.length ? pool : state.queue)[Math.floor(Math.random() * (pool.length || state.queue.length))];
    startTrack(nextId, state.queue);
    return;
  }
  let next = state.index + delta;
  if (next >= state.queue.length) next = state.repeat === 'all' ? 0 : -1;
  if (next < 0) {
    if (state.repeat === 'all') next = state.queue.length - 1;
    else {
      audio.pause();
      audio.currentTime = 0;
      state.playing = false;
      updatePlayerUi();
      return;
    }
  }
  startTrack(state.queue[next], state.queue);
}

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('durationchange', updateProgress);
audio.addEventListener('play', () => {
  state.playing = true;
  updatePlayerUi();
});
audio.addEventListener('pause', () => {
  state.playing = false;
  updatePlayerUi();
});
audio.addEventListener('ended', () => {
  if (state.repeat === 'one') {
    audio.currentTime = 0;
    audio.play().catch(error => toast(`Playback failed: ${error?.message || 'unknown error'}`));
    return;
  }
  step(1);
});
audio.addEventListener('error', () => {
  const code = audio.error?.code;
  const messages = {
    1: 'loading was aborted',
    2: 'a network error interrupted the file',
    3: 'the file could not be decoded',
    4: 'this browser cannot play that format',
  };
  toast(`Playback failed: ${messages[code] || 'unknown media error'}.`);
});

if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => togglePlayback());
  navigator.mediaSession.setActionHandler('pause', () => togglePlayback());
  navigator.mediaSession.setActionHandler('previoustrack', () => step(-1));
  navigator.mediaSession.setActionHandler('nexttrack', () => step(1));
  navigator.mediaSession.setActionHandler('seekto', details => {
    if (typeof details.seekTime === 'number') audio.currentTime = details.seekTime;
  });
}

/* ------------------------------------------------------------------ events */

document.addEventListener('click', event => {
  const actionEl = event.target.closest('[data-action]');
  if (actionEl) {
    const action = actionEl.dataset.action;
    if (action === 'toggle') {
      event.stopPropagation();
      togglePlayback();
      return;
    }
    if (action === 'prev') {
      event.stopPropagation();
      step(-1);
      return;
    }
    if (action === 'next') {
      event.stopPropagation();
      step(1);
      return;
    }
    if (action === 'pick-files') els.fileInput.click();
    if (action === 'pick-folder') els.dirInput.click();
    if (action === 'shuffle-all') playShuffle();
    if (action === 'focus-search') els.search.focus();
    if (action === 'about') openSheet(els.about);
    if (action === 'close-about') closeSheet(els.about);
    if (action === 'close-player') closeSheet(els.player);
    if (action === 'favourite') toggleFavourite();
    if (action === 'shuffle') {
      state.shuffle = !state.shuffle;
      savePrefs();
      render();
    }
    if (action === 'repeat') {
      state.repeat = state.repeat === 'off' ? 'all' : state.repeat === 'all' ? 'one' : 'off';
      savePrefs();
      render();
    }
    if (action === 'queue') toast('Playback order lives in the transport row below.');
    if (action === 'clear-filter') {
      state.folder = null;
      state.album = null;
      state.artist = null;
      state.query = '';
      els.search.value = '';
      render();
    }
    return;
  }

  const playEl = event.target.closest('[data-play]');
  if (playEl) {
    startTrack(playEl.dataset.play, state.visibleIds.length ? state.visibleIds : [playEl.dataset.play]);
    return;
  }

  const chipEl = event.target.closest('[data-chip]');
  if (chipEl) {
    state.chip = chipEl.dataset.chip;
    render();
    return;
  }

  const libEl = event.target.closest('[data-lib-tab]');
  if (libEl) {
    state.libraryTab = libEl.dataset.libTab;
    render();
    return;
  }

  const folderEl = event.target.closest('[data-folder]');
  if (folderEl) {
    state.folder = folderEl.dataset.folder;
    state.album = null;
    state.artist = null;
    state.view = 'songs';
    render();
    return;
  }

  const albumEl = event.target.closest('[data-album]');
  if (albumEl) {
    state.album = albumEl.dataset.album;
    state.folder = null;
    state.artist = null;
    state.view = 'songs';
    render();
    return;
  }

  const artistEl = event.target.closest('[data-artist]');
  if (artistEl) {
    state.artist = artistEl.dataset.artist;
    state.album = null;
    state.folder = null;
    state.view = 'songs';
    render();
    return;
  }

  if (event.target.closest('[data-liked]')) {
    state.libraryTab = 'playlists';
    state.view = 'songs';
    state.query = '';
    state.folder = null;
    state.album = null;
    state.artist = null;
    const liked = state.tracks.filter(track => state.favourites.has(track.id));
    state.visibleIds = liked.map(track => track.id);
    els.view.innerHTML = `<div class="section-head"><h2>Liked songs</h2></div>${
      liked.length ? rowsHtml(liked) : '<div class="empty"><p>Tap the heart in the player to keep a song here.</p></div>'
    }`;
    return;
  }

  if (event.target.closest('#mini') && !event.target.closest('[data-action]')) {
    openSheet(els.player);
  }
});

els.nav.forEach(button => {
  button.addEventListener('click', () => {
    state.view = button.dataset.view;
    state.folder = null;
    state.album = null;
    state.artist = null;
    render();
    window.scrollTo({ top: 0 });
  });
});

els.search.addEventListener('input', () => {
  state.query = els.search.value;
  if (state.query && state.view !== 'songs') {
    state.view = 'songs';
    state.folder = null;
    state.album = null;
    state.artist = null;
  }
  render();
});

els.fileInput.addEventListener('change', async () => {
  const files = els.fileInput.files;
  if (files?.length) await importFiles(files);
  els.fileInput.value = '';
});

els.dirInput.addEventListener('change', async () => {
  const files = els.dirInput.files;
  if (files?.length) await importFiles(files);
  els.dirInput.value = '';
});

const seekTo = event => {
  const rect = els.seek.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = ratio * audio.duration;
    updateProgress();
  }
};

let seeking = false;
els.seek.addEventListener('pointerdown', event => {
  seeking = true;
  els.seek.setPointerCapture(event.pointerId);
  seekTo(event);
});
els.seek.addEventListener('pointermove', event => {
  if (seeking) seekTo(event);
});
els.seek.addEventListener('pointerup', () => {
  seeking = false;
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (els.player.dataset.open === '1') closeSheet(els.player);
    if (els.about.dataset.open === '1') closeSheet(els.about);
  }
  if (event.key === ' ' && event.target === document.body) {
    event.preventDefault();
    togglePlayback();
  }
});

function openSheet(sheet) {
  sheet.dataset.open = '1';
  sheet.hidden = false;
  document.body.classList.add('is-locked');
  updatePlayerUi();
}

function closeSheet(sheet) {
  sheet.dataset.open = '0';
  sheet.hidden = true;
  document.body.classList.remove('is-locked');
  updatePlayerUi();
}

function toggleFavourite() {
  if (state.index < 0) return;
  const id = state.queue[state.index];
  if (state.favourites.has(id)) state.favourites.delete(id);
  else state.favourites.add(id);
  saveFavourites();
  updatePlayerUi();
  toast(state.favourites.has(id) ? 'Added to Liked songs.' : 'Removed from Liked songs.');
}

function playShuffle() {
  if (!state.tracks.length) {
    toast('Import some audio first.');
    return;
  }
  const ids = state.tracks.map(track => track.id).sort(() => Math.random() - 0.5);
  state.shuffle = true;
  savePrefs();
  startTrack(ids[0], ids);
}

els.about.dataset.open = '0';
els.player.dataset.open = '0';

await reloadLibrary();
render();
