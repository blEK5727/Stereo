/* Stereo, Grain blur prototype.
   Every tappable element carries:
     data-id     stable hotspot id, used as the Figma layer name of the hotspot
     data-go     destination route, data-tx = push | back | sheet | close | fade | none | search | unsearch
     data-back   go back one screen
     data-act    local state change; data-result names the route that shows the result, when one exists
     data-toast  demo-only feedback, nothing leaves the prototype
   Routes: rooms, rooms?f=live|soon|friends|<genre>, rooms?x=1 (sheet up), rooms?s=1 (search in the sheet),
           room/<k>, room/<k>?x=1 (comments up), room/<k>?o=listen, lobby/<k>, lobby/<k>?remind=1,
           profile, profile?o=edit, profile?o=invite, person/<p>, settings */
(() => {
const IC = {
  back: 'M15 5l-7 7 7 7', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', close: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7',
  headphones: 'M3.5 14v-2a8.5 8.5 0 0 1 17 0v2M3 13.5h4.5v7H4.6A1.6 1.6 0 0 1 3 18.9zM16.5 13.5H21v5.4a1.6 1.6 0 0 1-1.6 1.6h-2.9z',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z', comment: 'M12 4c4.4 0 8 3 8 6.8s-3.6 6.7-8 6.7c-1 0-2-.1-2.9-.4L5 19l1-3.4C4.8 14.4 4 12.7 4 10.8 4 7 7.6 4 12 4z',
  send: 'M12 19V5M6 11l6-6 6 6', share: 'M9.5 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM9.5 17.5V5.5l6-1.5M14 14l6-6M15.5 8H20v4.5', bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20.5h4',
  flame: 'M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-3 5-3 8a6 6 0 0 0 6 6z',
  invite: 'M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.3 2.7-6 7-6 1.4 0 2.6.3 3.6.8M18 14v6M15 17h6', copy: 'M9 9h10v10H9zM5 15V5h10',
  gear: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V12l3 2', sort: 'M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4', out: 'M8 16L16 8M9.5 8H16v6.5', edit: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  menu: 'M4 7h16M4 12h16M4 17h16', disc: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8zM7.2 12a4.8 4.8 0 0 1 4.8-4.8', prompt: 'M4.5 5h15v11H10l-5.5 4zM8.5 9h7M8.5 12.2h4.5', recent: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5M12 8v4.2l2.8 1.8',
  feed: 'M5 5h14M5 10h14M5 15h9M5 20h6', discover: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3z',
  dots: 'M5.5 12h.01M12 12h.01M18.5 12h.01',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.5M12 7.5v.2',
  share2: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  rooms: 'M12 9.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 8.2a5.4 5.4 0 0 1 0 7.6M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4',
};
/* official marks (Simple Icons paths), drawn in each brand's own colors */
const LOGO = {
  'Spotify': s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#000"/><path fill="#1ED760" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`,
  'Apple Music': s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="amg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FA586A"/><stop offset="1" stop-color="#FB233B"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="4" fill="#fff"/><path fill="url(#amg)" d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/></svg>`,
  'YouTube Music': s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#fff"/><path fill="#FF0033" d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/></svg>`,
};
const logo = (svc, s) => (LOGO[svc] || LOGO.Spotify)(s);
const ic = (n, s = 20, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
/* Dec 17 (Esther): answer cards copy Winston's feed card, including his chat bubble and paper plane share */
const CHAT = '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="currentColor" d="M11 2.0625C9.45696 2.06216 7.94012 2.46133 6.59712 3.22113C5.25412 3.98094 4.13071 5.07551 3.33624 6.3983C2.54177 7.7211 2.1033 9.22704 2.06352 10.7696C2.02374 12.3121 2.38399 13.8386 3.10922 15.2006L2.13383 18.1268C2.05303 18.3691 2.04131 18.6291 2.09997 18.8776C2.15863 19.1262 2.28535 19.3535 2.46593 19.5341C2.64652 19.7147 2.87383 19.8414 3.12239 19.9C3.37095 19.9587 3.63093 19.947 3.8732 19.8662L6.79938 18.8908C7.998 19.5283 9.32612 19.8844 10.6829 19.932C12.0397 19.9796 13.3895 19.7175 14.6299 19.1655C15.8703 18.6136 16.9686 17.7863 17.8415 16.7465C18.7144 15.7067 19.339 14.4817 19.6678 13.1645C19.9966 11.8473 20.021 10.4725 19.7391 9.14447C19.4572 7.81642 18.8765 6.57004 18.0411 5.49993C17.2056 4.42982 16.1373 3.5641 14.9173 2.9685C13.6973 2.3729 12.3576 2.06306 11 2.0625ZM11 18.5625C9.67053 18.5634 8.36438 18.2133 7.21359 17.5476C7.12934 17.4987 7.03566 17.4683 6.93877 17.4584C6.84187 17.4485 6.74398 17.4592 6.65156 17.49L3.4375 18.5625L4.50914 15.3484C4.54003 15.2561 4.55095 15.1582 4.54117 15.0613C4.53139 14.9644 4.50114 14.8707 4.45242 14.7864C3.6188 13.3452 3.28411 11.6691 3.50026 10.0182C3.71641 8.36734 4.47132 6.83394 5.64789 5.65588C6.82445 4.47783 8.3569 3.72098 10.0075 3.50275C11.6581 3.28451 13.3346 3.61709 14.7769 4.44888C16.2192 5.28068 17.3467 6.5652 17.9844 8.10318C18.6222 9.64115 18.7346 11.3466 18.3042 12.955C17.8738 14.5634 16.9246 15.9847 15.604 16.9986C14.2833 18.0125 12.665 18.5622 11 18.5625Z"/></svg>';
const PLANE = '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="currentColor" d="M19.5352 2.46492C19.3623 2.29212 19.1465 2.16855 18.9099 2.10692C18.6734 2.04529 18.4247 2.04783 18.1895 2.11429H18.1766L1.68173 7.11929C1.41394 7.19647 1.17593 7.35319 0.999227 7.56869C0.822527 7.7842 0.715481 8.04831 0.692276 8.32602C0.669071 8.60374 0.730801 8.88195 0.869288 9.12379C1.00777 9.36563 1.21648 9.55968 1.46774 9.68023L8.76555 13.2346L12.3148 20.5281C12.4252 20.7637 12.6007 20.9628 12.8206 21.1018C13.0405 21.2408 13.2956 21.314 13.5557 21.3127C13.5952 21.3127 13.6348 21.311 13.6743 21.3076C13.9518 21.2851 14.2158 21.1783 14.4308 21.0015C14.6459 20.8247 14.8017 20.5863 14.8774 20.3184L19.879 3.82359C19.879 3.81929 19.879 3.81499 19.879 3.8107C19.9463 3.57606 19.95 3.32772 19.8895 3.09121C19.8291 2.8547 19.7068 2.63853 19.5352 2.46492ZM13.5634 19.9248L13.5591 19.9369V19.9309L10.1165 12.8582L14.2415 8.7332C14.365 8.60322 14.4328 8.43014 14.4305 8.25086C14.4282 8.07159 14.356 7.90031 14.2292 7.77353C14.1024 7.64675 13.9311 7.57452 13.7519 7.57222C13.5726 7.56993 13.3995 7.63775 13.2695 7.76124L9.14454 11.8862L2.0693 8.44359H2.06329H2.07532L18.5624 3.43773L13.5634 19.9248Z"/></svg>';
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5-8-11.2A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 3.2C20 16 12 21 12 21z"/></svg>';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const STATUS = '<span>11:11</span><span class="ic"><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><path d="M8.5 2.2c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8.5.5 10.2 10.2 0 0 0 1.3 3.4l1.2 1.2c1.6-1.5 3.7-2.4 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2a6.8 6.8 0 0 0-9.6 0L4.9 7a5.1 5.1 0 0 1 3.6-1.4Zm0 3.4c.5 0 .9.2 1.2.5L8.5 11 7.3 9.5c.3-.3.7-.5 1.2-.5Z"/></svg><svg width="27" height="13" viewBox="0 0 27 13" fill="currentColor"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.2"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" opacity=".45"/></svg></span>';

/* ── data. Palettes: base, glow, deep, complement. Each album also has a mood: the art direction of its surface ──
   haze: soft light leak   deep: underwater band   strobe: club light beams   velvet: curtain folds under a spotlight
   sunset: low sun on a horizon   tide: misty horizontal bands   halftone: printed dots   bruise: off-center bloom with scratches */
/* the only four glow colors in the app (client direction, Nov 20): red leads, about 40% of surfaces; blue, deep green and green share the rest */
const GLOW = {
  red: ['#9A1E26', '#E8606A', '#140708', '#E8705A'],
  blue: ['#2C5BA8', '#8FB4F2', '#0A0F1C', '#E8705A'],
  deepGreen: ['#14523A', '#4FAE84', '#04110B', '#E8705A'],
  green: ['#2F7A3A', '#8FD99A', '#08140A', '#E8705A'],
};
const P = {
  me: { n: 'Ari Moreno', h: 'ari.moreno', img: 'img/you.jpg', streak: 6, counts: [4, 12, 9], pin: 'a3' },
  jules: { n: 'Jules Park', h: 'julespark', img: 'img/jules.jpg', streak: 14, counts: [11, 38, 21], room: 'second', pin: 'b1' },
  maya: { n: 'Maya Lin', h: 'mayalin', img: 'img/maya.jpg', streak: 3, counts: [7, 19, 12], room: 'second', pin: 'b2' },
  eli: { n: 'Eli Brooks', h: 'eli.b', img: 'img/eli.jpg', streak: 9, counts: [9, 26, 15], room: 'hmhas', pin: 'b3' },
  anisa: { n: 'Anisa Diamond', h: 'anisad', img: 'img/listener.jpg', streak: 5, counts: [8, 3, 2], room: 'second', pin: 'b2' }, // Sample details for the prototype
  theo: { n: 'Theo Vance', h: 'theov', img: 'img/headphones.jpg' },
  soojin: { n: 'Soojin Han', h: 'soojin', img: 'img/people-red.jpg' },
};
const R = {
  second: { n: 'the second record', a: 'boygenius', gen: 'Indie', mood: 'haze', pal: GLOW.red, live: 369, friends: ['jules', 'maya'], track: ['True Blue', '1:42', '3:45', 45] },
  hmhas: { n: 'Hit Me Hard and Soft', a: 'Billie Eilish', gen: 'Pop', mood: 'deep', pal: GLOW.blue, live: 611, friends: ['eli'], track: ['Chihiro', '2:10', '5:03', 43] },
  after: { n: 'Afterparty', a: 'Charli xcx', gen: 'Pop', mood: 'strobe', pal: GLOW.green, live: 902, friends: [], track: ['Von Dutch', '0:58', '2:44', 35] },
  velvet: { n: 'Velvet Static', a: 'Mitski', gen: 'Indie', mood: 'velvet', pal: GLOW.red, live: 377, friends: [], track: ['Heaven', '3:02', '4:20', 70] },
  blonde: { n: 'BLONDE II', a: 'Frank Ocean', gen: 'R&B', mood: 'sunset', pal: GLOW.deepGreen, soon: 2 * 3600 + 13 * 60 + 5, friends: ['jules', 'eli', 'maya'] },
  low: { n: 'Low Tide', a: 'Phoebe Bridgers', gen: 'Indie', mood: 'tide', pal: GLOW.blue, soon: 4 * 3600 + 37 * 60 + 12, friends: ['maya'] },
  gold: { n: 'Gold Teeth', a: 'Tyler, The Creator', gen: 'Hip-Hop', mood: 'halftone', pal: GLOW.deepGreen, soon: 26 * 3600 + 4 * 60, friends: [] },
  skin: { n: 'Second Skin', a: 'Olivia Rodrigo', gen: 'Pop', mood: 'bruise', pal: GLOW.red, soon: 47 * 3600 + 30 * 60, friends: [] },
};
const SPOT = [['second', 'Your friends are in'], ['hmhas', 'Recommended for you'], ['blonde', 'Opening soon']];
const FOF = { after: ['anisa', 'theo', 'soojin'], hmhas: ['soojin', 'theo'], velvet: ['anisa', 'maya'] };
const LIVE = ['second', 'hmhas', 'after', 'velvet'], SOON = ['blonde', 'low', 'gold', 'skin'], GENRES = ['Indie', 'R&B', 'Pop', 'Hip-Hop'];
const ANS = {
  a3: { p: "A song that already exists that you'd want written about you", q: 'so awesome', s: 'drop dead', a: 'Olivia Rodrigo', mood: 'bruise', pal: GLOW.red },
  a1: { p: 'A song that sounds like 2 a.m.', q: 'windows down, nobody talking', s: 'Pink + White', a: 'Frank Ocean', mood: 'sunset', pal: GLOW.deepGreen },
  a2: { p: 'The song you would play to win an argument', q: 'nobody argues with a three part harmony', s: 'Not Strong Enough', a: 'boygenius', mood: 'haze', pal: GLOW.red },
  b1: { p: 'A song that sounds like 2 a.m.', q: 'the drive home after the party', s: 'Motion Sickness', a: 'Phoebe Bridgers', mood: 'tide', pal: GLOW.blue },
  b2: { p: 'Your main character song', q: 'romanticizing the laundromat', s: 'Good Days', a: 'SZA', mood: 'haze', pal: GLOW.green },
  b3: { p: 'A song for the first cold morning', q: 'scarf on, headphones in, ignoring everyone', s: 'Pink in the Night', a: 'Mitski', mood: 'velvet', pal: GLOW.red },
};
/* the full answer behind each headline (Winston's longer prompt responses); profiles show three lines, then Read more */
const ANS_LONG = {
  a3: "I'd want someone to write me a song this petty and this catchy. It's a breakup song that refuses to be sad, all bright guitars and a chorus you scream in the car. If my life had a soundtrack, this is the scene where I finally stop checking their story.",
  a1: "There's a point on the drive home where nobody needs to say anything. Pink + White is that point. The strings come in, the city goes orange, and the song does the talking for all four of us.",
  a2: "Three people singing the same line three different ways is the most convincing thing in music. You can't argue with that bridge. I've tried. My roommate has tried. We both lost.",
  b1: "Every party ends the same way: someone grabs the aux for the last song before the car goes silent. Motion Sickness is always that song. It's the only breakup song you can scream and still feel fine after.",
  b2: "Fluorescent lights, a dryer that eats quarters, and SZA making it all feel like a movie. Good Days turns any boring errand into the scene where the main character finally figures it out.",
  b3: "The first morning you can see your breath, everything feels new. This song sounds like that: soft, a little dramatic, and completely in love with something it can't have yet.",
};
/* likes, comments, the day each answer was posted, shares */
const ANS_META = { a3: [41, 9, 'Sep 29', 6], a1: [17, 3, 'Nov 14', 2], a2: [23, 5, 'Nov 9', 4], b1: [32, 6, 'Nov 15', 5], b2: [12, 2, 'Nov 11', 1], b3: [27, 4, 'Nov 6', 3] };
const MY_ANS = ['a1', 'a2'], THEIR_ANS = { jules: ['b2', 'b3'], maya: ['b1', 'b3'], eli: ['b1', 'b2'], anisa: ['b1', 'b3'] };
/* rooms on each profile: live rooms first, then drops they are waiting for */
const ROOM_WHEN = ['Hosted last night', 'Joined Nov 21', 'Waiting for the drop'];
const MY_ROOMS = ['velvet', 'hmhas', 'blonde'], THEIR_ROOMS = { jules: ['second', 'after', 'blonde'], maya: ['second', 'velvet', 'low'], eli: ['hmhas', 'after', 'blonde'], anisa: ['second', 'hmhas'] };
const SEED = {
  second: [['eli', 'came for one song, staying for the whole record', '41m', 7], ['soojin', 'the opener hits different with headphones', '35m', 9], ['maya', 'who put this on, I owe you', '29m', 4], ['jules', "track 3 is the best thing they've ever done, no notes", '24m', 12], ['anisa', 'the harmonies on the closer broke me open', '18m', 31],
    ['theo', 'phoebe taking the second verse was the right call', '11m', 8], ['maya', 'crying on the train, normal tuesday', '6m', 19], ['soojin', 'listening from seoul, 3 AM and fully awake', '2m', 5]],
  _: [['eli', 'okay this one is a grower', '14m', 11], ['theo', 'who mixed this, I need to send them flowers', '9m', 14], ['anisa', 'first listen and I already miss it', '4m', 6], ['soojin', 'the drums at 1:40', '1m', 3]],
};
const SERVICES = ['Spotify', 'Apple Music', 'YouTube Music'];
const INVITE_PAL = GLOW.red;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DROP_WINDOW = 6 * 3600; /* the lobby ring fills over the last six hours before a drop */

/* ── Figma frame names for every exported route, and where other routes land ── */
const FRAMES = {
  'rooms': 'Stereo / Rooms', 'rooms?p=1': 'Stereo / Rooms / Recommended', 'rooms?p=2': 'Stereo / Rooms / Opening soon slide', 'rooms?x=1': 'Stereo / Rooms / Expanded',
  'rooms?f=live': 'Stereo / Rooms / Live now', 'rooms?f=soon': 'Stereo / Rooms / Opening soon', 'rooms?f=friends': 'Stereo / Rooms / Friends in',
  'rooms?s=1': 'Stereo / Rooms / Search',
  'room/second': 'Stereo / Live room', 'room/second?x=1': 'Stereo / Live room / Comments up', 'room/second?o=listen': 'Stereo / Live room / Listen on',
  'lobby/blonde': 'Stereo / Drop lobby', 'lobby/blonde?remind=1': 'Stereo / Drop lobby / Reminder on',
  'profile': 'Stereo / Profile', 'profile?o=edit': 'Stereo / Profile / Edit profile', 'profile?o=invite': 'Stereo / Profile / Invite',
  'person/jules': 'Stereo / Friend profile', 'person/jules?o=more': 'Stereo / Friend profile / More', 'settings': 'Stereo / Settings',
};
const EXPORT = Object.keys(FRAMES);
/* any route not exported reuses the closest frame (same layout, different album or person) */
const frameFor = route => FRAMES[route] || (route.startsWith('room/') ? FRAMES['room/second' + (route.includes('o=listen') ? '?o=listen' : route.includes('x=1') ? '?x=1' : '')]
  : route.startsWith('lobby/') ? FRAMES['lobby/blonde' + (route.includes('remind=1') ? '?remind=1' : '')] : route.startsWith('person/') ? FRAMES['person/jules']
  : route.startsWith('rooms') ? (route.includes('s=1') ? FRAMES['rooms?s=1'] : route.includes('x=1') ? FRAMES['rooms?x=1'] : FRAMES['rooms']) : null);

/* ── helpers ── */
const pv = pal => `--b:${pal[0]};--g:${pal[1]};--k:${pal[2]};--x:${pal[3]}`;
const grain = (pal, cls = '', mood = 'haze') => `<div class="grain m-${mood} ${cls}" style="${pv(pal)}"><i></i></div>`;
const art = (t, cls = 'fine') => grain(t.pal, cls, t.mood);
const bars = c => `<span class="bars" style="--eqc:${c || '#E8606A'}"><i></i><i></i><i></i></span>`;
const fmt = sec => { sec = Math.max(0, Math.ceil(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : h ? `${h}h ${m}m` : m ? `${m}m ${s}s` : `${s}s`; };
/* drop lobby clock (Nov 30): fixed HH:MM:SS so the width never jumps as it ticks */
const parts = sec => { sec = Math.max(0, Math.ceil(sec)); const p2 = n => String(n).padStart(2, '0'); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  return [h, m, s].map(n => `<b>${[...p2(n)].map(d => `<s>${d}</s>`).join('')}</b>`).join('<i>:</i>'); };
/* every countdown chip reads like a timer, HH:MM:SS (hours run past 24 for drops more than a day out) */
const clk = sec => { sec = Math.max(0, Math.ceil(sec)); const p2 = n => String(n).padStart(2, '0'); return `${p2(Math.floor(sec / 3600))}:${p2(Math.floor(sec % 3600 / 60))}:${p2(sec % 60)}`; };
const cd = (st, k) => `<span class="clk" data-soon="${k}">${clk(st.soonLeft(k))}</span>`;
const ringPct = left => Math.max(4, Math.min(100, 100 * (1 - left / DROP_WINDOW))).toFixed(1);
const names = ks => { const f = ks.map(k => P[k].n.split(' ')[0]); return f.length === 1 ? f[0] : f.length === 2 ? `${f[0]} and ${f[1]}` : `${f.slice(0, -1).join(', ')} and ${f[f.length - 1]}`; };
const go = (id, to, tx = 'push', label = '') => `data-id="${id}" data-go="${to}" data-tx="${tx}"${label ? ` aria-label="${esc(label)}"` : ''}`;
const back = (id, label = 'Back') => `data-id="${id}" data-back="1" data-tx="back" aria-label="${label}"`;
const act = (id, a, v = '', result = '') => `data-id="${id}" data-act="${a}"${v !== '' ? ` data-v="${esc(v)}"` : ''}${result ? ` data-result="${result}"` : ''}`;
const toast = (id, msg, label = '') => `data-id="${id}" data-toast="${esc(msg)}"${label ? ` aria-label="${esc(label)}"` : ''}`;
const av = (k, s) => `<img class="av" src="${P[k].img}" width="${s}" height="${s}" style="width:${s}px;height:${s}px" alt="">`;
const orbitFace = (k, cx, cy, r, deg, id, s = 36) => { const a = deg * Math.PI / 180; const l = cx + r * Math.cos(a) - s / 2, t = cy - r * Math.sin(a) - s / 2;
  return `<button class="pal" data-who="${k}" ${go(id, 'person/' + k, 'push', P[k].n)} style="left:${l.toFixed(0)}px;top:${t.toFixed(0)}px;width:${s}px;height:${s}px;--ox:${(cx - l).toFixed(0)}px;--oy:${(cy - t).toFixed(0)}px">${av(k, s)}</button>`; };
const parse = route => { const [path, qs] = route.split('?'); const [name, arg] = path.split('/'); const q = {}; (qs || '').split('&').filter(Boolean).forEach(p => { const [a, b] = p.split('='); q[a] = decodeURIComponent(b || ''); }); return { name, arg, q, route }; };
const handle = (id, x) => `<button class="handle" ${go(id, '', 'none', x ? 'Pull down' : 'Pull up')}><i></i></button>`;
/* a sheet that drags between collapsed (hi) and expanded (lo) tops; each end is its own route */
const sheetAttrs = (collapsed, expanded, hi, lo) => `data-collapsed="${collapsed}" data-expanded="${expanded}" data-hi="${hi}" data-lo="${lo}"`;

const statChip = (st, k) => { const t = R[k]; return t.live ? `<span class="stat live">${bars(t.pal[1])}${t.live}</span>` : `<span class="stat soon">${ic('clock', 12, 2.5)}${cd(st, k)}</span>`; };
const cmHTML = (st, c, cls = '') => `<div class="cm ${cls}"><button ${go('room.comment.' + c.id + '.face', 'person/' + c.who, 'push', P[c.who].n)}>${av(c.who, 34)}</button>
          <div><div class="who">${P[c.who].n}<span>${c.tm}</span></div><div class="txt">${esc(c.t)}</div></div>
          <button class="like ${st.liked[c.id] ? 'on' : ''} ${st.pop === c.id ? 'pop' : ''}" ${act('room.comment.' + c.id + '.like', 'like', c.id)} aria-label="Like">${HEART}<span>${c.h + (st.liked[c.id] ? 1 : 0)}</span></button></div>`;
/* the room keeps talking: new lines arrive at the bottom and push older ones up, like a live chat */
const CHATTER = [['eli', 'okay who else is replaying 1:42'], ['maya', 'the harmonies again, I can\'t'], ['theo', 'my roommate walked in and stayed'], ['anisa', 'volume all the way up for this one'], ['soojin', 'saving this whole room for later'], ['jules', 'this is the song I was telling you about']];
const roomTile = (st, k, id) => { const t = R[k], live = !!t.live;
  return `<button class="tile ${live ? '' : 'waiting'}" style="${pv(t.pal)}" ${go(id, (live ? 'room/' : 'lobby/') + k, 'push', t.n)}>
    ${art(t)}<div class="floor"></div><span class="rec ${live ? 'spin' : ''}"></span>${statChip(st, k)}
    <span class="nm"><b>${esc(t.n)}</b><span>${esc(t.a)}</span></span></button>`; };

/* ── screens. Each returns { cls, light (white status bar), tab, html } ── */
const S = {
  rooms(st, { q }) {
    const f = q.f || 'all', x = q.x === '1', s = q.s === '1', r = R.second;
    const rq = (ff, xx) => { const a = []; if (ff && ff !== 'all') a.push('f=' + encodeURIComponent(ff)); if (xx) a.push('x=1'); return 'rooms' + (a.length ? '?' + a.join('&') : ''); };
    const stat = k => statChip(st, k);
    const tile = (k, ctx) => roomTile(st, k, `rooms.${ctx}.${k}`);
    const who = k => { const t = R[k], fr = t.friends;
      if (t.live) return fr.length ? `<span class="faces">${fr.map(p => av(p, 24)).join('')}</span><span>${names(fr)} ${fr.length > 1 ? 'are' : 'is'} in</span>` : `<span>Open now</span>`;
      return fr.length ? `<span class="faces">${fr.map(p => av(p, 24)).join('')}</span><span>${names(fr)} ${fr.length > 1 ? 'are' : 'is'} waiting</span>` : `<span>Opens in ${fmt(st.soonLeft(k))}</span>`; };
    const explore = (list, title) => {
      const pop = st.sortX === 'pop', genreView = GENRES.includes(f) || f === 'friends';
      const groups = !pop && !genreView ? GENRES.map(g => [g, list.filter(k => R[k].gen === g)]).filter(([, l]) => l.length)
        : [[null, pop ? [...list].sort((a, b) => (R[b].live || 0) - (R[a].live || 0)) : list]];
      const order = groups.flatMap(([, l]) => l); const open = order.includes(st.sleeve) ? st.sleeve : order[0];
      const sleeve = k => { const t = R[k], live = !!t.live;
        return `<div class="slv ${k === open ? 'open' : ''} ${live ? '' : 'waiting'}" style="${pv(t.pal)}" role="button" tabindex="0" ${act('rooms.crate.' + k, 'sleeve', k)} aria-label="${esc(t.n)}">
          ${art(t)}<div class="floor"></div><span class="rec ${live ? 'spin' : ''}"></span>
          <span class="spine"><span class="nm"><b>${esc(t.n)}</b><span class="sub">${esc(t.a)}${stat(k)}</span></span></span>
          <span class="more"><span class="who">${who(k)}</span><button class="pill cream sm" ${go('rooms.crate.' + k + '.enter', (live ? 'room/' : 'lobby/') + k, 'push')}>${live ? 'Step in' : 'Wait inside'}</button></span></div>`; };
      return `<div class="sec"><h2>${title}</h2><button class="act sort" ${act('rooms.explore.sort', 'sortx')}>${ic('sort', 15, 2)}${pop ? 'Most joined' : 'For you'}</button></div>
        <div class="crate">${groups.map(([g, l]) => `${g ? `<div class="divider"><span>${g}</span></div>` : ''}<div class="stack">${l.map(sleeve).join('')}</div>`).join('')}</div>`; };
    const roomRow = (k, id) => { const t = R[k], live = !!t.live;
      return `<button class="trow2" ${go(id, (live ? 'room/' : 'lobby/') + k, 'push', t.n)}><span class="disc ${live ? '' : 'rest'}" style="${pv(t.pal)}">${art(t)}<span class="rec ${live ? 'spin' : ''}"></span></span>
        <span class="t"><b>${esc(t.n)}</b><span>${esc(t.a)}</span>${live ? '' : `<span class="opens">${ic('clock', 13, 2.4)}Opens in ${cd(st, k)}</span>`}</span>
        ${live ? `<span class="stat ink">${bars('#650F14')}${t.live}</span>` : ''}</button>`; };
    const search = () => {
      const qq = (st.query || '').toLowerCase().trim();
      const ks = [...LIVE, ...SOON].filter(k => [R[k].n, R[k].a, R[k].gen].some(v => v.toLowerCase().includes(qq)));
      const artists = [...new Set(ks.map(k => R[k].a))].filter(a => a.toLowerCase().includes(qq));
      const GPAL = { Indie: GLOW.red, 'R&B': GLOW.deepGreen, Pop: GLOW.blue, 'Hip-Hop': GLOW.green };
      const genre = g => { const n = [...LIVE, ...SOON].filter(k => R[k].gen === g), live = n.filter(k => R[k].live).length;
        return `<button class="gcard" style="${pv(GPAL[g])}" ${act('rooms.search.genre.' + g.toLowerCase().replace(/[^a-z]/g, ''), 'query', g)}>${grain(GPAL[g], '', 'haze')}<span class="rec ${live ? 'spin' : ''}"></span><b>${esc(g)}</b><span class="gst">${live ? `${bars('#fff')}${live} live` : `${ic('clock', 12, 2.5)}Soon`}</span></button>`; };
      const recent = ['boygenius', 'Frank Ocean', 'late night R&B'];
      return `<div class="sbar"><label class="field">${ic('search', 19)}<input data-id="rooms.search.field" data-input="query" value="${esc(st.query || '')}" placeholder="Albums, artists or genres" enterkeyhint="search"></label>
          <button class="cancel" ${go('rooms.search.cancel', 'rooms', 'unsearch')}>Cancel</button></div>
        <div class="sres">${qq ? (ks.length ? `${artists.length ? `<div class="sec"><h2>Artists</h2></div><div class="arts">${artists.slice(0, 4).map(a => `<button class="achip" ${act('rooms.search.artist.' + a.toLowerCase().replace(/[^a-z]/g, ''), 'query', a)}>${ic('disc', 16, 2)}${esc(a)}</button>`).join('')}</div>` : ''}
            <div class="sec"><h2>Rooms</h2></div><div class="trend">${ks.map(k => roomRow(k, 'rooms.search.row.' + k)).join('')}</div>`
            : `<div class="empty"><b>No rooms for "${esc(st.query)}" yet</b><span>Try an artist, an album or a genre</span></div>`)
          : `<div class="sec"><h2>Recent</h2></div><div class="recent">${recent.map(t => `<button class="rrow" ${act('rooms.search.recent.' + t.toLowerCase().replace(/[^a-z]/g, ''), 'query', t)}><i class="ri">${ic('recent', 17, 2)}</i><span>${esc(t)}</span>${ic('out', 15, 2.2)}</button>`).join('')}</div>
            <div class="sec"><h2>Browse by genre</h2></div><div class="genres">${GENRES.map(genre).join('')}</div>
            <div class="sec"><h2>Live right now</h2></div><div class="trend">${[...LIVE].sort((a, b) => R[b].live - R[a].live).slice(0, 3).map(k => roomRow(k, 'rooms.search.live.' + k)).join('')}</div>`}</div>`; };
    const pool = f === 'all' ? null : f === 'live' ? LIVE : f === 'soon' ? SOON : f === 'friends' ? [...LIVE, ...SOON].filter(k => R[k].friends.length) : [...LIVE, ...SOON].filter(k => R[k].gen === f);
    const soonList = ks => `<div class="soonl">${ks.map(k => { const t = R[k], on = st.remind[k];
      return `<div class="srow"><button class="sgo" ${go('rooms.soon.' + k, 'lobby/' + k, 'push', t.n)}><span class="disc rest" style="${pv(t.pal)}">${art(t)}<span class="rec"></span></span>
        <span class="t"><b>${esc(t.n)}</b><span>${esc(t.a)}</span><span class="opens">${ic('clock', 13, 2.4)}Opens in ${cd(st, k)}</span></span></button>
        <button class="bell ${on ? 'on' : ''}" ${act('rooms.soon.' + k + '.bell', 'bell', k)} aria-label="${on ? 'Reminder on' : 'Remind me'}">${ic(on ? 'check' : 'bell', 19, 2.2)}</button></div>`; }).join('')}</div>`;
    const trend = [...LIVE].sort((a, b) => R[b].live - R[a].live).slice(0, 3);
    const trending = `<div class="sec"><h2>Trending now</h2><button class="act" ${go('rooms.trending.all', rq('live', x), 'none')}>See all</button></div>
      <div class="trend">${trend.map((k, i) => { const t = R[k]; return `<button class="trow2" ${go('rooms.trending.' + k, 'room/' + k, 'push', t.n)}>
        <span class="rank">${i + 1}</span><span class="disc" style="${pv(t.pal)}">${art(t)}<span class="rec spin"></span></span>
        <span class="t"><b>${esc(t.n)}</b><span>${esc(t.a)}</span>${FOF[k] ? `<span class="fofs" aria-label="Friends of friends inside">${FOF[k].map(p => av(p, 22)).join('')}</span>` : ''}</span>
        <span class="stat ink">${bars('#650F14')}${t.live}</span></button>`; }).join('')}</div>`;
    const body = f === 'all'
      ? `${trending}<div class="sec"><h2>Opening soon</h2><button class="act" ${go('rooms.soon.all', rq('soon', x), 'none')}>See all</button></div>${soonList(SOON.slice(0, 3))}${explore(LIVE.slice(1), 'Explore')}`
      : explore(pool, { live: 'Live now', soon: 'Opening soon', friends: 'Your friends are in' }[f] || f);
    const chips = [['all', 'All'], ['live', 'Live now'], ['soon', 'Opening soon'], ['friends', 'Friends in'], ...GENRES.map(g => [g, g])];
    if (q.p !== undefined) st.spot = +q.p; const spot = st.spot, [sk] = SPOT[spot] || SPOT[0], sp = R[sk], spLive = !!sp.live, spTo = (spLive ? 'room/' : 'lobby/') + sk;
    const spFaces = sp.friends.length ? sp.friends.slice(0, 2) : ['anisa', 'theo'];
    const anim = st.spotIn ? (st.spotIn > 0 ? 'in-r' : 'in-l') : ''; st.spotIn = 0;
    return { cls: 'v-rooms', light: true, tab: s ? null : 'rooms', html: `
      <section class="stage on-grain" style="${pv(sp.pal)}">${art(sp, '')}<div class="vig"></div>
        <div class="top"><img class="logo" src="img/stereo-wordmark-cream.png" alt="Stereo"><div class="trow"><h1 class="title">Listening Rooms</h1><button class="info" data-id="rooms.info" aria-label="How rooms work" aria-describedby="rooms-info-tip">${ic('info', 22, 1.9)}<span class="itip" role="tooltip" id="rooms-info-tip"><b>How rooms work</b>Everyone in a room hears the same album at the same moment, each in their own music app. Hop into a live one, or set a reminder for a drop.</span></button></div></div>
        ${spLive ? `<button class="stat live stagechip" ${go('rooms.stage.listening', spTo, 'push', sp.live + ' listening')}>${bars(sp.pal[1])}${sp.live}</button>`
          : `<button class="stat soon stagechip" ${go('rooms.stage.countdown', spTo, 'push', 'Opens soon')}>${ic('clock', 12, 2.5)}${cd(st, sk)}</button>`}
        <div class="spotin ${anim}"><div class="orbit"></div><button class="rec ${spLive ? 'spin' : ''}" ${go('rooms.stage.record', spTo, 'push', 'Open ' + sp.n)}></button>
        ${orbitFace(spFaces[0], 201, 300, 118, 166, 'rooms.stage.' + spFaces[0])}${spFaces[1] ? orbitFace(spFaces[1], 201, 300, 118, 24, 'rooms.stage.' + spFaces[1]) : ''}</div>
        <div class="who ${anim}"><button ${go('rooms.stage.album', spTo, 'push', sp.n)}><div class="eyebrow">Suggested for you</div><div class="name">${esc(sp.n)}</div><div class="by">${esc(sp.a)}</div></button>
          <button class="pill cream" ${go('rooms.stage.tunein', spTo, 'push')}>${spLive ? `${ic('headphones', 17, 2.1)}Tune in` : `${ic('bell', 17, 2.1)}Wait inside`}</button></div>
        <div class="dots" role="tablist" aria-label="Featured rooms">${SPOT.map(([k], i) => `<button role="tab" aria-selected="${i === spot}" class="${i === spot ? 'on' : ''}" ${act('rooms.stage.dot' + (i + 1), 'spot', i, i ? 'rooms?p=' + i : 'rooms')} aria-label="${esc(R[k].n)}"></button>`).join('')}</div>
      </section>
      ${s ? `<section class="sheet open searching"><div class="scroll" data-scroll="rooms.search">${search()}</div></section>`
      : `<section class="sheet ${x ? 'open' : ''}" ${sheetAttrs(rq(f, false), rq(f, true), 478, 64)}>
        ${handle('rooms.sheet.handle', x)}
        <div class="scroll" data-scroll="rooms.sheet">
        <button class="field searchbar" ${go('rooms.search', 'rooms?s=1', 'search', 'Search albums, artists or genres')}>${ic('search', 19)}<span>Search albums, artists or genres</span></button>
        <div class="chips">${chips.map(([k, l]) => `<button class="chip ${f === k ? 'on' : ''}" ${go('rooms.filter.' + k.toLowerCase().replace(/[^a-z]/g, ''), rq(k, x), 'none')}>${esc(l)}</button>`).join('')}</div>
        ${body}</div></section>`}` };
  },
  room(st, { arg, q }) {
    const k = R[arg] && R[arg].live ? arg : 'second', r = R[k], [track, at, len, pct] = r.track, x = q.x === '1';
    const cs = st.comments(k), sort = st.sortC[k] || 'latest';
    const list = sort === 'top' ? [...cs].sort((a, b) => b.h + (st.liked[b.id] ? 1 : 0) - a.h - (st.liked[a.id] ? 1 : 0)) : cs;
    const faces = [...r.friends, ...['anisa', 'theo'].slice(0, 4 - r.friends.length)];
    const angles = [150, 30, 210, 330];
    const on = st.reacted[k];
    return { cls: 'v-room', light: true, html: `
      <section class="stage on-grain">${art(r, '')}<div class="vig"></div>
        <div class="bar"><button class="round glass" ${back('room.back')}>${ic('back', 20, 2.2)}</button><img class="logo mid" src="img/stereo-wordmark-cream.png" alt="Stereo">
          <button class="stat live" ${toast('room.listeners', `${r.live} people are in this room`, `${r.live} listening`)}>${bars(r.pal[1])}${r.live}</button></div>
        <div class="orbit" style="left:75px;top:110px;width:252px;height:252px"></div>
        <span class="spinwrap" style="left:103px;top:138px;width:196px;height:196px"><span class="rec spin"></span></span>
        ${faces.map((p, i) => orbitFace(p, 201, 236, 126, angles[i], 'room.face.' + p, 38)).join('')}
        <div class="np"><button class="track" ${toast('room.track.listen', `Opening ${track} in ${st.service}`, `Listen to ${track} on ${st.service}`)}>${esc(track)}${ic('out', 18, 2.2)}</button><div class="by">${esc(r.n)} by ${esc(r.a)}</div>
          <div class="prog" style="--p:${pct}%"><i></i></div><div class="times"><span>${at}</span><span>${len}</span></div>
          <div class="acts"><button class="pill cream" ${go('room.listen', `room/${k}?o=listen`, 'sheet')}>${logo(st.service, 20)}Listen on ${st.service}</button>
            <button class="round glass react ${on ? 'on' : ''}" ${act('room.react', 'react', k)} aria-label="Send hearts to the room">${HEART}</button></div></div>
      </section>
      <section class="sheet ${x ? 'open' : ''}" ${sheetAttrs('room/' + k, `room/${k}?x=1`, 560, 112)}>
        ${handle('room.sheet.handle', x)}
        <div class="shead"><h2>Comments</h2><div class="seg"><button class="${sort === 'top' ? 'on' : ''}" ${act('room.sort.top', 'sort', 'top')}>Top</button><button class="${sort === 'latest' ? 'on' : ''}" ${act('room.sort.latest', 'sort', 'latest')}>Latest</button></div></div>
        <div class="comments scroll ${sort === 'latest' ? 'chatflow' : ''}" data-scroll="room.comments">${list.map(c => cmHTML(st, c)).join('')}</div>
        <div class="composer"><label class="field">${ic('comment', 18)}<input data-id="room.composer.field" data-input="draft" value="${esc(st.draft || '')}" placeholder="Say something"></label>
          <button class="send" ${act('room.composer.send', 'post', k)} aria-label="Send">${ic('send', 20, 2.4)}</button></div>
      </section>
      ${q.o === 'listen' ? `<button class="scrim" ${go('listen.scrim', 'room/' + k, 'close', 'Close')}></button>
        <div class="osheet" data-close="room/${k}"><div class="grab"></div><div class="ohead"><div><h2>Listen on</h2><div class="sub">Everyone in the room hears it in their own app</div></div><button class="round raised" ${go('listen.close', 'room/' + k, 'close', 'Close')}>${ic('close', 18, 2.2)}</button></div>
          <div class="svc">${SERVICES.map(s => `<button ${act('listen.service.' + s.toLowerCase().replace(/[^a-z]/g, ''), 'svc', s)}><span class="dot">${logo(s, 34)}</span>${s}${st.service === s ? `<span class="ck">${ic('check', 20, 2.4)}</span>` : ''}</button>`).join('')}</div>
          <button class="pill red wide" data-id="listen.open" data-go="room/${k}" data-tx="close" data-toast="Opening ${st.service}. The room keeps going here">Open in ${st.service}</button></div>` : ''}` };
  },
  lobby(st, { arg, q }) {
    const k = R[arg] && R[arg].soon ? arg : 'blonde', r = R[k];
    const on = q.remind === '1' || st.remind[k];
    const fr = r.friends.length ? r.friends : ['jules'], left = st.soonLeft(k);
    return { cls: 'v-lobby', light: true, html: `
      <div class="on-grain full">${art(r, '')}<div class="vig"></div>
        <div class="bar"><button class="round glass" ${back('lobby.back')}>${ic('back', 20, 2.2)}</button><img class="logo mid" src="img/stereo-wordmark-cream.png" alt="Stereo"><button class="round glass" ${toast('lobby.share', 'Share preview. Nothing was sent', 'Share')}>${ic('share', 19)}</button></div>
        <div class="disc" data-ring="${k}" style="--p:${ringPct(left)}"><span class="glow"></span><span class="ring"></span><span class="rec"></span></div>
        <div class="copy"><div class="name">${esc(r.n)}</div><div class="by">${esc(r.a)}</div></div>
        <div class="count"><div class="lab">Room opens in</div><div class="num" data-count="${k}">${parts(left)}</div></div>
        <div class="wait"><span class="faces">${fr.map(p => `<button ${go('lobby.waiting.' + p, 'person/' + p, 'push', P[p].n)}>${av(p, 30)}</button>`).join('')}</span><span>${names(fr)} ${fr.length > 1 ? 'are' : 'is'} waiting</span></div>
        <div class="cta"><button class="pill wide cream" ${act('lobby.remind', 'remind', k, on ? `lobby/${k}` : `lobby/${k}?remind=1`)}>${on ? `${ic('check', 20, 2.4)}Reminder on` : `${ic('bell', 20)}Remind me at the drop`}</button>
          <button class="presave" ${toast('lobby.presave', 'Pre-save preview. Your library is unchanged')}>${logo(st.service, 18)}Pre-save on ${st.service}</button></div>
      </div>` };
  },
  profile(st, { q }) { return S.prof(st, 'me', q); },
  person(st, { arg, q }) {
    const who = P[arg] && arg !== 'me' ? arg : 'jules', p = P[who];
    if (p.pin) return S.prof(st, who, q);
    return { cls: 'v-prof', light: false, html: `
      <div class="page scroll" data-scroll="person.page">
        <div class="bar"><button class="round raised" ${back('person.back')}>${ic('back', 20, 2.2)}</button></div>
        <div class="phead solo"><span class="sleeve"><span class="rec"></span><img class="ph" src="${p.img}" alt=""></span>
          <div class="id"><div class="nm">${esc(p.n)}</div><div class="h">@${esc(p.h)}</div></div></div>
      </div>` };
  },
  prof(st, who, q) {
    const me = who === 'me', p = P[who], pin = ANS[p.pin], fr = st.friends[who] !== false;
    const room = !me && p.room ? R[p.room] : null;
    const answers = (me ? MY_ANS : THEIR_ANS[who] || ['b1']).map(id => [id, ANS[id]]);
    const pre = me ? 'profile' : 'person', blocked = !me && !!st.blocked[who], first = p.n.split(' ')[0];
    const tab = st.ptab[who] || 'prompts', roomsL = me ? MY_ROOMS : THEIR_ROOMS[who] || ['second'];
    /* Dec 1 review (Esther): answers follow Winston's prompt feed. Flat entries split by a recessed divider, the prompt in red,
       the song in caps, the full answer, then likes, comments, shares and a small Listen pill */
    const card = (id, a, i, pinned) => { const [likes, cms, day, shares] = ANS_META[id] || [6, 1, 'Nov 12', 1];
      const lk = 'ans-' + id, on = !!st.liked[lk], body = ANS_LONG[id], open = !!st.more[id];
      return `<article class="a ${pinned ? 'pinned' : ''}"><div class="hd"><span class="p">${esc(a.p)}</span><span class="d">${day}</span></div>
        <div class="tk"><b class="q">${esc(a.s)}</b>${body ? `<p class="body ${pinned && !open ? 'clamp' : ''}">${esc(body)}</p>` : ''}${body && pinned ? `<button class="more" ${act(`${pre}.answer.${id}.more`, 'more', id)}>${open ? 'Show less' : 'Read more'}</button>` : ''}
        <div class="foot"><div class="rx"><button class="rb like ${on ? 'on' : ''} ${st.pop === lk ? 'pop' : ''}" ${act(`${pre}.answer.${id}.like`, 'like', lk)} aria-label="Like">${HEART}<span>${likes + (on ? 1 : 0)}</span></button><button class="rb" ${toast(`${pre}.answer.${id}.comments`, 'Comments on answers are coming soon', 'Comments')}>${CHAT}<span>${cms}</span></button><button class="rb" ${toast(`${pre}.answer.${id}.share`, 'Share preview. Nothing was sent', 'Share')}>${PLANE}<span>${shares}</span></button></div>
        <button class="listen" ${toast(pinned ? `${pre}.pinned.listen` : `${pre}.answer.${i + 1}.listen`, `Opening ${a.s} in ${st.service}`, `Listen to ${a.s} by ${a.a} on ${st.service}`)}>${logo(st.service, 16)}${ic('out', 12, 2.2)}</button></div></div></article>`; };
    const html = `
      <div class="page scroll" data-scroll="${pre}.page">
        <div class="bar">${me ? '' : `<button class="round raised" ${back('person.back')}>${ic('back', 20, 2.2)}</button>`}<img class="logo" src="img/stereo-wordmark-black.png" alt="Stereo">
          ${me ? `<button class="round raised" ${go('profile.settings', 'settings', 'push', 'Menu')}>${ic('menu', 20, 2)}</button>` : `<button class="round raised" ${go('person.more', `person/${who}?o=more`, 'sheet', 'More')}>${ic('dots', 22, 3)}</button>`}</div>
        <div class="phead"><span class="sleeve"><span class="rec"></span><img class="ph" src="${P[who].img}" alt=""><button class="sticker" data-id="${pre}.streak" aria-label="${p.streak} day streak" aria-describedby="${pre}-streak-tip">${ic('flame', 13, 2.4)}${p.streak}<span class="stip" role="tooltip" id="${pre}-streak-tip"><b>${p.streak} day streak</b>${me ? 'Answer today\'s prompt to keep it going' : `${esc(p.n.split(' ')[0])} has answered the daily prompt ${p.streak} days in a row`}</span></button></span>
          <div class="id"><div class="nm">${p.n}</div><button class="h" data-id="${pre}.handle" data-copy="@${p.h}" aria-label="Copy @${p.h}">@${p.h}${ic('copy', 13, 2)}</button>
            <div class="pstats">${[['friends', 0], ['answers', 1], ['rooms', 2]].map(([l, i]) => `<div><b>${p.counts[i]}</b><span>${l}</span></div>`).join('')}</div></div></div>
        <div class="btns">${me ? `<button class="pill lift" ${go('profile.edit', 'profile?o=edit', 'sheet')}>${ic('edit', 17, 2)}Edit profile</button><button class="pill lift" ${go('profile.invite', 'profile?o=invite', 'sheet')}>${ic('invite', 18)}Invite a friend</button>`
          : blocked ? `<button class="pill lift" ${act('person.unblock', 'block', who)}>Unblock ${esc(first)}</button>`
          : `<button class="pill lift" ${act('person.friend', 'friend', who)}>${fr ? `${ic('check', 18, 2.4)}Friends` : `${ic('invite', 18)}Add friend`}</button><button class="pill lift" ${toast('person.message', 'Messages are coming later. Join their room instead')}>${ic('comment', 17)}Message</button>`}</div>
        ${room ? `<div class="sec"><h2>In a room now</h2></div><div class="livecard" style="${pv(room.pal)}">${art(room)}<span class="mini"><span class="rec spin"></span></span><span class="t"><span>${p.n.split(' ')[0]} is listening to</span><b>${esc(room.n)}</b></span><button class="pill red" ${go('person.join', 'room/' + p.room, 'push')}>Join</button></div>` : ''}
        <div class="sec"><h2>Pinned</h2></div>
        <div class="ans">${card(p.pin, pin, 0, true)}</div>
        <div class="ptabs" role="tablist"><button role="tab" aria-selected="${tab === 'prompts'}" aria-label="Prompts" class="${tab === 'prompts' ? 'on' : ''}" ${act(pre + '.tab.prompts', 'ptab', who + ':prompts')}>${ic('prompt', 24, 1.9)}</button><button role="tab" aria-selected="${tab === 'rooms'}" aria-label="Rooms" class="${tab === 'rooms' ? 'on' : ''}" ${act(pre + '.tab.rooms', 'ptab', who + ':rooms')}>${ic('rooms', 24, 1.9)}</button></div>
        ${tab === 'rooms' ? `<div class="prooms">${roomsL.map((k, i) => { const t = R[k], live = !!t.live; return `<button class="prow" ${go(`${pre}.rooms.${k}`, (live ? 'room/' : 'lobby/') + k, 'push', t.n)}>
          <span class="disc ${live ? '' : 'rest'}" style="${pv(t.pal)}">${art(t)}<span class="rec ${live ? 'spin' : ''}"></span></span>
          <span class="t"><b>${esc(t.n)}</b><span>${esc(t.a)}</span><span class="when">${ROOM_WHEN[i] || ''}</span></span>
          ${live ? `<span class="stat ink">${bars('#650F14')}${t.live}</span>` : `<span class="stat ink">${ic('clock', 12, 2.5)}${cd(st, k)}</span>`}</button>`; }).join('')}</div>`
          : `<div class="ans">${answers.map(([id, a], i) => card(id, a, i, false)).join('')}</div>`}
      </div>
      ${!me && q.o === 'more' ? `<button class="scrim" ${go('more.scrim', 'person/' + who, 'close', 'Close')}></button>
        <div class="osheet more" data-close="person/${who}"><div class="grab"></div><div class="ohead"><h2>${esc(p.n)}</h2><button class="round raised" ${go('more.close', 'person/' + who, 'close', 'Close')}>${ic('close', 18, 2.2)}</button></div>
          <div class="mrows"><button data-id="more.share" data-go="person/${who}" data-tx="close" data-toast="Share preview. Nothing was sent">${PLANE}Share profile</button>
          <button class="danger" ${act('more.block', 'block', who)}>${ic('close', 20, 2.2)}${blocked ? `Unblock ${esc(first)}` : `Block ${esc(first)}`}</button></div>
          <p class="mnote">${blocked ? `${esc(first)} can see your profile again once you unblock them.` : `${esc(first)} won't be able to see your profile, answers or rooms. We won't tell them.`}</p></div>` : ''}
      ${me && q.o === 'invite' ? `<button class="scrim" ${go('invite.scrim', 'profile', 'close', 'Close')}></button>
        <div class="osheet invite" data-close="profile"><div class="grab"></div><div class="ohead"><h2>Invite a friend to listen</h2><button class="round raised" ${go('invite.close', 'profile', 'close', 'Close')}>${ic('close', 18, 2.2)}</button></div>
          <div class="share" style="${pv(INVITE_PAL)}">${grain(INVITE_PAL, '')}<div class="vig soft"></div><span class="rec spin"></span>
            <div class="in"><img class="logo" src="img/stereo-wordmark-cream.png" alt="Stereo">${av('me', 64)}<div class="q">Ari wants to listen with you</div><div class="spinning">${bars('#F3C978')}<span>Spinning <b>${esc(pin.s)}</b> by ${esc(pin.a)}</span></div></div></div>
          <div class="row2"><button class="pill lift" ${toast('invite.copy', 'Link copied. Paste it anywhere')}>${ic('copy', 18)}Copy link</button><button class="pill red" ${toast('invite.share', 'Share sheet preview. Nothing was sent')}>${ic('share', 18)}Share</button></div></div>` : ''}
      ${me && q.o === 'edit' ? `<button class="scrim" ${go('edit.scrim', 'profile', 'close', 'Close')}></button>
        <div class="osheet edit" data-close="profile"><div class="grab"></div><div class="ohead"><div><h2>Edit profile</h2><div class="sub">What friends see when they open your profile</div></div><button class="round raised" ${go('edit.close', 'profile', 'close', 'Close')}>${ic('close', 18, 2.2)}</button></div>
          <div class="photo">${av('me', 72)}<button ${toast('edit.photo', 'Photo picker preview')}>Change photo</button></div>
          <label class="fld"><span class="lab">Name</span><span class="field"><input data-id="edit.name" value="${p.n}"></span></label>
          <label class="fld"><span class="lab">Username</span><span class="field"><span class="at">@</span><input data-id="edit.username" value="${p.h}"></span></label>
          <div class="fld"><span class="lab">Pinned answer</span><button class="pinrow" ${toast('edit.pinned', 'Pick any answer to pin it to the top of your profile')}><span class="th" style="${pv(pin.pal)}">${art(pin)}</span><span class="t"><b>${esc(pin.q)}</b><span>${esc(pin.s)} by ${esc(pin.a)}</span></span><span class="chg">Change</span></button></div>
          <button class="pill red wide" data-id="edit.save" data-go="profile" data-tx="close" data-toast="Profile saved">Save</button></div>` : ''}`;
    return { cls: 'v-prof', light: false, tab: me ? 'profile' : null, html };
  },
  settings(st) {
    return { cls: 'v-set', light: false, html: `
      <div class="head"><button class="round raised" ${back('settings.back')}>${ic('back', 20, 2.2)}</button><img class="logo" src="img/stereo-wordmark-black.png" alt="Stereo"></div>
      <div class="body scroll" data-scroll="settings.body">
        <h1 class="title">Settings</h1>
        <div class="grp"><label><span class="lab">Email</span><span class="field"><input data-id="settings.email" value="ari@example.com"></span></label></div>
        <div class="grp"><span class="lab">Listen on</span><div class="chips">${SERVICES.map(s => `<button class="chip ${st.service === s ? 'on' : ''}" ${act('settings.service.' + s.toLowerCase().replace(/[^a-z]/g, ''), 'svc', s)}>${logo(s, 18)}${s}</button>`).join('')}</div></div>
        <div class="grp"><span class="lab">Notifications</span>${[['daily', 'Daily prompt'], ['drops', 'Drop reminders'], ['joins', 'Friends in rooms']].map(([k, l]) => `<button class="tog" ${act('settings.notify.' + k, 'tog', k)}>${l}<span class="sw ${st.toggles[k] ? 'on' : ''}"></span></button>`).join('')}</div>
        <div class="grp"><span class="lab">Privacy</span><button class="tog" ${act('settings.notify.private', 'tog', 'private')}>Hide my rooms from friends<span class="sw ${st.toggles.private ? 'on' : ''}"></span></button></div>
        <button class="logout" ${toast('settings.logout', 'Logging out is off in the prototype')}>Log out</button>
      </div>` };
  },
};

/* ── the app ── */
class App {
  constructor(host, o = {}) {
    this.o = o; this.t0 = Date.now();
    this.st = { service: 'Spotify', remind: {}, liked: {}, reacted: {}, friends: { jules: false }, sortC: {}, toggles: { daily: true, drops: true, joins: false, private: false }, posted: {}, more: {}, blocked: {}, query: '', draft: '', sleeve: null, sortX: 'for', pop: null, spot: 0, spotIn: 0, ptab: {},
      soonLeft: k => R[k].soon - (o.freeze ? 0 : (Date.now() - this.t0) / 1000),
      comments: k => [...(SEED[k] || SEED._).map(([who, t, tm, h], i) => ({ id: `${k}${i}`, who, t, tm, h })), ...(this.st.posted[k] || [])] };
    host.innerHTML = `<div class="screen ${o.freeze ? 'freeze' : ''} ${o.art ? 'art' : ''}"><div class="status">${STATUS}</div><div class="island"></div><div class="toast"></div><div class="homebar"></div></div>`;
    this.sc = host.querySelector('.screen'); this.toastEl = this.sc.querySelector('.toast');
    this.stack = [];
    this.sc.addEventListener('click', e => this.click(e));
    this.sc.addEventListener('input', e => { const k = e.target.dataset.input; if (!k) return; this.st[k] = e.target.value; if (k === 'query') this.refresh(true); });
    this.sc.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.input === 'draft') { e.preventDefault(); this.post(parse(this.top()).arg); } });
    this.sc.addEventListener('pointerdown', e => this.drag(e));
    this.chat = 0;
    if (!o.freeze) setInterval(() => { const v = this.sc.querySelector('.view.v-room:not(.leaving)'), box = v && v.querySelector('.comments.chatflow'); if (!box || document.hidden) return;
      const k = parse(v.dataset.route).arg || 'second', [who, t] = CHATTER[this.chat++ % CHATTER.length], c = { id: `${k}live${Date.now()}`, who, t, tm: 'now', h: 0 };
      (this.st.posted[k] = this.st.posted[k] || []).push(c); box.insertAdjacentHTML('beforeend', cmHTML(this.st, c, 'in')); box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
      const f = v.querySelector(`.stage .pal[data-who="${who}"]`); if (f && !REDUCE) { f.classList.remove('ping'); f.offsetWidth; f.classList.add('ping'); } if (window.StereoFX) StereoFX.kick(.12); }, 6500);
    this.sc.addEventListener('pointerdown', e => this.carousel(e));
    this.go(o.start || 'rooms', 'none');
    if (!o.freeze) this.timer = setInterval(() => this.tick(), 1000);
  }
  scale() { return this.sc.getBoundingClientRect().width / 402; }
  /* every sheet with a handle drags between its two tops; overlay sheets drag down to close */
  drag(e) {
    if (this.o.freeze) return;
    const k = this.scale(), base = this.sc.getBoundingClientRect();
    const os = e.target.closest('.osheet[data-close]');
    if (os) {
      const r = os.getBoundingClientRect(); if ((e.clientY - r.top) / k > 64 || e.target.closest('button:not(.grab)')) return;
      const y0 = e.clientY; let dy = 0; os.style.animation = 'none'; os.style.transition = 'none';
      const mv = ev => { dy = Math.max(0, (ev.clientY - y0) / k); os.style.transform = `translateY(${dy}px)`; };
      const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
        if (dy > 4) this.skipClick = true;
        os.style.transition = 'transform .3s var(--ease)';
        if (dy > 90) { os.style.transform = 'translateY(100%)'; const s = this.sc.querySelector('.view:not(.leaving) .scrim'); if (s) s.style.opacity = '0'; setTimeout(() => this.go(os.dataset.close, 'none'), 280); }
        else os.style.transform = ''; };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); return;
    }
    const sh = e.target.closest('.sheet[data-hi]'); if (!sh) return;
    const r = sh.getBoundingClientRect(), y0 = e.clientY, top0 = (r.top - base.top) / k, hi = +sh.dataset.hi, lo = +sh.dataset.lo;
    if ((e.clientY - r.top) / k > 44 && !e.target.closest('.handle')) return;
    let moved = false; sh.style.transition = 'none';
    const vw = sh.closest('.view'); vw.style.transition = 'none';
    const mv = ev => { const dy = (ev.clientY - y0) / k; if (Math.abs(dy) > 4) moved = true; if (moved) { const tp = Math.min(hi, Math.max(lo, top0 + dy)); sh.style.top = tp + 'px'; vw.style.setProperty('--sp', ((hi - tp) / (hi - lo)).toFixed(3)); } };
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
      if (!moved) { sh.style.transition = ''; sh.style.top = ''; vw.style.transition = ''; return; }
      this.skipClick = true; const now = parseFloat(sh.style.top), wasOpen = top0 < (hi + lo) / 2;
      const open = wasOpen ? now < lo + (hi - lo) * .25 : now < hi - (hi - lo) * .25;
      this.settle(sh, open); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up);
  }
  settle(sh, open) { const vw = sh.closest('.view'); vw.style.transition = ''; vw.style.setProperty('--sp', open ? 1 : 0); sh.style.transition = 'top .32s var(--ease)'; sh.style.top = (open ? sh.dataset.lo : sh.dataset.hi) + 'px'; setTimeout(() => this.go(open ? sh.dataset.expanded : sh.dataset.collapsed, 'none'), 330); }
  top() { return this.stack[this.stack.length - 1]; }
  render(route, tx) {
    const p = parse(route), fn = S[p.name] || S.rooms, v = fn(this.st, p);
    const el = document.createElement('div'); el.className = `view ${v.cls}`; el.dataset.route = route; el.dataset.frame = frameFor(route) || '';
    el.innerHTML = v.html + (v.tab ? `<nav class="tabbar"><button ${toast('tab.feed', 'Feed is in the team prototype')}>${ic('feed', 24, 1.9)}Feed</button><button ${toast('tab.discover', 'Discover is in the team prototype')}>${ic('discover', 24, 1.9)}Discover</button><button class="${v.tab === 'rooms' ? 'on' : ''}" ${go('tab.rooms', 'rooms', 'fade')}>${ic('rooms', 24, 1.9)}Rooms</button><button class="${v.tab === 'profile' ? 'on' : ''}" ${go('tab.profile', 'profile', 'fade')}>${av('me', 24)}Profile</button></nav>` : '');
    const old = this.sc.querySelector('.view:not(.leaving)');
    const keepScroll = old && old.dataset.route.split('?')[0] === route.split('?')[0] ? [...old.querySelectorAll('[data-scroll]')].map(s => [s.dataset.scroll, s.scrollTop]) : [];
    this.sc.insertBefore(el, this.sc.querySelector('.status'));
    keepScroll.forEach(([k, y]) => { const s = el.querySelector(`[data-scroll="${k}"]`); if (s) s.scrollTop = y; });
    el.querySelectorAll('.comments.chatflow').forEach(n => { n.scrollTop = n.scrollHeight; });
    if (old && old.dataset.route.split('?')[0] === route.split('?')[0]) { if (old.querySelector('.osheet')) el.querySelectorAll('.osheet, .scrim').forEach(n => n.classList.add('still')); }
    el.querySelectorAll('.spin').forEach(n => { n.style.animationDelay = `-${(performance.now() % 10000).toFixed(0)}ms`; });
    this.sc.querySelector('.status').classList.toggle('light', !!v.light);
    this.sc.querySelector('.homebar').classList.toggle('light', p.name === 'lobby');
    const anim = this.o.freeze ? null : { push: ['push-in', 'push-out'], back: ['back-in', 'back-out'], fade: ['fade-in', null] }[tx];
    if (old) { if (anim) { el.classList.add('anim-' + anim[0]); if (anim[1]) { old.classList.add('leaving', 'anim-' + anim[1]); el.style.zIndex = tx === 'back' ? 1 : 2; old.style.zIndex = tx === 'back' ? 2 : 1; setTimeout(() => old.remove(), 440); }
      /* a fade is a crossfade: the old screen stays underneath until the new one is fully in, so the bare ground never shows */
      else { old.classList.add('leaving'); old.style.zIndex = 1; el.style.zIndex = 2; setTimeout(() => old.remove(), 320); } } else old.remove(); }
    if (!this.o.freeze && tx === 'search') { el.querySelector('.sres').classList.add('anim-rise'); const i = el.querySelector('[data-input="query"]'); if (i) i.focus({ preventScroll: true }); }
    if (!this.o.freeze && tx === 'unsearch') { const sh = el.querySelector('.sheet'); sh.style.transition = 'none'; sh.style.top = '64px'; sh.classList.add('from-search'); sh.offsetHeight; sh.style.transition = ''; sh.style.top = ''; }
    this.st.pop = null;
    this.motion(el, p, old, tx, v);
    if (window.StereoFX) StereoFX.mount(el, this);
    if (this.o.onRoute) this.o.onRoute(route);
  }
  /* phase two motion, Listening Rooms only (the profile stays still on purpose) */
  motion(el, p, old, tx, v) {
    const op = old ? parse(old.dataset.route) : null, fresh = !old || op.name !== p.name;
    if (p.name === 'rooms') {
      if (p.q.x === '1' || p.q.s === '1') el.style.setProperty('--sp', 1);
      const sp = R[(SPOT[this.st.spot] || SPOT[0])[0]];
      this.energy = sp.live ? Math.min(.55, sp.live / 1600) : .3;
      if (window.StereoFX) StereoFX.setEnergy(this.energy);
    } else this.energy = 0;
    const chip = el.querySelector('.chips .chip.on'); if (chip && chip.offsetLeft > 260) chip.parentElement.scrollLeft = chip.offsetLeft - 24;
    if (this.o.freeze || REDUCE) return;
    if (p.name === 'rooms' && p.q.s !== '1' && (fresh && tx !== 'back' || tx === 'fade')) el.classList.add('enter');
    if (p.name === 'rooms' && op && op.name === 'rooms' && (op.q.f || 'all') !== (p.q.f || 'all')) el.classList.add('refilter');
    if ((p.name === 'room' || p.name === 'lobby') && fresh && tx !== 'back') el.classList.add('enter');
  }
  /* the featured carousel: the slide eases aside and fades under your finger (with resistance at either end);
     past the threshold it leaves, and the next record slides down from above with one quick cue-up turn */
  carousel(e) {
    const stg = e.target.closest('.v-rooms .stage'); if (!stg || this.o.freeze) return;
    const k = this.scale(), x0 = e.clientX, y0 = e.clientY, spin = stg.querySelector('.spotin'), who = stg.querySelector('.who');
    let dx = 0, live = false;
    const set = (d, tr) => { [spin, who].forEach(n => { if (!n) return; n.style.transition = tr || 'none'; });
      if (spin) { spin.style.transform = d ? `translateX(${d * .3}px)` : ''; spin.style.opacity = d ? Math.max(.2, 1 - Math.abs(d) / 260) : ''; }
      if (who) { who.style.transform = d ? `translateX(${d * .28}px)` : ''; who.style.opacity = d ? Math.max(.25, 1 - Math.abs(d) / 320) : ''; } };
    const mv = ev => { const ddx = (ev.clientX - x0) / k, ddy = (ev.clientY - y0) / k;
      if (!live && Math.abs(ddx) > 8 && Math.abs(ddx) > Math.abs(ddy)) { live = true; spin && spin.classList.remove('in-r', 'in-l'); who && who.classList.remove('in-r', 'in-l'); stg.closest('.view').classList.remove('enter'); }
      if (!live) return; const edge = (ddx > 0 && this.st.spot === 0) || (ddx < 0 && this.st.spot === SPOT.length - 1);
      dx = edge ? ddx * .3 : ddx; set(dx); };
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
      if (!live) return; this.swiped = Date.now();
      const n = Math.max(0, Math.min(SPOT.length - 1, this.st.spot + (dx < 0 ? 1 : -1)));
      if (Math.abs(dx) < 50 || n === this.st.spot) return set(0, 'transform .45s var(--ease), opacity .3s');
      set(dx * 1.4, 'transform .18s cubic-bezier(.4, 0, 1, 1), opacity .18s'); if (who) who.style.opacity = 0; if (spin) spin.style.opacity = 0;
      setTimeout(() => { this.st.spotIn = n > this.st.spot ? 1 : -1; this.st.spot = n; this.unpin(); this.refresh(); }, 150); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up);
  }
  go(route, tx = 'push') {
    if (route === 'search') route = 'rooms?s=1';
    if (tx === 'fade') this.stack = [route];
    else if (['none', 'close', 'sheet', 'search', 'unsearch'].includes(tx) || !this.stack.length) { this.stack.length ? this.stack[this.stack.length - 1] = route : this.stack.push(route); }
    else this.stack.push(route);
    this.render(route, tx);
  }
  back() { if (this.stack.length > 1) { this.stack.pop(); this.render(this.top(), 'back'); } else this.go('rooms', 'back'); }
  refresh(keepFocus) { const f = keepFocus && document.activeElement && document.activeElement.dataset.input; this.render(this.top(), 'none'); if (f) { const i = this.sc.querySelector(`[data-input="${f}"]`); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } } }
  /* a carousel deep link (rooms?p=1) stops pinning the slide once the person swipes */
  unpin() { const i = this.stack.length - 1, t = this.stack[i]; if (t && /[?&]p=\d/.test(t)) this.stack[i] = t.replace(/([?&])p=\d&?/, '$1').replace(/[?&]$/, ''); }
  toast(msg) { this.toastEl.textContent = msg; this.toastEl.classList.add('show'); clearTimeout(this.tt); this.tt = setTimeout(() => this.toastEl.classList.remove('show'), 2200); }
  post(k) { const t = (this.st.draft || '').trim(); if (!t) return this.toast('Write something first'); const c = { id: `${k}me${Date.now()}`, who: 'me', t, tm: 'now', h: 0 };
    (this.st.posted[k] = this.st.posted[k] || []).push(c); this.st.draft = '';
    const box = this.sc.querySelector('.view.v-room:not(.leaving) .comments.chatflow');
    if (box) { box.insertAdjacentHTML('beforeend', cmHTML(this.st, c, 'in mine')); box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); const i = this.sc.querySelector('.view.v-room [data-input="draft"]'); if (i) i.value = ''; return; }
    this.st.sortC[k] = 'latest'; this.refresh(); }
  /* hearts float up from the heart button; yours come in a burst and give the record a spin, the room's drift up one at a time */
  hearts(view, mine) {
    const stage = view.querySelector('.stage'), btn = stage && stage.querySelector('.react'); if (!btn) return;
    const k = this.scale(), sb = stage.getBoundingClientRect(), bb = btn.getBoundingClientRect();
    const cx = (bb.left - sb.left + bb.width / 2) / k, cy = (bb.top - sb.top) / k;
    const pal = (R[parse(view.dataset.route).arg] || R.second).pal;
    const n = mine ? 7 : 1;
    for (let i = 0; i < n; i++) {
      const h = document.createElement('span'); h.className = 'fh';
      const s = mine ? .8 + Math.random() * .55 : .55 + Math.random() * .3;
      h.style.cssText = `left:${cx - 13}px;top:${cy - 6}px;--dx:${(Math.random() * 70 - 50).toFixed(0)}px;--r:${(Math.random() * 40 - 20).toFixed(0)}deg;--s:${s.toFixed(2)};--d:${mine ? i * 70 : 0}ms;--t:${(mine ? 1.7 : 2.4) + Math.random() * .6}s;color:${mine ? ['#FF4D6A', '#FF8FA3', '#FFFFFF', '#E0475B'][i % 4] : pal[1]}`;
      h.innerHTML = HEART; stage.appendChild(h); h.addEventListener('animationend', () => h.remove());
    }
    if (window.StereoFX) StereoFX.kick(mine ? .7 : .04);
    if (mine) { const w = stage.querySelector('.spinwrap'); w.classList.remove('boost'); w.offsetWidth; w.classList.add('boost'); btn.classList.remove('pop'); btn.offsetWidth; btn.classList.add('pop', 'on'); }
  }
  click(e) { if (this.swiped && Date.now() - this.swiped < 350) return;
    if (this.skipClick) { this.skipClick = false; return; }
    const b = e.target.closest('[data-id]'); if (!b || !this.sc.contains(b)) return;
    /* the streak and the rooms info are hover notes only (William, Dec 1); a click does nothing */
    if (b.classList.contains('sticker') || b.classList.contains('info')) return;
    if (b.dataset.copy) { const c = b.dataset.copy; try { navigator.clipboard.writeText(c).catch(() => {}); } catch (err) {} b.classList.remove('copied'); b.offsetWidth; b.classList.add('copied'); return this.toast(`Copied ${c}`); }
    const d = b.dataset;
    if (d.input) return;
    if (d.toast) this.toast(d.toast);
    if (d.back) return this.back();
    if (d.act) { const st = this.st, v = d.v, k = parse(this.top()).arg;
      if (d.act === 'react') { st.reacted[v] = true; if (!this.o.freeze) this.hearts(b.closest('.view'), true); return; }
      if (d.act === 'remind') { st.remind[v] = !st.remind[v]; return this.go(st.remind[v] ? `lobby/${v}?remind=1` : `lobby/${v}`, 'none'); }
      if (d.act === 'like') { st.liked[v] = !st.liked[v]; st.pop = st.liked[v] ? v : null; }
      if (d.act === 'sort') st.sortC[k] = v;
      if (d.act === 'svc') st.service = v;
      if (d.act === 'tog') st.toggles[v] = !st.toggles[v];
      if (d.act === 'block') { st.blocked[v] = !st.blocked[v]; const n = P[v].n.split(' ')[0]; this.toast(st.blocked[v] ? `${n} is blocked` : `${n} is unblocked`); return this.go('person/' + v, 'close'); }
      if (d.act === 'friend') { st.friends[v] = st.friends[v] === false; this.toast(st.friends[v] === false ? 'Removed from friends in the prototype' : 'Friends again'); }
      if (d.act === 'query') st.query = st.query === v ? '' : v;
      if (d.act === 'sleeve') st.sleeve = v;
      if (d.act === 'more') st.more[v] = !st.more[v];
      if (d.act === 'bell') { st.remind[v] = !st.remind[v]; this.toast(st.remind[v] ? `We'll ping you when ${R[v].n} opens` : 'Reminder off'); }
      if (d.act === 'spot') { st.spotIn = +v > st.spot ? 1 : -1; st.spot = +v; this.unpin(); }
      if (d.act === 'ptab') { const [w, t] = v.split(':'); st.ptab[w] = t; }
      if (d.act === 'sortx') st.sortX = st.sortX === 'pop' ? 'for' : 'pop';
      if (d.act === 'post') return this.post(v);
      return this.refresh();
    }
    if (b.classList.contains('handle')) { const sh = b.closest('.sheet'); const open = !sh.classList.contains('open'); if (this.o.freeze) return this.go(open ? sh.dataset.expanded : sh.dataset.collapsed, 'none'); return this.settle(sh, open); }
    if (d.tx === 'search' && !this.o.freeze) { const sh = b.closest('.sheet'), sc = sh.querySelector('.scroll'); sc.scrollTo({ top: 0 }); sh.classList.add('to-search'); this.st.query = ''; return setTimeout(() => this.go(d.go, 'search'), 300); }
    if (d.tx === 'unsearch') { this.st.query = ''; }
    if (d.go) this.go(d.go, d.tx || 'push');
  }
  tick() {
    this.sc.querySelectorAll('[data-soon]').forEach(n => { n.textContent = clk(this.st.soonLeft(n.dataset.soon)); });
    this.sc.querySelectorAll('[data-count]').forEach(n => { const was = [...n.querySelectorAll('s')].map(x => x.textContent); n.innerHTML = parts(this.st.soonLeft(n.dataset.count));
      if (!this.o.freeze) n.querySelectorAll('s').forEach((x, i) => { if (was[i] !== undefined && was[i] !== x.textContent) x.classList.add('roll'); }); });
    const lob = this.sc.querySelector('.view.v-lobby:not(.leaving) [data-ring]'); if (window.StereoFX) StereoFX.setEnergy(lob ? 1 - this.st.soonLeft(lob.dataset.ring) / DROP_WINDOW : this.energy || 0);
    this.sc.querySelectorAll('[data-ring]').forEach(n => n.style.setProperty('--p', ringPct(this.st.soonLeft(n.dataset.ring))));
    const room = this.sc.querySelector('.view.v-room:not(.leaving)'); if (room && Math.random() < .55) this.hearts(room, false);
  }
  /* measure every hotspot on the current screen, in screen coordinates */
  measure() {
    const v = this.sc.querySelector('.view:not(.leaving)'), base = this.sc.getBoundingClientRect(), k = base.width / 402;
    const box = el => { const r = el.getBoundingClientRect(); return { x: Math.round((r.left - base.left) / k), y: Math.round((r.top - base.top) / k), w: Math.round(r.width / k), h: Math.round(r.height / k) }; };
    const vis = r => r.y < 874 && r.y + r.h > 0 && r.x < 402 && r.x + r.w > 0;
    const hotspots = [...this.sc.querySelectorAll('[data-id]')].filter(el => !el.closest('.leaving')).map(el => {
      const d = el.dataset, r = box(el);
      const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('placeholder') || '').replace(/\s+/g, ' ').trim();
      let action;
      if (el.classList.contains('handle')) { const sh = el.closest('.sheet'), open = sh.classList.contains('open'), to = open ? sh.dataset.collapsed : sh.dataset.expanded; action = { type: 'swap', to, toFrame: frameFor(to), transition: 'smart-animate', drag: true }; }
      else if (d.back) action = { type: 'back', transition: 'slide-right' };
      else if (d.go) action = { type: ['none', 'search', 'unsearch'].includes(d.tx) ? 'swap' : d.tx === 'close' ? 'close-overlay' : d.tx === 'sheet' ? 'open-overlay' : 'navigate', to: d.go, toFrame: frameFor(d.go), transition: { push: 'slide-left', sheet: 'move-in-bottom', close: 'move-out-bottom', fade: 'dissolve', none: 'instant', search: 'smart-animate', unsearch: 'smart-animate' }[d.tx || 'push'] };
      else if (d.act) action = { type: 'state', change: d.act, value: d.v || null, toFrame: d.result ? frameFor(d.result) : null, to: d.result || null };
      else if (d.input) action = { type: 'text-input', field: d.input };
      else action = { type: 'none' };
      if (d.toast) action.toast = d.toast;
      return { id: d.id, label, rect: r, visible: vis(r), action };
    });
    const scroll = [...v.querySelectorAll('[data-scroll]')].map(s => ({ id: s.dataset.scroll, rect: box(s), contentHeight: s.scrollHeight }));
    return { route: v.dataset.route, frame: v.dataset.frame, statusBar: this.sc.querySelector('.status').classList.contains('light') ? 'light' : 'dark', scroll, hotspots };
  }
}
const KNOWN = [...EXPORT, ...Object.keys(R).flatMap(k => ['room/' + k, 'room/' + k + '?x=1', 'room/' + k + '?o=listen', 'lobby/' + k, 'lobby/' + k + '?remind=1']), ...Object.keys(P).filter(k => k !== 'me').map(k => 'person/' + k),
  ...GENRES.flatMap(g => ['rooms?f=' + encodeURIComponent(g), 'rooms?f=' + encodeURIComponent(g) + '&x=1']), ...['live', 'soon', 'friends'].map(f => 'rooms?f=' + f + '&x=1')];
const slug = route => route === 'settings' ? 'account-settings' : route.replace('?p=', '-slide-').replace('/', '-').replace('?f=', '-').replace('&x=1', '-expanded').replace('?x=1', '-expanded').replace('?s=1', '-search').replace('?o=', '-').replace('?remind=1', '-reminder').replace('R%26B', 'rnb').replace('R&B', 'rnb').replace('Hip-Hop', 'hiphop').toLowerCase();
const unslug = h => h === 'search' ? 'rooms?s=1' : KNOWN.find(r => slug(r) === h) || null;
window.Stereo = { slug, unslug, KNOWN, App, EXPORT, FRAMES, frameFor, R, P, ANS, INVITE_PAL, parse };
})();
