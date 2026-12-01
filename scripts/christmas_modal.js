/* ============================================================
   Modal Navidad 2026 — Home Power PTY
   - Solo se muestra en temporada (fechas en christmas_season.js).
   - Una vez por sesión del navegador (sessionStorage).
   - Para probarlo fuera de fecha o verlo de nuevo: ?navidad=1
   Estilos: styles/templates/christmas_modal.css
   ============================================================ */

import { inSeason, isForced } from './christmas_season.js';

const CONFIG = {
  DELAY_MS: 1200,
  STORAGE_KEY: 'hpXmas2026Seen',
  WHATSAPP: 'https://wa.me/50769838322?text=' +
    encodeURIComponent('Hola, quiero hacer un pedido de temporada navideña con Home Power.'),
  PRODUCTS: [
    { cls: 'left',   src: '/productos/licuadoras/mm-931/img/PRODUCTO_PRINCIPAL_ROJO.webp',          alt: 'Licuadora Home Power roja' },
    { cls: 'center', src: '/productos/freidoras-de-aire/af3201/img/PRODUCTO_PRINCIPAL_NEGRO.webp',  alt: 'Freidora de aire Home Power negra' },
    { cls: 'right',  src: '/productos/palomiteras/hp-091/img/PRODUCTO_PRINCIPAL.webp',             alt: 'Máquina de popcorn Home Power roja' },
  ],
};

function shouldShow() {
  if (!inSeason()) return false;
  if (isForced()) return true;
  // No interrumpir navegadores automatizados (bots, pruebas de humo del CI)
  if (navigator.webdriver) return false;
  try {
    return !sessionStorage.getItem(CONFIG.STORAGE_KEY);
  } catch {
    return true;
  }
}

function markSeen() {
  try { sessionStorage.setItem(CONFIG.STORAGE_KEY, '1'); } catch { /* modo privado */ }
}

const ornament = (size, variant) => {
  const r = size / 2;
  const cap = `<rect x="${r - 5}" y="0" width="10" height="7" rx="1.5" fill="#b8913c"/>`;
  const ball = variant === 'star'
    ? `<path d="M${r} 9 l${size * 0.11} ${size * 0.24} ${size * 0.26} ${size * 0.03} -${size * 0.19} ${size * 0.18} ${size * 0.05} ${size * 0.26} -${size * 0.23} -${size * 0.13} -${size * 0.23} ${size * 0.13} ${size * 0.05} -${size * 0.26} -${size * 0.19} -${size * 0.18} ${size * 0.26} -${size * 0.03}z" fill="url(#xg)" stroke="#f3dc95" stroke-width="1"/>`
    : `<circle cx="${r}" cy="${r + 6}" r="${r - 2}" fill="url(#xg)"/>
       <ellipse cx="${r}" cy="${r + 6}" rx="${r - 2}" ry="${(r - 2) * 0.28}" fill="none" stroke="rgba(17,17,17,.35)" stroke-width="1.2"/>
       <circle cx="${r - r * 0.35}" cy="${r - r * 0.2 + 6}" r="${r * 0.18}" fill="rgba(255,255,255,.55)"/>`;
  return `<svg width="${size}" height="${size + 8}" viewBox="0 0 ${size} ${size + 8}" aria-hidden="true">
      <defs><radialGradient id="xg" cx="35%" cy="35%" r="75%">
        <stop offset="0" stop-color="#f7e3a3"/><stop offset=".55" stop-color="#D6B55E"/><stop offset="1" stop-color="#8a6a24"/>
      </radialGradient></defs>${cap}${ball}</svg>`;
};

function buildModal() {
  const overlay = document.createElement('div');
  overlay.className = 'xmas-overlay';
  overlay.innerHTML = `
    <div class="xmas-card" role="dialog" aria-modal="true" aria-labelledby="xmasTitle">
      <canvas class="xmas-snow" aria-hidden="true"></canvas>
      <span class="xmas-corner xmas-corner--tl" aria-hidden="true"></span>
      <span class="xmas-corner xmas-corner--br" aria-hidden="true"></span>

      <button type="button" class="xmas-close" aria-label="Cerrar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>

      <div class="xmas-text">
        <img class="xmas-logo" src="/media/icons/logo/logo_white_premium.png" alt="Home Power">
        <p class="xmas-eyebrow">Felices fiestas</p>
        <h2 class="xmas-title" id="xmasTitle">
          <span class="xmas-title__gold">Feliz Navidad</span>
          <span class="xmas-title__white">y un próspero 2027</span>
        </h2>
        <p class="xmas-message">Gracias por confiar en Home Power Panamá durante este año. Les deseamos unas fiestas llenas de energía y un 2027 de grandes proyectos juntos.</p>
        <p class="xmas-signature">— El equipo de Home Power</p>
        <div class="xmas-actions">
          <a href="#catalogo" class="xmas-btn xmas-btn--primary" data-xmas-close>
            Ver catálogo
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <a href="${CONFIG.WHATSAPP}" target="_blank" rel="noopener" class="xmas-btn xmas-btn--ghost">
            <svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12 0C5.37 0 0 5.37 0 12c0 2.12.55 4.12 1.53 5.85L0 24l6.34-1.51A11.95 11.95 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0"/></svg>
            Pedidos por WhatsApp
          </a>
        </div>
      </div>

      <div class="xmas-visual" aria-hidden="true">
        <div class="xmas-ornaments">
          <div class="xmas-ornament xmas-ornament--1"><span class="xmas-ornament__string"></span>${ornament(46, 'ball')}</div>
          <div class="xmas-ornament xmas-ornament--2"><span class="xmas-ornament__string"></span>${ornament(40, 'star')}</div>
          <div class="xmas-ornament xmas-ornament--3"><span class="xmas-ornament__string"></span>${ornament(34, 'ball')}</div>
        </div>
        <div class="xmas-products">
          <div class="xmas-glow"></div>
          ${CONFIG.PRODUCTS.map(p => `<img class="xmas-product xmas-product--${p.cls}" src="${p.src}" alt="" loading="eager">`).join('')}
          <div class="xmas-floor"></div>
        </div>
        <p class="xmas-tag">Temporada navideña 2026</p>
      </div>
    </div>`;
  return overlay;
}

/* Nieve dorada sutil en canvas */
function startSnow(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  let w, h, raf;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const flakes = [];

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const count = Math.round(Math.min(70, (w * h) / 9000));
  for (let i = 0; i < count; i++) {
    flakes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      vy: Math.random() * 0.35 + 0.15,
      vx: Math.random() * 0.2 - 0.1,
      a: Math.random() * 0.6 + 0.2,
      p: Math.random() * Math.PI * 2,
    });
  }

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.p += 0.01;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.p) * 0.15;
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      ctx.beginPath();
      ctx.fillStyle = `rgba(232, 205, 130, ${f.a * (0.7 + Math.sin(f.p * 2) * 0.3)})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  };
  tick();
  window.addEventListener('resize', resize);
  return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
}

function openModal() {
  const overlay = buildModal();
  document.body.appendChild(overlay);

  const card = overlay.querySelector('.xmas-card');
  const closeBtn = overlay.querySelector('.xmas-close');
  const previousFocus = document.activeElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stopSnow = () => {};

  const close = () => {
    overlay.classList.remove('is-open');
    document.body.classList.remove('xmas-lock');
    document.removeEventListener('keydown', onKey);
    stopSnow();
    setTimeout(() => overlay.remove(), 500);
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  };

  const onKey = (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const items = card.querySelectorAll('a[href], button');
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  overlay.querySelectorAll('[data-xmas-close]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', onKey);

  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    document.body.classList.add('xmas-lock');
    closeBtn.focus({ preventScroll: true });
    if (!reduceMotion) stopSnow = startSnow(overlay.querySelector('.xmas-snow'));
  });

  markSeen();
}

function init() {
  if (!shouldShow()) return;
  setTimeout(openModal, CONFIG.DELAY_MS);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
