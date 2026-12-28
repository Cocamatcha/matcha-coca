// Bộ 3 trò chơi đồ họa mới: Vòng Quay Tri Thức, Bắn Bóng Bay & Đập Chuột Chũi Siêu Tốc
// Dùng chung giọng đọc song ngữ & 4 dạng câu hỏi tương tác từ arcadeQuizUI.js

import { sound } from './audio.js';
import { renderArcadeQuizPanel, speakQuestionWithOptions } from './arcadeQuizUI.js';

function finishScreen(container, { emoji, title, subtitle, coins, onExit, onReplay }) {
  sound.playVictory();
  container.innerHTML = `
    <div class="en-stage-card en-done-box">
      <div class="en-done-emoji">${emoji}</div>
      <h2>${title}</h2>
      <p style="font-weight:800; color:#475569;">${subtitle}</p>
      <div class="gd-finish-reward">🪙 +${coins} Xu thưởng &amp; ⭐ +1 Sao</div>
      <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
        <button class="btn-primary" id="gd4-replay">🔄 Chơi lại</button>
        <button class="btn-secondary" id="gd4-exit">← Chọn game khác</button>
      </div>
    </div>
  `;
  container.querySelector('#gd4-replay').onclick = () => { sound.playClick(); onReplay(); };
  container.querySelector('#gd4-exit').onclick = () => { sound.playClick(); onExit(); };
}

function getOptDisplayText(q, idx) {
  const raw = (q && q.options && q.options[idx]) || '';
  return String(raw).replace(/^[A-D1-4][.)\s]+/i, '').trim() || `Lựa chọn ${idx + 1}`;
}

function makeFallbackMcq(q) {
  if (!q) return null;
  if (Array.isArray(q.options) && q.options.length >= 2) {
    const ansIdx = typeof q.answerIndex === 'number'
      ? q.answerIndex
      : Math.max(0, q.options.findIndex(o => String(o) === String(q.answer)));
    return {
      ...q,
      answerIndex: ansIdx,
      explain: q.explain || q.explanation || ''
    };
  }
  return {
    ...q,
    qType: 'mcq',
    options: ['Đúng', 'Sai'],
    answer: 'Đúng',
    answerIndex: 0,
    explain: q.explain || q.explanation || ''
  };
}

// ==================== 1. VÒNG QUAY TRI THỨC ====================
const WHEEL_SLICES = [
  { label: '+5 Xu', coins: 5, color: '#F97316' },
  { label: 'x2 Xu 🔥', coins: 12, color: '#EF4444' },
  { label: '+10 Xu', coins: 10, color: '#10B981' },
  { label: '🎁 Bí ẩn', coins: 9, color: '#8B5CF6' },
  { label: '+8 Xu', coins: 8, color: '#3B82F6' },
  { label: '⭐ May mắn', coins: 7, color: '#EC4899' },
  { label: '+6 Xu', coins: 6, color: '#F59E0B' },
  { label: '👑 Siêu thưởng', coins: 15, color: '#06B6D4' }
];

export function runWheelFortuneGame(container, { questions, tier = 'grade1_2', onExit, onReward }) {
  const totalSpins = Math.min(15, questions.length);
  let qIdx = 0;
  let score = 0;
  let coins = 0;
  let angle = 0;
  let spinning = false;
  let activeSlice = null;
  let awaitAnswer = false;
  let rafId = null;

  function stopAnim() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function drawWheel() {
    const cv = container.querySelector('#wheel-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const cx = w / 2, cy = h / 2, r = Math.min(cx, cy) - 22;
    ctx.clearRect(0, 0, w, h);

    // Outer ring glow
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r + 12, 0, Math.PI * 2);
    const ringGrad = ctx.createLinearGradient(0, 0, w, h);
    ringGrad.addColorStop(0, '#FDE047');
    ringGrad.addColorStop(1, '#EA580C');
    ctx.fillStyle = ringGrad;
    ctx.fill();
    ctx.restore();

    const step = (Math.PI * 2) / WHEEL_SLICES.length;
    WHEEL_SLICES.forEach((sl, i) => {
      const a0 = angle + i * step;
      const a1 = a0 + step;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.closePath();
      ctx.fillStyle = sl.color;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a0 + step / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 18px Nunito, sans-serif';
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 4;
      ctx.fillText(sl.label, r - 18, 6);
      ctx.restore();
    });

    // Golden rivets
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16 + angle * 0.2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6), 4, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#FEF08A';
      ctx.fill();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#F59E0B';
    ctx.stroke();
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 16px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QUAY', cx, cy + 6);

    // Top pointer triangle
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - r - 20);
    ctx.lineTo(cx + 16, cy - r - 20);
    ctx.lineTo(cx, cy - r + 12);
    ctx.closePath();
    ctx.fillStyle = '#DC2626';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FEF08A';
    ctx.stroke();
  }

  function renderQuiz() {
    const qBox = container.querySelector('#wheel-quiz-box');
    if (!qBox) return;
    if (!awaitAnswer || !activeSlice) {
      qBox.innerHTML = `<div class="en-stage-card" style="text-align:center; padding:18px; color:#475569; font-weight:800;">🎡 Chạm nút <strong>QUAY NGAY!</strong> để nhận ô thưởng và mở câu hỏi!</div>`;
      return;
    }
    const q = questions[qIdx];
    const advance = () => {
      setTimeout(() => {
        qIdx++;
        awaitAnswer = false;
        activeSlice = null;
        if (qIdx >= totalSpins) {
          stopAnim();
          if (onReward) onReward(coins, 6, 1);
          finishScreen(container, {
            emoji: '🎡🎉',
            title: 'Hoàn thành Vòng Quay Tri Thức!',
            subtitle: `Bé trả lời đúng ${score}/${totalSpins} lượt quay và rinh về kho xu khổng lồ!`,
            coins,
            onExit,
            onReplay: () => runWheelFortuneGame(container, { questions, tier, onExit, onReward })
          });
        } else {
          drawScreen();
        }
      }, 750);
    };
    renderArcadeQuizPanel(qBox, q, {
      badgeText: `🎁 Ô thưởng: ${activeSlice.label} (Câu ${qIdx + 1}/${totalSpins})`,
      tier,
      onCorrect: ({ fbEl } = {}) => {
        score++;
        coins += activeSlice.coins;
        sound.playCorrect();
        if (fbEl) fbEl.textContent = `✅ Chính xác! +${activeSlice.coins} 🪙`;
        advance();
      },
      onWrong: ({ fbEl } = {}) => {
        sound.playWrong();
        if (fbEl) fbEl.textContent = `❌ Chưa đúng rồi! Đáp án: ${q.answer}`;
        advance();
      }
    });
  }

  function spin() {
    if (spinning || awaitAnswer) return;
    spinning = true;
    sound.playClick();
    const spinBtn = container.querySelector('#btn-wheel-spin');
    if (spinBtn) spinBtn.disabled = true;

    const targetSliceIdx = Math.floor(Math.random() * WHEEL_SLICES.length);
    const step = (Math.PI * 2) / WHEEL_SLICES.length;
    // Align pointer at -PI/2
    const targetMod = (-Math.PI / 2 - (targetSliceIdx + 0.5) * step) % (Math.PI * 2);
    const extraTurns = 5 + Math.random() * 2;
    const startAngle = angle;
    let delta = (targetMod - (startAngle % (Math.PI * 2)));
    while (delta < 0) delta += Math.PI * 2;
    const totalDelta = extraTurns * Math.PI * 2 + delta;
    const duration = 2600;
    const t0 = performance.now();
    let lastTick = -1;

    function frame(now) {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      angle = startAngle + totalDelta * eased;
      const curTick = Math.floor((angle / step));
      if (curTick !== lastTick) {
        lastTick = curTick;
      }
      drawWheel();
      if (p < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        spinning = false;
        activeSlice = WHEEL_SLICES[targetSliceIdx];
        awaitAnswer = true;
        sound.playCorrect();
        const msg = container.querySelector('#wheel-status');
        if (msg) msg.textContent = `🎉 Trúng ô "${activeSlice.label}"! Trả lời đúng để nhận ngay nhé!`;
        renderQuiz();
      }
    }
    rafId = requestAnimationFrame(frame);
  }

  function drawScreen() {
    container.innerHTML = `
      <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
        <button class="btn-icon-back" id="wheel-exit">← Chọn game khác</button>
        <span class="en-iso-pill">🎡 Lượt ${qIdx + 1}/${totalSpins} • Đúng: ${score} • 🪙 ${coins}</span>
      </div>
      <div class="en-stage-card" style="text-align:center; padding:16px;">
        <div id="wheel-status" style="font-weight:900; color:#EA580C; margin-bottom:10px; font-size:1rem;">
          ${activeSlice ? `🎉 Trúng ô "${activeSlice.label}"!` : 'Bấm QUAY NGAY để chọn ô thưởng bí mật!'}
        </div>
        <canvas id="wheel-canvas" width="380" height="380" style="width:100%; max-width:340px; height:auto; display:block; margin:0 auto; cursor:pointer;"></canvas>
        <button type="button" class="btn-primary" id="btn-wheel-spin" style="margin-top:12px; padding:12px 28px; font-size:1.08rem;" ${awaitAnswer ? 'disabled' : ''}>🎲 QUAY NGAY!</button>
      </div>
      <div id="wheel-quiz-box" style="margin-top:12px;"></div>
    `;
    container.querySelector('#wheel-exit').onclick = () => { stopAnim(); sound.playClick(); onExit(); };
    container.querySelector('#btn-wheel-spin').onclick = spin;
    container.querySelector('#wheel-canvas').onclick = spin;
    drawWheel();
    renderQuiz();
  }

  drawScreen();
}

// ==================== 2. BẮN BÓNG BAY TRI THỨC ====================
export function runBalloonPopGame(container, { questions, onExit, onReward }) {
  const pool = questions.map(makeFallbackMcq).filter(Boolean).slice(0, 15);
  const totalWaves = pool.length;
  let idx = 0;
  let score = 0;
  let coins = 0;
  let lives = 3;
  let slowLeft = 2;
  let slowUntil = 0;
  let locked = false;
  let rafId = null;
  let balloons = [];
  let pops = [];
  const COLORS = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B'];

  function stopAnim() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function spawnWave() {
    const q = pool[idx];
    const n = Math.min(4, q.options.length);
    balloons = Array.from({ length: n }, (_, i) => ({
      optIdx: i,
      text: getOptDisplayText(q, i),
      x: 110 + i * (580 / Math.max(1, n - 1)),
      y: 355 + Math.random() * 45,
      r: 46,
      color: COLORS[i % COLORS.length],
      speed: 0.34 + Math.random() * 0.14 + idx * 0.015,
      sway: Math.random() * Math.PI * 2,
      popped: false
    }));
    if (n === 2) {
      balloons[0].x = 240;
      balloons[1].x = 560;
    } else if (n === 3) {
      balloons[0].x = 180;
      balloons[1].x = 400;
      balloons[2].x = 620;
    } else if (n === 4) {
      balloons.forEach((b, k) => { b.x = 120 + k * 186; });
    }
    locked = false;
  }

  function burstConfetti(x, y, color) {
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
      const sp = 2 + Math.random() * 4;
      pops.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, color: i % 2 === 0 ? color : '#FDE047', life: 1 });
    }
  }

  function chooseOption(optIdx) {
    if (locked) return;
    locked = true;
    const q = pool[idx];
    const b = balloons.find(it => it.optIdx === optIdx);
    const ok = optIdx === q.answerIndex;
    if (ok) {
      sound.playCorrect();
      score++;
      coins += 5;
      if (b) { b.popped = true; burstConfetti(b.x, b.y, b.color); }
    } else {
      sound.playWrong();
      lives--;
      if (b) burstConfetti(b.x, b.y, '#94A3B8');
    }
    const msg = container.querySelector('#bal-feedback');
    if (msg) {
      msg.textContent = ok ? `✅ Trúng rồi! +5 🪙 ${q.explain || ''}` : `❌ Chưa đúng! Đáp án là Số ${q.answerIndex + 1}: ${getOptDisplayText(q, q.answerIndex)}`;
      msg.style.color = ok ? '#15803D' : '#DC2626';
    }
    setTimeout(() => {
      if (lives <= 0 || idx + 1 >= totalWaves) {
        stopAnim();
        if (onReward) onReward(coins, 6, 1);
        finishScreen(container, {
          emoji: lives > 0 ? '🎈🏆' : '🎈💪',
          title: lives > 0 ? 'Cao thủ Bắn Bóng Bay!' : 'Hết lượt rồi — thử lại nhé!',
          subtitle: `Bé bắn trúng ${score}/${totalWaves} quả bóng bay tri thức!`,
          coins,
          onExit,
          onReplay: () => runBalloonPopGame(container, { questions, onExit, onReward })
        });
      } else {
        idx++;
        spawnWave();
        drawUI();
      }
    }, 850);
  }

  function tick() {
    const cv = container.querySelector('#bal-canvas');
    if (!cv) { stopAnim(); return; }
    const ctx = cv.getContext('2d');
    const w = cv.width, h = cv.height;

    // Bright sky background
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#38BDF8');
    sky.addColorStop(0.65, '#BAE6FD');
    sky.addColorStop(1, '#ECFCCB');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Clouds
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    [[120, 75, 32], [150, 70, 38], [182, 76, 28], [580, 92, 30], [612, 86, 40], [648, 94, 28]].forEach(([cx, cy, r]) => {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });

    // Wind slow tint
    const slowed = Date.now() < slowUntil;
    if (slowed) {
      ctx.fillStyle = 'rgba(56,189,248,0.16)';
      ctx.fillRect(0, 0, w, h);
    }

    // Balloons
    let escaped = false;
    balloons.forEach(b => {
      if (b.popped) return;
      if (!locked) {
        b.sway += 0.03;
        b.y -= b.speed * (slowed ? 0.35 : 1);
        b.x += Math.sin(b.sway) * 0.45;
      }
      if (b.y < 52 && !locked) escaped = true;

      // String
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y + b.r);
      ctx.quadraticCurveTo(b.x + 8, b.y + b.r + 22, b.x - 4, b.y + b.r + 42);
      ctx.stroke();

      // Balloon body
      ctx.save();
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.r * 0.96, b.r * 1.08, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
      // Glossy highlight
      ctx.fillStyle = 'rgba(255,255,255,0.38)';
      ctx.beginPath();
      ctx.ellipse(b.x - 16, b.y - 18, 10, 16, -0.4, 0, Math.PI * 2);
      ctx.fill();

      // Answer text only (no A/B/C/D)
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = b.text.length > 10 ? '900 13px Nunito, sans-serif' : '900 16px Nunito, sans-serif';
      const label = b.text.length > 14 ? b.text.slice(0, 13) + '…' : b.text;
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 4;
      ctx.fillText(label, b.x, b.y);
      ctx.restore();
    });

    if (escaped && !locked) {
      chooseOption(-1);
    }

    // Pop particles
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.life -= 0.03;
      if (p.life <= 0) { pops.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(tick);
  }

  function drawUI() {
    const q = pool[idx];
    container.innerHTML = `
      <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
        <button class="btn-icon-back" id="bal-exit">← Chọn game khác</button>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <button type="button" class="gd-powerup-btn" id="btn-bal-slow" ${slowLeft <= 0 ? 'disabled' : ''}>🌬️ Gió chậm 5s (${slowLeft})</button>
          <span class="en-iso-pill">🎈 Đợt ${idx + 1}/${totalWaves} • ${'❤️'.repeat(Math.max(0, lives))}${'🖤'.repeat(Math.max(0, 3 - lives))} • 🪙 ${coins}</span>
        </div>
      </div>

      <div class="en-stage-card" style="padding:12px;">
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
          <button type="button" class="btn-secondary" id="bal-say-all" style="padding:6px 12px; font-size:0.84rem;">🔊 Đọc câu &amp; 1-2-3-4</button>
          <strong style="font-size:1.05rem; color:#0F172A;">${q.prompt}</strong>
        </div>
        <canvas id="bal-canvas" width="800" height="420" style="width:100%; height:auto; border-radius:18px; display:block; cursor:pointer; touch-action:none;"></canvas>
        <div id="bal-feedback" style="min-height:22px; font-weight:900; text-align:center; margin-top:8px;"></div>
        <div class="gd-opt-grid" style="margin-top:8px;">
          ${q.options.map((op, i) => `
            <div class="gd-opt-card-wrap">
              <button type="button" class="gd-opt-btn gd-num-btn" data-bi="${i}">
                <span class="gd-num-badge">${i + 1}</span>
                <span>🎈 ${getOptDisplayText(q, i)}</span>
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    container.querySelector('#bal-exit').onclick = () => { stopAnim(); sound.playClick(); onExit(); };
    container.querySelector('#bal-say-all').onclick = () => speakQuestionWithOptions(q);
    container.querySelector('#btn-bal-slow').onclick = () => {
      if (slowLeft <= 0) return;
      slowLeft--;
      slowUntil = Date.now() + 5000;
      sound.playClick();
      const b = container.querySelector('#btn-bal-slow');
      if (b) { b.textContent = `🌬️ Gió chậm 5s (${slowLeft})`; if (slowLeft <= 0) b.disabled = true; }
    };
    container.querySelectorAll('[data-bi]').forEach(btn => {
      btn.onclick = () => chooseOption(Number(btn.dataset.bi));
    });
    const cv = container.querySelector('#bal-canvas');
    cv.onclick = e => {
      const rect = cv.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * cv.width;
      const sy = ((e.clientY - rect.top) / rect.height) * cv.height;
      const hit = balloons.find(b => !b.popped && Math.hypot(sx - b.x, sy - b.y) <= b.r + 14);
      if (hit) chooseOption(hit.optIdx);
    };
    speakQuestionWithOptions(q);
    stopAnim();
    rafId = requestAnimationFrame(tick);
  }

  spawnWave();
  drawUI();
}

// ==================== 3. ĐẬP CHUỘT CHŨI SIÊU TỐC ====================
export function runWhackMoleGame(container, { questions, onExit, onReward }) {
  const pool = questions.map(makeFallbackMcq).filter(Boolean).slice(0, 15);
  const totalWaves = pool.length;
  let idx = 0;
  let score = 0;
  let coins = 0;
  let combo = 0;
  let locked = false;

  function renderMoleWave() {
    const q = pool[idx];
    locked = false;
    const mult = combo >= 4 ? 3 : combo >= 2 ? 2 : 1;
    const holes = q.options.slice(0, 4).map((_, i) => ({
      optIdx: i,
      text: getOptDisplayText(q, i)
    }));

    container.innerHTML = `
      <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
        <button class="btn-icon-back" id="mole-exit">← Chọn game khác</button>
        <span class="en-iso-pill">🐹 Đợt ${idx + 1}/${totalWaves} • ${mult > 1 ? `🔥 x${mult} • ` : ''}Đúng: ${score} • 🪙 ${coins}</span>
      </div>

      <div class="en-stage-card" style="background:linear-gradient(180deg,#BBF7D0 0%,#4ADE80 100%); border:3px solid #16A34A;">
        <div style="background:#FFFFFF; border-radius:16px; padding:12px 14px; margin-bottom:14px; display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn-secondary" id="mole-say-all" style="padding:6px 12px; font-size:0.84rem;">🔊 Đọc câu &amp; 1-2-3-4</button>
          <strong style="font-size:1.06rem; color:#0F172A;">${q.prompt}</strong>
        </div>

        <div class="mole-meadow-grid">
          ${holes.map((h, i) => `
            <button type="button" class="mole-hole-btn" data-mi="${h.optIdx}">
              <span class="mole-num-tag">${i + 1}</span>
              <span class="mole-sign">${h.text}</span>
              <span class="mole-character">🐹</span>
              <span class="mole-dirt"></span>
            </button>
          `).join('')}
        </div>

        <div id="mole-feedback" style="min-height:24px; text-align:center; font-weight:900; margin-top:12px; color:#0F172A;">
          Chạm vào chú chuột chũi cầm biển đáp án đúng để gõ búa 🔨!
        </div>
      </div>
    `;

    container.querySelector('#mole-exit').onclick = () => { sound.playClick(); onExit(); };
    container.querySelector('#mole-say-all').onclick = () => speakQuestionWithOptions(q);
    container.querySelectorAll('.mole-hole-btn').forEach(btn => {
      btn.onclick = () => {
        if (locked) return;
        locked = true;
        const picked = Number(btn.dataset.mi);
        const ok = picked === q.answerIndex;
        const fb = container.querySelector('#mole-feedback');
        if (ok) {
          combo++;
          const bonus = (combo >= 4 ? 3 : combo >= 2 ? 2 : 1) * 4;
          score++;
          coins += bonus;
          sound.playCorrect();
          btn.classList.add('mole-hit-ok');
          if (fb) {
            fb.textContent = `🔨 Bốp trúng rồi! +${bonus} 🪙 ${combo >= 2 ? `(Combo x${combo >= 4 ? 3 : 2} 🔥)` : ''}`;
            fb.style.color = '#14532D';
          }
        } else {
          combo = 0;
          sound.playWrong();
          btn.classList.add('mole-hit-bad');
          const rightBtn = container.querySelector(`.mole-hole-btn[data-mi="${q.answerIndex}"]`);
          if (rightBtn) rightBtn.classList.add('mole-hit-ok');
          if (fb) {
            fb.textContent = `Ối, chưa đúng! Đáp án đúng là Số ${q.answerIndex + 1}: ${getOptDisplayText(q, q.answerIndex)}`;
            fb.style.color = '#B91C1C';
          }
        }
        setTimeout(() => {
          idx++;
          if (idx >= totalWaves) {
            if (onReward) onReward(coins, 6, 1);
            finishScreen(container, {
              emoji: '🐹🏆',
              title: 'Vua Đập Chuột Chũi!',
              subtitle: `Bé gõ trúng ${score}/${totalWaves} chú chuột chũi tri thức!`,
              coins,
              onExit,
              onReplay: () => runWhackMoleGame(container, { questions, onExit, onReward })
            });
          } else {
            renderMoleWave();
          }
        }, 850);
      };
    });
    speakQuestionWithOptions(q);
  }

  renderMoleWave();
}
