/**
 * Interactive ASCII laptop ("CE" on the screen, "</>" on the lid).
 * A tiny software 3D renderer: surface points -> rotate -> project -> z-buffer -> characters.
 */

const COLS = 96;
const ROWS = 51;
const SCALE = 15.75; // rows per world unit
const CHAR_ASPECT = 0.6; // glyph width / height
const CAM = 7;
const RAMP = " .:-=+*#%@";
const TILT = 0.2; // how far the lid leans back (rad)
const HINGE: V = [0, 0.06, -0.85];

type V = [number, number, number];

const P: number[] = []; // x,y,z
const N: number[] = []; // nx,ny,nz
const INK: number[] = [];
const KIND: number[] = []; // 0 = normal, 1 = blinking cursor
const MAT: number[] = []; // colour id, see COLORS

// 0 = inherit (body, particles), then flat colours
const COLORS = ["", "var(--foreground)", "var(--accent)", "var(--foreground)"];
const YELLOW = 1;
const LAVENDER = 2;
const PINK = 3;

const rotX = (v: V, a: number): V => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c];
};
const lid = (p: V): V => {
  const r = rotX(p, -TILT);
  return [r[0] + HINGE[0], r[1] + HINGE[1], r[2] + HINGE[2]];
};
const lidN = (n: V): V => rotX(n, -TILT);

function push(p: V, n: V, ink: number, kind = 0, mat = 0) {
  P.push(p[0], p[1], p[2]);
  N.push(n[0], n[1], n[2]);
  INK.push(ink);
  KIND.push(kind);
  MAT.push(mat);
}

function rect(
  a0: number,
  a1: number,
  b0: number,
  b1: number,
  step: number,
  at: (a: number, b: number) => V,
  normal: V,
  ink: (a: number, b: number) => number,
  kind = 0,
) {
  for (let a = a0; a <= a1; a += step) {
    for (let b = b0; b <= b1; b += step) {
      const i = ink(a, b);
      if (i > 0) push(at(a, b), normal, i, kind);
    }
  }
}

function build() {
  const step = 0.015;

  // --- Base (keyboard deck) ---
  const deck = (x: number, z: number) => {
    // trackpad
    if (x > -0.42 && x < 0.42 && z > 0.38 && z < 0.76) {
      const edge =
        x < -0.39 || x > 0.39 || z < 0.41 || z > 0.73;
      return edge ? 0.9 : 0.18;
    }
    // keys
    if (z > -0.76 && z < 0.24 && x > -1.17 && x < 1.17) {
      const fx = ((x + 1.17) % 0.18) / 0.18;
      const fz = ((z + 0.76) % 0.18) / 0.18;
      return fx < 0.72 && fz < 0.72 ? 0.85 : 0.2;
    }
    return 0.45;
  };
  rect(-1.3, 1.3, -0.85, 0.85, step, (x, z) => [x, 0.06, z], [0, 1, 0], deck);
  // front + sides of base
  rect(-1.3, 1.3, -0.06, 0.06, step, (x, y) => [x, y, 0.85], [0, 0, 1], () => 0.6);
  rect(-0.85, 0.85, -0.06, 0.06, step, (z, y) => [1.3, y, z], [1, 0, 0], () => 0.55);
  rect(-0.85, 0.85, -0.06, 0.06, step, (z, y) => [-1.3, y, z], [-1, 0, 0], () => 0.55);

  // --- Lid front (screen) ---
  const W = 1.2;
  const H = 1.5;
  rect(
    -W,
    W,
    0,
    H,
    step,
    (x, y) => lid([x, y, 0]),
    lidN([0, 0, 1]),
    (x, y) => {
      const edge = Math.min(W - Math.abs(x), y, H - y);
      return edge < 0.1 ? 0.85 : 0.12;
    },
  );

  // "CE_" pixel text on the screen
  const FONT: Record<string, string[]> = {
    C: [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."],
    E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  };
  const text = "CE";
  const px = 0.13;
  const totalCols = 5 + 1 + 5 + 1 + 3;
  const x0 = (-totalCols * px) / 2;
  const yTop = 0.78 + (7 * px) / 2;
  const cell = (col: number, row: number, kind: number) => {
    for (let dx = 0.01; dx < px; dx += 0.018) {
      for (let dy = 0.01; dy < px; dy += 0.018) {
        const x = x0 + col * px + dx;
        const y = yTop - (row + 1) * px + dy;
        push(lid([x, y, 0.04]), lidN([0, 0, 1]), 1, kind, kind === 1 ? YELLOW : LAVENDER);
      }
    }
  };
  let col = 0;
  for (const ch of text) {
    FONT[ch].forEach((line, row) => {
      [...line].forEach((c, i) => c === "#" && cell(col + i, row, 0));
    });
    col += 6;
  }
  for (let i = 0; i < 3; i++) cell(col + i, 6, 1); // blinking cursor

  // --- Lid back, with </> logo ---
  rect(
    -W,
    W,
    0,
    H,
    step,
    (x, y) => lid([x, y, -0.05]),
    lidN([0, 0, -1]),
    () => 0.5,
  );
  // lid edges
  rect(-W, W, -0.05, 0, step, (x, z) => lid([x, H, z]), lidN([0, 1, 0]), () => 0.8);
  rect(0, H, -0.05, 0, step, (y, z) => lid([W, y, z]), lidN([1, 0, 0]), () => 0.7);
  rect(0, H, -0.05, 0, step, (y, z) => lid([-W, y, z]), lidN([-1, 0, 0]), () => 0.7);

  // logo strokes in "viewed-from-behind" coordinates (u right, v up)
  const strokes: [number, number][][] = [
    [[-0.5, 1.05], [-0.95, 0.75], [-0.5, 0.45]],
    [[0.2, 1.1], [-0.2, 0.4]],
    [[0.5, 1.05], [0.95, 0.75], [0.5, 0.45]],
  ];
  for (const s of strokes) {
    for (let i = 0; i < s.length - 1; i++) {
      const [ax, ay] = s[i];
      const [bx, by] = s[i + 1];
      const len = Math.hypot(bx - ax, by - ay);
      const nx = -(by - ay) / len;
      const ny = (bx - ax) / len;
      for (let t = 0; t <= 1; t += 0.008) {
        for (const o of [-0.035, 0, 0.035]) {
          const u = ax + (bx - ax) * t + nx * o;
          const v = ay + (by - ay) * t + ny * o;
          push(lid([-u, v, -0.08]), lidN([0, 0, -1]), 1, 0, PINK);
        }
      }
    }
  }
}

build();

const PX = new Float32Array(P);
const NX = new Float32Array(N);
const INKS = new Float32Array(INK);
const KINDS = new Uint8Array(KIND);
const MATS = new Uint8Array(MAT);
const COUNT = INKS.length;

// Light (pre-normalised)
const L: V = (() => {
  const v: V = [-0.35, 0.65, 0.67];
  const m = Math.hypot(...v);
  return [v[0] / m, v[1] / m, v[2] / m];
})();

// Cyber particles: pollen / bits / code symbols spiralling up around the laptop
interface Particle {
  r: number; // orbit radius
  speed: number; // angular speed
  rise: number; // vertical speed
  phase: number;
  glyphs: string; // glyph progression over its life
  bit?: boolean; // flickers between 0 and 1
}

const Y_MIN = -1.3;
const Y_MAX = 1.6;
const SPAN = Y_MAX - Y_MIN;

const PARTICLES: Particle[] = (() => {
  const list: Particle[] = [];
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const dir = () => (rnd() > 0.5 ? 1 : -1);
  const sets = [".·*+*·.", ".:o*o:.", "'`*+*`'", "~^*^~", ".+x+."];
  for (let i = 0; i < 24; i++) {
    list.push({
      r: 1.35 + rnd() * 0.45,
      speed: (0.25 + rnd() * 0.5) * dir(),
      rise: 0.1 + rnd() * 0.22,
      phase: rnd() * 100,
      glyphs: sets[i % sets.length],
    });
  }
  for (let i = 0; i < 8; i++) {
    list.push({
      r: 1.4 + rnd() * 0.4,
      speed: (0.2 + rnd() * 0.35) * dir(),
      rise: 0.08 + rnd() * 0.15,
      phase: rnd() * 100,
      glyphs: "01",
      bit: true,
    });
  }
  for (const ch of "{}<>/;=*") {
    list.push({
      r: 1.3 + rnd() * 0.5,
      speed: (0.2 + rnd() * 0.3) * dir(),
      rise: 0.06 + rnd() * 0.1,
      phase: rnd() * 100,
      glyphs: ch,
    });
  }
  return list;
})();

export const GRID = { cols: COLS, rows: ROWS };

const zbuf = new Float32Array(COLS * ROWS);
const cbuf = new Uint8Array(COLS * ROWS); // ramp index
const sbuf: string[] = new Array(COLS * ROWS);
const mbuf = new Uint8Array(COLS * ROWS); // colour id

export function renderFrame(
  t: number,
  yaw: number,
  pitch: number,
  floatY = 0,
  roll = 0,
  cursorOn = true,
): string {
  zbuf.fill(-Infinity);
  cbuf.fill(0);
  sbuf.fill("");
  mbuf.fill(0);

  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  const ox = COLS / 2;
  const oy = ROWS / 2;
  const kx = SCALE / CHAR_ASPECT;

  for (let i = 0; i < COUNT; i++) {
    if (KINDS[i] === 1 && !cursorOn) continue;
    const j = i * 3;

    // normal
    const nx0 = NX[j];
    const ny0 = NX[j + 1];
    const nz0 = NX[j + 2];
    const nx1 = nx0 * cy + nz0 * sy;
    const nz1 = -nx0 * sy + nz0 * cy;
    const ny2 = ny0 * cp - nz1 * sp;
    const nz2 = ny0 * sp + nz1 * cp;
    if (nz2 < -0.02) continue; // back-face cull
    const nx3 = nx1 * cr - ny2 * sr;
    const ny3 = nx1 * sr + ny2 * cr;

    // position
    const x0 = PX[j];
    const y0 = PX[j + 1] - 0.68 + floatY;
    const z0 = PX[j + 2];
    const x1 = x0 * cy + z0 * sy;
    const z1 = -x0 * sy + z0 * cy;
    const y2 = y0 * cp - z1 * sp;
    const z2 = y0 * sp + z1 * cp;
    const x3 = x1 * cr - y2 * sr;
    const y3 = x1 * sr + y2 * cr;

    const f = CAM / (CAM - z2);
    const c = Math.round(ox + x3 * f * kx);
    const r = Math.round(oy - y3 * f * SCALE);
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
    const idx = r * COLS + c;
    if (z2 <= zbuf[idx]) continue;
    zbuf[idx] = z2;

    const lam = Math.max(0, nx3 * L[0] + ny3 * L[1] + nz2 * L[2]);
    const b = Math.min(1, INKS[i] * (0.45 + 0.75 * lam));
    cbuf[idx] = Math.max(1, Math.round(b * (RAMP.length - 1)));
    sbuf[idx] = "";
    mbuf[idx] = MATS[i];
  }

  // particles: spiral upwards, wrap around, glyph changes over their life
  for (const p of PARTICLES) {
    const life = ((((t * p.rise + p.phase) % SPAN) + SPAN) % SPAN) / SPAN; // 0..1
    const a = t * p.speed + p.phase * 3;
    const rad = p.r * (0.92 + 0.08 * Math.sin(t * 0.9 + p.phase));
    const x = Math.cos(a) * rad;
    const z = Math.sin(a) * rad * 0.7;
    const y = Y_MIN + life * SPAN + floatY;
    const y2 = y * cp - z * sp;
    const z2 = y * sp + z * cp;
    const f = CAM / (CAM - z2);
    const c = Math.round(ox + x * f * kx);
    const r = Math.round(oy - y2 * f * SCALE);
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
    const idx = r * COLS + c;
    if (z2 <= zbuf[idx]) continue;
    zbuf[idx] = z2;
    sbuf[idx] = p.bit
      ? p.glyphs[Math.floor(t * 3 + p.phase * 7) % 2]
      : p.glyphs[Math.min(p.glyphs.length - 1, Math.floor(life * p.glyphs.length))];
    mbuf[idx] = 0;
  }

  const esc = (ch: string) => (ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch === "&" ? "&amp;" : ch);
  let out = "";
  let open = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const idx = r * COLS + c;
      const ch = sbuf[idx] || RAMP[cbuf[idx]];
      const m = ch === " " ? open : mbuf[idx];
      if (m !== open) {
        if (open) out += "</span>";
        if (m) out += `<span style="color:${COLORS[m]}">`;
        open = m;
      }
      out += esc(ch);
    }
    out += "\n";
  }
  if (open) out += "</span>";
  return out;
}

export function initAsciiLaptop(pre: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (reduced) {
    pre.innerHTML = renderFrame(0, -0.45, 0.2);
    return;
  }

  let mx = 0.5;
  let my = 0.5;
  let yaw = -0.4;
  let pitch = 0.2;
  let spin = 0;
  let spinTarget = 0;
  let visible = true;
  let last = 0;

  if (fine) {
    window.addEventListener(
      "mousemove",
      (e) => {
        mx = e.clientX / window.innerWidth;
        my = e.clientY / window.innerHeight;
      },
      { passive: true },
    );
  }

  // Click the laptop to make it do a full spin
  pre.parentElement?.addEventListener("click", () => {
    spinTarget += Math.PI * 2;
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(pre);

  const frame = (now: number) => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden || now - last < 33) return;
    last = now;
    const t = now / 1000;

    const targetYaw = fine
      ? (mx - 0.5) * 1.5 - 0.15 + Math.sin(t * 0.6) * 0.18
      : Math.sin(t * 0.5) * 0.6 - 0.2;
    const targetPitch = fine
      ? 0.2 + (my - 0.5) * 0.45 + Math.sin(t * 0.45) * 0.04
      : 0.2 + Math.sin(t * 0.4) * 0.08;

    yaw += (targetYaw - yaw) * 0.08;
    pitch += (targetPitch - pitch) * 0.08;
    spin += (spinTarget - spin) * 0.06;

    pre.innerHTML = renderFrame(
      t,
      yaw + spin,
      pitch,
      Math.sin(t * 1.3) * 0.08,
      Math.sin(t * 0.8) * 0.03,
      Math.floor(t * 1.6) % 2 === 0,
    );
  };
  requestAnimationFrame(frame);
}
