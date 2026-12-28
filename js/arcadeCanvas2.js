// 3 Game Tương Tác Đồ Họa Canvas 60fps (Phần 2 — Nền tranh minh họa + Quái Slime thật + A/B/C/D có loa):
// 4. 🦆 Đua Vịt (Nền công viên lễ hội + Vịt Thuyền Trưởng thật + Quiz A/B/C/D có loa)
// 5. 🏃 Nhảy Bao Bố Siêu Quậy (Nền sân trường cây phượng + Bé nhảy bao bố + Quiz A/B/C/D có loa)
// 6. 🗺️ Săn Kho Báu RPG (Bản đồ phế tích VẼ THẬT + Rương gỗ vàng 3D + Quái Slime hoạt hình + Quiz A/B/C/D có loa)

import { sound } from './audio.js';
import { loadArcadeAssets } from './arcadeSprites.js';
import { renderArcadeQuizPanel } from './arcadeQuizUI.js';

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawTreasureChest(ctx, cx, cy, opened) {
  ctx.save();
  if (!opened) {
    const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 32);
    glow.addColorStop(0, 'rgba(250,204,21,0.85)');
    glow.addColorStop(1, 'rgba(250,204,21,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(15,23,42,0.32)';
  ctx.beginPath(); ctx.ellipse(cx, cy + 16, 20, 6, 0, 0, Math.PI * 2); ctx.fill();

  // Thân rương gỗ
  ctx.fillStyle = opened ? '#92400E' : '#B45309';
  drawRoundedRect(ctx, cx - 18, cy - 6, 36, 22, 5); ctx.fill();
  ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2; ctx.stroke();

  // Nắp rương viền vàng
  ctx.fillStyle = opened ? '#78350F' : '#D97706';
  drawRoundedRect(ctx, cx - 19, opened ? cy - 20 : cy - 14, 38, 12, 5); ctx.fill();
  ctx.stroke();

  // Đai vàng & ổ khóa
  ctx.fillStyle = '#FACC15';
  ctx.fillRect(cx - 19, cy - 6, 38, 4);
  if (opened) {
    ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('✨', cx, cy - 10);
  } else {
    drawRoundedRect(ctx, cx - 5, cy - 3, 10, 10, 3); ctx.fill();
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
}

function drawSlimeMonster(ctx, x, y, color, bounce = 0) {
  ctx.save();
  ctx.translate(x, y - Math.abs(Math.sin(bounce)) * 5);
  ctx.fillStyle = 'rgba(15,23,42,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 11, 13, 4, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-13, 8);
  ctx.quadraticCurveTo(-15, -14, 0, -14);
  ctx.quadraticCurveTo(15, -14, 13, 8);
  ctx.quadraticCurveTo(0, 12, -13, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2; ctx.stroke();

  // Điểm sáng thạch slime
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath(); ctx.ellipse(-5, -7, 4, 2.5, -0.5, 0, Math.PI * 2); ctx.fill();

  // Đôi mắt đáng yêu
  ctx.fillStyle = '#0F172A';
  ctx.beginPath(); ctx.arc(-4.5, 0, 2.3, 0, Math.PI * 2); ctx.arc(4.5, 0, 2.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-5, -1, 0.9, 0, Math.PI * 2); ctx.arc(4, -1, 0.9, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// =========================================================================
// 4. 🦆 ĐUA VỊT TRÊN KÊNH NƯỚC
// =========================================================================
export function runDuckRaceGame(container, { questions, tier, onExit, onReward }) {
  const ducks = [
    { name: 'Bé (Thuyền trưởng)', spriteKey: 'duckCaptain', x: 76, targetX: 76, laneY: 112, boost: 0, isPlayer: true },
    { name: 'Vịt Ong Vàng', spriteKey: 'duckBee', x: 76, targetX: 76, laneY: 174, boost: 0, isPlayer: false },
    { name: 'Vịt Kỳ Lân', spriteKey: 'duckUnicorn', x: 76, targetX: 76, laneY: 236, boost: 0, isPlayer: false },
    { name: 'Vịt Vương Miện', spriteKey: 'duckCrown', x: 76, targetX: 76, laneY: 298, boost: 0, isPlayer: false }
  ];
  const finishX = 684;
  let qIdx = 0;
  let finished = false;
  let rafId = null;
  let destroyed = false;
  let assets = null;

  const stopLoop = () => { destroyed = true; if (rafId) cancelAnimationFrame(rafId); };

  container.innerHTML = `
    <div class="view-header">
      <button class="btn-icon-back" id="dk-exit">← Chọn game khác</button>
      <span class="en-iso-pill">🦆 Đua Vịt Siêu Tốc • Trả lời đúng bật 🚀 tăng tốc!</span>
    </div>
    <div class="gd-game-shell">
      <div class="gd-canvas-wrap">
        <canvas id="duck-canvas" width="760" height="340"></canvas>
      </div>
      <div class="claw-quiz-panel" id="dk-quiz"></div>
    </div>
  `;

  const canvas = container.querySelector('#duck-canvas');
  const ctx = canvas.getContext('2d');
  const quizEl = container.querySelector('#dk-quiz');
  container.querySelector('#dk-exit').onclick = () => { stopLoop(); onExit(); };

  function finishRace(won) {
    if (finished) return;
    finished = true;
    stopLoop();
    const coins = won ? 22 : 10;
    const energy = won ? 8 : 4;
    onReward(coins, energy, won ? 3 : 1);
    if (won) sound.playVictory();
    container.innerHTML = `
      <div class="en-stage-card en-done-box">
        <div class="en-done-emoji">${won ? '🏆🦆🚀' : '🦆💪'}</div>
        <h2>${won ? 'QUÁN QUÂN ĐUA VỊT! Vịt của bé về đích đầu tiên!' : 'Về đích sát nút quá! Đua lại lượt nữa để vô địch nhé!'}</h2>
        <p>Thưởng <strong>+${coins} 🪙 Xu &amp; +${energy} ⚡ Năng lượng</strong>!</p>
        <div class="en-fc-controls">
          <button class="btn-primary en-touch-btn" id="dk-again">🔄 Đua lại</button>
          <button class="btn-secondary en-touch-btn" id="dk-hub">← Chọn game khác</button>
        </div>
      </div>`;
    container.querySelector('#dk-again').onclick = () => runDuckRaceGame(container, { questions, tier, onExit, onReward });
    container.querySelector('#dk-hub').onclick = onExit;
  }

  function renderQuestion() {
    if (finished) return;
    const q = questions[qIdx % questions.length];
    renderArcadeQuizPanel(quizEl, q, {
      badgeText: `🚀 Câu ${qIdx + 1} • Tăng tốc Vịt Thuyền Trưởng!`,
      tier,
      hintText: 'Trả lời đúng để bật tên lửa 🚀 vượt lên dẫn đầu!',
      onCorrect: () => {
        sound.playCorrect();
        onReward(3, 1, 0);
        ducks[0].targetX = Math.min(finishX + 10, ducks[0].targetX + 108);
        ducks[0].boost = 34;
        ducks.slice(1).forEach(d => { d.targetX = Math.min(finishX + 6, d.targetX + 50 + Math.random() * 34); });
        qIdx++;
        setTimeout(renderQuestion, 380);
      },
      onWrong: ({ fbEl }) => {
        sound.playWrong();
        ducks.slice(1).forEach(d => { d.targetX = Math.min(finishX + 6, d.targetX + 38); });
        if (fbEl) fbEl.innerHTML = `🌊 Chưa đúng rồi — đối thủ đang vượt lên kìa, chọn lại ngay nhé!`;
      }
    });
  }

  let t = 0;
  function loop() {
    if (destroyed) return;
    t += 0.06;

    // Bờ công viên lễ hội full-bleed sạch 100% (KHÔNG có dải đen, KHÔNG cắt ảnh bìa!)
    const bankSky = ctx.createLinearGradient(0, 0, 0, 62);
    bankSky.addColorStop(0, '#38BDF8'); bankSky.addColorStop(1, '#BAE6FD');
    ctx.fillStyle = bankSky; ctx.fillRect(0, 0, 760, 62);
    // Mây trắng trôi nhẹ
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let c = 0; c < 4; c++) {
      const cx = (c * 210 + t * 8) % 860 - 50;
      ctx.beginPath(); ctx.ellipse(cx, 22 + (c % 2) * 10, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Bãi cỏ xanh & hàng cây công viên
    ctx.fillStyle = '#4ADE80'; ctx.fillRect(0, 44, 760, 30);
    for (let tx = 48; tx < 740; tx += 112) {
      ctx.fillStyle = '#78350F'; ctx.fillRect(tx - 4, 34, 8, 22);
      ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.arc(tx, 30, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(tx - 5, 25, 13, 0, Math.PI * 2); ctx.fill();
    }
    // Dây cờ tam giác lễ hội rực rỡ ngang toàn sân
    const flagCols = ['#EF4444', '#FACC15', '#3B82F6', '#EC4899', '#22C55E'];
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(760, 14); ctx.stroke();
    for (let fx = 8; fx < 756; fx += 30) {
      ctx.fillStyle = flagCols[Math.floor(fx / 30) % flagCols.length];
      ctx.beginPath(); ctx.moveTo(fx, 14); ctx.lineTo(fx + 22, 14); ctx.lineTo(fx + 11, 32); ctx.closePath(); ctx.fill();
    }
    // Bờ kè đá sáng
    ctx.fillStyle = '#E2E8F0'; ctx.fillRect(0, 70, 760, 6);
    ctx.fillStyle = '#94A3B8'; ctx.fillRect(0, 76, 760, 6);

    // Kênh nước xanh lấp lánh
    const water = ctx.createLinearGradient(0, 80, 0, 340);
    water.addColorStop(0, '#0EA5E9'); water.addColorStop(0.5, '#0284C7'); water.addColorStop(1, '#0369A1');
    ctx.fillStyle = water; ctx.fillRect(0, 80, 760, 260);

    // Sóng nước chạy ngang
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2;
    for (let row = 0; row < 5; row++) {
      const wy = 98 + row * 52;
      for (let wx = -40; wx < 790; wx += 95) {
        const shift = (wx + t * 22 + row * 30) % 820 - 40;
        ctx.beginPath(); ctx.moveTo(shift, wy); ctx.quadraticCurveTo(shift + 18, wy - 6, shift + 36, wy); ctx.stroke();
      }
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.52)'; ctx.setLineDash([14, 10]); ctx.lineWidth = 2.5;
    [144, 206, 268].forEach(ly => { ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(760, ly); ctx.stroke(); });
    ctx.setLineDash([]);

    for (let fy = 80; fy < 340; fy += 18) {
      ctx.fillStyle = ((fy / 18) % 2 === 0) ? '#FFFFFF' : '#0F172A'; ctx.fillRect(finishX, fy, 12, 18);
      ctx.fillStyle = ((fy / 18) % 2 === 0) ? '#0F172A' : '#FFFFFF'; ctx.fillRect(finishX + 12, fy, 12, 18);
    }

    ducks.forEach((d, i) => {
      d.x += (d.targetX - d.x) * 0.085;
      if (!finished) d.x += 0.08;
      const bob = Math.sin(t * 2.2 + i) * 3.5;

      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(d.x - 16, d.laneY + 14, 22 + Math.sin(t * 4) * 4, 6, 0, 0, Math.PI * 2); ctx.stroke();

      if (d.boost > 0) {
        d.boost--;
        ctx.font = '24px sans-serif'; ctx.fillText('🔥🚀', d.x - 62, d.laneY + 4 + bob);
      }

      const duckSprite = assets && (assets[d.spriteKey] || (d.isPlayer ? assets.captainDuck : null));
      if (duckSprite) {
        ctx.drawImage(duckSprite, d.x - 36, d.laneY - 38 + bob, 72, 72);
        if (d.isPlayer) {
          ctx.fillStyle = '#FEF08A';
          drawRoundedRect(ctx, d.x - 20, d.laneY - 50 + bob, 40, 16, 6); ctx.fill();
          ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.4; ctx.stroke();
          ctx.fillStyle = '#9A3412'; ctx.font = '900 10px Nunito'; ctx.textAlign = 'center';
          ctx.fillText('BÉ', d.x, d.laneY - 39 + bob);
        }
      } else {
        ctx.font = '44px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🦆', d.x, d.laneY + 8 + bob);
      }
      if (!finished && d.x >= finishX) finishRace(d.isPlayer);
    });

    rafId = requestAnimationFrame(loop);
  }

  loadArcadeAssets().then(a => {
    assets = a;
    renderQuestion();
    rafId = requestAnimationFrame(loop);
  });
}

// =========================================================================
// 5. 🏃 NHẢY BAO BỐ SIÊU QUẬY
// =========================================================================
export function runSackRaceGame(container, { questions, tier, onExit, onReward }) {
  const racers = [
    { label: 'BÉ', spriteKey: 'sackKid', x: 76, targetX: 76, laneY: 162, hopPhase: 0, isPlayer: true },
    { label: 'BẠN NAM', spriteKey: 'sackBoy', x: 76, targetX: 76, laneY: 226, hopPhase: 1.2, isPlayer: false },
    { label: 'BẠN HOA', spriteKey: 'sackGirl', x: 76, targetX: 76, laneY: 290, hopPhase: 2.5, isPlayer: false }
  ];
  const finishX = 682;
  let qIdx = 0;
  let finished = false;
  let rafId = null;
  let destroyed = false;
  let assets = null;
  const stopLoop = () => { destroyed = true; if (rafId) cancelAnimationFrame(rafId); };

  container.innerHTML = `
    <div class="view-header">
      <button class="btn-icon-back" id="sk-exit">← Chọn game khác</button>
      <span class="en-iso-pill">🏃 Nhảy Bao Bố Siêu Quậy • Đúng 1 câu = 1 cú Siêu Nhảy!</span>
    </div>
    <div class="gd-game-shell">
      <div class="gd-canvas-wrap">
        <canvas id="sack-canvas" width="760" height="330"></canvas>
      </div>
      <div class="claw-quiz-panel" id="sk-quiz"></div>
    </div>
  `;

  const canvas = container.querySelector('#sack-canvas');
  const ctx = canvas.getContext('2d');
  const quizEl = container.querySelector('#sk-quiz');
  container.querySelector('#sk-exit').onclick = () => { stopLoop(); onExit(); };

  function finishRace(won) {
    if (finished) return;
    finished = true;
    stopLoop();
    const coins = won ? 22 : 10;
    const energy = won ? 8 : 4;
    onReward(coins, energy, won ? 3 : 1);
    if (won) sound.playVictory();
    container.innerHTML = `
      <div class="en-stage-card en-done-box">
        <div class="en-done-emoji">${won ? '🥇🏃‍♂️🎉' : '🏃‍♂️💪'}</div>
        <h2>${won ? 'HUY CHƯƠNG VÀNG NHẢY BAO BỐ! Bé về đích số 1!' : 'Cố gắng rất tốt! Nhảy thêm lượt nữa giành Huy Chương Vàng nhé!'}</h2>
        <p>Thưởng <strong>+${coins} 🪙 Xu &amp; +${energy} ⚡ Năng lượng</strong>!</p>
        <div class="en-fc-controls">
          <button class="btn-primary en-touch-btn" id="sk-again">🔄 Nhảy lại</button>
          <button class="btn-secondary en-touch-btn" id="sk-hub">← Chọn game khác</button>
        </div>
      </div>`;
    container.querySelector('#sk-again').onclick = () => runSackRaceGame(container, { questions, tier, onExit, onReward });
    container.querySelector('#sk-hub').onclick = onExit;
  }

  function renderQuestion() {
    if (finished) return;
    const q = questions[qIdx % questions.length];
    renderArcadeQuizPanel(quizEl, q, {
      badgeText: `⚡ Câu ${qIdx + 1} • Bật cú Siêu Nhảy!`,
      tier,
      hintText: 'Trả lời đúng để bật nhảy bao bố vọt về Cổng Đích sân trường!',
      onCorrect: () => {
        sound.playCorrect();
        onReward(3, 1, 0);
        racers[0].targetX = Math.min(finishX + 10, racers[0].targetX + 108);
        racers.slice(1).forEach(r => { r.targetX = Math.min(finishX + 6, r.targetX + 52 + Math.random() * 34); });
        qIdx++;
        setTimeout(renderQuestion, 380);
      },
      onWrong: ({ fbEl }) => {
        sound.playWrong();
        racers.slice(1).forEach(r => { r.targetX = Math.min(finishX + 6, r.targetX + 42); });
        if (fbEl) fbEl.innerHTML = `💛 Hụt bước nhảy rồi! Chọn lại đáp án đúng để bật nhảy ngay nào!`;
      }
    });
  }

  let t = 0;
  function loop() {
    if (destroyed) return;
    t += 0.08;

    // Nền sân trường sạch tràn khít 100% (bg-sack-clean.jpg)
    if (assets && assets.bgSackClean) {
      ctx.drawImage(assets.bgSackClean, 0, 0, 760, 330);
    } else {
      ctx.fillStyle = '#BAE6FD'; ctx.fillRect(0, 0, 760, 120);
      const track = ctx.createLinearGradient(0, 120, 0, 330);
      track.addColorStop(0, '#F97316'); track.addColorStop(1, '#C2410C');
      ctx.fillStyle = track; ctx.fillRect(0, 120, 760, 210);
    }

    ctx.fillStyle = '#FACC15'; ctx.fillRect(finishX, 124, 10, 206);
    ctx.fillStyle = '#DC2626'; ctx.font = '900 12px Nunito'; ctx.textAlign = 'center';
    ctx.fillText('🏁 ĐÍCH', finishX + 5, 116);

    racers.forEach(r => {
      const dist = r.targetX - r.x;
      if (dist > 1) { r.x += Math.min(dist, 5.4); r.hopPhase += 0.36; }
      else r.hopPhase += 0.08;
      const hopY = Math.abs(Math.sin(r.hopPhase)) * (dist > 2 ? 26 : 6);
      const squash = dist > 2 ? (Math.sin(r.hopPhase * 2) * 0.08) : 0;

      ctx.fillStyle = 'rgba(15,23,42,0.22)';
      ctx.beginPath(); ctx.ellipse(r.x, r.laneY + 24, 22 - hopY * 0.25, 6, 0, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.translate(r.x, r.laneY - hopY);
      ctx.scale(1 - squash, 1 + squash);
      const kidSprite = assets && (assets[r.spriteKey] || assets.sackKid);
      if (kidSprite) {
        ctx.drawImage(kidSprite, -38, -50, 76, 76);
      } else {
        ctx.font = '44px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🏃', 0, 0);
      }
      ctx.fillStyle = r.isPlayer ? '#FEF08A' : 'rgba(255,255,255,0.9)';
      drawRoundedRect(ctx, -28, -62, 56, 16, 6); ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.font = '900 10px Nunito'; ctx.textAlign = 'center';
      ctx.fillText(r.label, 0, -51);
      ctx.restore();
      if (!finished && r.x >= finishX) finishRace(r.isPlayer);
    });

    rafId = requestAnimationFrame(loop);
  }

  loadArcadeAssets().then(a => {
    assets = a;
    renderQuestion();
    rafId = requestAnimationFrame(loop);
  });
}

// =========================================================================
// 6. 🗺️ SĂN KHO BÁU RPG (Bản đồ phế tích VẼ THẬT + Rương 3D + Quái Slime!)
// =========================================================================
export function runTreasureHuntRpgGame(container, { questions, tier, onExit, onReward }) {
  const MAP = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    [1, 0, 2, 0, 0, 0, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 0, 0, 2, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
  ];
  const chests = [
    { id: 0, r: 1, c: 3, slimeColor: '#22C55E', name: 'Slime Lá', opened: false },
    { id: 1, r: 1, c: 6, slimeColor: '#F59E0B', name: 'Slime Vàng', opened: false },
    { id: 2, r: 1, c: 8, slimeColor: '#38BDF8', name: 'Slime Nước', opened: false },
    { id: 3, r: 3, c: 6, slimeColor: '#EC4899', name: 'Slime Hồng', opened: false },
    { id: 4, r: 4, c: 1, slimeColor: '#A855F7', name: 'Slime Tím', opened: false },
    { id: 5, r: 4, c: 8, slimeColor: '#EF4444', name: '👑 Vua Slime (x2 Xu)', opened: false, isBoss: true }
  ];
  const coinsOnMap = [
    { r: 1, c: 1, taken: false }, { r: 2, c: 1, taken: false },
    { r: 2, c: 4, taken: false }, { r: 2, c: 5, taken: false },
    { r: 3, c: 2, taken: false }, { r: 3, c: 8, taken: false },
    { r: 4, c: 4, taken: false }, { r: 4, c: 5, taken: false }
  ];
  let collectedCoins = 0;
  let heroR = 3;
  let heroC = 1;
  let qIdx = 0;
  let activeChest = null;
  let keyHandler = null;
  let assets = null;

  const cleanup = () => {
    if (keyHandler) { window.removeEventListener('keydown', keyHandler); keyHandler = null; }
  };

  function tryMove(dr, dc) {
    if (activeChest) return;
    const nr = heroR + dr;
    const nc = heroC + dc;
    if (nr < 0 || nr >= MAP.length || nc < 0 || nc >= MAP[0].length) return;
    if (MAP[nr][nc] !== 0) { sound.playWrong(); return; }
    sound.playClick();
    heroR = nr;
    heroC = nc;
    const coinHit = coinsOnMap.find(co => !co.taken && co.r === heroR && co.c === heroC);
    if (coinHit) {
      coinHit.taken = true;
      collectedCoins++;
      onReward(1, 0, 0);
      sound.playCorrect();
    }
    const found = chests.find(ch => !ch.opened && ch.r === heroR && ch.c === heroC);
    if (found) activeChest = found;
    draw();
  }

  keyHandler = e => {
    if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); tryMove(-1, 0); }
    else if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); tryMove(1, 0); }
    else if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); tryMove(0, -1); }
    else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); tryMove(0, 1); }
  };
  window.addEventListener('keydown', keyHandler);

  function draw() {
    const openedCount = chests.filter(c => c.opened).length;
    if (openedCount >= chests.length) {
      cleanup();
      onReward(25, 10, 3);
      sound.playVictory();
      container.innerHTML = `
        <div class="en-stage-card en-done-box">
          <div class="en-done-emoji">🗺️💎👑</div>
          <h2>NHÀ THÁM HIỂM HUYỀN THOẠI! Bé đã mở trọn 6 Rương Kho Báu!</h2>
          <p>Nhặt được <strong>${collectedCoins} 🪙 xu đường đi</strong> &amp; hạ cả Vua Slime • Thưởng <strong>+25 🪙 Xu &amp; +10 ⚡ Năng lượng</strong>!</p>
          <div class="en-fc-controls">
            <button class="btn-primary en-touch-btn" id="tr-again">🔄 Thám hiểm lại</button>
            <button class="btn-secondary en-touch-btn" id="tr-hub">← Chọn game khác</button>
          </div>
        </div>`;
      container.querySelector('#tr-again').onclick = () => runTreasureHuntRpgGame(container, { questions, tier, onExit, onReward });
      container.querySelector('#tr-hub').onclick = onExit;
      return;
    }

    const q = activeChest ? questions[qIdx % questions.length] : null;
    container.innerHTML = `
      <div class="view-header">
        <button class="btn-icon-back" id="tr-exit">← Chọn game khác</button>
        <span class="en-iso-pill">🗺️ Săn Kho Báu • Đã mở: ${openedCount}/6 Rương 🎁 • 🪙 ${collectedCoins}</span>
      </div>
      <div class="gd-game-shell rpg-shell">
        <div class="gd-canvas-wrap">
          <canvas id="rpg-canvas" width="640" height="384"></canvas>
        </div>

        <div class="rpg-dpad-bar">
          <div class="rpg-dpad">
            <button class="rpg-dir-btn up" data-d="-1,0">⬆️</button>
            <div class="rpg-dir-mid">
              <button class="rpg-dir-btn" data-d="0,-1">⬅️</button>
              <button class="rpg-dir-btn" data-d="1,0">⬇️</button>
              <button class="rpg-dir-btn" data-d="0,1">➡️</button>
            </div>
          </div>
          <div class="rpg-hint-text">
            🧭 Chạm trực tiếp vào ô cỏ (hoặc bấm mũi tên) nhặt <strong>🪙 xu</strong> &amp; mở trọn <strong>6 Rương Kho Báu</strong>!
          </div>
        </div>

        <div id="tr-quiz-slot"></div>
      </div>
    `;

    container.querySelector('#tr-exit').onclick = () => { cleanup(); onExit(); };

    const canvas = container.querySelector('#rpg-canvas');
    const ctx = canvas.getContext('2d');
    const tile = 64;

    // 1. Vẽ bản đồ phế tích VẼ THẬT làm nền toàn cảnh!
    if (assets && assets.bgTreasure) {
      ctx.drawImage(assets.bgTreasure, 0, 0, 640, 384);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
      ctx.fillRect(0, 0, 640, 384);
    } else {
      ctx.fillStyle = '#4ADE80'; ctx.fillRect(0, 0, 640, 384);
    }

    // 2. Phủ lớp ô đi được (sáng dịu) vs tường chắn (tối rõ ràng + đá/nước)
    for (let r = 0; r < MAP.length; r++) {
      for (let c = 0; c < MAP[0].length; c++) {
        const x = c * tile;
        const y = r * tile;
        const cell = MAP[r][c];
        if (cell === 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
          ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 2, y + 2, tile - 4, tile - 4);
          // Chấm dẫn đường bước chân
          ctx.fillStyle = 'rgba(254, 240, 138, 0.52)';
          ctx.beginPath(); ctx.arc(x + 32, y + 32, 4, 0, Math.PI * 2); ctx.fill();
        } else if (cell === 1) {
          ctx.fillStyle = 'rgba(30, 41, 59, 0.45)';
          drawRoundedRect(ctx, x + 3, y + 3, tile - 6, tile - 6, 8); ctx.fill();
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)'; ctx.lineWidth = 1.5; ctx.stroke();
        } else if (cell === 2) {
          ctx.fillStyle = 'rgba(14, 165, 233, 0.65)';
          drawRoundedRect(ctx, x + 3, y + 3, tile - 6, tile - 6, 12); ctx.fill();
          ctx.strokeStyle = '#BAE6FD'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x + 32, y + 32, 16, 0, Math.PI * 1.4); ctx.stroke();
        }
      }
    }

    // 3. Vẽ xu rơi trên đường + Rương Kho Báu 3D & Quái Slime sprite tách nền thật
    coinsOnMap.forEach(co => {
      if (co.taken) return;
      ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🪙', co.c * tile + 32, co.r * tile + 32);
    });
    chests.forEach(ch => {
      const cx = ch.c * tile + 32;
      const cy = ch.r * tile + 32;
      drawTreasureChest(ctx, cx, cy, ch.opened);
      if (!ch.opened) {
        const slimeSprite = assets && (ch.isBoss ? assets.slimeKing : assets.slimeGreen);
        if (slimeSprite) {
          ctx.drawImage(slimeSprite, cx + 2, cy - 36, 40, 40);
        } else {
          drawSlimeMonster(ctx, cx + 18, cy - 12, ch.slimeColor, ch.id * 1.3);
        }
      }
    });

    // 4. Vẽ Dũng sĩ Explorer tách nền
    const hx = heroC * tile + 32;
    const hy = heroR * tile + 32;
    ctx.fillStyle = 'rgba(250,204,21,0.35)';
    ctx.beginPath(); ctx.arc(hx, hy, 26, 0, Math.PI * 2); ctx.fill();
    if (assets && assets.heroExplorer) {
      ctx.drawImage(assets.heroExplorer, hx - 30, hy - 34, 62, 62);
    } else {
      ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🧭', hx, hy);
    }

    container.querySelectorAll('.rpg-dir-btn').forEach(btn => {
      btn.onclick = () => {
        const [dr, dc] = btn.dataset.d.split(',').map(Number);
        tryMove(dr, dc);
      };
    });
    canvas.onclick = e => {
      if (activeChest) return;
      const rect = canvas.getBoundingClientRect();
      const tc = Math.floor(((e.clientX - rect.left) / rect.width) * MAP[0].length);
      const tr = Math.floor(((e.clientY - rect.top) / rect.height) * MAP.length);
      const dr = Math.sign(tr - heroR);
      const dc = Math.sign(tc - heroC);
      if (Math.abs(tr - heroR) >= Math.abs(tc - heroC) && dr !== 0) tryMove(dr, 0);
      else if (dc !== 0) tryMove(0, dc);
    };

    if (q) {
      const slot = container.querySelector('#tr-quiz-slot');
      slot.className = 'gd-quiz-overlay';
      renderArcadeQuizPanel(slot, q, {
        badgeText: `⚔️ Hạ quái ${activeChest.name} & Mở Rương Kho Báu!`,
        tier,
        hintText: 'Bấm loa 🔊 cạnh từng đáp án 1 / 2 / 3 / 4 để nghe trước khi chọn!',
        onCorrect: ({ fbEl }) => {
          sound.playVictory();
          qIdx++;
          const rew = activeChest.isBoss ? 12 : 6;
          activeChest.opened = true;
          onReward(rew, 2, 0);
          if (fbEl) fbEl.innerHTML = `🎉 <strong>Mở rương thành công!</strong> (+${rew} 🪙 &amp; +2 ⚡)`;
          setTimeout(() => { activeChest = null; draw(); }, 650);
        },
        onWrong: ({ fbEl }) => {
          sound.playWrong();
          if (fbEl) fbEl.innerHTML = `💛 Quái Slime chưa chịu mở rương — bé chọn lại đáp án đúng nhé!`;
        }
      });
    }
  }

  loadArcadeAssets().then(a => {
    assets = a;
    draw();
  });
}
