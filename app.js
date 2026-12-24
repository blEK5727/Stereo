// Stereo — Friends Feed + Daily Prompt (working prototype)
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const PROMPT = 'What’s the best song of the century?';

const posts = [
  { id: 'maya', name: 'Maya Chen', photo: 'assets/maya.png', glow: 'glow-amber', time: '2h', song: 'Pink + White', artist: 'Frank Ocean',
    summary: 'is the best song of the century',
    body: 'It’s not particularly close. “Nights” gets the credit for the beat switch and “Ivy” gets the tears, but “Pink + White” is the one where everything lands at once.',
    likes: 12, liked: true, comments: 3, shares: 3 },
  { id: 'jordan', name: 'Jordan Lee', photo: 'assets/jordan.png', time: '3h', song: 'Redbone', artist: 'Childish Gambino',
    summary: 'is the best song of the century',
    body: 'Nothing else sounds like it. The bass is warm, the falsetto is unhinged, and somehow it still feels brand new every single time it comes on at night.',
    likes: 12, liked: true, comments: 3, shares: 3 },
  { id: 'harriet', name: 'Harriet Cole', glow: 'glow-red', time: '5h', song: 'Birds of a Feather', artist: 'Billie Eilish',
    summary: 'is the best song of the century',
    body: 'My mom, my roommate, and I all know every word. Simple on paper, impossible to skip, and somehow it never gets old.',
    likes: 12, liked: true, comments: 3, shares: 3 },
  { id: 'eli', name: 'Eli Park', glow: 'glow-blue', time: '6h', song: 'Self Control', artist: 'Frank Ocean',
    summary: 'is the best song of the century',
    body: 'Pink + White is great, but this one hurts better. Those layered vocals at the end feel like a memory you forgot you had.',
    likes: 12, liked: true, comments: 3, shares: 3 },
  { id: 'riley', name: 'Riley Tran', initial: 'R', glow: 'glow-green', time: '8h', song: 'Motion Sickness', artist: 'Phoebe Bridgers',
    summary: 'is the best song of the century',
    body: 'She turns a breakup into something you can scream along to. The guitar is bright, the lyrics are brutal, and the last chorus feels like walking out.',
    likes: 12, liked: true, comments: 3, shares: 3 },
];

const songs = [
  ['Pink + White', 'Frank Ocean'], ['Nights', 'Frank Ocean'], ['Ivy', 'Frank Ocean'], ['Self Control', 'Frank Ocean'],
  ['Good Days', 'SZA'], ['Birds of a Feather', 'Billie Eilish'], ['Redbone', 'Childish Gambino'], ['drop dead', 'Olivia Rodrigo'], ['Motion Sickness', 'Phoebe Bridgers'],
  ['Kill Bill', 'SZA'], ['Ribs', 'Lorde'], ['Bad Habit', 'Steve Lacy'], ['good 4 u', 'Olivia Rodrigo'], ['Thinkin Bout You', 'Frank Ocean'],
];


const state = { locked: true, myPost: null, pickedSong: null, sharing: null };

/* ---------- rendering ---------- */
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const avatarHTML = (p, cls = 'avatar') => p.photo
  ? `<span class="${cls} photo"><img src="${p.photo}" alt=""></span>`
  : `<span class="${cls} ${p.glow || ''}${p.color && p.initial ? ' initial' : ''}" ${p.color ? `style="background:${p.color}"` : ''}>${p.color && p.initial ? p.initial : ''}</span>`;
function postHTML(p, { interactive = true, card = false } = {}) {
  const ti = interactive ? '' : 'tabindex="-1"';
  return `
  <article class="post${card ? ' share-post' : ''}" data-id="${p.id}">
    <div class="post-head">
      ${avatarHTML(p)}
      <span class="name">${esc(p.name)}</span><span class="time">${p.time}</span>
    </div>
    <p class="post-title"><b>${esc(p.song.toUpperCase())}</b>${p.summary ? '<span class="sum"> ' + esc(p.summary) + '</span>' : ''}</p>
    <p class="post-body">${esc(p.body)}</p>
    <div class="post-foot">
      <div class="reacts">
        <button class="react press ${p.liked ? 'liked' : ''}" data-act="like" ${ti}><svg class="ph ic-liked"><use href="#p-heart"/></svg><svg class="ph ic-unliked"><use href="#p-heart-o"/></svg><span>${p.likes}</span></button>
        <button class="react press" data-act="comment" ${ti}><svg class="ph"><use href="#p-chat"/></svg><span>${p.comments}</span></button>
        <button class="react press share-react${p.shared ? ' shared' : ''}" data-act="share" ${ti}><svg class="ph ic-unshared"><use href="#p-plane"/></svg><svg class="ph ic-shared"><use href="#p-plane-fill"/></svg><span>${p.shares}</span></button>
      </div>
      <button class="listen press" data-act="listen" aria-label="Listen on Spotify" ${ti}><img src="assets/spotify.png" alt=""><svg class="ph"><use href="#p-arrow"/></svg></button>
    </div>
  </article>`;
}
function renderFeed() {
  const list = state.myPost ? [state.myPost, ...posts] : posts;
  $('#posts').innerHTML = list.map((p, i) => (i ? '<div class="divider"></div>' : '') + postHTML(p)).join('');
}

/* ---------- toast ---------- */
let toastTimer;
function toast(text) {
  $('#toastText').textContent = text;
  const t = $('#toast');
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---------- sheets ---------- */
let openSheet = null;
function showSheet(id) {
  if (openSheet && openSheet !== id) hideSheet(openSheet, true);
  openSheet = id;
  $('#scrim').classList.add('on');
  requestAnimationFrame(() => $('#' + id).classList.add('open'));
  if (id === 'shareSheet') $('#shareCardWrap').classList.add('open');
}
function hideSheet(id = openSheet, swapping = false) {
  if (!id) return;
  const el = $('#' + id);
  el.classList.remove('open');
  el.style.transform = '';
  if (id === 'shareSheet') $('#shareCardWrap').classList.remove('open');
  if (!swapping) { $('#scrim').classList.remove('on'); openSheet = null; }
  if (id === 'promptSheet') collapsePicker();
  if (id === 'commentsSheet') { clearReply(); $('#commentInput').blur(); }
}
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !openSheet) return;
  if (openSheet === 'commentsSheet' && state.replyTo) clearReply(); else hideSheet();
});
$('#scrim').addEventListener('click', () => hideSheet());
$$('[data-close]').forEach((b) => b.addEventListener('click', () => hideSheet(b.dataset.close)));

// drag the handle/header down to dismiss
$$('.grab-zone, .sheet-head').forEach((zone) => {
  const sheet = zone.closest('.sheet');
  let startY = null, dy = 0;
  zone.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    startY = e.clientY; dy = 0; sheet.classList.add('dragging'); zone.setPointerCapture(e.pointerId);
  });
  zone.addEventListener('pointermove', (e) => {
    if (startY === null) return;
    dy = Math.max(0, e.clientY - startY);
    sheet.style.transform = `translateY(${dy}px)`;
    if (sheet.id === 'shareSheet') $('#shareCardWrap').style.transform = `translateY(${dy}px)`;
  });
  const end = () => {
    if (startY === null) return;
    sheet.classList.remove('dragging'); startY = null;
    $('#shareCardWrap').style.transform = '';
    if (dy > 110) hideSheet(sheet.id); else sheet.style.transform = '';
  };
  zone.addEventListener('pointerup', end);
  zone.addEventListener('pointercancel', end);
});

/* ---------- header hides on scroll down, returns on scroll up ---------- */
const feed = $('#feed'), header = $('#header');
function sizeHeader() { $('#headerSpacer').style.height = header.offsetHeight + 4 + 'px'; }
let lastY = 0;
feed.addEventListener('scroll', () => {
  const y = feed.scrollTop, d = y - lastY;
  if (y < 40) header.classList.remove('hide');
  else if (d > 4) header.classList.add('hide');
  else if (d < -4) header.classList.remove('hide');
  lastY = y;
}, { passive: true });

/* ---------- lock state ---------- */
function setLocked(v) {
  state.locked = v;
  feed.classList.toggle('locked', v);
  $('#lockCard').hidden = !v;
  sizeHeader();
}

/* ---------- daily prompt ---------- */
const take = $('#take'), postBtn = $('#postBtn');
take.style.height = '69px';
function updatePostBtn() { postBtn.disabled = !(take.value.trim().length && state.pickedSong); }
take.addEventListener('input', () => {
  $('#counter').textContent = `${take.value.length}/500`;
  $('#takeField').classList.toggle('has-text', take.value.length > 0);
  take.style.height = 'auto'; take.style.height = Math.max(69, Math.min(take.scrollHeight, 190)) + 'px';
  updatePostBtn();
});
$('#takeField').addEventListener('click', () => {
  if ($('#songField').classList.contains('expanded')) collapsePicker(); // tapping the take brings it back to full size
  take.focus();
});

function renderSongs(q = '') {
  const s = q.trim().toLowerCase();
  const list = songs.filter(([t, a]) => !s || t.toLowerCase().includes(s) || a.toLowerCase().includes(s));
  $('#songList').innerHTML = list.length
    ? list.map(([t, a]) => `<li><button class="press" data-song="${esc(t)}" data-artist="${esc(a)}"><span class="cover"><svg><use href="#i-note"/></svg></span><span class="song-text"><b>${esc(t)}</b><small>${esc(a)}</small></span></button></li>`).join('')
    : `<li class="empty">No songs match “${esc(q)}”</li>`;
}
// how tall the song list can be so the compact take, the song field and the list all fit without scrolling
function fitSongList() {
  const body = $('#promptSheet .sheet-body'), f = $('#songField');
  const takeCompact = 51; // 14 + 23 + 14
  const above = f.offsetTop - body.offsetTop - ($('#takeField').offsetHeight - takeCompact);
  const fixed = $('#songToggle').offsetHeight + 44 + 40 + 18; // row + search + "Suggested" + padding
  $('#songList').style.maxHeight = Math.max(150, body.clientHeight - above - fixed - 6) + 'px';
}
function expandPicker() {
  const f = $('#songField');
  $('#songSearch').value = ''; renderSongs();
  fitSongList();
  take.blur();
  $('#takeField').classList.add('compact');
  $('#promptSheet .sheet-body').scrollTo({ top: 0, behavior: 'smooth' });
  f.classList.add('expanded'); $('#songPicker').setAttribute('aria-hidden', 'false');
  setTimeout(() => $('#songSearch').focus({ preventScroll: true }), 380);
}
function collapsePicker() {
  $('#songField').classList.remove('expanded'); $('#songPicker').setAttribute('aria-hidden', 'true');
  $('#takeField').classList.remove('compact');
  $('#songSearch').blur();
}
$('#songToggle').addEventListener('click', () => $('#songField').classList.contains('expanded') ? collapsePicker() : expandPicker());
$('#songSearch').addEventListener('input', (e) => renderSongs(e.target.value));
$('#songList').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-song]'); if (!b) return;
  state.pickedSong = { song: b.dataset.song, artist: b.dataset.artist };
  $('#pickedTitle').textContent = state.pickedSong.song;
  $('#pickedArtist').textContent = state.pickedSong.artist;
  $('#songEmpty').hidden = true; $('#songPicked').hidden = false;
  $('#songField').classList.add('picked');
  collapsePicker(); updatePostBtn();
});

postBtn.addEventListener('click', () => {
  if (postBtn.disabled) return;
  state.myPost = {
    id: 'me', name: 'You', photo: 'rooms-profile/img/you.jpg', time: 'now',
    song: state.pickedSong.song, artist: state.pickedSong.artist, summary: '',
    body: take.value.trim(), likes: 0, liked: false, comments: 0, shares: 0,
  };
  hideSheet('promptSheet', true);
  setLocked(false);
  renderFeed();
  $('#responsePost').innerHTML = postHTML(state.myPost);
  setTimeout(() => { showSheet('responseSheet'); toast('Your take is posted'); }, 260);
});

function openPrompt() {
  if (state.myPost) { showResponse(); return; }
  showSheet('promptSheet');
}
function showResponse() {
  if (!state.myPost) return openPrompt();
  $('#responsePost').innerHTML = postHTML(state.myPost);
  showSheet('responseSheet');
}
$('#answerBtn').addEventListener('click', openPrompt);
$('#promptLine').addEventListener('click', openPrompt);

/* ---------- feed interactions ---------- */
function findPost(id) { return id === 'me' ? state.myPost : posts.find((p) => p.id === id); }
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const art = b.closest('.post'); const p = art && findPost(art.dataset.id);
  const act = b.dataset.act;
  if (act === 'like' && p) {
    p.liked = !p.liked; p.likes += p.liked ? 1 : -1;
    $$(`.post[data-id="${p.id}"] [data-act="like"]`).forEach((el) => { el.classList.toggle('liked', p.liked); el.querySelector('span').textContent = p.likes; });
  } else if (act === 'share' && p && !b.closest('#shareCard')) {
    openShare(p);
  } else if (act === 'comment' && p) {
    if (b.closest('#commentsSheet')) $('#commentInput').focus();
    else openComments(p);
  } else if (act === 'listen' && p) {
    toast(`Opening ${p.song} in Spotify`);
  } else if (['text', 'social', 'copy', 'more'].includes(act)) {
    shareAction(act, b);
  }
});
$$('[data-toast]').forEach((b) => b.addEventListener('click', () => toast(b.dataset.toast)));

/* ---------- comments ---------- */
// threads per post — Maya's mirrors the Figma comments screens
const people = {
  jules: { name: 'Jules Park', color: '#54739E' }, maya: { name: 'Maya Chen', photo: 'assets/maya.png' },
  harriet: { name: 'Harriet Cole', glow: 'glow-red' }, riley: { name: 'Riley Tran', glow: 'glow-green' },
  jordan: { name: 'Jordan Lee', photo: 'assets/jordan.png' }, eli: { name: 'Eli Park', glow: 'glow-blue' },
  nora: { name: 'Nora Patel', glow: 'glow-blue' }, sam: { name: 'Sam Rivera', color: '#6B8F78' },
  dev: { name: 'Dev Malhotra', color: '#A38C61' }, priya: { name: 'Priya Shah', color: '#54739E' },
  me: { name: 'You', photo: 'rooms-profile/img/you.jpg' },
};
Object.values(people).forEach((x) => { x.initial = x.name[0]; });
let cid = 0;
const c = (who, time, text, likes, replies = [], liked = false) => ({ id: 'c' + (++cid), who, time, text, likes, liked, replies });
const threads = {
  maya: [
    c('jules', '1h', 'the Beyoncé backing vocal point is so real', 4, [c('maya', '45m', 'right?? you only catch it on the third listen', 2)]),
    c('harriet', '32m', 'counterpoint: Nights. the beat switch alone.', 7),
    c('riley', '10m', 'adding this to my rotation rn', 1),
  ],
  jordan: [
    c('eli', '2h', 'that outro at 2am hits different', 5, [c('jordan', '1h', 'that’s the only correct time to listen', 3)]),
    c('sam', '40m', 'this was my whole summer in 2021', 2),
  ],
  harriet: [
    c('nora', '3h', 'my mom knows every word too lol', 6),
    c('maya', '2h', 'impossible to skip is so accurate', 3, [c('harriet', '1h', 'it’s a lifestyle', 4)]),
  ],
  eli: [
    c('priya', '4h', 'the layered goodbye part ruins me every time', 8),
    c('dev', '1h', 'okay but the Blonde version > the single', 1),
  ],
  riley: [
    c('jordan', '5h', 'the scream at the end is cathartic', 4),
    c('nora', '3h', 'Phoebe really said healing is optional', 6, [c('riley', '2h', 'and she was right', 2)]),
  ],
  me: [],
};
const countThread = (id) => (threads[id] || []).reduce((n, t) => n + 1 + t.replies.length, 0);
posts.forEach((p) => { p.comments = countThread(p.id); });

function findComment(id) {
  for (const list of Object.values(threads)) for (const t of list) {
    if (t.id === id) return { item: t, parent: t };
    const r = t.replies.find((x) => x.id === id); if (r) return { item: r, parent: t };
  }
  return null;
}
function commentHTML(cm, isReply, fresh) {
  const who = people[cm.who];
  const target = state.replyTo && state.replyTo.id === cm.id;
  return `<div class="comment${isReply ? ' reply' : ''}${target ? ' target' : ''}${fresh === cm.id ? ' fresh' : ''}" data-cid="${cm.id}">
    ${avatarHTML(who)}
    <div class="c-main">
      <div class="c-meta"><span class="c-name">${esc(who.name)}</span><span class="c-time">${cm.time}</span></div>
      <p class="c-text">${esc(cm.text)}</p>
      <div class="c-actions">
        <button class="c-like press${cm.liked ? ' liked' : ''}" data-cact="like" aria-label="Like comment"><svg class="ph ic-liked"><use href="#p-heart"/></svg><svg class="ph ic-unliked"><use href="#p-heart-o"/></svg><span>${cm.likes || ''}</span></button>
        <button class="c-reply press" data-cact="reply">${target ? 'Replying…' : 'Reply'}</button>
      </div>
    </div>
  </div>`;
}
function renderComments(fresh) {
  const p = state.commentsFor; if (!p) return;
  const list = threads[p.id] || (threads[p.id] = []);
  const n = countThread(p.id);
  const owner = p.id === 'me' ? 'your take' : `${p.name.split(' ')[0]}’s take`;
  $('#commentsSub').textContent = `${n} comment${n === 1 ? '' : 's'} · ${owner}`;
  $('#commentList').innerHTML = list.length
    ? list.map((t) => commentHTML(t, false, fresh) + t.replies.map((r) => commentHTML(r, true, fresh)).join('')).join('')
    : `<p class="c-empty">No comments yet.<br>Start the conversation about ${esc(p.song)}.</p>`;
}
function syncCommentCount(p) {
  p.comments = countThread(p.id);
  $$(`.post[data-id="${p.id}"] [data-act="comment"] span`).forEach((s) => { s.textContent = p.comments; });
}
function openComments(p) {
  state.commentsFor = p; state.replyTo = null;
  $('#commentsPost').innerHTML = postHTML(p);
  renderComments();
  $('#replyingTo').hidden = true;
  $('#commentsScroll').scrollTop = 0;
  showSheet('commentsSheet');
}
function clearReply() {
  if (!state.replyTo) return;
  state.replyTo = null; $('#replyingTo').hidden = true; renderComments();
}
const cInput = $('#commentInput'), cSend = $('#commentSend');
function updateComposer() {
  const len = cInput.value.length;
  $('#commentCounter').textContent = `${len}/280`;
  $('#commentCounter').classList.toggle('near', len >= 260);
  cSend.disabled = !cInput.value.trim();
  cInput.style.height = '20px'; cInput.style.height = Math.min(cInput.scrollHeight, 80) + 'px';
}
cInput.addEventListener('input', updateComposer);
cInput.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#composer').requestSubmit(); } });
$('#replyCancel').addEventListener('click', () => { clearReply(); cInput.focus(); });
$('#commentList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cact]'); if (!b) return;
  const found = findComment(b.closest('.comment').dataset.cid); if (!found) return;
  if (b.dataset.cact === 'like') {
    const cm = found.item; cm.liked = !cm.liked; cm.likes += cm.liked ? 1 : -1;
    b.classList.toggle('liked', cm.liked); b.querySelector('span').textContent = cm.likes || '';
  } else {
    // replies stay one level deep: a reply to a reply joins the same thread
    state.replyTo = { id: found.item.id, parentId: found.parent.id, name: people[found.item.who].name.split(' ')[0] };
    $('#replyName').textContent = state.replyTo.name; $('#replyingTo').hidden = false;
    renderComments(); cInput.focus();
  }
});
$('#composer').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = cInput.value.trim(); const p = state.commentsFor;
  if (!text || !p) return;
  const cm = c('me', 'now', text, 0);
  const list = threads[p.id];
  if (state.replyTo) findComment(state.replyTo.parentId).item.replies.push(cm); else list.push(cm);
  state.replyTo = null; $('#replyingTo').hidden = true;
  cInput.value = ''; updateComposer();
  renderComments(cm.id); syncCommentCount(p);
  $('#commentsPost [data-act="comment"] span').textContent = p.comments;
  requestAnimationFrame(() => $(`[data-cid="${cm.id}"]`).scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
});

/* ---------- share ---------- */
// 12/09: no in-app messaging — sharing goes out through Messages, socials, a link or the iOS sheet
function openShare(p) {
  state.sharing = p;
  $('#shareTitle').textContent = `${p.song} · ${p.id === 'me' ? 'Your' : p.name + '’s'} take`;
  $('#shareCard').innerHTML = postHTML(p, { interactive: false, card: true });
  $$('.action').forEach((x) => x.classList.remove('copied')); $('[data-act="copy"] .lbl').textContent = 'Copy link';
  showSheet('shareSheet');
  requestAnimationFrame(() => { $('#shareCardWrap').style.bottom = $('#shareSheet').offsetHeight + 49 + 'px'; });
}
// once you share a take, its plane turns filled + red and the count goes up once
function markShared(p) {
  if (p.shared) return;
  p.shared = true; p.shares += 1;
  $$(`.post[data-id="${p.id}"] [data-act="share"]`).forEach((b) => { b.classList.add('shared'); b.querySelector('span').textContent = p.shares; });
}
async function shareAction(act, btn) {
  const p = state.sharing; if (!p) return;
  markShared(p);
  const url = `https://stereo.app/take/${p.id}`;
  if (act === 'copy') {
    try { await navigator.clipboard.writeText(url); } catch (e) { /* clipboard may be blocked in preview */ }
    btn.classList.add('copied'); btn.querySelector('.lbl').textContent = 'Copied';
    toast('Link copied');
    setTimeout(() => { btn.classList.remove('copied'); btn.querySelector('.lbl').textContent = 'Copy link'; }, 1800);
  } else if (act === 'more') {
    if (navigator.share) { try { await navigator.share({ title: `${p.name}’s take`, text: `${p.song.toUpperCase()} ${p.summary}`, url }); } catch (e) {} }
    else toast('Opens the iOS share sheet');
  } else if (act === 'text') {
    toast('Opens Messages with the link');
  } else if (act === 'social') {
    toast('Reposted to your friends’ feed');
  }
}

/* ---------- fit the phone to the window without changing its proportions ---------- */
function fitPhone() {
  const s = Math.min(1, (innerWidth - 32) / 402, (innerHeight - 32) / 874);
  $('#phone').style.transform = `scale(${s})`;
  Object.assign($('#phoneFit').style, { width: 402 * s + 'px', height: 874 * s + 'px' });
}
fitPhone();
window.addEventListener('resize', fitPhone);

/* ---------- pushed screens ---------- */
let openScreenId = null;
function openScreen(id) {
  if (openSheet) hideSheet();
  if (openScreenId && openScreenId !== id) closeScreen(true);
  openScreenId = id;
  const el = $('#' + id); el.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => el.classList.add('open'));
  if (id === 'friendsScreen') { $('#friendSearch').value = ''; renderPeople(); }
  if (id === 'notifScreen') { renderNotifs(); seenNotifs(); }
}
function closeScreen(instant) {
  if (!openScreenId) return;
  const el = $('#' + openScreenId); el.classList.remove('open'); el.setAttribute('aria-hidden', 'true');
  if (openScreenId === 'friendsScreen') $('#friendSearch').blur();
  openScreenId = null;
}
$$('[data-screen]').forEach((b) => b.addEventListener('click', () => openScreen(b.dataset.screen)));
$$('[data-back]').forEach((b) => b.addEventListener('click', () => closeScreen()));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !openSheet && openScreenId) closeScreen(); });

/* ---------- add friends ---------- */
const friendIds = new Set(['maya', 'jordan', 'harriet', 'eli', 'riley']);
const directory = [
  { id: 'nora', name: 'Nora Patel', handle: 'norap', why: 'Also likes Frank Ocean', color: '#6B8F78', rec: true },
  { id: 'dev', name: 'Dev Malhotra', handle: 'devm', why: '2 mutual friends', color: '#8C78BF', rec: true },
  { id: 'lena', name: 'Lena Brooks', handle: 'lenab', why: 'In 2 of your Listening Rooms', color: '#54739E', rec: true },
  { id: 'marcus', name: 'Marcus Hale', handle: 'marcush', why: '1 mutual friend', color: '#C9665F', rec: true },
  { id: 'priya', name: 'Priya Shah', handle: 'priyas', why: 'Also likes Lorde', color: '#A38C61', rec: true },
  { id: 'sam', name: 'Sam Rivera', handle: 'samriv', why: '3 mutual friends', color: '#D98C61', rec: true },
  { id: 'rina', name: 'Rina Sato', handle: 'rinas', why: '1 mutual friend', color: '#6B8F78' },
  { id: 'ricardo', name: 'Ricardo Diaz', handle: 'ricardod', why: 'Also likes SZA', color: '#8C78BF' },
  { id: 'rio', name: 'Rio Nakamura', handle: 'rio', why: 'New to Stereo', color: '#54739E' },
  { id: 'jules', name: 'Jules Park', handle: 'julesp', why: 'Commented on Maya’s take', color: '#54739E' },
  { id: 'maya', name: 'Maya Chen', handle: 'mayac', photo: 'assets/maya.png' },
  { id: 'jordan', name: 'Jordan Lee', handle: 'jordanl', photo: 'assets/jordan.png' },
  { id: 'harriet', name: 'Harriet Cole', handle: 'harrietc', glow: 'glow-red' },
  { id: 'eli', name: 'Eli Park', handle: 'elip', glow: 'glow-blue' },
  { id: 'riley', name: 'Riley Tran', handle: 'rileyt', glow: 'glow-green' },
];
directory.forEach((d) => { d.initial = d.name[0]; });
const requested = new Set();
function hl(text, q) {
  const i = q ? text.toLowerCase().indexOf(q) : -1;
  return i < 0 ? esc(text) : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
}
function personRow(d, q) {
  let btn;
  if (friendIds.has(d.id)) btn = `<button class="pill-btn quiet small" disabled>Friends</button>`;
  else if (requested.has(d.id)) btn = `<button class="pill-btn ghost press" data-add="${d.id}">Added</button>`;
  else btn = `<button class="pill-btn press" data-add="${d.id}">Add</button>`;
  const sub = friendIds.has(d.id) ? `@${d.handle} · Already friends` : `@${d.handle} · ${d.why}`;
  return `<div class="row" data-person="${d.id}">${avatarHTML(d)}<div class="row-main"><span class="row-name">${hl(d.name, q)}</span><span class="row-sub">${q && d.handle.includes(q) ? '@' + hl(d.handle, q) + sub.slice(d.handle.length + 1) : esc(sub)}</span></div>${btn}</div>`;
}
function renderPeople() {
  const raw = $('#friendSearch').value.trim(); const q = raw.toLowerCase().replace(/^@/, '');
  $('#friendClear').hidden = !raw;
  $('#inviteCard').hidden = !!q;
  if (!q) {
    $('#friendsLabel').textContent = 'Recommended';
    $('#peopleList').innerHTML = directory.filter((d) => d.rec).map((d) => personRow(d, '')).join('');
    return;
  }
  const hits = directory.filter((d) => d.name.toLowerCase().includes(q) || d.handle.includes(q))
    .sort((x, y) => (x.name.toLowerCase().startsWith(q) ? 0 : 1) - (y.name.toLowerCase().startsWith(q) ? 0 : 1));
  $('#friendsLabel').textContent = hits.length ? 'People on Stereo' : '';
  $('#peopleList').innerHTML = hits.length ? hits.map((d) => personRow(d, q)).join('')
    : `<div class="empty-state"><b>No one named “${esc(raw)}” yet</b><span>Invite them and you’ll be friends as soon as they join.</span><button class="pill-btn press" data-act-invite>Invite friends</button></div>`;
}
$('#friendSearch').addEventListener('input', renderPeople);
$('#friendClear').addEventListener('click', () => { $('#friendSearch').value = ''; renderPeople(); $('#friendSearch').focus(); });
$('#friendsScreen').addEventListener('click', async (e) => {
  const inv = e.target.closest('[data-act-invite]');
  if (inv) { try { await navigator.clipboard.writeText('https://stereo.app/invite/winston'); } catch (err) {} toast('Invite link copied'); return; }
  const b = e.target.closest('[data-add]'); if (!b) return;
  const d = directory.find((x) => x.id === b.dataset.add);
  const first = d.name.split(' ')[0];
  if (requested.has(d.id)) { requested.delete(d.id); toast(`Request to ${first} cancelled`); }
  else { requested.add(d.id); toast(`Friend request sent to ${first}`); }
  const row = b.closest('.row'); const q = $('#friendSearch').value.trim().toLowerCase().replace(/^@/, '');
  row.outerHTML = personRow(d, q);
});

/* ---------- notifications (live under the music icon) ---------- */
const notifs = [
  { id: 'n1', fresh: true, kind: 'request', who: { name: 'Nora Patel', color: '#6B8F78', initial: 'N' }, pid: 'nora', time: '12m', unread: true },
  { id: 'n2', fresh: true, kind: 'comment', who: people.jules, text: 'commented on <b>Maya’s take</b>', quote: 'the Beyoncé backing vocal point is so real', post: 'maya', time: '1h', unread: true },
  { id: 'n3', fresh: true, kind: 'like', who: people.harriet, text: 'and 11 others liked <b>Maya’s take</b>', post: 'maya', likeOnly: true, time: '2h', unread: true },
  { id: 'n7', fresh: true, kind: 'queue', who: people.jules, text: 'is listening to <b>the second record</b>', time: 'Now', unread: true, listen: true },
  { id: 'n4', kind: 'share', who: people.eli, text: 'shared your take on <b>“A song that reminds you of home”</b>', time: 'Yesterday' },
  { id: 'n5', kind: 'queue', who: people.jordan, text: 'queued your song', quote: 'Pink Moon · Nick Drake', time: 'Yesterday' },
  { id: 'n6', kind: 'friend', who: { name: 'Dev Malhotra', color: '#8C78BF', initial: 'D' }, text: 'accepted your friend request', time: '2d' },
];
const kindIcon = { request: '<svg><use href="#i-invite"/></svg>', friend: '<svg><use href="#i-invite"/></svg>', comment: '<svg class="ph"><use href="#p-chat"/></svg>',
  like: '<svg class="ph"><use href="#p-heart"/></svg>', share: '<svg class="ph"><use href="#p-plane"/></svg>', queue: '<svg><use href="#i-headphones"/></svg>' };
function notifHTML(n) {
  let text = n.text, actions = '', side = '';
  if (n.kind === 'request') {
    if (n.state === 'accepted') text = 'is now your friend';
    else if (n.state === 'declined') text = 'request declined';
    else { text = 'sent you a friend request'; actions = `<div class="n-actions"><button class="pill-btn small press" data-n="accept">Accept</button><button class="pill-btn ghost small press" data-n="decline">Decline</button></div>`; }
  }
  // matches Figma N2/N3: the Join pill sits on the right of the row, not under it
  if (n.listen) side = `<div class="n-side"><button class="pill-btn small${n.joined ? ' ghost' : ''} press" data-n="join">${n.joined ? 'Joined' : 'Join'}</button></div>`;
  return `<div class="n-row${n.unread ? ' unread' : ''}" data-nid="${n.id}">
    <span class="n-av">${avatarHTML(n.who)}<span class="n-kind">${kindIcon[n.kind]}</span></span>
    <div class="n-main">
      <p class="n-text"><b>${esc(n.who.name)}</b> ${text}</p>
      ${n.quote ? `<p class="n-quote">“${esc(n.quote)}”</p>` : ''}
      <span class="n-time">${n.time}</span>${actions}
    </div>${side}
  </div>`;
}
function renderNotifs() {
  const fresh = notifs.filter((n) => n.fresh), earlier = notifs.filter((n) => !n.fresh);
  $('#notifBody').innerHTML = `<p class="list-label">New</p><div class="list-card">${fresh.map(notifHTML).join('')}</div>`
    + `<p class="list-label">Earlier</p><div class="list-card">${earlier.map(notifHTML).join('')}</div>`;
  $('#markRead').disabled = !notifs.some((n) => n.unread);
}
function seenNotifs() { $('#bellBadge').classList.add('gone'); }
$('#markRead').addEventListener('click', () => { notifs.forEach((n) => { n.unread = false; }); renderNotifs(); });
$('#notifBody').addEventListener('click', (e) => {
  const row = e.target.closest('.n-row'); if (!row) return;
  const n = notifs.find((x) => x.id === row.dataset.nid);
  const act = e.target.closest('[data-n]');
  n.unread = false;
  if (act && act.dataset.n === 'join') {
    n.joined = !n.joined; renderNotifs();
    toast(n.joined ? 'Joined Jules’s listening room' : 'Left the listening room'); return;
  }
  if (act) {
    n.state = act.dataset.n === 'accept' ? 'accepted' : 'declined';
    if (n.state === 'accepted') { friendIds.add(n.pid); toast('You and Nora are now friends'); }
    renderNotifs(); return;
  }
  renderNotifs();
  if (n.post) {
    const p = posts.find((x) => x.id === n.post);
    if (n.likeOnly) { closeScreen(); setTimeout(() => { const el = $(`#posts .post[data-id="${p.id}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300); }
    else openComments(p);
  } else if (n.kind === 'friend') {
    openScreen('friendsScreen');
  }
});

/* ---------- boot ---------- */
renderFeed();
renderSongs();
setLocked(true);
window.addEventListener('resize', sizeHeader);
requestAnimationFrame(sizeHeader);
// launch: onboarding.js runs first, then the daily prompt slides up over the locked feed
