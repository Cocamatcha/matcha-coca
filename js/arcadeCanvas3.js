// 3 Game Đồ Họa Mới (Phần 3 — Nâng cấp Nền tranh minh họa + A/B/C/D + Loa đọc từng đáp án):
// 7. 🧱 Rút Gỗ 2.5D (Tháp gỗ Isometric Jenga trên nền phòng chơi vẽ thật)
// 8. 🦕 Khủng Long Tập Đọc (Huy hiệu A/B/C + nút loa mini trên từng quả trứng!)
// 9. 🧊 Rubik Thử Thách 3D (Khối Rubik 3x3 3D xoay thật + Quiz A/B/C/D có loa)

import { sound } from './audio.js';
import { loadArcadeAssets, spriteToDataUrl } from './arcadeSprites.js';
import {
  OPT_LABELS,
  OPT_COLORS,
  isEarlyLearnerTier,
  stripEmoji,
  speakQuestionWithOptions,
  speakSingleOption,
  renderArcadeQuizPanel
} from './arcadeQuizUI.js';

function drawIsoBox(ctx, cx, cy, w, h, d, topCol, leftCol, rightCol, glow = false) {
  ctx.save();
  if (glow) {
    ctx.shadowColor = '#FACC15';
    ctx.shadowBlur = 18;
  }
  ctx.fillStyle = topCol;
  ctx.beginPath();
  ctx.moveTo(cx, cy - h);
  ctx.lineTo(cx + w, cy - h + d);
  ctx.lineTo(cx, cy - h + d * 2);
  ctx.lineTo(cx - w, cy - h + d);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = glow ? '#FEF08A' : 'rgba(120,53,15,0.48)';
  ctx.lineWidth = glow ? 2.2 : 1.1;
  ctx.stroke();

  ctx.fillStyle = leftCol;
  ctx.beginPath();
  ctx.moveTo(cx - w, cy - h + d);
  ctx.lineTo(cx, cy - h + d * 2);
  ctx.lineTo(cx, cy + d * 2);
  ctx.lineTo(cx - w, cy + d);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = rightCol;
  ctx.beginPath();
  ctx.moveTo(cx + w, cy - h + d);
  ctx.lineTo(cx, cy - h + d * 2);
  ctx.lineTo(cx, cy + d * 2);
  ctx.lineTo(cx + w, cy + d);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

// =========================================================================
// 7. 🧱 RÚT GỖ 2.5D
// =========================================================================
export function runJengaTowerGame(container, { questions, tier, onExit, onReward }) {
  let floorsPulled = 0;
  const targetPulls = 8;
  let hearts = 3;
  let qIdx = 0;
  let wobble = 0;
  let slideAnim = 0;
  let pulling = false;
  let showQuiz = false;
  let rafId = null;
  let destroyed = false;
  let assets = null;

  const stopLoop = () => { destroyed = true; if (rafId) cancelAnimationFrame(rafId); };

  function finish(won) {
    stopLoop();
    const coins = won ? 24 : Math.max(8, floorsPulled * 3);
    const energy = won ? 8 : Math.max(3, floorsPulled);
    onReward(coins, energy, won ? 3 : 1);
    if (won) sound.playVictory();
    container.innerHTML = `
      <div class="en-stage-card en-done-box">
        <div class="en-done-emoji">${won ? '🧱🏆✨' : '🧱💪'}</div>
        <h2>${won ? 'BẬC THẦY RÚT GỖ! Tháp gỗ đứng vững &amp; cao vút!' : 'Tháp nghiêng mất rồi — thử rút lại khéo tay hơn nhé!'}</h2>
        <p>Đã rút &amp; xếp thành công <strong>${floorsPulled}/${targetPulls}</strong> thanh gỗ • Thưởng <strong>+${coins} 🪙 Xu &amp; +${energy} ⚡ Năng lượng</strong>!</p>
        <div class="en-fc-controls">
          <button class="btn-primary en-touch-btn" id="jg-again">🔄 Chơi lại</button>
          <button class="btn-secondary en-touch-btn" id="jg-hub">← Chọn game khác</button>
        </div>
      </div>`;
    container.querySelector('#jg-again').onclick = () => runJengaTowerGame(container, { questions, tier, onExit, onReward });
    container.querySelector('#jg-hub').onclick = onExit;
  }

  function renderUI() {
    if (destroyed) return;
    const q = showQuiz ? questions[qIdx % questions.length] : null;
    container.innerHTML = `
      <div class="view-header">
        <button class="btn-icon-back" id="jg-exit">← Chọn game khác</button>
        <span class="en-iso-pill">🧱 Đã rút: ${floorsPulled}/${targetPulls} • Độ vững: ${Math.round((hearts / 3) * 100)}% ${'❤️'.repeat(hearts)}</span>
      </div>
      <div class="gd-game-shell jenga-room">
        <div class="gd-canvas-wrap">
          <canvas id="jenga-canvas" width="680" height="360"></canvas>
        </div>

        <div id="jg-quiz-slot"></div>
      </div>
    `;

    container.querySelector('#jg-exit').onclick = () => { stopLoop(); onExit(); };
    const canvas = container.querySelector('#jenga-canvas');
    const ctx = canvas.getContext('2d');
    const slot = container.querySelector('#jg-quiz-slot');

    if (q) {
      slot.className = 'gd-quiz-overlay';
      renderArcadeQuizPanel(slot, q, {
        badgeText: '✨ Trả lời đúng rút thanh gỗ vàng!',
        tier,
        hintText: 'Chọn đúng 1 / 2 / 3 / 4 để thanh gỗ trượt ra xếp lên đỉnh tháp!',
        onCorrect: ({ fbEl }) => {
          sound.playCorrect();
          pulling = true;
          slideAnim = 0;
          onReward(4, 1, 0);
          if (fbEl) fbEl.innerHTML = `🎉 <strong>Khéo tay quá!</strong> Đang rút thanh gỗ vàng đặt lên đỉnh tháp (+4 🪙)!`;
          setTimeout(() => {
            pulling = false;
            showQuiz = false;
            qIdx++;
            floorsPulled++;
            if (floorsPulled >= targetPulls) finish(true);
            else renderUI();
          }, 900);
        },
        onWrong: ({ fbEl, lock }) => {
          lock();
          sound.playWrong();
          wobble = 26;
          hearts--;
          if (fbEl) fbEl.innerHTML = `⚠️ Tháp rung lắc mạnh! Đáp án đúng là <strong>${q.answer}</strong>`;
          setTimeout(() => {
            qIdx++;
            showQuiz = false;
            if (hearts <= 0) finish(false);
            else renderUI();
          }, 1100);
        }
      });
    } else {
      slot.innerHTML = `
        <div style="text-align:center; margin-top:12px;">
          <button class="btn-primary en-touch-btn" id="btn-pull-block" style="font-size:1.05rem;">
            🧱 Rút thanh gỗ vàng #${floorsPulled + 1}!
          </button>
          <div class="arcade-fb">Mỗi lần trả lời đúng, thanh gỗ sáng vàng sẽ trượt ra và bay lên xếp đỉnh tháp!</div>
        </div>
      `;
      const pullBtn = container.querySelector('#btn-pull-block');
      if (pullBtn) pullBtn.onclick = () => { sound.playClick(); showQuiz = true; renderUI(); };
    }
    canvas.onclick = () => {
      if (!showQuiz) { sound.playClick(); showQuiz = true; renderUI(); }
    };

    if (rafId) cancelAnimationFrame(rafId);
    let t = 0;
    function loop() {
      if (destroyed) return;
      t += 0.08;
      if (wobble > 0) wobble *= 0.9;
      if (pulling) slideAnim = Math.min(1, slideAnim + 0.045);

      if (assets && assets.bgJenga) {
        ctx.drawImage(assets.bgJenga, 0, 0, 680, 360);
        ctx.fillStyle = 'rgba(255, 248, 225, 0.56)';
        ctx.fillRect(0, 0, 680, 360);
      } else {
        const wall = ctx.createLinearGradient(0, 0, 0, 260);
        wall.addColorStop(0, '#FEF3C7'); wall.addColorStop(1, '#FDE68A');
        ctx.fillStyle = wall; ctx.fillRect(0, 0, 680, 360);
      }

      // Thảm tròn 3D dưới tháp
      ctx.fillStyle = '#FED7AA';
      ctx.beginPath(); ctx.ellipse(340, 314, 175, 42, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#F97316'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = 'rgba(120,53,15,0.22)';
      ctx.beginPath(); ctx.ellipse(340, 308, 92, 24, 0, 0, Math.PI * 2); ctx.fill();

      const totalLevels = 8 + Math.min(3, Math.floor(floorsPulled / 2));
      const goldenLevel = 2 + (floorsPulled % 4);
      const shakeX = wobble > 0.4 ? Math.sin(t * 20) * (wobble * 0.4) : 0;

      for (let lv = 0; lv < totalLevels; lv++) {
        const y = 300 - lv * 22;
        const isGolden = lv === goldenLevel;
        const slideOffset = isGolden && pulling ? slideAnim * 135 : 0;
        const alt = lv % 2 === 0;
        const baseTop = isGolden ? '#FDE047' : (alt ? '#E8BA7E' : '#DEB070');
        const baseLeft = isGolden ? '#F59E0B' : (alt ? '#C28A48' : '#B57B3A');
        const baseRight = isGolden ? '#D97706' : (alt ? '#A66E31' : '#965F26');

        drawIsoBox(ctx, 340 + shakeX + (alt ? -24 : 24) * 0.35 + slideOffset, y, 50, 20, 12, baseTop, baseLeft, baseRight, isGolden);
        // Vân gỗ & rãnh 3 thanh
        ctx.strokeStyle = 'rgba(120,53,15,0.38)'; ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(324 + shakeX + slideOffset, y - 4); ctx.lineTo(324 + shakeX + slideOffset, y + 16);
        ctx.moveTo(356 + shakeX + slideOffset, y - 4); ctx.lineTo(356 + shakeX + slideOffset, y + 16);
        ctx.stroke();
      }

      ctx.fillStyle = '#9A3412'; ctx.font = '900 14px Nunito'; ctx.textAlign = 'left';
      ctx.fillText(`📏 Độ cao: ${totalLevels} tầng`, 24, 32);

      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);
  }

  loadArcadeAssets().then(a => {
    assets = a;
    renderUI();
  });
}

// =========================================================================
// 8. 🦕 KHỦNG LONG TẬP ĐỌC (Huy hiệu A/B/C + Nút loa mini trên từng quả trứng!)
// =========================================================================
export function runDinoReadingGame(container, { questions, tier, onExit, onReward }) {
  const qs = questions.slice(0, 15);
  const isEarly = isEarlyLearnerTier(tier);
  let idx = 0;
  let hatchedCount = 0;
  let hatchUrl = '';
  let eggUrl = '';
  const bgUrl = './images/arcade/cover-dino-read.jpg';

  function finish() {
    onReward(22, 8, 3);
    sound.playVictory();
    container.innerHTML = `
      <div class="en-stage-card en-done-box">
        <div class="en-done-emoji">🦕🥚✨🏆</div>
        <h2>VƯỜN KHỦNG LONG ĐÃ NỞ ĐỦ ${hatchedCount} BẠN CON!</h2>
        <p>Bé nghe âm &amp; đọc siêu chuẩn • Thưởng <strong>+22 🪙 Xu &amp; +8 ⚡ Năng lượng</strong>!</p>
        <div class="en-fc-controls">
          <button class="btn-primary en-touch-btn" id="dn-again">🔄 Ấp đàn mới</button>
          <button class="btn-secondary en-touch-btn" id="dn-hub">← Chọn game khác</button>
        </div>
      </div>`;
    container.querySelector('#dn-again').onclick = () => runDinoReadingGame(container, { questions, tier, onExit, onReward });
    container.querySelector('#dn-hub').onclick = onExit;
  }

  function draw() {
    if (idx >= qs.length) return finish();
    const q = qs[idx];
    const choices = q.options.slice(0, 3);
    if (!choices.includes(q.answer)) choices[Math.floor(Math.random() * 3)] = q.answer;
    const eggThemes = ['egg-blue', 'egg-pink', 'egg-gold'];
    let resolved = false;

    const speakEggAll = () => {
      speakQuestionWithOptions(q, { autoReadOptions: true, optionsOverride: choices });
    };

    const stageLabel = idx < 5 ? 'Chặng 1: Trứng Xanh' : idx < 10 ? 'Chặng 2: Trứng Hồng' : 'Chặng 3: Trứng Vàng Hoàng Gia';
    container.innerHTML = `
      <div class="view-header">
        <button class="btn-icon-back" id="dn-exit">← Chọn game khác</button>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          ${hatchedCount >= 3 ? `<button type="button" class="gd-powerup-btn" id="dn-cashout">🏆 Dừng &amp; Nhận thưởng (${hatchedCount})</button>` : ''}
          <span class="en-iso-pill">🦕 ${stageLabel} • ${idx + 1}/${qs.length} • Đã nở: ${hatchedCount}</span>
        </div>
      </div>
      <div class="gd-game-shell dino-jungle-stage" style="background-image: linear-gradient(180deg, rgba(16,185,129,0.2), rgba(20,83,45,0.68)), url('${bgUrl}');">
        <div class="dino-prompt-card">
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-bottom:8px;">
            <button class="btn-primary" id="dn-say" style="padding:8px 14px;">🔊 Nghe câu</button>
            <button class="btn-secondary" id="dn-say-all" style="padding:8px 14px;">🗣️ Đọc 1-2-3</button>
            <button class="btn-secondary" id="dn-slow" style="padding:8px 14px;">🐢 Nghe chậm</button>
          </div>
          <h3 style="margin:0; font-weight:900; color:#0F172A;">${q.prompt}</h3>
        </div>

        <div class="dino-egg-row">
          ${choices.map((opt, ei) => `
            <div class="dino-egg-btn ${eggThemes[ei]}" role="button" tabindex="0" data-v="${String(opt).replace(/"/g, '&quot;')}">
              <div style="display:flex; width:100%; justify-content:space-between; align-items:center;">
                <span class="gd-opt-badge" style="background:${OPT_COLORS[ei]};">${OPT_LABELS[ei]}</span>
                <button type="button" class="gd-opt-spk dn-egg-spk" data-ei="${ei}" title="Nghe trứng số ${OPT_LABELS[ei]}">🔊</button>
              </div>
              <div class="dino-egg-visual">
                ${eggUrl ? `<img src="${eggUrl}" alt="Trứng khủng long" class="dino-sprite-egg" />` : '<span style="font-size:3.2rem;">🥚</span>'}
              </div>
              <span class="dino-egg-label">${opt}</span>
            </div>
          `).join('')}
        </div>

        <div class="dino-hatch-shelf">
          Đàn khủng long con của bé:
          ${hatchedCount > 0 ? Array.from({ length: hatchedCount }).map(() => hatchUrl ? `<img src="${hatchUrl}" class="dino-mini-hatch" alt="" />` : '🦕').join('') : '<em>Chạm đúng quả trứng để ấp nở nhé!</em>'}
        </div>
        <div class="arcade-fb" id="dn-fb" style="background:rgba(255,255,255,0.92); padding:8px 12px; border-radius:12px;">Bấm loa 🔊 trên từng quả trứng để nghe rồi chọn trứng đúng nhé!</div>
      </div>
    `;

    setTimeout(() => {
      if (isEarly) speakEggAll();
      else speakQuestionWithOptions(q, { autoReadOptions: false });
    }, 180);

    container.querySelector('#dn-exit').onclick = onExit;
    const cashoutBtn = container.querySelector('#dn-cashout');
    if (cashoutBtn) cashoutBtn.onclick = () => finish();
    container.querySelector('#dn-say').onclick = () => speakQuestionWithOptions(q, { autoReadOptions: false });
    container.querySelector('#dn-say-all').onclick = speakEggAll;
    container.querySelector('#dn-slow').onclick = () => sound.speak(stripEmoji(q.speak || q.prompt), q.speakLang || 'vi-VN', 0.7);
    const fb = container.querySelector('#dn-fb');

    container.querySelectorAll('.dn-egg-spk').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const ei = Number(btn.dataset.ei);
        speakSingleOption(q, choices[ei], ei);
      };
    });

    container.querySelectorAll('.dino-egg-btn').forEach(btn => {
      btn.onclick = () => {
        if (resolved) return;
        if (btn.dataset.v === q.answer) {
          resolved = true;
          hatchedCount++;
          sound.playVictory();
          onReward(4, 1, 0);
          btn.classList.add('hatched');
          const vis = btn.querySelector('.dino-egg-visual');
          if (vis) vis.innerHTML = hatchUrl ? `<img src="${hatchUrl}" alt="Khủng long con" class="dino-sprite-hatch" />` : '<span style="font-size:3.4rem;">🦕</span>';
          fb.innerHTML = `🎉 <strong>RẮC RẮC! Trứng nở rồi!</strong> ${q.explain || 'Quá giỏi luôn!'} (+4 🪙)`;
          setTimeout(() => { idx++; draw(); }, 1150);
        } else {
          sound.playWrong();
          btn.classList.add('wobble');
          fb.innerHTML = `💛 Quả trứng này chưa chịu nở — bé nghe lại âm thanh rồi chọn quả trứng khác nhé!`;
          setTimeout(() => btn.classList.remove('wobble'), 450);
        }
      };
    });
  }

  loadArcadeAssets().then(a => {
    hatchUrl = spriteToDataUrl(a.dinoHatch);
    eggUrl = spriteToDataUrl(a.dinoEggNest);
    draw();
  });
}

// =========================================================================
// 9. 🧊 RUBIK THỬ THÁCH 3D
// =========================================================================
export function runRubik3DGame(container, { questions, tier, onExit, onReward }) {
  let rotX = -22;
  let rotY = -32;
  let spinning = false;
  let activeTile = null;
  let wins = 0;
  let combo = 0;
  let qIdx = 0;

  const faceConfigs = [
    { cls: 'front', colors: ['#EF4444', '#FACC15', '#3B82F6', '#22C55E', '#F97316', '#FFFFFF', '#3B82F6', '#EF4444', '#FACC15'] },
    { cls: 'back', colors: ['#F97316', '#FFFFFF', '#22C55E', '#EF4444', '#3B82F6', '#FACC15', '#FFFFFF', '#22C55E', '#F97316'] },
    { cls: 'right', colors: ['#3B82F6', '#22C55E', '#EF4444', '#FACC15', '#F97316', '#FFFFFF', '#22C55E', '#3B82F6', '#EF4444'] },
    { cls: 'left', colors: ['#22C55E', '#EF4444', '#FACC15', '#F97316', '#FFFFFF', '#3B82F6', '#EF4444', '#FACC15', '#22C55E'] },
    { cls: 'top', colors: ['#FFFFFF', '#3B82F6', '#F97316', '#22C55E', '#EF4444', '#FACC15', '#F97316', '#FFFFFF', '#3B82F6'] },
    { cls: 'bottom', colors: ['#FACC15', '#F97316', '#FFFFFF', '#3B82F6', '#22C55E', '#EF4444', '#3B82F6', '#FACC15', '#FFFFFF'] }
  ];

  const topics = [
    { label: '➗ Thử thách Toán', double: false },
    { label: '🇬🇧 Thử thách Tiếng Anh', double: false },
    { label: '📖 Thử thách Tiếng Việt', double: false },
    { label: '🧠 Thử thách Tư duy', double: false },
    { label: '🎁 Ô VÀNG X2 XU!', double: true }
  ];

  function draw() {
    const q = activeTile ? questions[qIdx % questions.length] : null;
    container.innerHTML = `
      <div class="view-header">
        <button class="btn-icon-back" id="rb-exit">← Chọn game khác</button>
        <span class="en-iso-pill">🧊 Rubik 3D • Đã giải: ${wins} ${combo >= 2 ? `• 🔥 Combo x${Math.min(3, combo)}` : ''}</span>
      </div>
      <div class="gd-game-shell rubik-stage">
        <div class="rubik-scene">
          <div class="rubik-cube" id="rubik-cube" style="transform: rotateX(${rotX}deg) rotateY(${rotY}deg);">
            ${faceConfigs.map(fc => `
              <div class="rubik-face rf-${fc.cls}">
                ${fc.colors.map((col, ci) => `
                  <span class="rubik-sticker ${fc.cls === 'front' && ci === 4 && activeTile ? 'rubik-glow' : ''}" style="background:${col};">
                    ${fc.cls === 'front' && ci === 4 ? (activeTile && activeTile.double ? '⭐' : '❓') : ''}
                  </span>
                `).join('')}
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display:flex; justify-content:center; align-items:center; gap:10px; flex-wrap:wrap; margin:16px auto 8px; position:relative; z-index:3;">
          <button type="button" class="btn-secondary" id="rb-rot-l" style="padding:10px 14px; font-weight:900;">↺ Xoay trái</button>
          <button class="btn-primary en-touch-btn" id="btn-spin-rubik" style="font-size:1.04rem;">
            🎲 XÁO RUBIK 3D!
          </button>
          <button type="button" class="btn-secondary" id="rb-rot-r" style="padding:10px 14px; font-weight:900;">↻ Xoay phải</button>
        </div>

        <div id="rb-quiz-slot"></div>
      </div>
    `;

    container.querySelector('#rb-exit').onclick = onExit;
    const cube = container.querySelector('#rubik-cube');
    container.querySelector('#rb-rot-l').onclick = () => { rotY -= 90; cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`; };
    container.querySelector('#rb-rot-r').onclick = () => { rotY += 90; cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`; };
    container.querySelector('#btn-spin-rubik').onclick = () => {
      if (spinning) return;
      spinning = true;
      sound.playClick();
      rotX += 360;
      rotY += 720;
      cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      setTimeout(() => {
        spinning = false;
        activeTile = topics[Math.floor(Math.random() * topics.length)];
        sound.playCorrect();
        draw();
      }, 1150);
    };

    const slot = container.querySelector('#rb-quiz-slot');
    if (q) {
      slot.className = 'gd-quiz-overlay';
      slot.style.marginTop = '12px';
      renderArcadeQuizPanel(slot, q, {
        badgeText: activeTile.label,
        tier,
        hintText: 'Chọn đúng 1 / 2 / 3 / 4 để nhận thưởng Xu!',
        onCorrect: ({ fbEl }) => {
          wins++;
          combo++;
          const mult = Math.min(3, Math.max(1, combo));
          const bonus = (activeTile.double ? 10 : 6) * mult;
          onReward(bonus, 3, 1);
          sound.playVictory();
          qIdx++;
          activeTile = null;
          if (fbEl) fbEl.innerHTML = `🎉 <strong>Tuyệt đỉnh Rubik!</strong> ${combo >= 2 ? `🔥 Combo x${mult}! ` : ''}Thưởng <strong>+${bonus} 🪙 Xu &amp; +3 ⚡ Năng lượng</strong>!`;
          setTimeout(draw, 950);
        },
        onWrong: ({ fbEl }) => {
          combo = 0;
          sound.playWrong();
          if (fbEl) fbEl.innerHTML = `💛 Thử chọn đáp án khác nhé bé ơi!`;
        }
      });
    } else {
      slot.innerHTML = `<div class="arcade-fb">Bấm <strong>XÁO RUBIK 3D</strong> để khối lập phương xoay mượt &amp; mở ô vàng x2 Xu nhé!</div>`;
    }
  }

  draw();
}
