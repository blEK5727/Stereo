/* Stereo phase two: the slow background ("screensaver") layer for the Listening Rooms surfaces.
   One WebGL field is rendered for the whole phone and copied into a canvas inside each surface's grain,
   so the stage, the drop lobby, the sleeves and the genre cards all look like windows onto one moving material.
   Every look is lifted from something sound or music culture actually produced, not a picture of a note:
     grooves   lacquer master: fine concentric grooves drifting like liquid (the record itself)
     contours  stacked waveform lines (tape, oscilloscopes, the 1979 pulsar plot)
     stereo    two point sources, left and right, whose ripples cross into moire fringes (interference, two channels)
     chladni   sand gathering on the still lines of a vibrating plate, slowly changing mode (Chladni, 1787)
     rings     concentric bands cut into arcs that turn at their own speeds (1950s Swiss concert posters, platters)
     mesh      perforated speaker grille that breathes with a slow bass pulse (sound system culture)
   It stays dark, gold only shows where a slow sheen band passes, and it moves at about a tenth of a normal UI speed.
   Hearts in a live room and a drop getting close add "energy": more sheen and a little more flow. */
(() => {
const VS = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }';
const FS = `precision highp float;
uniform vec2 R; uniform float T; uniform float L; uniform float M; uniform float E;
const float PI = 3.14159265;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h11(float x) { return fract(sin(x * 91.17) * 43758.5); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), u.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), u.x), u.y); }
float fbm(vec2 p) { float v = 0., a = .5; mat2 r = mat2(.8, .6, -.6, .8); for (int i = 0; i < 4; i++) { v += a * n2(p); p = r * p * 2.03 + 11.7; a *= .5; } return v; }
float chl(vec2 u, float n, float m) { return cos(n * PI * u.x) * cos(m * PI * u.y) - cos(m * PI * u.x) * cos(n * PI * u.y); }
/* height of the material at p (0 low, 1 high); w and w2 are the slow flow at this pixel */
float H(vec2 p, float t, float w, vec2 w2) {
  if (M < .5) { vec2 v = p - vec2(-.55, -1.1); return .5 + .5 * sin(length(v) * 92. + w * 9.); }
  if (M < 1.5) return .5 + .5 * sin(p.y * 64. + (w - .5) * 20. + sin(p.x * 7. + t * 2. + w * 6.) * .8);
  if (M < 2.5) {
    vec2 l = vec2(-.12 + .05 * sin(t * 1.3), .3 + .08 * cos(t * .9)), r = vec2(.58 + .05 * cos(t * 1.1), .72 + .08 * sin(t * .7));
    return .5 + .25 * (sin(length(p - l) * 78. + w * 4.) + sin(length(p - r) * 78. + w * 4.)); }
  if (M < 3.5) {
    vec2 u = vec2(p.x / .46 * 2. - 1., p.y * 2. - 1.) + (w2 - .5) * .12;
    float ph = t * .35, k = fract(ph), s = smoothstep(.15, .85, k); float i = mod(floor(ph), 4.);
    vec2 a = i < .5 ? vec2(5., 9.) : i < 1.5 ? vec2(4., 11.) : i < 2.5 ? vec2(7., 10.) : vec2(3., 12.);
    vec2 b = i < .5 ? vec2(4., 11.) : i < 1.5 ? vec2(7., 10.) : i < 2.5 ? vec2(3., 12.) : vec2(5., 9.);
    float v = mix(chl(u, a.x, a.y), chl(u, b.x, b.y), s);
    return 1. - smoothstep(.02, .3, abs(v)); }
  if (M < 4.5) {
    vec2 v = p - vec2(.23, .38); float rr = length(v) + (w - .5) * .02, ang = atan(v.y, v.x);
    float i = floor(rr * 30.), f = fract(rr * 30.);
    float dirn = h11(i) > .5 ? 1. : -1., segs = 2. + floor(h11(i + 7.) * 5.);
    float a2 = fract((ang / (2. * PI) + dirn * t * (.15 + .35 * h11(i + 3.))) * segs);
    float arc = smoothstep(.0, .02, a2) * (1. - smoothstep(.55 + .3 * h11(i + 5.), .57 + .3 * h11(i + 5.), a2));
    return arc * smoothstep(.08, .3, f) * (1. - smoothstep(.7, .92, f)); }
  vec2 g = p * vec2(26., 26. * .866); float row = floor(g.y); g.x += mod(row, 2.) * .5;
  vec2 c = fract(g) - .5; c.y /= .866; float d = length(c);
  float pulse = .5 + .5 * sin(t * 9. - length(p - vec2(.23, .42)) * 9.);
  float rad = .3 + .07 * pulse + (w - .4) * .1;
  return smoothstep(rad - .05, rad + .02, d);
}
void main() {
  vec2 p = gl_FragCoord.xy / R.y; p.y = 1. - p.y;
  float t = T;
  /* the flow: two rounds of domain warping, very slow */
  vec2 q = vec2(fbm(p * 1.1 + vec2(0., t * .6)), fbm(p * 1.1 + vec2(5.2, 1.3) - vec2(t * .5, 0.)));
  vec2 w2 = vec2(fbm(p * 1.3 + 2.2 * q + vec2(1.7, 9.2) + t * .3), fbm(p * 1.3 + 2.2 * q + vec2(8.3, 2.8) - t * .25));
  float w = fbm(p * 1.2 + 2. * w2);
  float wn = clamp((w - .18) / .28, 0., 1.);   /* the warped field only spans about .18 to .46 */
  float e = 1. / R.y, h0 = H(p, t, w, w2), hx = H(p + vec2(e, 0.), t, w, w2), hy = H(p + vec2(0., e), t, w, w2);
  vec3 n = normalize(vec3(-(hx - h0) * 2.4, -(hy - h0) * 2.4, 1.));
  float a = L; vec3 lt = normalize(vec3(cos(a), sin(a), 1.25));
  float spec = pow(max(dot(reflect(-lt, n), vec3(0., 0., 1.)), 0.), 16.);
  /* gold only where the slow sheen band passes */
  float band = smoothstep(.26, .62, wn + .08 * sin(t * 3. + p.x * 2.)) * (.6 + .4 * E);
  vec3 gold = vec3(.9, .7, .36);
  /* per look strength: [shadow in the low parts, resting glow on the high parts] */
  vec2 st = M < .5 ? vec2(.22, .05) : M < 1.5 ? vec2(.36, .06) : M < 2.5 ? vec2(.4, .05) : M < 3.5 ? vec2(.3, .16) : M < 4.5 ? vec2(.32, .06) : vec2(.36, .05);
  vec3 col = gold * (spec * (.62 + .3 * E) + h0 * st.y) * band;
  float shade = (1. - h0) * st.x;
  /* keep it a background: about half strength, a touch more toward the edges than behind the content */
  vec2 cq = gl_FragCoord.xy / R - .5; float vig = .5 + .5 * smoothstep(.1, .62, length(cq * vec2(1.2, .8)));
  float k = .7 * vig;
  col *= k + .25 * E; shade *= k;
  float al = clamp(shade + max(col.r, max(col.g, col.b)), 0., .9);
  gl_FragColor = vec4(col, al);
}`;

const SURFACES = '.v-rooms .stage > .grain, .v-room .stage > .grain, .v-lobby .on-grain > .grain, .slv > .grain, .tile > .grain, .gcard > .grain, .share > .grain';
const MODES = { grooves: 0, contours: 1, stereo: 2, chladni: 3, rings: 4, mesh: 5 };
const RES = .72;            /* render scale against the 402 x 874 phone: plenty for a soft background */
const SPEED = .028;         /* flow time per second: one slow drift every half minute or so */

class FX {
  constructor() {
    this.mode = 'rings'; this.energy = 0; this.boost = 0; this.t = 3.7; this.l = .6; this.last = 0; this.apps = new Set();
    try { const m = new URLSearchParams(location.search).get('bg') || localStorage.getItem('stereo-bg-dec1'); if (m && (MODES[m] !== undefined || m === 'off')) this.mode = m; } catch (e) {}
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = this.cv = document.createElement('canvas'); cv.width = Math.round(402 * RES); cv.height = Math.round(874 * RES);
    const gl = this.gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); return s; };
    const pr = this.pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.u = Object.fromEntries(['R', 'T', 'L', 'M', 'E'].map(k => [k, gl.getUniformLocation(pr, k)]));
    gl.viewport(0, 0, cv.width, cv.height);
    this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
  }
  /* called by the app after each render: give every surface its own window onto the field */
  mount(view, app) {
    this.apps.add(app);
    view.querySelectorAll(SURFACES).forEach(g => { if (g.querySelector('canvas.fx')) return; const c = document.createElement('canvas'); c.className = 'fx'; g.insertBefore(c, g.firstChild ? g.firstChild.nextSibling : null); });
    this.frame(performance.now(), true);
  }
  setMode(m) { this.mode = m; try { localStorage.setItem('stereo-bg-dec1', m); } catch (e) {} document.querySelectorAll('canvas.fx').forEach(c => { c.style.display = m === 'off' ? 'none' : ''; }); this.frame(performance.now(), true); }
  kick(v = 1) { this.boost = Math.min(1, this.boost + v); }
  setEnergy(v) { this.energy = Math.max(0, Math.min(1, v)); }
  loop(now) { requestAnimationFrame(this.loop); if (document.hidden) return; if (now - this.last < 40) return; this.frame(now); }
  frame(now, force) {
    if (!this.gl || this.mode === 'off') return;
    const dt = this.last ? Math.min(.1, (now - this.last) / 1000) : 0; this.last = now;
    const targets = [...document.querySelectorAll('.screen:not(.freeze) canvas.fx, .screen.freeze canvas.fx')].filter(c => c.isConnected && c.offsetWidth);
    if (!targets.length) return;
    this.boost *= Math.pow(.35, dt);
    const e = Math.max(this.energy, this.boost);
    if (!this.reduce && !targets[0].closest('.freeze')) { this.t += dt * SPEED * (1 + 2.2 * this.boost); this.l += dt * .045; }
    const gl = this.gl, u = this.u;
    gl.uniform2f(u.R, this.cv.width, this.cv.height); gl.uniform1f(u.T, this.t); gl.uniform1f(u.L, this.l); gl.uniform1f(u.M, MODES[this.mode] || 0); gl.uniform1f(u.E, e);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    targets.forEach(c => {
      const sc = c.closest('.screen'); if (!sc) return;
      const sb = sc.getBoundingClientRect(), k = sb.width / 402, r = c.getBoundingClientRect();
      const w = Math.max(1, Math.round(c.offsetWidth * RES)), h = Math.max(1, Math.round(c.offsetHeight * RES));
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      const x = (r.left - sb.left) / k * RES, y = (r.top - sb.top) / k * RES, sw = r.width / k * RES, shh = r.height / k * RES;
      const ctx = c.getContext('2d'); ctx.clearRect(0, 0, w, h);
      /* surfaces that hang off the phone edge just clamp to the field */
      const cx = Math.max(0, Math.min(this.cv.width - 1, x)), cy = Math.max(0, Math.min(this.cv.height - 1, y));
      const cw = Math.max(1, Math.min(this.cv.width - cx, sw)), ch = Math.max(1, Math.min(this.cv.height - cy, shh));
      ctx.drawImage(this.cv, cx, cy, cw, ch, 0, 0, w, h);
    });
  }
}
window.StereoFX = new FX();
})();
