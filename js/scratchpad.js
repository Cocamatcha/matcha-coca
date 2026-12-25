// Bảng Nháp Thả Nổi cho bé đặt phép tính / vẽ hình bằng chuột, ngón tay hoặc bút cảm ứng
// Hỗ trợ Thu Phóng mượt mà (Nhỏ / Vừa / To, nút - / +, và kéo góc dưới phải) mà VẪN GIỮ NGUYÊN NÉT VẼ!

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

  // Cửa sổ Bảng Nháp thả nổi hỗ trợ thu phóng
  const panel = document.createElement('div');
  panel.id = 'floating-scratchpad-panel';
  panel.className = 'scratchpad-panel hidden';
  panel.innerHTML = `
    <div class="sp-header" id="sp-drag-handle">
      <div style="display:flex; align-items:center; gap:7px; min-width:0;">
        <span class="clay-icon clay-xs clay-sch obj-2-0" aria-hidden="true"></span>
        <strong style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Bảng Nháp</strong>
      </div>
      <div class="sp-size-controls">
        <button type="button" class="sp-size-btn" id="sp-zoom-out" title="Thu nhỏ bảng nháp">−</button>
        <button type="button" class="sp-size-btn" data-sp-preset="sm" title="Cỡ nhỏ">Nhỏ</button>
        <button type="button" class="sp-size-btn active" data-sp-preset="md" title="Cỡ vừa">Vừa</button>
        <button type="button" class="sp-size-btn" data-sp-preset="lg" title="Cỡ to">To</button>
        <button type="button" class="sp-size-btn" id="sp-zoom-in" title="Phóng to bảng nháp">+</button>
        <button type="button" class="sp-close-btn" id="sp-close" title="Thu gọn bảng nháp">✕</button>
      </div>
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
      <canvas id="sp-canvas" width="720" height="440"></canvas>
    </div>
    <div class="sp-foot-row">
      <span class="sp-foot-hint">💡 Dùng tay/bút đặt tính • Kéo góc ↘ hoặc bấm Nhỏ/Vừa/To để thu phóng</span>
      <button type="button" class="sp-resize-handle" id="sp-resize-handle" title="Kéo để phóng to / thu nhỏ bảng nháp" aria-label="Kéo để thay đổi kích thước bảng nháp">↘</button>
    </div>
  `;
  document.body.appendChild(panel);

  const canvas = panel.querySelector('#sp-canvas');
  const ctx = canvas.getContext('2d');
  let penColor = '#1D4ED8';
  let isEraser = false;
  let drawing = false;
  let currentWidth = Math.min(440, window.innerWidth - 24);

  function applyPanelWidth(targetW, presetKey = null) {
    const maxW = Math.min(780, window.innerWidth - 16);
    const minW = Math.min(280, maxW);
    currentWidth = Math.max(minW, Math.min(maxW, Math.round(targetW)));
    panel.style.width = `${currentWidth}px`;

    // Giữ bảng nháp không bị tràn ra ngoài cạnh phải màn hình khi phóng to
    const rect = panel.getBoundingClientRect();
    if (panel.style.left && rect.right > window.innerWidth - 8) {
      panel.style.left = `${Math.max(8, window.innerWidth - currentWidth - 8)}px`;
    }

    panel.querySelectorAll('[data-sp-preset]').forEach(b => {
      b.classList.toggle('active', Boolean(presetKey && b.dataset.spPreset === presetKey));
    });
  }

  function drawGridBg() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    for (let x = 32; x < canvas.width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 32; y < canvas.height; y += 32) {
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
  applyPanelWidth(currentWidth, 'md');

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
    ctx.lineWidth = isEraser ? 26 : 4.5;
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

  // Kéo thả vị trí cửa sổ Bảng Nháp
  const handle = panel.querySelector('#sp-drag-handle');
  let draggingPanel = false, offsetX = 0, offsetY = 0;
  handle.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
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

  // Kéo góc dưới bên phải để phóng to / thu nhỏ tự do (tay, chuột, Apple Pencil)
  const resizeHandle = panel.querySelector('#sp-resize-handle');
  let resizing = false, startX = 0, startW = 0;
  resizeHandle.addEventListener('pointerdown', e => {
    e.preventDefault();
    e.stopPropagation();
    resizing = true;
    startX = e.clientX;
    startW = panel.getBoundingClientRect().width;
    resizeHandle.setPointerCapture(e.pointerId);
  });
  resizeHandle.addEventListener('pointermove', e => {
    if (!resizing) return;
    e.preventDefault();
    applyPanelWidth(startW + (e.clientX - startX), null);
  });
  resizeHandle.addEventListener('pointerup', () => { resizing = false; });
  resizeHandle.addEventListener('pointercancel', () => { resizing = false; });

  // Nút cỡ nhanh Nhỏ / Vừa / To & − / +
  panel.querySelectorAll('[data-sp-preset]').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      const key = btn.dataset.spPreset;
      const w = key === 'sm' ? 310 : key === 'lg' ? Math.min(720, window.innerWidth - 20) : Math.min(440, window.innerWidth - 24);
      applyPanelWidth(w, key);
    };
  });
  panel.querySelector('#sp-zoom-out').onclick = () => {
    sound.playClick();
    applyPanelWidth(currentWidth - 70, null);
  };
  panel.querySelector('#sp-zoom-in').onclick = () => {
    sound.playClick();
    applyPanelWidth(currentWidth + 70, null);
  };

  // Events chính
  fab.onclick = () => {
    sound.playClick();
    scratchOpen = !scratchOpen;
    panel.classList.toggle('hidden', !scratchOpen);
    if (scratchOpen) applyPanelWidth(currentWidth, null);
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
