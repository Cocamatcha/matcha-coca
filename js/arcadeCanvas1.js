// 3 Game Tương Tác Đồ Họa Canvas 60fps (Phần 1 — Nâng cấp Đồ họa + A/B/C/D + Loa đọc từng đáp án):
// 1. 🧟 Đại Chiến Zombie (Nền twilight minh họa + Biển gỗ A/B/C/D + +4 🪙 popup + Đọc A-B-C-D cho bé nhỏ)
// 2. 💣 Vua Dò Mìn (Bàn cờ cỏ 3D trên nền phiêu lưu + Dũng sĩ mũ vàng + Quiz A/B/C/D có loa)
// 3. 🧸 Máy Gắp Quà Tri Thức (Tủ kính Gachapon 3D tròn bóng KHÔNG lộ viền vuông + nền tủ vẽ thật + Quiz A/B/C/D có loa)

import { sound } from './audio.js';
import { loadArcadeAssets, spriteToDataUrl } from './arcadeSprites.js';
import {
  OPT_LABELS,
  OPT_COLORS,
  isEarlyLearnerTier,
  speakQuestionWithOptions,
  speakSingleOption,
  renderArcadeQuizPanel
} from './arcadeQuizUI.js';

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawGroundShadow(ctx, x, y, rx, ry, alpha = 0.24) {
  ctx.save();
  ctx.fillStyle = `rgba(15, 23, 42, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// =========================================================================
// 1. 🧟 ĐẠI CHIẾN ZOMBIE (HTML5 Canvas 60fps + Biển A/B/C/D + Đọc từng đáp án)
// =========================================================================
export function runZombieDefenseGame(container, { questions, tier, onExit, onReward }) {
  const qs = questions.slice(0, 15);
  const isEarly = isEarlyLearnerTier(tier);
  let waveIdx = 0;
  let score = 0;
  let hearts = 3;
  let freezeCharges = 2;
  let freezeUntil = 0;
  let rafId = null;
  let destroyed = false;
  let assets = null;

  const stopLoop = () => {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
  };

  function showResult(won) {
    stopLoop();
    const coins = won ? 20 : Math.max(6, score * 2);
    const energy = won ? 8 : Math.max(3, score);
    onReward(coins, energy, won ? 3 : 1);
    if (won) sound.playVictory();
    container.innerHTML = `
      <div class="en-stage-card en-done-box">
        <div class="en-done-emoji">${won ? '🏆🦸‍♂️✨' : '🛡️💪'}</div>
        <h2>${won ? 'CHIẾN THẮNG! Bé đã bảo vệ khu vườn thành công!' : 'Cố lên Dũng sĩ nhí! Hàng rào hơi lung lay rồi!'}</h2>
        <p>Hạ gục <strong>${score}/${qs.length}</strong> đợt Zombie • Thưởng <strong>+${coins} 🪙 Xu &amp; +${energy} ⚡ Năng lượng</strong>!</p>
        <div class="en-fc-controls">
          <button class="btn-primary en-touch-btn" id="z-replay">🔄 Chơi lại</button>
          <button class="btn-secondary en-touch-btn" id="z-hub">← Chọn game khác</button>
        </div>
      </div>`;
    container.querySelector('#z-replay').onclick = () => runZombieDefenseGame(container, { questions, tier, onExit, onReward });
    container.querySelector('#z-hub').onclick = onExit;
  }

  function startWave() {
    if (destroyed) return;
    if (waveIdx >= qs.length) return showResult(true);
    if (hearts <= 0) return showResult(false);

    const q = qs[waveIdx];
    const speedBase = isEarly ? 0.24 : 0.44;
    let waveResolved = false;
    let fenceShake = 0;
    let heroRecoil = 0;

    container.innerHTML = `
      <div class="view-header">
        <button class="btn-icon-back" id="z-exit">← Chọn game khác</button>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <button type="button" class="gd-powerup-btn" id="z-freeze" ${freezeCharges <= 0 ? 'disabled' : ''}>❄️ Đóng băng 5s (${freezeCharges})</button>
          <span class="en-iso-pill">🧟 Đợt ${waveIdx + 1}/${qs.length} • ${'❤️'.repeat(hearts)}${'🖤'.repeat(3 - hearts)} • ⭐ ${score}</span>
        </div>
      </div>
      <div class="gd-game-shell">
        <div class="gd-prompt-bar">
          <div class="gd-quiz-audio-btns">
            <button type="button" class="btn-secondary gd-audio-chip" id="z-spk">🔊 Nghe câu</button>
            <button type="button" class="btn-secondary gd-audio-chip" id="z-spk-all">🗣️ Đọc 1-2-3-4</button>
          </div>
          <strong>${q.prompt}</strong>
        </div>
        <div class="gd-canvas-wrap">
          <canvas id="zombie-canvas" width="760" height="390"></canvas>
        </div>
        <div class="gd-quiz-opts-v2" style="margin-top:12px;">
          ${q.options.map((opt, oi) => `
            <div class="gd-opt-card" role="button" tabindex="0" data-oi="${oi}" style="--opt-c:${OPT_COLORS[oi % 4]};">
              <span class="gd-opt-badge" style="background:${OPT_COLORS[oi % 4]};">${OPT_LABELS[oi]}</span>
              <span class="gd-opt-text">🎯 ${opt}</span>
              <button type="button" class="gd-opt-spk" data-spk-oi="${oi}" title="Nghe đáp án số ${OPT_LABELS[oi]}">🔊</button>
            </div>
          `).join('')}
        </div>
        <div class="arcade-fb" id="z-fb">Chạm trực tiếp vào Zombie trên sân hoặc bấm nút 1 / 2 / 3 / 4 để bắn bong bóng năng lượng!</div>
      </div>
    `;

    const canvas = container.querySelector('#zombie-canvas');
    const ctx = canvas.getContext('2d');
    const fb = container.querySelector('#z-fb');

    setTimeout(() => speakQuestionWithOptions(q, { autoReadOptions: isEarly }), 150);
    container.querySelector('#z-spk').onclick = () => speakQuestionWithOptions(q, { autoReadOptions: false });
    container.querySelector('#z-spk-all').onclick = () => speakQuestionWithOptions(q, { autoReadOptions: true });
    container.querySelector('#z-exit').onclick = () => { stopLoop(); onExit(); };
    const freezeBtn = container.querySelector('#z-freeze');
    if (freezeBtn) {
      freezeBtn.onclick = () => {
        if (freezeCharges <= 0 || waveResolved) return;
        freezeCharges--;
        freezeUntil = Date.now() + 5000;
        freezeBtn.disabled = true;
        freezeBtn.textContent = `❄️ Đang đóng băng (${freezeCharges})`;
        sound.playCorrect();
        fb.innerHTML = '❄️ <strong>ĐÓNG BĂNG 5 GIÂY!</strong> Bé thong thả suy nghĩ chọn đáp án đúng nhé!';
        setTimeout(() => {
          if (freezeBtn && freezeBtn.isConnected) {
            freezeBtn.disabled = freezeCharges <= 0;
            freezeBtn.textContent = `❄️ Đóng băng 5s (${freezeCharges})`;
          }
        }, 5000);
      };
    }

    const lanes = [142, 210, 278, 344];
    const zombies = q.options.map((opt, i) => ({
      id: i,
      numLabel: OPT_LABELS[i],
      label: opt,
      isCorrect: opt === q.answer,
      x: 692 + (i % 2) * 24,
      y: lanes[i % 4],
      speed: speedBase + Math.random() * 0.1,
      bob: i * 1.4,
      alive: true,
      hitFlash: 0,
      knockX: 0
    }));
    const projectiles = [];
    const particles = [];
    const popups = [];

    function spawnBurst(x, y, color, count = 18) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const spd = 2.2 + Math.random() * 4.6;
        particles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.8, r: 4 + Math.random() * 5, life: 1, color });
      }
    }

    function shootZombie(idx) {
      if (waveResolved) return;
      const z = zombies[idx];
      if (!z || !z.alive) return;
      sound.playClick();
      heroRecoil = 10;
      projectiles.push({
        x: 132,
        y: 226,
        tx: z.x - 16,
        ty: z.y - 24,
        targetIdx: idx,
        progress: 0,
        trail: []
      });
    }

    container.querySelectorAll('.gd-opt-spk').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const oi = Number(btn.dataset.spkOi);
        speakSingleOption(q, q.options[oi], oi);
      };
    });

    container.querySelectorAll('.gd-opt-card').forEach(btn => {
      btn.onclick = () => shootZombie(Number(btn.dataset.oi));
    });

    canvas.onclick = e => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const cy = ((e.clientY - rect.top) / rect.height) * canvas.height;
      zombies.forEach((z, idx) => {
        if (!z.alive) return;
        if (Math.abs(cx - (z.x - 36)) < 110 && Math.abs(cy - (z.y - 20)) < 40) {
          shootZombie(idx);
        }
      });
    };

    const grassTufts = Array.from({ length: 24 }, (_, i) => ({
      x: 190 + ((i * 89) % 540),
      y: 98 + ((i * 53) % 276),
      flower: i % 5 === 0
    }));

    let t = 0;
    function loop() {
      if (destroyed) return;
      t += 0.05;

      // 1. Nền sân vườn hoàng hôn sạch tràn khít 100% (không dải đen, không cắt đầu nhân vật bìa!)
      if (assets && assets.bgZombieClean) {
        ctx.drawImage(assets.bgZombieClean, 0, 0, 760, 390);
      } else {
        const sky = ctx.createLinearGradient(0, 0, 0, 100);
        sky.addColorStop(0, '#1E1B4B');
        sky.addColorStop(1, '#7C3AED');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 760, 100);
        for (let r = 0; r < 4; r++) {
          const ly = 96 + r * 74;
          ctx.fillStyle = r % 2 === 0 ? '#4ADE80' : '#22C55E';
          ctx.fillRect(0, ly, 760, 74);
        }
      }

      // 3. Hàng rào gỗ 3D
      const fx = 152 + (fenceShake > 0 ? Math.sin(t * 45) * 6 : 0);
      if (fenceShake > 0) fenceShake--;
      ctx.fillStyle = 'rgba(15,23,42,0.24)';
      ctx.fillRect(fx + 10, 88, 12, 296);
      ctx.fillStyle = '#78350F'; ctx.fillRect(fx - 2, 82, 8, 304);
      ctx.fillStyle = '#92400E'; ctx.fillRect(fx + 4, 82, 10, 304);
      for (let fy = 90; fy < 378; fy += 44) {
        const pg = ctx.createLinearGradient(fx - 10, fy, fx + 18, fy + 26);
        pg.addColorStop(0, '#D97706'); pg.addColorStop(1, '#78350F');
        ctx.fillStyle = pg;
        drawRoundedRect(ctx, fx - 8, fy, 26, 22, 5); ctx.fill();
        ctx.strokeStyle = '#451A03'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(fx + 5, fy + 11, 2, 0, Math.PI * 2); ctx.fill();
      }

      // 4. Nhân vật chính (Chibi Explorer sprite tách nền)
      if (heroRecoil > 0) heroRecoil *= 0.78;
      const hx = 78 - heroRecoil;
      const hy = 228 + Math.sin(t * 2.5) * 4;
      drawGroundShadow(ctx, 78, 280, 38, 10, 0.28);
      if (assets && assets.heroExplorer) {
        ctx.drawImage(assets.heroExplorer, hx - 58, hy - 64, 116, 116);
      } else {
        ctx.font = '68px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🦸‍♂️', hx, hy + 16);
      }

      // 5. Zombie tách nền + Biển gỗ có nội dung sạch!
      const isFrozen = Date.now() < freezeUntil;
      zombies.forEach(z => {
        if (!z.alive) return;
        if (!waveResolved && !isFrozen) z.x -= z.speed;
        if (z.knockX > 0) {
          z.x = Math.min(705, z.x + z.knockX);
          z.knockX *= 0.8;
          if (z.knockX < 0.3) z.knockX = 0;
        }
        const bobY = Math.sin(t * 4.2 + z.bob) * 4.5;
        const tilt = Math.sin(t * 3 + z.bob) * 0.06;

        if (!waveResolved && z.x <= 186) {
          waveResolved = true;
          fenceShake = 22;
          hearts--;
          sound.playWrong();
          fb.innerHTML = `💥 Zombie đã chạm hàng rào! Đáp án đúng là <strong>${q.answer}</strong> (${q.explain || ''})`;
          setTimeout(() => { waveIdx++; startWave(); }, 1350);
        }

        drawGroundShadow(ctx, z.x, z.y + 24, 30, 8, 0.26);
        ctx.save();
        ctx.translate(z.x, z.y + bobY);
        ctx.rotate(tilt);
        if (assets && assets.zombieWalk) {
          if (z.hitFlash > 0) {
            ctx.filter = 'brightness(1.45) sepia(0.5) hue-rotate(-30deg)';
            z.hitFlash--;
          }
          ctx.drawImage(assets.zombieWalk, -44, -48, 88, 88);
          ctx.filter = 'none';
        } else {
          ctx.font = '52px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🧟', 0, 6);
        }
        ctx.restore();

        // Biển gỗ SẠCH CHỈ HIỂN THỊ NỘI DUNG ĐÁP ÁN (không gắn huy hiệu số/chữ lên biển!)
        ctx.save();
        const label = String(z.label).slice(0, 18);
        ctx.font = '900 15px Nunito, sans-serif';
        const signW = Math.max(88, ctx.measureText(label).width + 28);
        const sx = z.x - 26 - signW;
        const sy = z.y + bobY - 22;

        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(sx + signW, sy + 18); ctx.lineTo(z.x - 10, sy + 18); ctx.stroke();

        ctx.fillStyle = 'rgba(15,23,42,0.22)';
        drawRoundedRect(ctx, sx + 2, sy + 4, signW, 36, 10); ctx.fill();

        const signGrad = ctx.createLinearGradient(sx, sy, sx, sy + 36);
        signGrad.addColorStop(0, '#FFFBEB'); signGrad.addColorStop(1, '#FEF3C7');
        ctx.fillStyle = signGrad;
        ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.6;
        drawRoundedRect(ctx, sx, sy, signW, 36, 10);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, sx + signW / 2, sy + 18);
        ctx.restore();
      });

      // 6. Đạn bong bóng năng lượng
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.progress += 0.13;
        const px = p.x + (p.tx - p.x) * p.progress;
        const py = p.y + (p.ty - p.y) * p.progress - Math.sin(p.progress * Math.PI) * 26;
        p.trail.push({ x: px, y: py });
        if (p.trail.length > 7) p.trail.shift();

        p.trail.forEach((tr, ti) => {
          ctx.fillStyle = `rgba(56, 189, 248, ${(ti + 1) / p.trail.length * 0.45})`;
          ctx.beginPath(); ctx.arc(tr.x, tr.y, 4 + ti * 0.9, 0, Math.PI * 2); ctx.fill();
        });

        const orb = ctx.createRadialGradient(px - 3, py - 3, 2, px, py, 13);
        orb.addColorStop(0, '#FFFFFF'); orb.addColorStop(0.45, '#38BDF8'); orb.addColorStop(1, '#0284C7');
        ctx.fillStyle = orb;
        ctx.beginPath(); ctx.arc(px, py, 12, 0, Math.PI * 2); ctx.fill();

        if (p.progress >= 1) {
          projectiles.splice(i, 1);
          const z = zombies[p.targetIdx];
          if (z && z.alive && !waveResolved) {
            if (z.isCorrect) {
              waveResolved = true;
              z.alive = false;
              score++;
              spawnBurst(z.x, z.y - 12, '#FACC15', 16);
              spawnBurst(z.x, z.y - 12, '#34D399', 14);
              spawnBurst(z.x, z.y - 12, '#38BDF8', 10);
              popups.push({ x: z.x - 10, y: z.y - 30, text: '+4 🪙', life: 1, color: '#FEF08A' });
              sound.playCorrect();
              onReward(4, 1, 0);
              fb.innerHTML = `🎉 <strong>BÙM! Trúng phóc (${z.label})!</strong> ${q.explain || 'Quá chuẩn luôn!'} (+4 🪙)`;
              setTimeout(() => { waveIdx++; startWave(); }, 950);
            } else {
              z.hitFlash = 16;
              z.knockX = 14;
              hearts--;
              spawnBurst(z.x, z.y - 12, '#F87171', 12);
              popups.push({ x: z.x - 10, y: z.y - 30, text: 'Thử lại!', life: 1, color: '#FCA5A5' });
              sound.playWrong();
              fb.innerHTML = `💛 Nhầm Zombie rồi! Thử ngắm lại biển đáp án đúng nhé (${'❤️'.repeat(Math.max(0, hearts))})`;
              if (hearts <= 0) {
                waveResolved = true;
                setTimeout(() => showResult(false), 900);
              }
            }
          }
        }
      }

      // 7. Hạt pháo hoa & Chữ bay +4 🪙
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.12; pt.life -= 0.036;
        if (pt.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = pt.life; ctx.fillStyle = pt.color;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
      for (let i = popups.length - 1; i >= 0; i--) {
        const pp = popups[i];
        pp.y -= 1.2; pp.life -= 0.025;
        if (pp.life <= 0) { popups.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = pp.life;
        ctx.font = '900 22px Baloo 2, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 4;
        ctx.strokeText(pp.text, pp.x, pp.y);
        ctx.fillStyle = pp.color;
        ctx.fillText(pp.text, pp.x, pp.y);
        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
  }

  loadArcadeAssets().then(a => {
    assets = a;
    startWave();
  });
}

// =========================================================================
// 2. 💣 VUA DÒ MÌN (Lưới cỏ 3D trên nền tranh minh họa + Quiz A/B/C/D có loa)
// =========================================================================
export function runMinesweeperQuizGame(container, { questions, tier, onExit, onReward }) {
  const cols = 4;
  const rows = 4;
  let heroR = 3;
  let heroC = 0;
  const goalR = 0;
  const goalC = 3;
  const visited = new Set(['3,0']);
  const exploded = new Set();
  const radarSafe = new Set();
  let radarLeft = 2;
  let hearts = 3;
  let qIdx = 0;
  let score = 0;
  let activeModalTile = null;
  let minerUrl = '';
  let bombCrownUrl = '';

  function isAdjacent(r, c) {
    return (Math.abs(r - heroR) + Math.abs(c - heroC)) === 1;
  }

  function finish(won) {
    const coins = won ? 22 : Math.max(6, score * 3);
    const energy = won ? 8 : Math.max(3, score);
    onReward(coins, energy, won ? 3 : 1);
    if (won) sound.playVictory();
    container.innerHTML = `
      <div class="en-stage-card en-done-box">
        <div class="en-done-emoji">${won ? '👑🚩🏆' : '💣💪'}</div>
        <h2>${won ? 'VUA DÒ MÌN! Dũng sĩ đã chạm tới Vương Miện Vàng!' : 'Hết tim bảo vệ rồi — thử lại hành trình mới nhé!'}</h2>
        <p>Cắm cờ an toàn <strong>${score}</strong> ô • Thưởng <strong>+${coins} 🪙 Xu &amp; +${energy} ⚡ Năng lượng</strong>!</p>
        <div class="en-fc-controls">
          <button class="btn-primary en-touch-btn" id="mn-replay">🔄 Chơi lại</button>
          <button class="btn-secondary en-touch-btn" id="mn-hub">← Chọn game khác</button>
        </div>
      </div>`;
    container.querySelector('#mn-replay').onclick = () => runMinesweeperQuizGame(container, { questions, tier, onExit, onReward });
    container.querySelector('#mn-hub').onclick = onExit;
  }

  function draw() {
    const q = activeModalTile ? questions[qIdx % questions.length] : null;
    const clueColors = ['#2563EB', '#16A34A', '#DC2626'];
    container.innerHTML = `
      <div class="view-header">
        <button class="btn-icon-back" id="mn-exit">← Chọn game khác</button>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <button type="button" class="gd-powerup-btn" id="mn-radar" ${radarLeft <= 0 ? 'disabled' : ''}>🔍 Radar (${radarLeft})</button>
          <span class="en-iso-pill">💣 Vua Dò Mìn • ${'❤️'.repeat(hearts)}${'🖤'.repeat(3 - hearts)} • 🚩 ${score}</span>
        </div>
      </div>
      <div class="gd-game-shell mine-meadow-pro" style="background-image: linear-gradient(180deg, rgba(22,163,74,0.38), rgba(20,83,45,0.68)), url('./images/arcade/cover-mine.jpg'); background-size:cover; background-position:center;">
        <div class="gd-prompt-bar">
          <strong>🧭 Chạm vào ô cỏ phát sáng cạnh Dũng sĩ để gỡ mìn cắm cờ 🚩 tới Vương Miện 👑!</strong>
        </div>

        <div class="mine-grid-3d">
          ${Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const key = `${r},${c}`;
              const isHero = r === heroR && c === heroC;
              const isGoal = r === goalR && c === goalC;
              const isVisited = visited.has(key);
              const isBoom = exploded.has(key);
              const canStep = !activeModalTile && isAdjacent(r, c) && !isBoom;
              const clueNum = ((r * 3 + c * 2) % 3) + 1;
              return `
                <button class="mine-tile-3d ${isHero ? 'hero' : ''} ${isVisited ? 'safe' : ''} ${isGoal ? 'goal' : ''} ${canStep ? 'steppable' : ''} ${isBoom ? 'boom' : ''} ${radarSafe.has(key) ? 'radar-glow' : ''}"
                        data-r="${r}" data-c="${c}" ${canStep ? '' : 'disabled'}>
                  ${isHero
                    ? (minerUrl ? `<img src="${minerUrl}" alt="Dũng sĩ" class="mine-sprite-img" />` : '<span class="mine-ico">👷‍♂️</span>') + '<span class="mine-tag-hero">Bé</span>'
                    : isGoal
                      ? '<span class="mine-ico mine-crown-glow">👑</span><span class="mine-tag-goal">Đích</span>'
                      : isBoom
                        ? (bombCrownUrl ? `<img src="${bombCrownUrl}" alt="Mìn" class="mine-sprite-img" />` : '<span class="mine-ico">💥</span>') + '<span class="mine-tag-boom">Bùm!</span>'
                        : isVisited
                          ? `<span class="mine-num" style="color:${clueColors[clueNum - 1]};">${clueNum}</span><span class="mine-flag">🚩</span>`
                          : canStep
                            ? '<span class="mine-ico">⛏️</span><span class="mine-tag-step">Bước?</span>'
                            : '<span class="mine-grass-dot"></span>'}
                </button>
              `;
            }).join('')
          ).join('')}
        </div>

        <div id="mn-quiz-slot"></div>
      </div>
    `;

    container.querySelector('#mn-exit').onclick = onExit;
    const radarBtn = container.querySelector('#mn-radar');
    if (radarBtn) {
      radarBtn.onclick = () => {
        if (radarLeft <= 0) return;
        radarLeft--;
        sound.playCorrect();
        // Đánh dấu 2 ô an toàn trên hướng về đích
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const k = `${r},${c}`;
            if (!visited.has(k) && !exploded.has(k) && isAdjacent(r, c)) {
              radarSafe.add(k);
            }
          }
        }
        draw();
      };
    }

    if (q) {
      const slot = container.querySelector('#mn-quiz-slot');
      slot.className = 'gd-quiz-overlay';
      renderArcadeQuizPanel(slot, q, {
        badgeText: '🚩 Gỡ mìn để bước sang ô mới!',
        tier,
        hintText: 'Bé bấm loa 🔊 cạnh từng đáp án 1 / 2 / 3 / 4 để nghe trước khi chọn nhé!',
        onCorrect: ({ fbEl }) => {
          const { r, c } = activeModalTile;
          sound.playCorrect();
          score++;
          qIdx++;
          onReward(4, 1, 0);
          if (fbEl) fbEl.innerHTML = `🎉 <strong>Gỡ mìn an toàn!</strong> (+4 🪙)`;
          setTimeout(() => {
            heroR = r;
            heroC = c;
            visited.add(`${r},${c}`);
            activeModalTile = null;
            if (heroR === goalR && heroC === goalC) finish(true);
            else draw();
          }, 600);
        },
        onWrong: ({ fbEl, lock }) => {
          const { r, c } = activeModalTile;
          lock();
          sound.playWrong();
          hearts--;
          qIdx++;
          exploded.add(`${r},${c}`);
          if (fbEl) fbEl.innerHTML = `💥 <strong>BÙM! Trúng mìn rồi!</strong> Đáp án đúng là <strong>${q.answer}</strong>`;
          setTimeout(() => {
            activeModalTile = null;
            if (hearts <= 0) finish(false);
            else draw();
          }, 1150);
        }
      });
    } else {
      container.querySelectorAll('.mine-tile-3d.steppable').forEach(btn => {
        btn.onclick = () => {
          sound.playClick();
          activeModalTile = { r: Number(btn.dataset.r), c: Number(btn.dataset.c) };
          draw();
        };
      });
    }
  }

  loadArcadeAssets().then(a => {
    minerUrl = spriteToDataUrl(a.minerHero);
    bombCrownUrl = spriteToDataUrl(a.bombCrown);
    draw();
  });
}

// =========================================================================
// 3. 🧸 MÁY GẮP QUÀ TRI THỨC (Bóng Gachapon 3D TRÒN + Không còn ô vuông đen!)
// =========================================================================
export function runClawMachineGame(container, { questions, tier, onExit, onReward }) {
  let assets = null;
  let plushies = [];
  let clawX = 340;
  let clawY = 60;
  let clawState = 'idle'; // idle | dropping | lifting | returning
  let heldPlush = null;
  let grabsUnlocked = 0;
  let collectedList = [];
  let qIdx = 0;
  let rafId = null;
  let destroyed = false;

  const stopLoop = () => { destroyed = true; if (rafId) cancelAnimationFrame(rafId); };

  function buildPlushies(loaded) {
    const list = (loaded && loaded.plushImages) || [];
    const fallbacks = ['🐻', '🐼', '🐥', '🐷', '🐸', '🦄', '🐧', '🐶', '🎁'];
    const capColors = ['#FDE68A', '#FBCFE8', '#BAE6FD', '#BBF7D0', '#DDD6FE', '#FED7AA', '#FECACA', '#A7F3D0', '#FEF08A'];
    return Array.from({ length: 9 }, (_, i) => {
      const p = list[i];
      const isGolden = i === 6;
      return {
        id: i,
        img: isGolden ? null : (p ? p.img : null),
        emoji: isGolden ? '👑' : (p ? p.emoji : fallbacks[i]),
        name: isGolden ? 'Bóng Vàng x2 Xu' : (p ? p.name : 'Quà bí mật'),
        isGolden,
        capColor: isGolden ? '#FACC15' : capColors[i % capColors.length],
        x: 150 + (i % 5) * 102 + (i >= 5 ? 48 : 0),
        y: i < 5 ? 298 : 250,
        collected: false
      };
    });
  }

  container.innerHTML = `
    <div class="view-header">
      <button class="btn-icon-back" id="cl-exit">← Chọn game khác</button>
      <span class="en-iso-pill" id="cl-stat">🧸 Đã gắp: 0/5 thú • Lượt gắp: 0</span>
    </div>
    <div class="gd-game-shell claw-shell">
      <div class="gd-canvas-wrap">
        <canvas id="claw-canvas" width="680" height="360"></canvas>
      </div>

      <div class="claw-controls-bar" id="cl-ctrl-bar">
        <button class="btn-secondary en-touch-btn" id="cl-left">⬅️ Sang trái</button>
        <button class="btn-primary en-touch-btn" id="cl-drop" style="background:linear-gradient(135deg,#EC4899,#F43F5E);">⬇️ THẢ CÀNG GẮP!</button>
        <button class="btn-secondary en-touch-btn" id="cl-right">Sang phải ➡️</button>
      </div>

      <div class="claw-prize-shelf" id="cl-shelf">🎁 Tủ thú bông bé đã gắp: <em>Chưa có — trả lời đúng câu bên dưới để nhận lượt gắp!</em></div>
      <div class="claw-quiz-panel" id="cl-quiz-panel"></div>
    </div>
  `;

  const canvas = container.querySelector('#claw-canvas');
  const ctx = canvas.getContext('2d');
  const statEl = container.querySelector('#cl-stat');
  const shelfEl = container.querySelector('#cl-shelf');
  const quizEl = container.querySelector('#cl-quiz-panel');
  container.querySelector('#cl-exit').onclick = () => { stopLoop(); onExit(); };

  function updateHud() {
    statEl.textContent = `🧸 Đã gắp: ${collectedList.length}/6 thú • Lượt gắp: ${grabsUnlocked}`;
    shelfEl.innerHTML = collectedList.length
      ? `🎁 Tủ thú bông bé đã gắp (${collectedList.length}/6): <span style="font-size:1.1rem;">${collectedList.map(x => `${x.emoji} ${x.name}`).join(' • ')}</span>`
      : `🎁 Tủ thú bông bé đã gắp: <em>Trả lời đúng 1 câu bên dưới để mở khóa càng gắp nhé!</em>`;
  }

  function renderNextQuestion() {
    if (collectedList.length >= 6) {
      stopLoop();
      onReward(22, 8, 3);
      sound.playVictory();
      container.innerHTML = `
        <div class="en-stage-card en-done-box">
          <div class="en-done-emoji">${collectedList.map(x => x.emoji).join(' ')}</div>
          <h2>SIÊU CAO THỦ GẮP THÚ! Bé đã gắp đủ 5 món quà!</h2>
          <p>Thưởng <strong>+22 🪙 Xu &amp; +8 ⚡ Năng lượng nuôi thú</strong>!</p>
          <div class="en-fc-controls">
            <button class="btn-primary en-touch-btn" id="cl-again">🔄 Chơi lại</button>
            <button class="btn-secondary en-touch-btn" id="cl-hub">← Chọn game khác</button>
          </div>
        </div>`;
      container.querySelector('#cl-again').onclick = () => runClawMachineGame(container, { questions, tier, onExit, onReward });
      container.querySelector('#cl-hub').onclick = onExit;
      return;
    }

    if (grabsUnlocked > 0) {
      quizEl.innerHTML = `
        <div style="text-align:center; padding:10px; font-weight:900; color:#BE185D; font-size:1.02rem;">
          🎉 Bé đang có <strong>${grabsUnlocked} lượt gắp</strong>! Bấm ⬅️ / ➡️ di chuyển càng rồi bấm <strong>⬇️ THẢ CÀNG GẮP!</strong> nhé!
        </div>`;
      return;
    }

    const q = questions[qIdx % questions.length];
    renderArcadeQuizPanel(quizEl, q, {
      badgeText: '🧸 Trả lời đúng nhận 1 lượt gắp!',
      tier,
      hintText: 'Chọn đúng 1 / 2 / 3 / 4 để mở khóa càng gắp thú bông nhé!',
      onCorrect: () => {
        sound.playCorrect();
        qIdx++;
        grabsUnlocked++;
        onReward(3, 1, 0);
        updateHud();
        setTimeout(renderNextQuestion, 420);
      },
      onWrong: ({ fbEl }) => {
        sound.playWrong();
        if (fbEl) fbEl.innerHTML = `💛 Chưa đúng rồi! Bé nghe lại rồi chọn đáp án khác nhé!`;
      }
    });
  }

  let moveDir = 0;
  const bindHold = (el, dir) => {
    const start = () => { if (clawState === 'idle') moveDir = dir; };
    const stop = () => { if (moveDir === dir) moveDir = 0; };
    el.onmousedown = start; el.ontouchstart = e => { e.preventDefault(); start(); };
    el.onmouseup = stop; el.onmouseleave = stop; el.ontouchend = stop;
    el.onclick = () => { if (clawState === 'idle') clawX = Math.max(135, Math.min(610, clawX + dir * 32)); };
  };
  bindHold(container.querySelector('#cl-left'), -1);
  bindHold(container.querySelector('#cl-right'), 1);

  container.querySelector('#cl-drop').onclick = () => {
    if (clawState !== 'idle') return;
    if (grabsUnlocked <= 0) { sound.playWrong(); return; }
    grabsUnlocked--;
    updateHud();
    sound.playClick();
    clawState = 'dropping';
  };

  let ledTick = 0;
  function loop() {
    if (destroyed) return;
    ledTick += 0.1;

    if (clawState === 'idle' && moveDir !== 0) {
      clawX = Math.max(135, Math.min(610, clawX + moveDir * 4.6));
    } else if (clawState === 'dropping') {
      clawY += 4.8;
      const hit = plushies.find(p => !p.collected && Math.abs(p.x - clawX) < 42 && Math.abs(p.y - (clawY + 26)) < 28);
      if (hit) { heldPlush = hit; clawState = 'lifting'; sound.playCorrect(); }
      else if (clawY >= 286) clawState = 'lifting';
    } else if (clawState === 'lifting') {
      clawY -= 4.2;
      if (heldPlush) { heldPlush.x = clawX; heldPlush.y = clawY + 34; }
      if (clawY <= 60) {
        clawY = 60;
        clawState = heldPlush ? 'returning' : 'idle';
        if (!heldPlush) renderNextQuestion();
      }
    } else if (clawState === 'returning') {
      clawX -= 5.2;
      if (heldPlush) { heldPlush.x = clawX; heldPlush.y = clawY + 34; }
      if (clawX <= 76) {
        clawX = 76;
        if (heldPlush) {
          heldPlush.collected = true;
          collectedList.push({ emoji: heldPlush.emoji, name: heldPlush.name });
          const bonusC = heldPlush.isGolden ? 12 : 5;
          heldPlush = null;
          sound.playVictory();
          onReward(bonusC, 2, 0);
        }
        clawState = 'idle';
        updateHud();
        renderNextQuestion();
      }
    }

    // Nền tủ kính có ảnh vẽ thật làm chiều sâu
    if (assets && assets.bgClaw) {
      ctx.drawImage(assets.bgClaw, 0, 0, 680, 360);
      ctx.fillStyle = 'rgba(255, 240, 249, 0.56)';
      ctx.fillRect(0, 0, 680, 360);
    } else {
      const bg = ctx.createLinearGradient(0, 0, 0, 360);
      bg.addColorStop(0, '#7E22CE'); bg.addColorStop(0.55, '#E0F2FE'); bg.addColorStop(1, '#FBCFE8');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 680, 360);
    }

    // Phản quang kính chéo
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath(); ctx.moveTo(150, 44); ctx.lineTo(235, 44); ctx.lineTo(140, 344); ctx.lineTo(75, 344); ctx.closePath(); ctx.fill();

    // Thanh ray ngang & khung LED hồng
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(16, 42, 648, 8);
    ctx.fillStyle = '#94A3B8'; ctx.fillRect(16, 48, 648, 3);
    ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 14; ctx.strokeRect(7, 7, 666, 346);
    ctx.fillStyle = '#DB2777'; ctx.fillRect(10, 10, 660, 30);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 14px Nunito, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('✨ MÁY GẮP QUÀ TRI THỨC MATCHA - COCA ✨', 340, 30);

    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = Math.floor(ledTick + i) % 2 === 0 ? '#FEF08A' : '#F472B6';
      ctx.beginPath(); ctx.arc(28 + i * 37, 40, 3.5, 0, Math.PI * 2); ctx.fill();
    }

    // Sàn & Cửa nhận quà
    ctx.fillStyle = 'rgba(244,114,182,0.55)'; ctx.fillRect(14, 316, 652, 32);
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    drawRoundedRect(ctx, 22, 214, 98, 128, 14); ctx.fill();
    ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#9D174D'; ctx.font = '900 11px Nunito';
    ctx.fillText('CỬA NHẬN QUÀ', 71, 236);
    ctx.font = '26px sans-serif'; ctx.fillText('🎁', 71, 286);

    // Càng gắp kim loại 3D
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(clawX, 46); ctx.lineTo(clawX, clawY); ctx.stroke();
    ctx.fillStyle = '#F59E0B'; drawRoundedRect(ctx, clawX - 18, 38, 36, 14, 6); ctx.fill();
    const clawGrad = ctx.createLinearGradient(clawX - 18, clawY, clawX + 18, clawY);
    clawGrad.addColorStop(0, '#64748B'); clawGrad.addColorStop(0.5, '#F8FAFC'); clawGrad.addColorStop(1, '#64748B');
    ctx.fillStyle = clawGrad; drawRoundedRect(ctx, clawX - 16, clawY - 5, 32, 18, 6); ctx.fill();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.stroke();

    const spread = heldPlush ? 16 : 26;
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(clawX - 10, clawY + 12); ctx.lineTo(clawX - spread, clawY + 30); ctx.lineTo(clawX - 9, clawY + 46);
    ctx.moveTo(clawX + 10, clawY + 12); ctx.lineTo(clawX + spread, clawY + 30); ctx.lineTo(clawX + 9, clawY + 46);
    ctx.stroke();

    // Vẽ bóng Gachapon 3D TRÒN — CLIP TRÒN TUYỆT ĐỐI để không bao giờ lộ góc vuông!
    plushies.forEach(p => {
      if (p.collected) return;
      drawGroundShadow(ctx, p.x, p.y + 26, 25, 7, 0.22);

      // Nửa dưới bóng màu pastel
      ctx.save();
      ctx.beginPath(); ctx.arc(p.x, p.y, 28, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(p.x - 30, p.y - 30, 60, 60);
      if (p.img) {
        ctx.drawImage(p.img, p.x - 28, p.y - 28, 56, 56);
      } else {
        ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, p.x, p.y + 2);
      }
      // Phủ nửa vỏ bóng dưới
      ctx.fillStyle = p.capColor;
      ctx.globalAlpha = 0.26;
      ctx.beginPath(); ctx.arc(p.x, p.y, 28, 0, Math.PI); ctx.fill();
      ctx.globalAlpha = 1;
      // Điểm sáng phản quang thủy tinh
      ctx.fillStyle = 'rgba(255,255,255,0.58)';
      ctx.beginPath(); ctx.ellipse(p.x - 10, p.y - 12, 9, 5, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Viền bóng kính sắc nét
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p.x, p.y, 28, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(236,72,153,0.45)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(p.x, p.y, 28, 0, Math.PI * 2); ctx.stroke();
    });

    rafId = requestAnimationFrame(loop);
  }

  loadArcadeAssets().then(a => {
    assets = a;
    plushies = buildPlushies(a);
    updateHud();
    renderNextQuestion();
    rafId = requestAnimationFrame(loop);
  });
}
