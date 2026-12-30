import React, { useEffect, useRef } from 'react';

const clamp = (v) => Math.max(0, Math.min(1, v));
const ss = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgb = (c, a = 1) => `rgba(${c.map(Math.round).join(',')},${a})`;

function at(stops, p) {
  let i = 1;
  while (i < stops.length - 1 && p > stops[i][0]) i++;
  const [a, c] = stops[i - 1];
  const [b, d] = stops[i];
  return mix(hex(c), hex(d), clamp((p - a) / (b - a)));
}

const TOP_STOPS = [
  [0, '#ffdcc6'],
  [0.2, '#ffd6ac'],
  [0.4, '#ffc593'],
  [0.52, '#f7ad86'],
  [0.62, '#6d2350'],
  [0.8, '#37123f'],
  [1, '#12081f'],
];

const BOT_STOPS = [
  [0, '#fff0e9'],
  [0.2, '#ffc9a4'],
  [0.4, '#ff9c74'],
  [0.52, '#f28076'],
  [0.62, '#c14058'],
  [0.8, '#82264f'],
  [1, '#3a1038'],
];

const LAYERS = [
  {
    base: 0.70,
    amp: 0.13,
    seed: 1,
    col: [
      [0, '#a0727a'],
      [0.4, '#b9707a'],
      [0.62, '#4d1c48'],
      [1, '#1b0c2a'],
    ],
  },
  {
    base: 0.78,
    amp: 0.12,
    seed: 4,
    col: [
      [0, '#58323d'],
      [0.4, '#8a4358'],
      [0.62, '#2f1032'],
      [1, '#10071b'],
    ],
  },
  {
    base: 0.90,
    amp: 0.09,
    seed: 9,
    col: [
      [0, '#1d0a10'],
      [0.4, '#522238'],
      [0.62, '#190820'],
      [1, '#05030a'],
    ],
  },
];

const DEER_ZONES = [0.08, 0.17, 0.73, 0.86];
const DEER_SPECS = [
  [0.08, 1.1, 1, 0],
  [0.17, 0.8, -1, 1],
  [0.73, 0.9, 1, 1],
  [0.86, 1.2, -1, 0],
];

function createMoonImage() {
  if (typeof document === 'undefined') return null;
  const moonImg = document.createElement('canvas');
  moonImg.width = 360;
  moonImg.height = 360;
  const m = moonImg.getContext('2d');
  if (!m) return null;

  let mSeed = 42;
  const mRnd = () => ((mSeed = (mSeed * 16807) % 2147483647) / 2147483647);

  m.beginPath();
  m.arc(180, 180, 178, 0, 7);
  m.clip();

  const g = m.createRadialGradient(130, 120, 20, 180, 180, 190);
  g.addColorStop(0, '#fffdf2');
  g.addColorStop(0.7, '#fff1cf');
  g.addColorStop(1, '#d9c49a');
  m.fillStyle = g;
  m.fillRect(0, 0, 360, 360);

  const spot = (a, b, r, c) => {
    const q = m.createRadialGradient(a, b, 0, a, b, r);
    q.addColorStop(0, c);
    q.addColorStop(0.6, c);
    q.addColorStop(1, 'rgba(150,130,100,0)');
    m.fillStyle = q;
    m.beginPath();
    m.arc(a, b, r, 0, 7);
    m.fill();
  };

  [
    [260, 110, 55],
    [285, 190, 48],
    [240, 265, 42],
    [190, 70, 35],
    [305, 140, 30],
  ].forEach(([a, b, r]) => spot(a, b, r, 'rgba(150,135,110,.28)'));

  for (let i = 0; i < 170; i++) {
    const a = mRnd() * 360;
    const b = mRnd() * 360;
    const r = mRnd() ** 3 * 15 + 2;
    m.fillStyle = 'rgba(120,100,70,.2)';
    m.beginPath();
    m.arc(a, b, r, 0, 7);
    m.fill();
    m.strokeStyle = 'rgba(255,255,245,.55)';
    m.lineWidth = 1.3;
    m.beginPath();
    m.arc(a, b, r, 0.2, 2.5);
    m.stroke();
  }

  m.globalCompositeOperation = 'destination-out';
  m.filter = 'blur(5px)';
  m.beginPath();
  m.arc(105, 145, 170, 0, 7);
  m.fill();

  return moonImg;
}

const SunsetScenery = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const sky = canvasRef.current;
    if (!sky) return;
    const x = sky.getContext('2d');
    if (!x) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const moonImg = createMoonImage();

    const birdBodyPath = new Path2D(
      'M13 0Q11-3 8-2.5Q2-4-5-2L-17-4L-12 0L-17 4L-5 2Q4 4 10 1.5Z'
    );
    const legF = new Path2D(
      'M19-32Q20-22 18.5-16L18-4L20.5 0L16.5 0L15.5-4L15.5-15Q11-22 10-31Z'
    );
    const legH = new Path2D(
      'M-14-36Q-15-26-23-15L-20-4L-18 0L-22 0L-23.5-4L-27.5-15Q-23-22-28-35Z'
    );
    const up = new Path2D(
      'M-24-40C-14-45 0-37 12-42C18-47 20-55 24-60L20-70Q26-69 28-63Q33-64 36-59L43-55Q43-51 39-51L31-53C27-48 27-37 22-30C19-23 10-23 4-23C-4-21-11-28-16-27C-24-25-30-31-28-38L-32-35Q-31-42-24-40Z'
    );
    const down = new Path2D(
      'M-24-40C-14-45 0-37 12-42C22-40 30-30 35-20L34-29Q39-27 39-19Q43-15 45-6Q44-2 40-3L33-11C28-16 24-22 22-30C19-23 10-23 4-23C-4-21-11-28-16-27C-24-25-30-31-28-38L-32-35Q-31-42-24-40Z'
    );
    const horn = new Path2D(
      'M27-63Q14-72 21-88M20-70Q26-71 31-78M18-77Q23-79 27-87M21-88L17-94'
    );

    let W = 0;
    let H = 0;
    let D = 1;
    let p = 0;
    let stars = [];
    let trees = [];
    let shots = [];
    let nextShot = 0;
    let rafId = null;

    const ridge = (l, u) =>
      H *
      (l.base -
        l.amp *
          (0.55 * Math.abs(Math.sin(u * 4.1 + l.seed)) +
            0.3 * Math.abs(Math.sin(u * 9.7 + l.seed * 2)) +
            0.08 * Math.sin(u * 31 + l.seed)));

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      p = max > 0 ? clamp(window.scrollY / max) : 0;
    };

    const size = () => {
      D = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      sky.width = W * D;
      sky.height = H * D;
      x.setTransform(D, 0, 0, D, 0, 0);

      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

      stars = Array.from({ length: Math.min(420, (W * H) / 2600) }, () => [
        rnd() * W,
        rnd() * H * 0.75,
        rnd() ** 3 * 1.6 + 0.3,
        rnd() * 6,
      ]);

      trees = [1, 2].map((n) =>
        Array.from({ length: Math.round(W / (n === 1 ? 22 : 16)) }, () => {
          const u = rnd();
          const edge = Math.abs(u - 0.5) * 2;
          return [
            u,
            (n === 1 ? 14 : 24) + rnd() * (n === 1 ? 18 : 34) * (0.4 + edge),
            rnd() * 8,
          ];
        }).sort((a, b) => a[1] - b[1])
      );

      updateProgress();
    };

    const glow = (cx, cy, r, col, a) => {
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rgb(col, a));
      g.addColorStop(0.35, rgb(col, a * 0.35));
      g.addColorStop(1, rgb(col, 0));
      x.fillStyle = g;
      x.fillRect(cx - r, cy - r, r * 2, r * 2);
    };

    const disc = (cx, cy, r, f) => {
      x.fillStyle = f;
      x.beginPath();
      x.arc(cx, cy, r, 0, 7);
      x.fill();
    };

    const drawSun = () => {
      const cx = W * 0.5;
      const cy = still ? H * 0.3 : H * (0.16 + p * 1.6);
      const r = Math.min(75, W * 0.13);
      const a = 0.65 + 0.35 * ss(0, 0.15, p);
      const hot = ss(0.15, 0.55, p);
      const centerCol = mix([255, 212, 142], [255, 196, 128], hot);
      const midCol = mix([255, 178, 100], [248, 134, 98], hot);
      const edgeCol = mix([250, 146, 82], [242, 104, 88], hot);

      glow(cx, cy, r * 4.2, midCol, 0.45 * a);
      glow(cx, cy, r * 2, centerCol, 0.55 * a);

      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rgb(centerCol, a));
      g.addColorStop(0.55, rgb(midCol, a));
      g.addColorStop(0.92, rgb(edgeCol, a));
      g.addColorStop(1, rgb(edgeCol, 0));
      disc(cx, cy, r, g);
    };

    const drawMoon = () => {
      if (!moonImg) return;
      const a = ss(0.68, 0.92, p);
      if (!a) return;
      const cx = W - Math.max(80, W * 0.11);
      const cy = 150 + (still ? 0 : 60 * (1 - a));
      glow(cx + 15, cy, 170, [255, 236, 190], 0.55 * a);
      x.globalAlpha = 0.9 * a;
      x.shadowColor = '#fff1cf';
      x.shadowBlur = 30;
      x.drawImage(moonImg, cx - 45, cy - 45, 90, 90);
      x.shadowBlur = 0;
      x.globalAlpha = 1;
    };

    const drawNight = (t) => {
      const a = ss(0.55, 0.85, p);
      if (!a) return;

      for (const [a0, b, r, ph] of stars) {
        const tw = still ? 1 : 0.7 + 0.3 * Math.sin(t / 600 + ph * 3);
        disc(a0, b, r, rgb([255, 248, 235], a * tw));
        if (r > 1.5) glow(a0, b, 8, [220, 225, 255], a * tw * 0.7);
      }

      if (still || a < 0.5) return;

      if (t > nextShot) {
        nextShot = t + 500 + Math.random() * 1300;
        shots.push({
          x: W * (0.25 + Math.random() * 0.8),
          y: H * Math.random() * 0.35,
          t,
        });
      }

      shots = shots.filter((o) => t - o.t < 1200);
      x.lineCap = 'round';

      for (const o of shots) {
        const k = (t - o.t) / 1200;
        const hx = o.x - k * 420;
        const hy = o.y + k * 260;
        const f = a * Math.sin(k * Math.PI);
        const g = x.createLinearGradient(hx, hy, hx + 150, hy - 93);
        g.addColorStop(0, rgb([255, 255, 255], f));
        g.addColorStop(1, rgb([180, 200, 255], 0));
        x.strokeStyle = g;
        x.lineWidth = 2.6;
        x.beginPath();
        x.moveTo(hx, hy);
        x.lineTo(hx + 150, hy - 93);
        x.stroke();
        glow(hx, hy, 14, [255, 255, 255], f);
      }
    };

    const drawBird = (bx, by, sz, f, col) => {
      x.save();
      x.translate(bx, by);
      x.scale(sz / 13, sz / 13);
      x.fillStyle = col;
      const wing = (dx, k) => {
        x.beginPath();
        x.moveTo(dx + 5, -1);
        x.quadraticCurveTo(dx + 2, -f * 14 * k - 3, dx - 10, -f * 21 * k);
        x.quadraticCurveTo(dx - 4, -f * 9 * k, dx - 5, 1);
        x.fill();
      };
      wing(3, 0.75);
      x.fill(birdBodyPath);
      wing(0, 1);
      x.restore();
    };

    const drawEagle = (bx, by, k, f, col) => {
      x.save();
      x.translate(bx, by);
      x.rotate(1.15);
      x.scale(k, k);
      x.fillStyle = col;
      for (const m of [1, -1]) {
        x.save();
        x.scale(m, 1);
        x.beginPath();
        x.moveTo(0, -13);
        x.quadraticCurveTo(4, -12, 3, -6);
        x.bezierCurveTo(14, -9, 28, -13 - f, 44, -8 - f);
        for (const [u, v] of [
          [34, -6],
          [43, -3],
          [33, -2],
          [40, 2],
          [30, 2],
        ]) {
          x.lineTo(u, v - f * (u > 35 ? 1 : 0.6));
        }
        x.quadraticCurveTo(16, 6, 4, 5);
        x.lineTo(8, 17);
        x.quadraticCurveTo(4, 20, 0, 19);
        x.fill();
        x.restore();
      }
      x.restore();
    };

    const drawBirds = (t) => {
      const a = 1 - ss(0.4, 0.6, p);
      if (!a) return;
      const col = rgb(mix([10, 10, 12], [40, 8, 22], ss(0, 0.4, p)), a);
      const T = still ? 0 : t;

      for (let i = 0; i < 14; i++) {
        const row = (i + 1) >> 1;
        const side = i % 2 ? 1 : -1;
        drawBird(
          ((W * 0.3 + T * 0.025 - row * 30) % (W + 200)) - 60,
          H * 0.24 + side * row * 13 + Math.sin(T / 700 + i) * 4,
          8 + ((i * 5) % 4),
          Math.sin(T / (105 + (i % 4) * 9) + i * 1.7) * 0.8,
          col
        );
      }

      drawEagle(
        W * 0.78 + Math.sin(T / 2600) * 90,
        H * 0.2 + Math.cos(T / 2600) * 30,
        Math.min(1.1, W / 1100 + 0.35),
        3 + Math.sin(T / 900) * 3,
        col
      );
    };

    const drawPine = (a, b, h) => {
      x.beginPath();
      for (let i = 0; i < 3; i++) {
        const y = b - h * (0.12 + i * 0.24);
        const w = h * (0.27 - i * 0.06);
        x.moveTo(a - w, y);
        x.lineTo(a, y - h * 0.42);
        x.lineTo(a + w, y);
      }
      x.fill();
      x.fillRect(a - 1, b - h * 0.16, 2, h * 0.2);
    };

    const drawDeer = (a, b, k, dir, graze, col) => {
      x.save();
      x.translate(a, b);
      x.scale(dir * k, k);
      x.fillStyle = col;
      x.strokeStyle = col;
      x.lineCap = 'round';

      for (const [leg, dx] of [
        [legF, -6],
        [legH, 8],
        [legF, 0],
        [legH, 0],
      ]) {
        x.save();
        x.translate(dx, 0);
        x.fill(leg);
        x.restore();
      }

      x.fill(graze ? down : up);
      if (!graze && k > 0.8) {
        x.lineWidth = 1.8;
        x.stroke(horn);
        x.translate(5, 1);
        x.lineWidth = 1.3;
        x.stroke(horn);
      }
      x.restore();
    };

    const drawLand = () => {
      const rise = (1 - ss(0, 0.4, p)) * H * 0.12;
      LAYERS.forEach((l, n) => {
        const c = at(l.col, p);
        const g = x.createLinearGradient(0, H * (l.base - l.amp), 0, H);
        g.addColorStop(0, rgb(c));
        g.addColorStop(1, rgb(mix(c, [0, 0, 0], 0.3)));
        x.fillStyle = g;
        x.beginPath();
        x.moveTo(0, H);
        for (let i = 0; i <= W + 6; i += 6) {
          x.lineTo(i, ridge(l, i / W) + rise);
        }
        x.lineTo(W, H);
        x.fill();

        if (n) {
          x.fillStyle = rgb(mix(c, [0, 0, 0], 0.18));
          for (const [u, h] of trees[n - 1]) {
            if (n < 2 || !DEER_ZONES.some((d) => Math.abs(u - d) < 0.045)) {
              drawPine(u * W, ridge(l, u) + rise + 6, h * (n === 1 ? 1 : 1.5));
            }
          }
        }
      });

      const col = rgb(
        at(
          [
            [0, '#000000'],
            [0.4, '#2a0d1d'],
            [1, '#020104'],
          ],
          p
        )
      );
      DEER_SPECS.forEach(([u, k, d, gr]) =>
        drawDeer(
          u * W,
          ridge(LAYERS[2], u) + rise + 4,
          k * Math.min(1, W / 800 + 0.3),
          d,
          gr,
          col
        )
      );
    };

    const frame = (t) => {
      updateProgress();

      const g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgb(at(TOP_STOPS, p)));
      g.addColorStop(1, rgb(at(BOT_STOPS, p)));
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);

      const day = 1 - ss(0.1, 0.5, p);
      if (day) {
        for (let i = 0; i < 5; i++) {
          const cx =
            (((i * 0.23 * W) + (still ? 0 : t * 0.008)) % (W + 300)) - 150;
          const cy = H * (0.14 + 0.07 * (i % 3));
          for (let j = 0; j < 4; j++) {
            glow(cx + j * 34, cy + (j % 2) * 8, 55, [255, 255, 255], 0.55 * day);
          }
        }
      }

      drawNight(t);
      drawSun();
      drawMoon();
      drawBirds(t);
      drawLand();

      rafId = requestAnimationFrame(frame);
    };

    size();
    window.addEventListener('resize', size, { passive: true });
    rafId = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('resize', size);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

export default SunsetScenery;
