// ─── Shared App Utilities ────────────────────────────────────────────────────

// Navigation
const NAV_ITEMS = [
  { id: 'index',       label: 'Search',      icon: svgSearch(),      href: 'index.html' },
  { id: 'feed',        label: 'Feed',        icon: svgFeed(),        href: 'feed.html' },
  { id: 'collections', label: 'Collections', icon: svgCollections(), href: 'collections.html' },
  { id: 'profile',     label: 'Profile',     icon: svgProfile(),     href: 'profile.html' }
];

function svgSearch() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
}
function svgFeed() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
}
function svgCollections() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
}
function svgProfile() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
}

function initNav() {
  const container = document.getElementById('nav-container');
  if (!container) return;

  const page = location.pathname.split('/').pop() || 'index.html';

  container.innerHTML = `
    <nav class="nav">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo">
          <div class="nav-logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
            </svg>
          </div>
          <span class="nav-logo-text">Soundscout</span>
        </a>
        <div class="nav-links">
          ${NAV_ITEMS.map(item => {
            const href = item.href;
            const isActive = page === href || (page === '' && href === 'index.html');
            return `<a href="${href}" class="nav-link ${isActive ? 'active' : ''}">
              <span class="nav-link-icon">${item.icon}</span>
              <span class="nav-link-label">${item.label}</span>
            </a>`;
          }).join('')}
        </div>
        <div class="nav-right">
          <div class="nav-avatar" title="Alex Rivera" style="background:${USER_PROFILE.avatarGradient}">
            ${USER_PROFILE.initials}
          </div>
        </div>
      </div>
    </nav>`;
}

// ─── Data Helpers ────────────────────────────────────────────────────────────

function getSong(id) { return SONGS.find(s => s.id === id); }
function getArtist(id) { return ARTISTS.find(a => a.id === id); }

// ─── Card Renderers ──────────────────────────────────────────────────────────

function renderSongCard(song) {
  const badges = song.sources.map(s =>
    `<span class="source-badge ${SOURCE_CLASS[s] || ''}">${s}</span>`
  ).join('');

  return `
    <div class="song-card" data-id="${song.id}">
      <div class="song-cover" style="background:${song.coverGradient}">
        <span class="song-cover-icon">♪</span>
        <button class="song-play-btn" aria-label="Play ${song.title}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
        </button>
      </div>
      <div class="song-info">
        <div class="song-title">${song.title}</div>
        <a href="artist.html?id=${song.artistId}" class="song-artist">${song.artist}</a>
        <div class="song-meta">
          <span class="song-album">${song.album}</span>
          <span class="song-duration">${song.duration}</span>
        </div>
        <div class="song-sources">${badges}</div>
        <button class="song-save-btn ${song.saved ? 'saved' : ''}" data-id="${song.id}" aria-label="Save song">
          ${song.saved ? heartFilled() : heartEmpty()}
        </button>
      </div>
    </div>`;
}

function heartFilled() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="#e87f9e" stroke="#e87f9e" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}

function heartEmpty() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}

function renderTrackItem(song, index) {
  return `
    <div class="track-item" data-id="${song.id}">
      <span class="track-num">${index + 1}</span>
      <span class="track-play-icon" style="display:none">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
      </span>
      <div class="track-cover" style="background:${song.coverGradient}; border-radius:6px;"></div>
      <div class="track-info">
        <div class="track-title">${song.title}</div>
        <div class="track-album">${song.album} · ${song.year}</div>
      </div>
      <span class="track-duration">${song.duration}</span>
    </div>`;
}

function renderArtistCardSm(artist) {
  return `
    <a href="artist.html?id=${artist.id}" class="artist-card-sm">
      <div class="artist-avatar" style="background:${artist.avatarBg}">${artist.initials}</div>
      <div class="artist-card-sm-name">${artist.name}</div>
      <div class="artist-card-sm-genre">${artist.genre}</div>
    </a>`;
}

function renderCollectionCard(col) {
  const cells = col.coverGradients.map(g =>
    `<div class="collection-cover-cell" style="background:${g}"></div>`
  ).join('');

  return `
    <div class="collection-card" data-id="${col.id}">
      <div class="collection-cover-grid">${cells}</div>
      <div class="collection-info">
        <div class="collection-name">${col.name}</div>
        <div class="collection-desc">${col.description}</div>
        <div class="collection-meta">
          <span>${col.trackCount} songs</span>
          <span>·</span>
          <span>${col.duration}</span>
          <span>·</span>
          <span>Updated ${col.lastUpdated}</span>
        </div>
      </div>
    </div>`;
}

function renderFeedItem(item) {
  const song = getSong(item.songId);
  if (!song) return '';
  const color = REASON_COLOR[item.reasonType] || '#8A99AA';
  const badgeClass = {
    saved: 'badge-new', trending: 'badge-trending', liked: 'badge-new',
    new: 'badge-new', genre: 'badge-editorial', editorial: 'badge-editorial',
    artist: 'badge-new'
  }[item.reasonType] || 'badge-new';

  const sources = song.sources.slice(0, 2).map(s =>
    `<span class="source-badge ${SOURCE_CLASS[s] || ''}">${s}</span>`
  ).join('');

  return `
    <div class="feed-item" data-id="${song.id}">
      <div class="feed-item-cover" style="background:${song.coverGradient}">
        <span style="font-size:20px;opacity:0.2;position:relative;z-index:1">♪</span>
      </div>
      <div class="feed-item-body">
        <div class="feed-reason">
          <span class="feed-reason-dot" style="background:${color}"></span>
          ${item.reason}
        </div>
        <div class="feed-item-title">${song.title}</div>
        <a href="artist.html?id=${song.artistId}" class="feed-item-artist">${song.artist}</a>
        <div class="feed-item-meta">
          <span>${song.album}</span>
          <span>${song.duration}</span>
          <span>${sources}</span>
        </div>
      </div>
      <div class="feed-item-actions">
        <span class="badge ${badgeClass}">${item.badge}</span>
        <button class="icon-btn ${song.saved ? 'saved' : ''}" data-id="${song.id}" title="${song.saved ? 'Saved' : 'Save'}">
          ${song.saved ? heartFilled() : heartEmpty()}
        </button>
      </div>
    </div>`;
}

// ─── Save Toggle ─────────────────────────────────────────────────────────────

function initSaveButtons() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.song-save-btn, .icon-btn[data-id]');
    if (!btn) return;
    const songId = btn.dataset.id;
    const song = getSong(songId);
    if (!song) return;
    song.saved = !song.saved;
    // Update all matching save buttons on the page
    document.querySelectorAll(`[data-id="${songId}"]`).forEach(el => {
      if (el.classList.contains('song-save-btn') || (el.classList.contains('icon-btn') && el.dataset.id)) {
        el.classList.toggle('saved', song.saved);
        el.innerHTML = song.saved ? heartFilled() : heartEmpty();
      }
    });
  });
}

// ─── Play Button Ripple ───────────────────────────────────────────────────────

function initPlayButtons() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.song-play-btn');
    if (!btn) return;
    btn.style.transform = 'scale(0.9)';
    setTimeout(() => btn.style.transform = '', 150);
  });
}

// ─── Init ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initSaveButtons();
  initPlayButtons();
});
