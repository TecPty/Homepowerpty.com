/* ============================================================
   Decoración navideña — Home Power PTY
   - Guirnalda dorada con luces colgando bajo el header (fijo).
   - Adornos colgantes a los lados del hero (solo escritorio, se
     ocultan al hacer scroll).
   - Nevada fina de copos blancos y dorados.
   Solo se activa en temporada (christmas_season.js).
   Estilos: styles/templates/christmas_decor.css
   ============================================================ */

import { inSeason } from './christmas_season.js';

const NS = 'http://www.w3.org/2000/svg';
const BULB_COLORS = ['gold', 'red', 'warm'];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Guirnalda ───────────────────────────────────────────── */

function quad(p0, p1, p2, t) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

function drawGarland(host) {
  const width = host.clientWidth;
  if (!width) return;
  const mobile = width < 720;
  const swagW = mobile ? 78 : 118;
  const sag = mobile ? 12 : 16;
  const top = 3;
  const height = sag + 22;
  const swags = Math.max(3, Math.round(width / swagW));
  const step = width / swags;

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <defs>
      <linearGradient id="hpRope" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8a6a24"/><stop offset=".5" stop-color="#e9cd7f"/><stop offset="1" stop-color="#8a6a24"/>
      </linearGradient>
    </defs>`;

  let rope = '';
  let rope2 = '';
  const bulbs = [];
  let colorIdx = 0;

  for (let i = 0; i < swags; i++) {
    const p0 = { x: i * step, y: top };
    const p2 = { x: (i + 1) * step, y: top };
    const p1 = { x: p0.x + step / 2, y: top + sag * 2 };
    rope += `${i === 0 ? `M${p0.x} ${p0.y}` : ''} Q${p1.x} ${p1.y} ${p2.x} ${p2.y} `;
    // segunda hebra un poco más alta para efecto trenzado
    const q1 = { x: p1.x, y: top + sag * 1.6 };
    rope2 += `${i === 0 ? `M${p0.x} ${p0.y}` : ''} Q${q1.x} ${q1.y} ${p2.x} ${p2.y} `;

    const ts = mobile ? [0.5] : [0.28, 0.5, 0.72];
    for (const t of ts) {
      bulbs.push({ ...quad(p0, p1, p2, t), color: BULB_COLORS[colorIdx++ % BULB_COLORS.length] });
    }
  }

  const path2 = document.createElementNS(NS, 'path');
  path2.setAttribute('d', rope2);
  path2.setAttribute('class', 'hp-garland__rope hp-garland__rope--thin');
  svg.appendChild(path2);

  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', rope);
  path.setAttribute('class', 'hp-garland__rope');
  svg.appendChild(path);

  bulbs.forEach((b, i) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', `hp-bulb hp-bulb--${b.color}`);
    g.setAttribute('transform', `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`);
    g.style.animationDelay = `${((i * 0.37) % 2.4).toFixed(2)}s`;
    g.innerHTML = `
      <circle class="hp-bulb__halo" cx="0" cy="7" r="7"/>
      <rect class="hp-bulb__cap" x="-1.6" y="0" width="3.2" height="3" rx=".6"/>
      <ellipse class="hp-bulb__glass" cx="0" cy="6.6" rx="2.6" ry="3.8"/>`;
    svg.appendChild(g);
  });

  host.replaceChildren(svg);
  host.style.height = `${height}px`;
}

function addGarland(target, position) {
  if (!target) return null;
  const host = document.createElement('div');
  host.className = `hp-garland hp-garland--${position}`;
  target.appendChild(host);
  drawGarland(host);
  return host;
}

/* ── Adornos colgantes del hero ──────────────────────────── */

const ORNAMENTS = [
  { side: 'left',  offset: 34,  len: 70,  size: 30, type: 'ball' },
  { side: 'left',  offset: 96,  len: 120, size: 22, type: 'star' },
  { side: 'right', offset: 40,  len: 100, size: 32, type: 'ball' },
  { side: 'right', offset: 104, len: 56,  size: 22, type: 'star' },
];

function ornamentSVG(size, type, id) {
  const r = size / 2;
  const body = type === 'star'
    ? (() => {
        const pts = [];
        for (let k = 0; k < 10; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI) / 5;
          const rad = k % 2 === 0 ? r : r * 0.45;
          pts.push(`${(r + Math.cos(ang) * rad).toFixed(1)},${(r + 6 + Math.sin(ang) * rad).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="url(#${id})" stroke="#f3dc95" stroke-width=".8"/>`;
      })()
    : `<circle cx="${r}" cy="${r + 6}" r="${r - 1}" fill="url(#${id})"/>
       <ellipse cx="${r}" cy="${r + 6}" rx="${r - 1}" ry="${(r - 1) * 0.3}" fill="none" stroke="rgba(17,17,17,.35)" stroke-width="1"/>
       <circle cx="${r * 0.65}" cy="${r * 0.8 + 6}" r="${r * 0.17}" fill="rgba(255,255,255,.55)"/>`;
  return `<svg width="${size}" height="${size + 8}" viewBox="0 0 ${size} ${size + 8}" aria-hidden="true">
    <defs><radialGradient id="${id}" cx="35%" cy="35%" r="75%">
      <stop offset="0" stop-color="#f7e3a3"/><stop offset=".55" stop-color="#D6B55E"/><stop offset="1" stop-color="#8a6a24"/>
    </radialGradient></defs>
    <rect x="${r - 3.5}" y="0" width="7" height="6" rx="1.2" fill="#b8913c"/>${body}</svg>`;
}

function addOrnaments(header) {
  const wrap = document.createElement('div');
  wrap.className = 'hp-hanging';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = ORNAMENTS.map((o, i) => `
    <div class="hp-hanging__item" style="${o.side}:${o.offset}px;animation-delay:${-i * 1.3}s;animation-duration:${5 + (i % 3)}s">
      <span class="hp-hanging__string" style="height:${o.len}px"></span>
      ${ornamentSVG(o.size, o.type, `hpOrn${i}`)}
    </div>`).join('');
  header.appendChild(wrap);

  const onScroll = () => wrap.classList.toggle('is-hidden', window.scrollY > 120);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ── Nevada ──────────────────────────────────────────────── */

function startSnow() {
  const canvas = document.createElement('canvas');
  canvas.className = 'hp-snow';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  let flakes = [];

  const makeFlake = (randomY) => {
    const crystal = Math.random() < 0.35;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -12,
      size: crystal ? Math.random() * 4 + 4 : Math.random() * 1.6 + 0.6,
      crystal,
      gold: Math.random() < 0.3,
      vy: Math.random() * 0.4 + 0.25,
      drift: Math.random() * 0.25 + 0.1,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.01,
      alpha: Math.random() * 0.4 + 0.35,
    };
  };

  const resize = () => {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = w < 720 ? 22 : 48;
    flakes = Array.from({ length: target }, () => makeFlake(true));
  };
  resize();
  window.addEventListener('resize', resize);

  const drawCrystal = (f) => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      const cx = Math.cos(a), sy = Math.sin(a);
      ctx.moveTo(0, 0);
      ctx.lineTo(cx * f.size, sy * f.size);
      // ramitas
      const bx = cx * f.size * 0.55, by = sy * f.size * 0.55;
      const b = f.size * 0.28;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a + 0.6) * b, by + Math.sin(a + 0.6) * b);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a - 0.6) * b, by + Math.sin(a - 0.6) * b);
    }
    ctx.stroke();
    ctx.restore();
  };

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 0.9;
    ctx.lineCap = 'round';
    for (const f of flakes) {
      f.phase += 0.012;
      f.y += f.vy;
      f.x += Math.sin(f.phase) * f.drift;
      f.rot += f.vr;
      if (f.y > h + 12) Object.assign(f, makeFlake(false));
      const color = f.gold ? `rgba(232, 205, 130, ${f.alpha})` : `rgba(255, 255, 255, ${f.alpha})`;
      if (f.crystal) {
        ctx.strokeStyle = color;
        drawCrystal(f);
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  };
  tick();
}

/* ── Init ────────────────────────────────────────────────── */

function init() {
  if (!inSeason()) return;
  document.body.classList.add('hp-xmas');

  const header = document.querySelector('.luxury-header');
  const garlands = [addGarland(header, 'header')].filter(Boolean);
  if (header) addOrnaments(header);
  if (!reduceMotion) startSnow();

  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => garlands.forEach(drawGarland), 150);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
