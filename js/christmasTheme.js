// Giao diện Giáng Sinh 2026 (Tuyết rơi đa lớp dày mượt + Trang trí 3D Đất Sét + Nút bật/tắt 1 chạm)
import { sound } from './audio.js';

const XMAS_STORAGE_KEY = 'matcha_coca_xmas_2026';

let canvas = null;
let ctx = null;
let rafId = null;
let flakes = [];
let bursts = [];
let enabled = true;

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

export function isXmasEnabled() {
  try {
    return localStorage.getItem(XMAS_STORAGE_KEY) !== 'off';
  } catch (e) {
    return true;
  }
}

function createFlake(w, h, randomY = false) {
  const layer = Math.random();
  // 3 lớp độ sâu: 0 = bụi tuyết xa, 1 = bông tuyết tròn phát sáng, 2 = hoa tuyết 6 cánh xoay nhẹ
  const kind = layer > 0.8 ? 'crystal' : layer > 0.35 ? 'soft' : 'fine';
  return {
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

function resizeCanvas() {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const targetCount = w < 640 ? 85 : 150;
  if (flakes.length < targetCount) {
    while (flakes.length < targetCount) flakes.push(createFlake(w, h, true));
  } else if (flakes.length > targetCount) {
    flakes.length = targetCount;
  }
}

export function burstSnowFlurry(x, y) {
  if (!enabled || !canvas) return;
  for (let i = 0; i < 20; i++) {
    const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.3;
    const speed = 1.6 + Math.random() * 3.2;
    bursts.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      r: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI,
      life: 1,
      tint: i % 3 === 0 ? '#FDE047' : i % 3 === 1 ? '#FFFFFF' : '#BAE6FD'
    });
  }
}

function tick() {
  if (!enabled || !ctx || !canvas) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    f.phase += f.swaySpeed;
    f.x += f.vx + Math.sin(f.phase) * f.swayAmp;
    f.y += f.vy;
    f.rot += f.rotSpeed;

    if (f.y > h + 16) {
      flakes[i] = createFlake(w, h, false);
      continue;
    }
    if (f.x < -16) f.x = w + 12;
    if (f.x > w + 16) f.x = -12;

    if (f.kind === 'crystal') {
      drawCrystal(ctx, f.x, f.y, f.r, f.rot, f.alpha, f.tint);
    } else {
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = f.tint;
      ctx.shadowColor = 'rgba(186, 230, 253, 0.85)';
      ctx.shadowBlur = f.kind === 'soft' ? 8 : 3;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Bông tuyết bung nổ khi bé bấm vào nhân vật Giáng Sinh
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.06;
    b.rot += 0.08;
    b.life -= 0.022;
    if (b.life <= 0) {
      bursts.splice(i, 1);
      continue;
    }
    drawCrystal(ctx, b.x, b.y, b.r, b.rot, b.life, b.tint);
  }

  rafId = requestAnimationFrame(tick);
}

function startSnow() {
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'xmas-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    window.addEventListener('resize', resizeCanvas);
  }
  resizeCanvas();
  canvas.style.display = 'block';
  if (!rafId) rafId = requestAnimationFrame(tick);
}

function stopSnow() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (canvas) {
    canvas.style.display = 'none';
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

export function setXmasEnabled(nextState) {
  enabled = Boolean(nextState);
  try {
    localStorage.setItem(XMAS_STORAGE_KEY, enabled ? 'on' : 'off');
  } catch (e) {}
  document.body.classList.toggle('xmas-mode', enabled);
  if (enabled) startSnow();
  else stopSnow();

  const btn = document.getElementById('btn-toggle-xmas');
  if (btn) {
    btn.classList.toggle('active', enabled);
    btn.setAttribute('aria-pressed', String(enabled));
    btn.innerHTML = enabled ? '❄️ Noel' : '❄️ Bật Noel';
  }
}

export function initChristmasTheme() {
  enabled = isXmasEnabled();
  setXmasEnabled(enabled);

  const btn = document.getElementById('btn-toggle-xmas');
  if (btn) {
    btn.onclick = e => {
      sound.playClick();
      setXmasEnabled(!enabled);
      if (enabled) {
        burstSnowFlurry(e.clientX || window.innerWidth / 2, e.clientY || 60);
      }
    };
  }
}

export function renderXmasHomeStripHtml(childName = 'bé') {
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
    btn.onclick = e => {
      const item = XMAS_CLAY_CAST.find(x => x.id === btn.dataset.xid);
      if (!item) return;
      sound.playCorrect();
      btn.classList.remove('xmas-pop');
      void btn.offsetWidth;
      btn.classList.add('xmas-pop');
      if (wishEl) wishEl.textContent = `🎄 ${item.name}: "${item.wish}"`;
      const rect = btn.getBoundingClientRect();
      burstSnowFlurry(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };
  });
}
