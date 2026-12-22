// Stereo — onboarding (Figma "Onboarding": 01 welcome · 03 sign in · 04 basics · 05 listen · 06 people · 07 first room)
// Runs before anything else; when it ends, the daily prompt slides up over the feed.
// Shares globals: $, $$, esc, toast, showSheet, hideSheet (app.js), PAL, albumGlow (discover.js), navigate (integration.js).

const ob = $('#onboarding');
const phoneEl = $('#phone');
const STEPS = ['welcome', 'basics', 'listen', 'people', 'room'];
const screenOf = (step) => $(`.ob-screen[data-step="${step}"]`, ob);
const obState = { step: 'welcome', service: 'Spotify', synced: false, room: null, dest: null };

/* ---------- backgrounds: every step screen is two soft glows over a base colour (Figma "Screen gradient") ---------- */
// the Figma stops always fall off the same way: alpha × [1, .915, .691, .404, .128, 0] at [0, 22, 45, 65, 84, 100]%
const soft = (x, y, rx, ry, rgb, a) => `radial-gradient(${rx}px ${ry}px at ${x}px ${y}px, ` +
  [[1, 0], [0.915, 22], [0.691, 45], [0.404, 65], [0.128, 84], [0, 100]].map(([k, at]) => `rgba(${rgb},${+(a * k).toFixed(4)}) ${at}%`).join(', ') + ')';
const TERRACOTTA = '173,112,99', SAND = '214,163,117';
const BG = {
  basics: [soft(-40.2, 725.42, 454.26, 480.7, TERRACOTTA, 0.94), soft(337.68, 323.38, 402, 498.18, SAND, 0.6016), '#F9F3EB'],
  listen: [soft(-16.08, 725.42, 482.4, 419.52, TERRACOTTA, 0.8084), soft(389.94, 410.78, 530.64, 559.36, SAND, 0.893), '#F9F3EB'],
  people: [soft(-72.36, 568.1, 402, 471.96, SAND, 0.6956), soft(361.8, 340.86, 582.9, 533.14, TERRACOTTA, 0.893), '#241A14'],
  room: [soft(-40.2, 664.24, 369.84, 463.22, SAND, 0.94), soft(357.78, 166.06, 530.64, 524.4, TERRACOTTA, 0.846), '#241A14'],
};
Object.entries(BG).forEach(([step, layers]) => { screenOf(step).style.background = layers.join(', '); });

/* ---------- 07 rooms — the same rooms (and keys) as the Rooms prototype, so a pick opens the real room ---------- */
const F = 'assets/onboarding/';
const obRooms = [
  { key: 'after', group: 'Recommended', title: 'Afterparty', artist: 'Charli xcx', pal: PAL.leaf, live: 902, faces: ['anisa', 'theo', 'soojin'] },
  { key: 'hmhas', group: 'Others', title: 'Hit Me Hard and Soft', artist: 'Billie Eilish', pal: PAL.blue, live: 611, faces: ['soojin', 'theo'] },
  { key: 'velvet', group: 'Others', title: 'Velvet Static', artist: 'Mitski', pal: PAL.blue, live: 377, faces: ['soojin'] },
];
const discBg = (pal) => albumGlow(pal, '18.29px 18.29px at 50% 0', '45.71px 45.71px at 50% 100%');
$('#obRooms').innerHTML = obRooms.map((r, i) =>
  (i === 0 || obRooms[i - 1].group !== r.group ? `<p class="ob-label">${r.group}</p>` : '') +
  `<button class="ob-card tall room press" role="radio" aria-checked="false" data-room="${r.key}">
    <span class="disc" style="background:${discBg(r.pal)}"><span class="rec"><img src="assets/discover/vinyl.png" alt=""></span></span>
    <span class="txt"><b>${esc(r.title)}</b><small>${esc(r.artist)}</small>
      <span class="faces">${r.faces.map((f) => `<span><img src="${F}${f}.png" alt=""></span>`).join('')}</span></span>
    <span class="live" aria-label="${r.live} listening"><span class="lv"><i></i><i></i><i></i></span>${r.live}</span>
  </button>`).join('');

/* ---------- navigation ---------- */
function setTheme(step) {
  const theme = screenOf(step).dataset.theme;
  ob.dataset.theme = theme;
  phoneEl.style.setProperty('--ob-status', theme === 'light' ? '#251D16' : '#EFEADE');
}
function obGo(step) {
  if (step === 'signin') { screenOf('welcome').classList.add('signin'); return; }
  const from = STEPS.indexOf(obState.step), to = STEPS.indexOf(step);
  if (to < 0 || to === from) return;
  const fwd = to > from;
  STEPS.forEach((s, i) => {
    const el = screenOf(s);
    el.classList.toggle('cur', i === to);
    el.classList.toggle('past', i < to);
    el.setAttribute('aria-hidden', String(i !== to));
  });
  obState.step = step;
  setTheme(step);
  const n = +(screenOf(step).dataset.progress || 0);
  ob.classList.toggle('stepping', n > 0);
  $$('#obProgress i').forEach((b, i) => b.classList.toggle('on', i < n));
  document.activeElement?.blur();
  if (step === 'basics' && fwd) setTimeout(() => $('#obForm [name="name"]').focus({ preventScroll: true }), 380);
}
function obBack() {
  const i = STEPS.indexOf(obState.step);
  if (i > 0) obGo(STEPS[i - 1]);
  else screenOf('welcome').classList.remove('signin');
}

/* ---------- 04 the basics — real fields, light validation on Continue ---------- */
const form = $('#obForm');
const field = (n) => form.elements[n];
function validate() {
  const errs = [];
  const bad = (n, msg) => { field(n).closest('.ob-field').classList.add('bad'); errs.push([n, msg]); };
  $$('.ob-field', form).forEach((f) => f.classList.remove('bad'));
  const email = field('email').value.trim(), pw = field('password').value, confirm = field('confirm').value;
  if (field('username').value.replace('@', '').trim() && !/^@?[a-z0-9._]{2,24}$/i.test(field('username').value.trim())) bad('username', 'Usernames use letters, numbers, . and _');
  if (pw && pw.length < 8) bad('password', 'Password needs at least 8 characters');
  if ((pw || confirm) && confirm !== pw) bad('confirm', 'Passwords don’t match');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad('email', 'Enter a valid email');
  if (errs.length) { toast(errs[0][1]); field(errs[0][0]).focus(); return false; }
  return true;
}
// the username always carries its @
field('username').addEventListener('input', (e) => {
  const v = e.target.value.replace(/\s/g, '');
  e.target.value = v && !v.startsWith('@') ? '@' + v : v === '@' ? '' : v;
});
form.addEventListener('input', (e) => e.target.closest('.ob-field')?.classList.remove('bad'));
// Enter moves down the form, and continues from the last field
form.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const inputs = [...form.elements], i = inputs.indexOf(e.target);
  if (i < inputs.length - 1) inputs[i + 1].focus();
  else $('[data-step="basics"] [data-validate]').click();
});
form.addEventListener('submit', (e) => e.preventDefault());

/* ---------- clicks ---------- */
ob.addEventListener('click', (e) => {
  const service = e.target.closest('[data-service]');
  if (service) {
    obState.service = service.dataset.service;
    $$('[data-service]', ob).forEach((b) => b.setAttribute('aria-checked', String(b === service)));
    return;
  }
  const room = e.target.closest('[data-room]');
  if (room) {
    const on = room.getAttribute('aria-checked') !== 'true';
    $$('[data-room]', ob).forEach((b) => b.setAttribute('aria-checked', String(on && b === room)));
    obState.room = on ? room.dataset.room : null;
    return;
  }
  if (e.target.closest('#obSync')) {
    obState.synced = !obState.synced;
    $('#obSync').setAttribute('aria-pressed', String(obState.synced));
    $('#obSyncSub').textContent = obState.synced ? '5 friends already on Stereo' : 'Match friends already on Stereo';
    if (obState.synced) toast('Contacts synced');
    return;
  }
  const b = e.target.closest('[data-ob]'); if (!b) return;
  if (b.hasAttribute('data-validate') && !validate()) return;
  if (b.dataset.ob === 'done') finishOnboarding(b.dataset.dest === 'room');
  else obGo(b.dataset.ob);
});
$('#obBack').addEventListener('click', obBack);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !ob.classList.contains('done') && obState.step !== 'welcome') obBack();
});

/* ---------- finish: daily prompt first, then (if asked) the chosen listening room ---------- */
function finishOnboarding(toRoom) {
  obState.dest = toRoom ? (obState.room ? 'room/' + obState.room : 'rooms') : null;
  ob.classList.add('done'); ob.setAttribute('aria-hidden', 'true');
  phoneEl.classList.remove('ob-on');
  document.activeElement?.blur();
  setTimeout(() => showSheet('promptSheet'), 450);
}
// once the prompt (or the "Your response" sheet after posting) is put away, carry on to the listening room
const hideSheetBeforeOnboarding = hideSheet;
hideSheet = (id = openSheet, swapping = false) => {
  hideSheetBeforeOnboarding(id, swapping);
  if (swapping || !obState.dest || !['promptSheet', 'responseSheet'].includes(id)) return;
  const dest = obState.dest; obState.dest = null;
  setTimeout(() => navigate(dest), 300);
};

/* ---------- start ---------- */
phoneEl.classList.add('ob-on');
setTheme('welcome');
STEPS.slice(1).forEach((s) => screenOf(s).setAttribute('aria-hidden', 'true'));
