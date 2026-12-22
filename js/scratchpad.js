// Bảng Nháp Thả Nổi cho bé đặt phép tính / vẽ hình bằng chuột, ngón tay hoặc bút cảm ứng
// Icon 3D đất sét nổi gọn gàng, hỗ trợ nhiều màu mực, cục tẩy, hoàn tác và xóa sạch

import { sound } from './audio.js';

let scratchMounted = false;
let scratchOpen = false;
let historyStack = [];

export function ensureFloatingScratchpad() {
  if (scratchMounted) return;
  scratchMounted = true;

  // Nút nổi icon đất sét 3D mở Bảng Nháp
  const fab = document.createElement('button');
  fab.id = 'btn-floating-scratchpad';
  fab.className = 'scratchpad-fab hidden';
  fab.title = 'Mở Bảng Nháp đặt tính & vẽ hình';
  fab.innerHTML = `
    <span class="clay-icon clay-xs clay-sch obj-2-0" aria-hidden="true"></span>
    <span>Bảng nháp</span>
  `;
  document.body.appendChild(fab);

  // Cửa sổ Bảng Nháp thả nổi
  const panel = document.createElement('div');
  panel.id = 'floating-scratchpad-panel';
  panel.className = 'scratchpad-panel hidden';
  panel.innerHTML = `
    <div class="sp-header" id="sp-drag-handle">
      <div style="display:flex; align-items:center; gap:8px;">
        <span class="clay-icon clay-xs clay-sch obj-2-0" aria-hidden="true"></span>
        <strong>Bảng Nháp Đặt Tính (Vẽ tay / Chuột / Bút)</strong>
      </div>
      <button type="button" class="sp-close-btn" id="sp-close" title="Thu gọn bảng nháp">✕</button>
    </div>

    <div class="sp-toolbar">
      <div class="sp-colors">
        <button type="button" class="sp-color active" data-color="#1D4ED8" style="background:#1D4ED8" title="Mực xanh"></button>
        <button type="button" class="sp-color" data-color="#DC2626" style="background:#DC2626" title="Mực đỏ"></button>
        <button type="button" class="sp-color" data-color="#0F172A" style="background:#0F172A" title="Mực đen"></button>
        <button type="button" class="sp-color" data-color="#15803D" style="background:#15803D" title="Mực xanh lá"></button>
      </div>
      <div class="sp-tools">
        <button type="button" class="sp-tool-btn active" id="sp-pen" title="Bút viết">✏️</button>
        <button type="button" class="sp-tool-btn" id="sp-eraser" title="Cục tẩy">🧽</button>
        <button type="button" class="sp-tool-btn" id="sp-undo" title="Hoàn tác">↩️</button>
        <button type="button" class="sp-tool-btn" id="sp-clear" title="Xóa sạch nháp">🗑️</button>
      </div>
    </div>

    <div class="sp-canvas-wrap">
      <canvas id="sp-canvas" width="520" height="320"></canvas>
    </div>
    <div class="sp-foot-hint">💡 Dùng ngón tay, chuột hoặc bút cảm ứng đặt phép tính cột dọc / gạch đếm hình thoải mái nhé!</div>
  `;
  document.body.appendChild(panel);

  const canvas = panel.querySelector('#sp-canvas');
  const ctx = canvas.getContext('2d');
  let penColor = '#1D4ED8';
  let isEraser = false;
  let drawing = false;

  function drawGridBg() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    for (let x = 26; x < canvas.width; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 26; y < canvas.height; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  function pushHistory() {
    try {
      historyStack.push(canvas.toDataURL());
      if (historyStack.length > 20) historyStack.shift();
    } catch (e) {}
  }

  drawGridBg();
  pushHistory();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  canvas.addEventListener('pointerdown', e => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    drawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.strokeStyle = isEraser ? '#FFFDF7' : penColor;
    ctx.lineWidth = isEraser ? 20 : 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  });

  canvas.addEventListener('pointermove', e => {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  });

  function stopDraw() {
    if (!drawing) return;
    drawing = false;
    pushHistory();
  }
  canvas.addEventListener('pointerup', stopDraw);
  canvas.addEventListener('pointercancel', stopDraw);

  // Kéo thả vị trí cửa sổ Bảng Nháp trên desktop
  const handle = panel.querySelector('#sp-drag-handle');
  let draggingPanel = false, offsetX = 0, offsetY = 0;
  handle.addEventListener('pointerdown', e => {
    if (e.target.closest('#sp-close')) return;
    draggingPanel = true;
    const rect = panel.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', e => {
    if (!draggingPanel) return;
    const nx = Math.max(8, Math.min(window.innerWidth - panel.offsetWidth - 8, e.clientX - offsetX));
    const ny = Math.max(8, Math.min(window.innerHeight - 60, e.clientY - offsetY));
    panel.style.left = nx + 'px';
    panel.style.top = ny + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
  });
  handle.addEventListener('pointerup', () => { draggingPanel = false; });

  // Events
  fab.onclick = () => {
    sound.playClick();
    scratchOpen = !scratchOpen;
    panel.classList.toggle('hidden', !scratchOpen);
  };
  panel.querySelector('#sp-close').onclick = () => {
    sound.playClick();
    scratchOpen = false;
    panel.classList.add('hidden');
  };
  panel.querySelectorAll('.sp-color').forEach(btn => {
    btn.onclick = () => {
      penColor = btn.dataset.color;
      isEraser = false;
      panel.querySelectorAll('.sp-color').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      panel.querySelector('#sp-pen').classList.add('active');
      panel.querySelector('#sp-eraser').classList.remove('active');
    };
  });
  panel.querySelector('#sp-pen').onclick = () => {
    isEraser = false;
    panel.querySelector('#sp-pen').classList.add('active');
    panel.querySelector('#sp-eraser').classList.remove('active');
  };
  panel.querySelector('#sp-eraser').onclick = () => {
    isEraser = true;
    panel.querySelector('#sp-eraser').classList.add('active');
    panel.querySelector('#sp-pen').classList.remove('active');
  };
  panel.querySelector('#sp-undo').onclick = () => {
    if (historyStack.length <= 1) return;
    historyStack.pop();
    const prev = historyStack[historyStack.length - 1];
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = prev;
  };
  panel.querySelector('#sp-clear').onclick = () => {
    sound.playClick();
    drawGridBg();
    pushHistory();
  };
}

export function setScratchpadVisible(visible) {
  ensureFloatingScratchpad();
  const fab = document.getElementById('btn-floating-scratchpad');
  const panel = document.getElementById('floating-scratchpad-panel');
  if (fab) fab.classList.toggle('hidden', !visible);
  if (!visible && panel) {
    scratchOpen = false;
    panel.classList.add('hidden');
  }
}
