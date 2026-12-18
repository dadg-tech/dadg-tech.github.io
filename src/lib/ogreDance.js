/*!
 * OgreDance 2.0.0 — a small zero-dependency dancing ogre drawn entirely with ASCII characters.
 *
 * The ogre is a live grid of monospace characters on a green backdrop. No images, no video,
 * no libraries, no canvas: every visible mark is a printable ASCII glyph.
 *
 * Quick start:
 *   <pre id="ogre" role="img" aria-label="Green ogre dancing"></pre>
 *
 *   const dancer = OgreDance.mount(document.getElementById('ogre'), { bpm: 104 });
 *
 * The element gets a font-size that fits its CSS width (set `fit: false` to manage the font
 * yourself; keep the screen cell aspect in sync via the `aspect` option).
 *
 * Public API:
 *   OgreDance.mount(el, options) -> { start, stop, set, render, el, running }
 *   OgreDance.drawFrame(seconds, options) -> string[]   plain-text lines (for terminals/logs)
 *
 * Options:
 *   cols    characters per row (default 96)
 *   rows    rows of characters (default 46)
 *   aspect  on-screen cell height / width (default 1.45 = line-height 0.87 / advance 0.6)
 *   bpm     tempo of the dance in beats per minute (default 104)
 *   speed   time multiplier (default 1)
 *   mode    'color' (ANSI-art style, default) or 'mono' (single ink on green)
 *   bg      backdrop colour (default '#00c853'); 'transparent' leaves the page background
 *   ink     text colour used in 'mono' mode (default '#0c2a13')
 *   fps     how often the text in the DOM is refreshed per second (default 20)
 *   fit     auto-size the font to the element width (default true)
 *   clock   optional () => seconds time source, e.g. () => audio.currentTime
 */
(function (root) {
  'use strict';

  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;

  const DEFAULTS = {
    cols: 96,
    rows: 46,
    aspect: 1.45,
    bpm: 104,
    speed: 1,
    mode: 'color',
    bg: '#00c853',
    ink: '#0c2a13',
    fps: 20,
    fit: true,
    clock: null,
  };

  // Materials. Every character cell resolves to one of these (or to the background, 0).
  const M = {
    bg: 0,
    ink: 1,
    skin: 2,
    skinLight: 3,
    earInner: 4,
    tunic: 5,
    vest: 6,
    belt: 7,
    gold: 8,
    pants: 9,
    boot: 10,
    bootCuff: 11,
    cuff: 12,
    eyeWhite: 13,
    pupil: 14,
    brow: 15,
    mouth: 16,
    tongue: 17,
    teeth: 18,
  };

  // Palette tuned to read on a bright green backdrop: the outline is nearly black-green,
  // skin is a light yellow-green, clothing uses warm browns and cream.
  const COLORS = [
    null,
    '#10230a', // 1  ink outline
    '#d9e06b', // 2  skin
    '#f1f39a', // 3  skin light (nose)
    '#a8bf4a', // 4  inner ear / nostrils
    '#fff2d2', // 5  tunic
    '#bf7a35', // 6  vest
    '#7a4a20', // 7  belt
    '#ffd84a', // 8  gold buckle
    '#9d6c34', // 9  pants
    '#6e4828', // 10 boots
    '#8a5c36', // 11 boot cuff
    '#fff8e4', // 12 rolled sleeve cuff
    '#ffffff', // 13 eye white
    '#1a1308', // 14 pupil
    '#5e3f17', // 15 brow
    '#d9482f', // 16 open mouth
    '#ff917a', // 17 tongue
    '#fffbe8', // 18 teeth
  ];

  // Coloured mode: glyphs are chosen from a dense "texture" ramp (light -> dark) so the
  // material colour stays readable while the volume still gets light and shadow.
  const TEX = '+*ox#%@';
  const LO = [0, 6, 1, 1, 3, 1, 2, 4, 0, 2, 4, 3, 1, 1, 6, 6, 4, 2, 6]; // brightest glyph index per material
  const HI = [0, 6, 6, 5, 6, 6, 6, 6, 6, 6, 6, 6, 5, 3, 6, 6, 6, 5, 6]; // darkest glyph index per material
  const FLAT = [0, '@', 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'x', '@', 'x', 0, 0, '#']; // fixed glyphs

  // Monochrome mode: a classic density ramp, sparse (bright) -> dense (dark).
  const MONO = ' .:-=+*ox#%@';
  const LUM = COLORS.map((hex) => (hex ? luminance(hex) : 0));

  // Scratch space reused by the hit tests (no per-cell allocations).
  const N = { x: 0, y: 0 };

  // ---------------------------------------------------------------- tiny colour / math helpers

  function luminance(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const pos = (v) => (v > 0 ? v : 0);

  // Key light from the upper left: nx, ny are local coords in [-1, 1].
  function litOf(nx, ny, base) {
    return clamp01((base === undefined ? 0.57 : base) - 0.43 * (nx * 0.55 + ny * 0.95));
  }

  // ---------------------------------------------------------------- hit tests (write into N)

  // Capsule from (ax, ay) to (bx, by) with radii r1 -> r2.
  // N.x = signed perpendicular offset / radius, N.y = position along the axis in [-1, 1].
  function capsule(x, y, ax, ay, bx, by, r1, r2) {
    const vx = bx - ax;
    const vy = by - ay;
    const len2 = vx * vx + vy * vy || 1e-6;
    let tt = ((x - ax) * vx + (y - ay) * vy) / len2;
    tt = tt < 0 ? 0 : tt > 1 ? 1 : tt;
    const px = ax + vx * tt;
    const py = ay + vy * tt;
    const r = r1 + (r2 - r1) * tt;
    const dx = x - px;
    const dy = y - py;
    if (dx * dx + dy * dy > r * r) return false;
    const inv = 1 / Math.sqrt(len2);
    N.x = ((dx * -vy + dy * vx) * inv) / r;
    N.y = tt * 2 - 1;
    return true;
  }

  // Ellipse rotated by (c = cos, s = sin). N.x / N.y = normalised local coords.
  function ellipse(x, y, cx, cy, rx, ry, c, s) {
    let dx = x - cx;
    let dy = y - cy;
    if (c !== 1 || s !== 0) {
      const tx = dx * c + dy * s;
      dy = -dx * s + dy * c;
      dx = tx;
    }
    const nx = dx / rx;
    const ny = dy / ry;
    if (nx * nx + ny * ny > 1) return false;
    N.x = nx;
    N.y = ny;
    return true;
  }

  // Rounded rectangle centred at (cx, cy) with size w x h and corner radius r.
  function rrect(x, y, cx, cy, w, h, r) {
    const dx = x - cx;
    const dy = y - cy;
    const hx = w / 2;
    const hy = h / 2;
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    if (ax > hx || ay > hy) return false;
    const qx = ax - (hx - r);
    const qy = ay - (hy - r);
    if (qx > 0 && qy > 0 && qx * qx + qy * qy > r * r) return false;
    N.x = dx / hx;
    N.y = dy / hy;
    return true;
  }

  // ---------------------------------------------------------------- glyph selection

  function colorGlyph(m, lit) {
    const flat = FLAT[m];
    if (flat) return flat;
    const idx = Math.round(LO[m] + (HI[m] - LO[m]) * (1 - lit));
    return TEX[idx < 0 ? 0 : idx > 6 ? 6 : idx];
  }

  function monoGlyph(m, lit) {
    if (m === M.ink || m === M.pupil) return '@';
    const value = clamp01(LUM[m] * (0.28 + 0.72 * lit));
    return MONO[Math.round((1 - value) * 11)];
  }

  // ---------------------------------------------------------------- the frame

  // Returns { cols, rows, mat: Uint8Array, chars: string[] }.
  // Character design space: origin on the ground between the feet, x right, y down,
  // the ogre is about 295 units tall and +-116 units wide.
  function buildFrame(t, o) {
    const cols = Math.max(16, Math.round(+o.cols) || DEFAULTS.cols);
    const rows = Math.max(10, Math.round(+o.rows) || DEFAULTS.rows);
    const aspect = Math.min(3, Math.max(0.5, +o.aspect || DEFAULTS.aspect));
    const speed = Number.isFinite(+o.speed) ? +o.speed : 1;
    const bpm = Number.isFinite(+o.bpm) && +o.bpm > 0 ? +o.bpm : DEFAULTS.bpm;
    const mono = o.mode === 'mono';

    // ---- pose, all pure functions of the beat phase b ----
    const b = TAU * (bpm / 60) * t * speed;
    const a = Math.sin(b / 2); // alternates the knees over two beats
    const armSig = Math.sin(b / 2 + 0.55); // arms lead the step slightly, so no T-pose on the beat
    const air = 0.5 - 0.5 * Math.cos(b); // 0 on the beat, 1 between beats

    const bodyDy = -10 * air;
    const bodyDx = 7 * a;
    const hipY = -92 + bodyDy;
    const sway = 0.05 * a + 0.012 * Math.sin(b);
    const tCos = Math.cos(sway);
    const tSin = Math.sin(sway);

    const headX = 1.5 * a;
    const headY = -146 - 2.2 * air + 1.2 * Math.cos(b);
    const tilt = -0.045 * a + 0.035 * Math.sin(b - 0.6);
    const hCos = Math.cos(tilt);
    const hSin = Math.sin(tilt);
    const earLift = 0.075 * Math.sin(b - 0.85) - 0.02 * a;
    const browY = -1.2 * air; // eyebrows lift a little with every bounce
    const lookY = 0.6 * Math.sin(b - 0.5);

    // legs and boots (character space)
    const legs = [];
    for (let k = 0; k < 2; k++) {
      const s = k === 0 ? -1 : 1;
      const lift = s < 0 ? pos(a) : pos(-a);
      const hx = bodyDx + s * 21;
      const hy = hipY + 4;
      const fx = s * 27 + s * 3 * lift;
      const fy = -12 - 24 * lift;
      const kx = (hx + fx) / 2 + s * (8 + 12 * lift);
      const ky = (hy + fy) / 2 + 3 - 3 * lift;
      const bootRot = -s * 0.16 * lift;
      legs.push({ hx, hy, kx, ky, fx, fy, c: Math.cos(bootRot), s: Math.sin(bootRot) });
    }

    // ears (head-local coordinates)
    const ears = [];
    for (let k = 0; k < 2; k++) {
      const s = k === 0 ? -1 : 1;
      const rot = -s * earLift;
      const ec = Math.cos(rot);
      const es = Math.sin(rot);
      const bx = s * 32;
      const by = -3;
      const vx = s * 38;
      const vy = -5;
      const ix = s * 34;
      const iy = -6.5;
      ears.push({
        bx,
        by,
        tx: bx + vx * ec - vy * es,
        ty: by + vx * es + vy * ec,
        cx: bx + ix * ec - iy * es,
        cy: by + ix * es + iy * ec,
        c: ec,
        s: es,
      });
    }

    // arms (torso-local coordinates)
    const arms = [];
    for (let k = 0; k < 2; k++) {
      const s = k === 0 ? -1 : 1;
      const u = k === 0 ? 0.5 - 0.5 * armSig : 0.5 + 0.5 * armSig; // 0 = low groove, 1 = raised hand
      const pump = 0.035 * Math.sin(b - 0.4) * u;
      const th1 = (35 + 71 * u) * DEG; // measured from straight down toward outward
      const th2 = (72 + 82 * u + pump * 60) * DEG;
      const sx = s * 39;
      const sy = -80;
      const ex = sx + s * 36 * Math.sin(th1);
      const ey = sy + 36 * Math.cos(th1);
      const hx = ex + s * 31 * Math.sin(th2);
      const hy = ey + 31 * Math.cos(th2);
      arms.push({
        sx,
        sy,
        ex,
        ey,
        hx,
        hy,
        cx1: sx + (ex - sx) * 0.76,
        cy1: sy + (ey - sy) * 0.76,
        tx: hx - s * 11.5,
        ty: hy + 4.5,
      });
    }

    // ---- grid mapping ----
    // 330 design units fit above the ground line; ground sits on row rows * 0.91.
    const groundRow = rows * 0.91;
    const upr = 330 / groundRow; // design units per row
    const upc = upr / aspect; // design units per column
    const x0 = -cols * 0.5 * upc;
    const y0 = -groundRow * upr;

    const n = cols * rows;
    const mat = new Uint8Array(n);
    const lit = new Float32Array(n);

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      const y = y0 + (r + 0.5) * upr;
      for (let c = 0; c < cols; c++, idx++) {
        const x = x0 + (c + 0.5) * upc;
        let m = 0;
        let l = 0.55;

        // ---- legs and boots (behind the torso) ----
        for (let k = 0; k < 2; k++) {
          const g = legs[k];
          if (capsule(x, y, g.hx, g.hy, g.kx, g.ky, 17, 15)) {
            m = M.pants;
            l = litOf(N.x, N.y, 0.55);
          }
          if (capsule(x, y, g.kx, g.ky, g.fx, g.fy - 4, 15, 12.5)) {
            m = M.pants;
            l = litOf(N.x, N.y, 0.55);
          }
          const bdx = x - g.fx;
          const bdy = y - g.fy;
          const bx = bdx * g.c + bdy * g.s;
          const by = -bdx * g.s + bdy * g.c;
          if (rrect(bx, by, 0, -11.5, 31, 11, 4.5)) {
            m = M.bootCuff;
            l = litOf(N.x, N.y, 0.56);
          }
          if (rrect(bx, by, 0, 1.5, 36, 21, 9.5)) {
            m = M.boot;
            l = litOf(N.x, N.y, 0.56);
          }
        }

        // ---- torso frame ----
        const twx = x - bodyDx;
        const twy = y - hipY;
        const tx = twx * tCos + twy * tSin;
        const ty = -twx * tSin + twy * tCos;

        // torso silhouette / tunic / vest / belt / buckle
        if (ellipse(tx, ty, 0, -44.5, 63, 51, 1, 0)) {
          m = M.tunic;
          l = litOf(N.x, N.y, 0.58);
          if (ty < -28) {
            const edge = 10 + 0.0022 * (ty + 65) * (ty + 65);
            if (Math.abs(tx) >= edge) m = M.vest;
          } else if (ty < -8) {
            m = M.belt;
            l = litOf(N.x, N.y, 0.53);
          }
          if (rrect(tx, ty, 0, -18, 29, 21, 6)) {
            m = M.gold;
            l = litOf(N.x, N.y, 0.62);
            if (rrect(tx, ty, 0, -18, 14, 7, 2.2)) {
              m = M.belt;
              l = 0.3;
            }
          }
        }

        // thick neck: bridges the torso and the head so the head never floats away
        if (capsule(tx, ty, 0, -82, 0, -138, 16.5, 15.5)) {
          m = M.skin;
          l = litOf(N.x, N.y, 0.5);
        }

        // ---- head frame ----
        const hwx = tx - headX;
        const hwy = ty - headY;
        const hx = hwx * hCos + hwy * hSin;
        const hy = -hwx * hSin + hwy * hCos;

        // ears sit behind the head
        for (let k = 0; k < 2; k++) {
          const e = ears[k];
          if (capsule(hx, hy, e.bx, e.by, e.tx, e.ty, 10.5, 14.5)) {
            m = M.skin;
            l = litOf(N.x, N.y, 0.56);
          }
          if (ellipse(hx, hy, e.cx, e.cy, 8.6, 5.9, e.c, e.s)) {
            m = M.earInner;
            l = litOf(N.x, N.y, 0.5);
          }
        }

        // head and face
        if (ellipse(hx, hy, 0, 0, 45, 41, 1, 0)) {
          m = M.skin;
          l = litOf(N.x, N.y, 0.56);

          // eyebrows
          for (let k = 0; k < 2; k++) {
            const s = k === 0 ? -1 : 1;
            if (
              capsule(hx, hy, s * 24.5, -22.2 + browY, s * 16.5, -26.2 + browY, 3.5, 3.6) ||
              capsule(hx, hy, s * 16.5, -26.2 + browY, s * 8.8, -24 + browY, 3.6, 3.4)
            ) {
              m = M.brow;
              l = 0.45;
            }
          }

          // eyes
          for (let k = 0; k < 2; k++) {
            const s = k === 0 ? -1 : 1;
            if (ellipse(hx, hy, s * 17.5, -9, 10.5, 9.3, 1, 0)) {
              m = M.eyeWhite;
              l = 0.75;
            }
            if (ellipse(hx, hy, s * 17.5, -8.8 + lookY, 5.4, 5.4, 1, 0)) {
              m = M.pupil;
              l = 0.2;
            }
          }

          // nose
          if (ellipse(hx, hy, 0, 6.2, 13.4, 9.8, 1, 0)) {
            m = M.skinLight;
            l = litOf(N.x, N.y, 0.6);
          }
          // nostrils
          for (let k = 0; k < 2; k++) {
            const s = k === 0 ? -1 : 1;
            if (ellipse(hx, hy, s * 5.2, 10.9, 2.3, 1.6, 1, 0)) {
              m = M.earInner;
              l = 0.35;
            }
          }

          // open smiling mouth: dark interior, two front teeth, tongue
          if (ellipse(hx, hy, 0, 26.8, 19, 10.8, 1, 0)) {
            m = M.mouth;
            l = litOf(N.x, N.y, 0.5);
            if (hx > -12.4 && hx < 12.4 && hy < 25.2 && Math.abs(hx) > 1.25) {
              m = M.teeth;
              l = 0.8;
            }
            if (ellipse(hx, hy, 0, 34.2, 11.2, 6.2, 1, 0)) {
              m = M.tongue;
              l = litOf(N.x, N.y, 0.55);
            }
          }
        }

        // ---- arms (in front of torso and head) ----
        for (let k = 0; k < 2; k++) {
          const arm = arms[k];
          if (capsule(tx, ty, arm.sx, arm.sy, arm.ex, arm.ey, 15.5, 14.5)) {
            m = M.tunic;
            l = litOf(N.x, N.y, 0.58);
          }
          if (capsule(tx, ty, arm.cx1, arm.cy1, arm.ex, arm.ey, 16.5, 16)) {
            m = M.cuff;
            l = litOf(N.x, N.y, 0.58);
          }
          if (capsule(tx, ty, arm.ex, arm.ey, arm.hx, arm.hy, 12.5, 11.5)) {
            m = M.skin;
            l = litOf(N.x, N.y, 0.58);
          }
          if (ellipse(tx, ty, arm.hx, arm.hy, 14.8, 14.8, 1, 0)) {
            m = M.skin;
            l = litOf(N.x, N.y, 0.58);
          }
          if (ellipse(tx, ty, arm.tx, arm.ty, 7.5, 7.5, 1, 0)) {
            m = M.skin;
            l = litOf(N.x, N.y, 0.58);
          }
        }

        mat[idx] = m;
        lit[idx] = l;
      }
    }

    // ---- silhouette outline: any character cell touching the background becomes ink ----
    for (let r = 0; r < rows; r++) {
      const base = r * cols;
      for (let c = 0; c < cols; c++) {
        const i = base + c;
        if (mat[i] === 0) continue;
        if (
          c === 0 ||
          c === cols - 1 ||
          r === 0 ||
          r === rows - 1 ||
          mat[i - 1] === 0 ||
          mat[i + 1] === 0 ||
          mat[i - cols] === 0 ||
          mat[i + cols] === 0
        ) {
          mat[i] = M.ink;
        }
      }
    }

    // ---- characters ----
    const chars = new Array(n);
    for (let i = 0; i < n; i++) {
      const m = mat[i];
      chars[i] = m === 0 ? ' ' : mono ? monoGlyph(m, lit[i]) : colorGlyph(m, lit[i]);
    }

    return { cols, rows, mat, chars };
  }

  // ---------------------------------------------------------------- rendering helpers

  function frameLines(t, options) {
    const o = resolve(options);
    const f = buildFrame(Number(t) || 0, o);
    const lines = new Array(f.rows);
    for (let r = 0; r < f.rows; r++) {
      lines[r] = f.chars.slice(r * f.cols, (r + 1) * f.cols).join('');
    }
    return lines;
  }

  function buildHtml(f) {
    const { mat, chars, cols, rows } = f;
    let html = '';
    for (let r = 0; r < rows; r++) {
      if (r) html += '\n';
      const end = (r + 1) * cols;
      let i = r * cols;
      while (i < end) {
        const m = mat[i];
        let j = i + 1;
        while (j < end && mat[j] === m) j++;
        const text = chars.slice(i, j).join('');
        html += m === 0 ? text : '<span class="m' + m + '">' + text + '</span>';
        i = j;
      }
    }
    return html;
  }

  const STYLE_ID = 'ogre-dance-ascii-style';

  function ensureStyle(doc) {
    if (!doc || doc.getElementById(STYLE_ID)) return;
    const style = doc.createElement('style');
    style.id = STYLE_ID;
    let css =
      '.ogre-ascii{font-variant-ligatures:none;font-kerning:none;text-rendering:optimizeSpeed;-webkit-font-smoothing:antialiased}\n';
    for (let id = 1; id < COLORS.length; id++) {
      css += '.ogre-ascii .m' + id + '{color:' + COLORS[id] + '}\n';
    }
    style.textContent = css;
    (doc.head || doc.documentElement).appendChild(style);
  }

  // ---------------------------------------------------------------- mount / clock

  function resolve(options) {
    return Object.assign({}, DEFAULTS, options || {});
  }

  function mount(el, options) {
    if (!el || el.nodeType !== 1) {
      throw new Error('OgreDance.mount(el, options): a <pre> or any element is required');
    }
    const doc = el.ownerDocument || document;
    let o = resolve(options);
    let running = false;
    let rafId = 0;
    let observer = null;
    let lastMs = -1e9;
    let probeCtx = null;
    let ratioKey = '';
    let ratioVal = 0.6;

    const nowSeconds = () =>
      (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now()) / 1000;
    const getTime = () => {
      const v = typeof o.clock === 'function' ? Number(o.clock()) : nowSeconds();
      return Number.isFinite(v) ? v : 0;
    };

    function chrome() {
      el.classList.add('ogre-ascii');
      el.style.whiteSpace = 'pre';
      if (o.mode === 'mono') el.style.color = o.ink || DEFAULTS.ink;
      else el.style.color = '';
      if (o.bg && o.bg !== 'transparent' && o.bg !== 'none') el.style.backgroundColor = o.bg;
      else el.style.backgroundColor = 'transparent';
    }

    // Advance width of one monospace glyph in em, measured for the element's real font.
    function charRatio() {
      const cs = getComputedStyle(el);
      const family = cs.fontFamily || 'monospace';
      const weight = cs.fontWeight || '400';
      const key = weight + '|' + family;
      if (key === ratioKey && ratioVal) return ratioVal;
      try {
        if (!probeCtx) probeCtx = doc.createElement('canvas').getContext('2d');
        probeCtx.font = weight + ' 100px ' + family;
        const w = probeCtx.measureText('MMMMMMMMMM').width / 1000;
        ratioVal = w > 0.3 && w < 1.2 ? w : 0.6;
        ratioKey = key;
      } catch (err) {
        ratioVal = 0.6;
      }
      return ratioVal;
    }

    function fit() {
      if (!o.fit) return;
      const width = el.clientWidth || (el.parentElement ? el.parentElement.clientWidth : 0);
      if (!width) return;
      const ratio = charRatio();
      const fs = width / ((Math.round(+o.cols) || DEFAULTS.cols) * ratio);
      el.style.fontSize = fs.toFixed(3) + 'px';
      el.style.lineHeight = (o.aspect * ratio).toFixed(4);
      el.style.letterSpacing = '0';
    }

    function draw(t) {
      const f = buildFrame(Math.max(0, t) || 0, o);
      if (o.mode === 'mono') {
        const lines = new Array(f.rows);
        for (let r = 0; r < f.rows; r++) lines[r] = f.chars.slice(r * f.cols, (r + 1) * f.cols).join('');
        el.textContent = lines.join('\n');
      } else {
        el.innerHTML = buildHtml(f);
      }
    }

    function tick(ms) {
      if (!running) return;
      rafId = requestAnimationFrame(tick);
      const minGap = 1000 / Math.max(1, +o.fps || DEFAULTS.fps);
      if (ms - lastMs < minGap - 1) return;
      lastMs = ms;
      draw(getTime());
    }

    function start() {
      if (running) return;
      running = true;
      lastMs = -1e9;
      if (typeof ResizeObserver !== 'undefined' && !observer) {
        observer = new ResizeObserver(() => {
          fit();
          if (!running) draw(getTime());
        });
        observer.observe(el);
      }
      rafId = requestAnimationFrame(tick);
    }

    function stop() {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    }

    function set(patch) {
      o = Object.assign({}, o, patch || {});
      chrome();
      if (o.mode !== 'mono') ensureStyle(doc);
      fit();
      draw(getTime());
    }

    function render() {
      fit();
      draw(getTime());
    }

    chrome();
    if (o.mode !== 'mono') ensureStyle(doc);
    fit();
    draw(getTime());
    start();

    if (doc.fonts && doc.fonts.ready && typeof doc.fonts.ready.then === 'function') {
      doc.fonts.ready.then(() => {
        fit();
        if (!running) draw(getTime());
      });
    }

    return {
      start,
      stop,
      set,
      render,
      el,
      get running() {
        return running;
      },
    };
  }

  const OgreDance = {
    version: '2.0.0',
    mount,
    drawFrame: frameLines,
    DEFAULTS: Object.freeze(Object.assign({}, DEFAULTS)),
  };

  if (typeof module === 'object' && module.exports) module.exports = OgreDance;
  root.OgreDance = OgreDance;
})(typeof window !== 'undefined' ? window : globalThis);

export const OgreDance = globalThis.OgreDance;
