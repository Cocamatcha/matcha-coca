// Giao diện Lễ hội 3 chế độ cho Matcha - Coca:
// 'normal' (Mặc định sáng) | 'xmas' (Giáng Sinh tuyết rơi 3 lớp) | 'tet' (Tết Cổ Truyền: Đỏ–Vàng kim, Hoa đào/Hoa mai rơi, Pháo hoa!)
import { sound } from './audio.js';
import { renderClayVisual } from './clayIcons.js';

const XMAS_STORAGE_KEY = 'matcha_coca_xmas_2026';
const FESTIVE_STORAGE_KEY = 'matcha_coca_festive_mode_v1';

let canvas = null;
let ctx = null;
let rafId = null;
let lastFrameTs = 0;
let particles = [];
let bursts = [];
let currentMode = 'xmas'; // 'normal' | 'xmas' | 'tet'
let visBound = false;
const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const XMAS_CLAY_CAST = [
  { id: 'santa', name: 'Ông già Noel', pos: 'obj-0-0', wish: 'Ho ho ho! Ông già Noel chúc bé học thật giỏi để nhận quà to nhé!' },
  { id: 'reindeer', name: 'Tuần lộc Rudolph', pos: 'obj-1-0', wish: 'Mũi đỏ của tớ sáng rực mỗi khi bé trả lời đúng câu hỏi đấy!' },
  { id: 'snowman', name: 'Người tuyết Bông', pos: 'obj-2-0', wish: 'Brrrr~ Tuyết rơi đẹp quá! Cùng nhau kiếm thật nhiều sao nhé!' },
  { id: 'tree', name: 'Cây thông Noel', pos: 'obj-3-0', wish: 'Mỗi bài học xong là thêm 1 ngôi sao lấp lánh trên cây thông!' },
  { id: 'gift', name: 'Hộp quà bí mật', pos: 'obj-0-1', wish: 'Chăm học mỗi ngày để mở khóa thật nhiều Sticker & thú cưng nha!' },
  { id: 'ginger', name: 'Bánh gừng vui vẻ', pos: 'obj-1-1', wish: 'Thơm lừng mùi bánh gừng! Bé làm thêm 1 bài nữa nhé!' },
  { id: 'globe', name: 'Quả cầu tuyết', pos: 'obj-3-2', wish: 'Lắc nhẹ quả cầu tuyết để gọi thêm bông tuyết rơi lung linh nào!' },
  { id: 'penguin', name: 'Cánh cụt nhí', pos: 'obj-3-3', wish: 'Cánh cụt nhí cổ vũ Coca và Matcha siêu ngoan, siêu thông minh!' }
];

export const TET_FESTIVE_CAST = [
  { id: 'lixi', name: 'Lì xì may mắn', emoji: '🧧', wish: 'Chúc bé năm mới chăm ngoan, học giỏi, rinh thật nhiều điểm 10 và xu thưởng!' },
  { id: 'dao', name: 'Hoa đào khoe sắc', emoji: '🌸', wish: 'Xuân sang hoa đào nở rộ — chúc bé luôn vui tươi và thông minh!' },
  { id: 'mai', name: 'Hoa mai vàng', emoji: '🌼', wish: 'Mai vàng rực rỡ đón Tết — chúc cả nhà an khang, bé học đâu nhớ đó!' },
  { id: 'lantern', name: 'Đèn lồng đỏ', emoji: '🏮', wish: 'Thắp sáng đèn lồng đầu năm — bé hoàn thành thêm 1 bài học nhận sao nhé!' },
  { id: 'banhchung', name: 'Bánh chưng xanh', emoji: '🫔', wish: 'Tết ấm áp bên gia đình! Bé làm nhanh 1 thử thách tư duy nha!' },
  { id: 'lion', name: 'Múa lân rộn ràng', emoji: '🦁', wish: 'Tùng tùng cắc tùng! Đánh trống mừng bé tiến bộ mỗi ngày!' },
  { id: 'firework', name: 'Pháo hoa rực rỡ', emoji: '🎆', wish: 'Bùm chíu! Pháo hoa chúc mừng bé chinh phục thêm nhiều bài mới!' },
  { id: 'tangerine', name: 'Quất vàng tài lộc', emoji: '🍊', wish: 'Chúc bé một năm mới mạnh khỏe, tự tin và luôn hào hứng học tập!' }
];

const modeListeners = new Set();
export function onFestiveModeChange(fn) {
  if (typeof fn === 'function') modeListeners.add(fn);
  return () => modeListeners.delete(fn);
}

export function getFestiveMode() {
  try {
    const saved = localStorage.getItem(FESTIVE_STORAGE_KEY);
    if (saved === 'normal' || saved === 'xmas' || saved === 'tet') return saved;
    const old = localStorage.getItem(XMAS_STORAGE_KEY);
    if (old === 'off') return 'normal';
  } catch (e) {}
  return 'xmas';
}

export function isXmasEnabled() {
  return getFestiveMode() === 'xmas';
}

function createSnowFlake(w, h, randomY = false) {
  const layer = Math.random();
  const kind = layer > 0.8 ? 'crystal' : layer > 0.35 ? 'soft' : 'fine';
  return {
    type: 'snow',
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -12 - Math.random() * 40,
    r: kind === 'crystal' ? (5 + Math.random() * 5.5) : kind === 'soft' ? (2.6 + Math.random() * 3.4) : (1.2 + Math.random() * 1.8),
    vy: kind === 'crystal' ? (1.05 + Math.random() * 1.15) : kind === 'soft' ? (0.75 + Math.random() * 0.95) : (0.4 + Math.random() * 0.55),
    vx: (Math.random() - 0.5) * 0.65,
    swayAmp: 0.4 + Math.random() * 1.1,
    swaySpeed: 0.008 + Math.random() * 0.016,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.03,
    alpha: kind === 'crystal' ? (0.78 + Math.random() * 0.2) : kind === 'soft' ? (0.58 + Math.random() * 0.32) : (0.38 + Math.random() * 0.32),
    kind,
    tint: Math.random() > 0.88 ? '#FEF08A' : '#FFFFFF'
  };
}

function createTetPetal(w, h, randomY = false) {
  const isMai = Math.random() > 0.52;
  const isSpark = Math.random() > 0.85;
  return {
    type: isSpark ? 'spark' : 'petal',
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -18 - Math.random() * 45,
    r: isSpark ? (2.5 + Math.random() * 2.5) : (5.5 + Math.random() * 5.5),
    vy: 0.65 + Math.random() * 1.05,
    vx: (Math.random() - 0.4) * 0.75,
    swayAmp: 0.7 + Math.random() * 1.35,
    swaySpeed: 0.012 + Math.random() * 0.02,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.045,
    alpha: isSpark ? (0.48 + Math.random() * 0.25) : (0.52 + Math.random() * 0.24),
    tint: isMai ? (Math.random() > 0.4 ? '#FACC15' : '#FDE047') : (Math.random() > 0.4 ? '#FB7185' : '#FDA4AF'),
    centerColor: isMai ? '#B45309' : '#BE123C'
  };
}

function drawCrystal(c, x, y, r, rot, alpha, tint) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.globalAlpha = alpha;
  c.strokeStyle = tint;
  c.lineWidth = Math.max(1.2, r * 0.22);
  c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -r);
    c.moveTo(0, -r * 0.55);
    c.lineTo(r * 0.26, -r * 0.78);
    c.moveTo(0, -r * 0.55);
    c.lineTo(-r * 0.26, -r * 0.78);
    c.stroke();
    c.rotate(Math.PI / 3);
  }
  c.restore();
}

function drawBlossom(c, x, y, r, rot, alpha, tint, centerColor) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.globalAlpha = alpha;
  c.fillStyle = tint;
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.ellipse(0, -r * 0.58, r * 0.34, r * 0.48, 0, 0, Math.PI * 2);
    c.fill();
    c.rotate((Math.PI * 2) / 5);
  }
  c.fillStyle = centerColor;
  c.beginPath();
  c.arc(0, 0, Math.max(1.6, r * 0.22), 0, Math.PI * 2);
  c.fill();
  c.restore();
}

function resizeCanvas() {
  if (!canvas) return;
  // Giữ dpr = 1 cho lớp hạt nền giúp giảm 75% tải GPU trên điện thoại/iPad Retina mà vẫn đẹp sắc nét
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  const targetCount = prefersReducedMotion
    ? 0
    : currentMode === 'tet'
      ? (w < 640 ? 22 : 34)
      : (w < 640 ? 32 : 52);

  if (particles.length !== targetCount || (particles[0] && particles[0].type !== (currentMode === 'tet' ? 'petal' : 'snow'))) {
    particles = Array.from({ length: targetCount }, () =>
      currentMode === 'tet' ? createTetPetal(w, h, true) : createSnowFlake(w, h, true)
    );
  }
}

export function burstSnowFlurry(x, y) {
  if (currentMode === 'normal' || !canvas) return;
  const count = currentMode === 'tet' ? 28 : 20;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const speed = currentMode === 'tet' ? (2.2 + Math.random() * 4.2) : (1.6 + Math.random() * 3.2);
    bursts.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (currentMode === 'tet' ? 1.8 : 1.2),
      r: currentMode === 'tet' ? (4 + Math.random() * 4.5) : (3 + Math.random() * 4.5),
      rot: Math.random() * Math.PI,
      life: 1,
      tint: currentMode === 'tet'
        ? (i % 3 === 0 ? '#EF4444' : i % 3 === 1 ? '#FDE047' : '#FB7185')
        : (i % 3 === 0 ? '#FDE047' : i % 3 === 1 ? '#FFFFFF' : '#BAE6FD'),
      isTet: currentMode === 'tet'
    });
  }
}

function tick(ts = 0) {
  if (currentMode === 'normal' || !ctx || !canvas || document.hidden) {
    rafId = null;
    return;
  }
  // Giới hạn ~30 FPS để tiết kiệm pin & tránh giật lag trên điện thoại
  if (ts - lastFrameTs < 32) {
    rafId = requestAnimationFrame(tick);
    return;
  }
  lastFrameTs = ts;
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.phase += p.swaySpeed * 1.6;
    p.x += (p.vx + Math.sin(p.phase) * p.swayAmp) * 1.4;
    p.y += p.vy * 1.5;
    p.rot += p.rotSpeed * 1.5;

    if (p.y > h + 22) {
      particles[i] = currentMode === 'tet' ? createTetPetal(w, h, false) : createSnowFlake(w, h, false);
      continue;
    }
    if (p.x < -20) p.x = w + 16;
    if (p.x > w + 20) p.x = -16;

    if (p.type === 'petal') {
      drawBlossom(ctx, p.x, p.y, p.r, p.rot, p.alpha, p.tint, p.centerColor);
    } else if (p.type === 'spark') {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = '#FDE047';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'crystal') {
      drawCrystal(ctx, p.x, p.y, p.r, p.rot, p.alpha, p.tint);
    } else {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.tint;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += b.isTet ? 0.08 : 0.06;
    b.rot += 0.08;
    b.life -= 0.022;
    if (b.life <= 0) {
      bursts.splice(i, 1);
      continue;
    }
    if (b.isTet) {
      ctx.save();
      ctx.globalAlpha = b.life;
      ctx.fillStyle = b.tint;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      drawCrystal(ctx, b.x, b.y, b.r, b.rot, b.life, b.tint);
    }
  }

  rafId = requestAnimationFrame(tick);
}

function startCanvas() {
  if (prefersReducedMotion) return;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'xmas-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d', { alpha: true });
    let resizeTid = null;
    window.addEventListener('resize', () => {
      if (resizeTid) clearTimeout(resizeTid);
      resizeTid = setTimeout(resizeCanvas, 150);
    }, { passive: true });
  }
  if (!visBound) {
    visBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      } else if (currentMode !== 'normal' && !rafId) {
        lastFrameTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    });
  }
  particles = [];
  resizeCanvas();
  canvas.style.display = 'block';
  if (!rafId) {
    lastFrameTs = 0;
    rafId = requestAnimationFrame(tick);
  }
}

function stopCanvas() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (canvas) {
    canvas.style.display = 'none';
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

export function setFestiveMode(nextMode) {
  currentMode = (nextMode === 'normal' || nextMode === 'tet' || nextMode === 'xmas') ? nextMode : 'xmas';
  try {
    localStorage.setItem(FESTIVE_STORAGE_KEY, currentMode);
    localStorage.setItem(XMAS_STORAGE_KEY, currentMode === 'xmas' ? 'on' : 'off');
  } catch (e) {}

  document.body.classList.toggle('xmas-mode', currentMode === 'xmas');
  document.body.classList.toggle('tet-mode', currentMode === 'tet');

  if (currentMode === 'normal') stopCanvas();
  else startCanvas();

  const btn = document.getElementById('btn-toggle-xmas');
  if (btn) {
    btn.classList.toggle('active', currentMode !== 'normal');
    btn.classList.toggle('tet-active', currentMode === 'tet');
    btn.setAttribute('aria-pressed', String(currentMode !== 'normal'));
    btn.innerHTML = currentMode === 'xmas'
      ? '❄️ Noel'
      : currentMode === 'tet'
        ? '🧧 Tết'
        : '🌸 Thường';
    btn.title = 'Bấm để xoay vòng giao diện: ❄️ Noel → 🧧 Tết → 🌸 Thường';
  }

  modeListeners.forEach(fn => {
    try { fn(currentMode); } catch (e) {}
  });
}

export function setXmasEnabled(nextState) {
  setFestiveMode(nextState ? 'xmas' : 'normal');
}

export function initChristmasTheme() {
  currentMode = getFestiveMode();
  setFestiveMode(currentMode);

  const btn = document.getElementById('btn-toggle-xmas');
  if (btn) {
    btn.onclick = e => {
      sound.playClick();
      const order = ['xmas', 'tet', 'normal'];
      const next = order[(order.indexOf(currentMode) + 1) % order.length];
      setFestiveMode(next);
      if (next !== 'normal') {
        burstSnowFlurry(e.clientX || window.innerWidth / 2, e.clientY || 60);
      }
    };
  }
}

export function renderXmasHomeStripHtml(childName = 'bé') {
  if (currentMode === 'tet') {
    return `
      <section class="tet-parade-card" id="xmas-parade-card" aria-label="Không khí Tết cổ truyền cho bé">
        <div class="tet-banner-top">
          <span>🏮</span>
          <span class="tet-couplet">CHÚC MỪNG NĂM MỚI • VẠN SỰ NHƯ Ý • BÉ HỌC GIỎI CHĂM NGOAN</span>
          <span>🏮</span>
        </div>
        <div class="xmas-parade-head" style="margin-top:8px;">
          <span class="tet-season-pill">🧧 Tết Cổ Truyền • Hái lì xì &amp; hoa đào, hoa mai cùng ${childName}!</span>
          <span class="xmas-wish-bubble tet-wish-bubble" id="xmas-wish-text">Chạm vào các biểu tượng Tết bên dưới để bắn pháo hoa &amp; nhận lời chúc đầu năm nhé, ${childName}! 🎆</span>
        </div>
        <div class="xmas-cast-row">
          ${TET_FESTIVE_CAST.map(item => `
            <button type="button" class="xmas-cast-btn tet-cast-btn" data-tid="${item.id}" title="${item.name}">
              <span class="tet-cast-icon" aria-hidden="true">${renderClayVisual(item.emoji, 'sm')}</span>
              <span class="xmas-cast-label">${item.name}</span>
            </button>
          `).join('')}
        </div>
      </section>
    `;
  }

  return `
    <section class="xmas-parade-card" id="xmas-parade-card" aria-label="Không khí Giáng Sinh cho bé">
      <div class="xmas-parade-head">
        <span class="xmas-season-pill">❄️ Mùa Giáng Sinh 2026 • Học vui nhận quà Ông già Noel 🎅</span>
        <span class="xmas-wish-bubble" id="xmas-wish-text">Chạm vào các bạn Giáng Sinh đất sét bên dưới để gọi tuyết rơi lung linh nhé, ${childName}! ✨</span>
      </div>
      <div class="xmas-cast-row">
        ${XMAS_CLAY_CAST.map(item => `
          <button type="button" class="xmas-cast-btn" data-xid="${item.id}" title="${item.name}">
            <span class="clay-icon clay-xmas ${item.pos}" aria-hidden="true"></span>
            <span class="xmas-cast-label">${item.name}</span>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

export function bindXmasHomeStrip(rootEl) {
  if (!rootEl) return;
  const wishEl = rootEl.querySelector('#xmas-wish-text');
  rootEl.querySelectorAll('.xmas-cast-btn').forEach(btn => {
    btn.onclick = () => {
      const rect = btn.getBoundingClientRect();
      if (btn.dataset.tid) {
        const item = TET_FESTIVE_CAST.find(x => x.id === btn.dataset.tid);
        if (!item) return;
        sound.playCorrect();
        btn.classList.remove('xmas-pop');
        void btn.offsetWidth;
        btn.classList.add('xmas-pop');
        if (wishEl) wishEl.textContent = `${item.emoji} ${item.name}: "${item.wish}"`;
        burstSnowFlurry(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return;
      }
      const item = XMAS_CLAY_CAST.find(x => x.id === btn.dataset.xid);
      if (!item) return;
      sound.playCorrect();
      btn.classList.remove('xmas-pop');
      void btn.offsetWidth;
      btn.classList.add('xmas-pop');
      if (wishEl) wishEl.textContent = `🎄 ${item.name}: "${item.wish}"`;
      burstSnowFlurry(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };
  });
}
