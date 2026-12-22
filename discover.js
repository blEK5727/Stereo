// Stereo — Discover tab (Figma "Discovery": "02 · Discover — revised" + "Discover / Search results")
// Shares app.js globals: $, $$, esc, toast, posts, threads, people, c, countThread, openSheet, hideSheet, closeScreen.

/* ---------- data ---------- */
const A = 'assets/discover/';
const spotify = (q) => 'https://open.spotify.com/search/' + encodeURIComponent(q);

// gradient stops per trending card, from the Figma fills (glow top-right + glow bottom-left over #0E0B0C)
const glow = (hi, mid, low, rgb) =>
  `radial-gradient(113.76px 45px at 252.8px 0, rgba(${rgb},.22) 0%, rgba(${rgb},0) 70%),` +
  `radial-gradient(221.2px 87.5px at 63.2px 120px, ${hi} 0%, ${mid} 26%, ${low} 50%, rgba(${rgb},0) 76%), #0E0B0C`;
const trending = [
  { rank: '01', count: '1.2k', song: 'PINK + WHITE', artist: 'Frank Ocean', bg: glow('rgb(189,60,69)', 'rgba(154,30,38,.82)', 'rgba(98,22,28,.5)', '154,30,38'), rec: 'rotated', hole: false },
  { rank: '02', count: '1k', song: 'BIRDS OF A FEATHER', artist: 'BILLIE EILISH', bg: glow('rgb(89,131,201)', 'rgba(44,91,168,.82)', 'rgba(32,59,106,.5)', '44,91,168'), rec: 'rotated', hole: true },
  { rank: '03', count: '742', song: 'GOOD DAYS', artist: 'SZA', bg: glow('rgb(47,123,91)', 'rgba(20,82,58,.82)', 'rgba(18,54,40,.5)', '20,82,58'), rec: 'flat', hole: true },
];

// public prompt responses — ids are prefixed so they never collide with friends' feed posts
const discoverPosts = [
  { id: 'd-nora', name: 'Nora Park', initial: 'N', color: '#D99562', time: '2h', prompt: 'What’s the best song of the century?', song: 'Pink + White', artist: 'Frank Ocean',
    body: 'Frank Ocean captures that feeling of a perfect moment passing before you realize it. I never skip this one.',
    url: spotify('Frank Ocean PINK + WHITE') },
  { id: 'd-sam', name: 'Sam Rivera', initial: 'S', color: '#7C8270', time: '4h', prompt: 'A song that sounds like 2 a.m.', song: 'Good Days', artist: 'SZA',
    body: 'It feels like the quiet after a long night, when you finally have a second to breathe and let everything go.',
    url: spotify('SZA GOOD DAYS') },
  { id: 'd-imani', name: 'Imani Brooks', initial: 'I', color: '#867087', time: '5h', prompt: 'A song you’ll never get tired of.', song: 'Birds of a Feather', artist: 'Billie Eilish',
    body: 'The kind of song you put on for a drive and sing with the windows down. It always makes me feel lighter.',
    url: spotify('Billie Eilish BIRDS OF A FEATHER') },
  { id: 'd-alex', name: 'Alex Chen', initial: 'A', color: '#6B8798', time: '7h', prompt: 'A song you wish you heard for the first time again.', song: 'Nights', artist: 'Frank Ocean',
    body: 'That switch in the middle never gets old. Two different moods in one track, and somehow they fit perfectly.',
    url: spotify('Frank Ocean NIGHTS') },
];
discoverPosts.forEach((p) => Object.assign(p, { summary: '', likes: 12, liked: true, shares: 3 }));
// three comments each, matching the "3" on every card
threads['d-nora'] = [c('jules', '1h', 'the way it just floats', 3), c('riley', '48m', 'Blonde front to back, every time', 2), c('dev', '20m', 'that Beyoncé part though', 1)];
threads['d-sam'] = [c('maya', '3h', '2 a.m. is exactly right', 4), c('ari', '2h', 'the outro is a whole mood', 2), c('priya', '1h', 'saving this for my night drives', 1)];
threads['d-imani'] = [c('jordan', '4h', 'windows down is the only way', 5), c('nora', '3h', 'my roommate plays this daily lol', 2), c('eli', '2h', 'agree, it never gets old', 1)];
threads['d-alex'] = [c('sam', '6h', 'the beat switch!!', 6), c('maya', '5h', 'first listen was unreal', 3), c('jules', '3h', 'two songs for the price of one', 2)];
discoverPosts.forEach((p) => { p.comments = countThread(p.id); });

// the feed's like / comment / share handlers look posts up through findPost — teach it Discover's
const findFeedPost = findPost;
findPost = (id) => findFeedPost(id) || discoverPosts.find((p) => p.id === id);

const moods = [{ label: 'All', w: 62 }, { label: 'Late night', w: 88 }, { label: 'In my feels', w: 96 }, { label: 'On repeat', w: 90 }];

const albums = [
  { title: 'Blonde', artist: 'Frank Ocean', by: 'Maya', art: `
      <img class="cover-img" src="${A}blonde-artwork.png" alt="">
      <img src="${A}blonde-olive-label.svg" width="100" height="100" alt="" style="left:94px;top:13px">
      <img src="${A}blonde-pressing-ring.svg" width="62" height="62" alt="" style="left:115px;top:34px">
      <img src="${A}blonde-spindle-hole.svg" width="8" height="8" alt="" style="left:142px;top:61px">
      <span class="a-big" style="left:13px;top:28px;color:#F3F0DA">blond</span>
      <span class="a-small" style="left:15px;top:66px;color:#F3F0DA">FRANK OCEAN</span>` },
  { title: 'Low', artist: 'David Bowie', by: 'Jules', art: `
      <img class="cover-img" src="${A}low-artwork.png" alt="">
      <span style="inset:0;background:#BD5335"></span>
      <span style="left:107px;top:0;width:64px;height:113px;background:#A83C29"></span>
      <img src="${A}low-record.svg" width="96" height="96" alt="" style="left:108px;top:17px">
      <img src="${A}low-label.svg" width="46" height="46" alt="" style="left:134px;top:43px">
      <span class="a-big" style="left:13px;top:27px;font-size:32px;line-height:38px;color:#FFF1D5">LOW</span>
      <span class="a-small" style="left:15px;top:69px;color:#FFF1D5">DAVID BOWIE</span>` },
];

// search catalogue: artists, songs and prompt responses (tile colours from the Figma result rows)
const catalog = {
  artists: [
    { title: 'Billie Eilish', sub: 'Artist', tile: '#4B2224' },
    { title: 'Frank Ocean', sub: 'Artist', tile: '#526853' },
    { title: 'SZA', sub: 'Artist', tile: '#2F5B45' },
    { title: 'David Bowie', sub: 'Artist', tile: '#A8573C' },
    { title: 'Phoebe Bridgers', sub: 'Artist', tile: '#54739E' },
  ],
  songs: [
    { title: 'Pink + White', sub: 'Frank Ocean · Blonde', tile: '#526853' },
    { title: 'Nights', sub: 'Frank Ocean · Blonde', tile: '#526853' },
    { title: 'Self Control', sub: 'Frank Ocean · Blonde', tile: '#526853' },
    { title: 'Birds of a Feather', sub: 'Billie Eilish · HIT ME HARD AND SOFT', tile: '#4B2224' },
    { title: 'Good Days', sub: 'SZA · SOS', tile: '#2F5B45' },
    { title: 'Sound and Vision', sub: 'David Bowie · Low', tile: '#A8573C' },
    { title: 'Motion Sickness', sub: 'Phoebe Bridgers · Stranger in the Alps', tile: '#54739E' },
  ],
  prompts: [
    { prompt: 'Songs for a late-night drive', title: 'Sound and Vision', sub: 'David Bowie · Low', tile: '#A8573C' },
    { prompt: 'A song that sounds like 2 a.m.', title: 'Good Days', sub: 'SZA · SOS', tile: '#2F5B45' },
    { prompt: 'What’s the best song of the century?', title: 'Pink + White', sub: 'Frank Ocean · Blonde', tile: '#526853' },
    { prompt: 'A song you’ll never get tired of.', title: 'Birds of a Feather', sub: 'Billie Eilish · HIT ME HARD AND SOFT', tile: '#4B2224' },
    { prompt: 'A song you wish you heard for the first time again.', title: 'Nights', sub: 'Frank Ocean · Blonde', tile: '#526853' },
  ],
};

/* ---------- rendering ---------- */
function trendHTML(t) {
  const rec = t.rec === 'flat'
    ? `<span class="rec flat"><img src="${A}vinyl-good-days.png" width="122.1" height="122.1" alt=""></span>`
    : `<span class="rec"><img src="${A}vinyl.png" width="121" height="121" alt=""></span>`;
  const label = `<img class="dot label" src="${A}vinyl-label.svg" width="30" height="30" alt="">`;
  const hole = t.hole ? `<img class="dot hole" src="${A}vinyl-hole.svg" width="4" height="4" alt="">` : '';
  return `<article class="dc-trend" aria-label="${esc(t.song)} by ${esc(t.artist)}">
    <span class="bg" style="background:${t.bg}"></span><span class="grain"></span>
    <p class="rank">${t.rank}  ·  ${t.count} responses</p>
    <p class="ttl">${esc(t.song)}</p>
    <p class="art">${esc(t.artist)}</p>
    ${t.rec === 'flat' ? rec + hole : label + hole + rec}
  </article>`;
}
function cardHTML(p) {
  return `<article class="dc-card post" data-id="${p.id}">
    <div class="post-head">
      <span class="avatar initial" style="background:${p.color}">${p.initial}</span>
      <span class="name">${esc(p.name)}</span><span class="time">${p.time}</span>
    </div>
    <p class="dc-q">${esc(p.prompt)}</p>
    <p class="dc-song">${esc(p.song.toUpperCase())}</p>
    <p class="dc-body">${esc(p.body)}</p>
    <div class="post-foot">
      <div class="reacts">
        <button class="react press ${p.liked ? 'liked' : ''}" data-act="like" aria-label="Like"><svg class="ph ic-liked"><use href="#p-heart"/></svg><svg class="ph ic-unliked"><use href="#p-heart-o"/></svg><span>${p.likes}</span></button>
        <button class="react press" data-act="comment" aria-label="Comments"><svg class="ph"><use href="#p-chat"/></svg><span>${p.comments}</span></button>
        <button class="react press share-react${p.shared ? ' shared' : ''}" data-act="share" aria-label="Share"><svg class="ph ic-unshared"><use href="#p-plane"/></svg><svg class="ph ic-shared"><use href="#p-plane-fill"/></svg><span>${p.shares}</span></button>
      </div>
      <a class="listen press" href="${p.url}" target="_blank" rel="noopener" aria-label="Listen to ${esc(p.song)} on Spotify"><span class="sp"><img src="${A}spotify.png" alt=""></span><svg class="ph"><use href="#p-arrow"/></svg></a>
    </div>
  </article>`;
}
const chipHTML = (m, i) => `<button class="dc-chip press" role="radio" aria-checked="${i === 0}" style="width:${m.w}px" data-mood="${esc(m.label)}">${esc(m.label)}</button>`;
const albumHTML = (a) => `<button class="dc-album press" data-album="${esc(a.title)}" aria-label="${esc(a.title)} by ${esc(a.artist)}, shared by ${a.by}">
    <span class="sleeve">${a.art}</span>
    <span class="a-title">${esc(a.title)}</span><span class="a-artist">${esc(a.artist)}</span><span class="a-by">Shared by ${a.by}</span>
  </button>`;

$('#dcCarousel').innerHTML = trending.map(trendHTML).join('');
$('#dcCards').innerHTML = discoverPosts.map(cardHTML).join('');
$('#dcChips').innerHTML = moods.map(chipHTML).join('');
$('#dcAlbums').innerHTML = albums.map(albumHTML).join('');

/* ---------- search ---------- */
const dc = $('#discover');
const dcInput = $('#dcInput');
const PH_BROWSE = 'Search albums, artists or genres';
const PH_SEARCH = 'Search artists, songs, or prompts';

const rowHTML = (r, q, kind) => `<button class="dc-row press ${kind}" data-open="${esc(r.title)}">
    <span class="tile" style="background:${r.tile}"><img src="${A}record-label.svg" width="19" height="19" alt=""></span>
    <span class="r-t">${hl(r.title, q)}</span><span class="r-s">${hl(r.sub, q)}</span><span class="r-c" aria-hidden="true">›</span>
  </button>`;
function renderResults() {
  const q = dcInput.value.trim().toLowerCase();
  $('#dcClear').hidden = !q;
  const has = (...xs) => xs.some((x) => x.toLowerCase().includes(q));
  // empty query: the Figma default — one top artist, one song, one prompt
  const artists = q ? catalog.artists.filter((r) => has(r.title)) : catalog.artists.slice(0, 1);
  const songs = q ? catalog.songs.filter((r) => has(r.title, r.sub)) : catalog.songs.slice(0, 1);
  const prompts = q ? catalog.prompts.filter((r) => has(r.prompt, r.title, r.sub)) : catalog.prompts.slice(0, 1);
  const group = (title, inner) => `<section class="dc-group"><h3 class="dc-rh">${title}</h3>${inner}</section>`;
  let html = '';
  if (artists.length) html += group('Artist results', `<div class="dc-rows">${artists.map((r) => rowHTML(r, q, 'artist')).join('')}</div>`);
  if (songs.length) html += group('Song results', `<div class="dc-rows">${songs.map((r) => rowHTML(r, q, 'song')).join('')}</div>`);
  // prompt responses are grouped under the prompt they answer
  prompts.forEach((r, i) => {
    html += `<section class="dc-group">${i === 0 ? '<h3 class="dc-rh">Prompt Responses</h3>' : ''}<p class="dc-rsub">“${hl(r.prompt, q)}”</p><div class="dc-rows">${rowHTML(r, q, 'song')}</div></section>`;
  });
  $('#dcResults').innerHTML = html || `<p class="dc-empty"><b>No results for “${esc(dcInput.value.trim())}”</b>Try an artist, a song or a prompt.</p>`;
}
function openSearch() {
  if (dc.classList.contains('searching')) return;
  dc.classList.add('searching');
  dcInput.placeholder = PH_SEARCH;
  renderResults();
  $('#dcResults').scrollTop = 0;
}
function closeSearch() {
  if (!dc.classList.contains('searching')) return;
  dc.classList.remove('searching');
  dcInput.value = ''; dcInput.blur();
  dcInput.placeholder = PH_BROWSE;
  $('#dcClear').hidden = true;
}
dcInput.addEventListener('focus', openSearch);
dcInput.addEventListener('input', renderResults);
dcInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') dcInput.blur(); });
$('#dcClear').addEventListener('click', (e) => { e.preventDefault(); dcInput.value = ''; renderResults(); dcInput.focus(); });
$('#dcBack').addEventListener('click', closeSearch);
$('#dcResults').addEventListener('click', (e) => {
  const r = e.target.closest('[data-open]'); if (r) toast(`Opening ${r.dataset.open}`);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !openSheet && dc.classList.contains('searching')) closeSearch();
});

/* ---------- browse interactions ---------- */
$('#dcChips').addEventListener('click', (e) => {
  const chip = e.target.closest('.dc-chip'); if (!chip) return;
  $$('.dc-chip', $('#dcChips')).forEach((x) => x.setAttribute('aria-checked', String(x === chip)));
});
$('#dcAlbums').addEventListener('click', (e) => {
  const a = e.target.closest('[data-album]'); if (a) toast(`Opening ${a.dataset.album}`);
});

// the trending carousel scrolls with touch / trackpad natively; add mouse drag so it works on a desktop preview too
(() => {
  const el = $('#dcCarousel');
  let x0 = 0, s0 = 0, down = false, moved = false;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft;
  });
  el.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 4) { moved = true; el.classList.add('dragging'); el.setPointerCapture(e.pointerId); }
    if (moved) el.scrollLeft = s0 - dx / ($('#phone').getBoundingClientRect().width / 402);
  });
  const end = () => {
    if (!down) return; down = false;
    if (!moved) return;
    el.classList.remove('dragging');
    // settle on the nearest card, as the snap would on touch
    const step = 326; el.scrollTo({ left: Math.round(el.scrollLeft / step) * step, behavior: 'smooth' });
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
})();

/* ---------- tabs: Feed and Discover live here; Rooms and Profile are bridged by integration.js ---------- */
function setTab(name) {
  $$('#tabbar .tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === name));
  if (name === 'discover') {
    if (openSheet) hideSheet();
    closeScreen(true);
    dc.classList.add('open'); dc.setAttribute('aria-hidden', 'false');
  } else if (name === 'feed') {
    closeSearch();
    dc.classList.remove('open'); dc.setAttribute('aria-hidden', 'true');
  }
}
$$('#tabbar [data-tab="feed"], #tabbar [data-tab="discover"]').forEach((t) => t.addEventListener('click', () => {
  // tapping Discover again while it's showing jumps back to the top, as tab bars do
  if (t.dataset.tab === 'discover' && dc.classList.contains('open')) {
    if (dc.classList.contains('searching')) closeSearch();
    else $('#dcScroll').scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  setTab(t.dataset.tab);
}));
window.stereoSetTab = setTab;
