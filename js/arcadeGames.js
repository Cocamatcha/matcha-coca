// Khu Trò Chơi Tương Tác Hợp Nhất (11 Game Đồ Họa & Tư Duy Trong 1 Mục Duy Nhất)
// Nhóm 1: Hành động & Phiêu lưu (Đại Chiến Zombie, Vua Dò Mìn, Săn Kho Báu RPG)
// Nhóm 2: Kỹ năng & Tốc độ (Máy Gắp Quà, Đua Vịt, Nhảy Bao Bố, Rút Gỗ 2.5D)
// Nhóm 3: Tư duy & Đọc hiểu (Khủng Long Tập Đọc, Rubik 3D, Cân Thăng Bằng 3D, Sắp Xếp Thứ Tự Logic)

import { sound } from './audio.js';
import { awardBonusRewards, loadState, recordLessonCompletion, saveExamSubmission } from './storage.js';
import { getArcadeQuestions } from './arcadeQuestionBank.js';
import { runZombieDefenseGame, runMinesweeperQuizGame, runClawMachineGame } from './arcadeCanvas1.js';
import { runDuckRaceGame, runSackRaceGame, runTreasureHuntRpgGame } from './arcadeCanvas2.js';
import { runJengaTowerGame, runDinoReadingGame, runRubik3DGame } from './arcadeCanvas3.js';
import { runWheelFortuneGame, runBalloonPopGame, runWhackMoleGame } from './arcadeCanvas4.js';
import { renderBalanceThinkingGame, renderSequenceThinkingGame } from './thinkingGames.js';
import { isMapMode, toggleViewMode, renderViewModeToggleBtn } from './viewMode.js';

const GAMES_CATALOG = [
  {
    id: 'zombie',
    group: 'action',
    title: 'Đại Chiến Zombie',
    desc: 'Bắn trúng chú Zombie cầm biển đáp án đúng trước khi chúng chạm hàng rào khu vườn!',
    cover: './images/arcade/cover-zombie.jpg',
    tag: 'Mới & Hot',
    category: 'Hành động • Sprite 2D',
    time: '5–10 phút'
  },
  {
    id: 'mine',
    group: 'action',
    title: 'Vua Dò Mìn',
    desc: 'Trả lời đúng để Dũng sĩ mũ vàng bước qua bãi mìn cỏ xanh, cắm cờ tiến tới Vương Miện!',
    cover: './images/arcade/cover-mine.jpg',
    tag: 'Mới & Hot',
    category: 'Chiến thuật • Lưới 3D',
    time: '5–10 phút'
  },
  {
    id: 'treasure',
    group: 'action',
    title: 'Săn Kho Báu',
    desc: 'Đi khắp bản đồ phế tích 2D bằng phím mũi tên, hạ quái vật slime và mở trọn 4 Rương Kho Báu!',
    cover: './images/arcade/cover-treasure.jpg',
    tag: 'Phiêu lưu RPG',
    category: 'Bản đồ 2D • Hỏi đáp',
    time: '5–15 phút'
  },
  {
    id: 'claw',
    group: 'skill',
    title: 'Máy Gắp Quà Tri Thức',
    desc: 'Trả lời đúng để mở khóa càng gắp cơ học thật — gắp thú bông Khủng long & Sticker siêu dễ thương!',
    cover: './images/arcade/cover-claw.jpg',
    tag: 'Yêu thích ★ 4.9',
    category: 'Kỹ năng • Tủ LED 3D',
    time: '5–15 phút'
  },
  {
    id: 'jenga',
    group: 'skill',
    title: 'Rút Gỗ 2.5D',
    desc: 'Rút thanh gỗ sáng vàng ở giữa tháp gỗ Isometric đặt lên đỉnh — khéo tay giữ tháp đứng vững!',
    cover: './images/arcade/cover-jenga.jpg',
    tag: 'Mới • 2.5D',
    category: 'Khéo léo • Isometric',
    time: '5–12 phút'
  },
  {
    id: 'duck',
    group: 'skill',
    title: 'Đua Vịt',
    desc: 'Điều khiển Vịt Thuyền Trưởng bơi đua trên kênh nước xanh — trả lời đúng bật Tên lửa 🚀 vượt đối thủ!',
    cover: './images/arcade/cover-duck.jpg',
    tag: 'Tốc độ',
    category: 'Đua tranh • Phản xạ',
    time: '3–8 phút'
  },
  {
    id: 'sack',
    group: 'skill',
    title: 'Nhảy Bao Bố Siêu Quậy',
    desc: 'Hóa thân học sinh nhảy bao bố trên đường chạy sân trường — mỗi câu đúng bật cú Siêu Nhảy về đích!',
    cover: './images/arcade/cover-sack.jpg',
    tag: 'Siêu vui',
    category: 'Thể thao • Hỏi đáp',
    time: '3–8 phút'
  },
  {
    id: 'dino',
    group: 'thinking',
    title: 'Khủng Long Tập Đọc',
    desc: 'Nghe âm chuẩn/chậm, chọn đúng quả trứng trong rừng tiền sử để ấp nở đàn Khủng Long Con!',
    cover: './images/arcade/cover-dino-read.jpg',
    tag: 'Mới • ★ 5.0',
    category: 'Nghe & Đọc • Ấp trứng',
    time: '5–15 phút'
  },
  {
    id: 'rubik',
    group: 'thinking',
    title: 'Rubik Thử Thách 3D',
    desc: 'Xáo khối Rubik 3×3 3D xoay mượt — dừng ở ô sáng vàng mở thử thách & nhận thưởng x2 Xu!',
    cover: './images/arcade/cover-rubik.jpg',
    tag: 'Mới • 3D',
    category: 'Lập phương 3D • Đa môn',
    time: '3–10 phút'
  },
  {
    id: 'balance',
    group: 'thinking',
    title: 'Cân Thăng Bằng 3D',
    desc: 'Quan sát đòn cân nghiêng trực quan — chọn số vật hoặc biểu thức giúp hai đĩa cân bằng nhau!',
    cover: './images/arcade/cover-jenga.jpg',
    tag: 'Tư duy sâu',
    category: 'Logic • Toán trực quan',
    time: '3–10 phút',
    customBadge: '⚖️ CÂN BẰNG 3D'
  },
  {
    id: 'sequence',
    group: 'thinking',
    title: 'Sắp Xếp Thứ Tự Logic',
    desc: 'Chạm sắp xếp 4 bước theo đúng quy luật: kích thước, thời gian, vòng đời, quy đổi đơn vị!',
    cover: './images/arcade/cover-rubik.jpg',
    tag: 'Tư duy sâu',
    category: 'Logic • Chuỗi quy luật',
    time: '3–10 phút',
    customBadge: '🧩 XẾP THỨ TỰ'
  },
  {
    id: 'wheel',
    group: 'skill',
    title: 'Vòng Quay Tri Thức',
    desc: 'Quay vòng quay 8 ô thưởng may mắn — trả lời đúng nhận ngay xu x2 và quà bí ẩn!',
    cover: './images/arcade/cover-claw.jpg',
    tag: 'Mới • Hào hứng',
    category: 'Vòng quay • Đa dạng 4 chế độ',
    time: '5–12 phút',
    customBadge: '🎡 VÒNG QUAY'
  },
  {
    id: 'balloon',
    group: 'action',
    title: 'Bắn Bóng Bay Tri Thức',
    desc: 'Chạm trực tiếp vào quả bóng bay mang đáp án đúng trước khi bóng bay mất lên mây — có kỹ năng Gió chậm!',
    cover: './images/arcade/cover-duck.jpg',
    tag: 'Mới • Nhanh tay',
    category: 'Hành động • Bắn bóng',
    time: '4–10 phút',
    customBadge: '🎈 BẮN BÓNG'
  },
  {
    id: 'mole',
    group: 'action',
    title: 'Đập Chuột Chũi Siêu Tốc',
    desc: 'Chạm gõ búa đồ chơi vào chú chuột chũi giơ biển đáp án đúng — nối chuỗi Combo nhân 3 Xu!',
    cover: './images/arcade/cover-sack.jpg',
    tag: 'Mới • Combo x3',
    category: 'Phản xạ • Vui nhộn',
    time: '4–10 phút',
    customBadge: '🐹 ĐẬP CHUỘT'
  }
];

function detectDefaultTier(state) {
  const age = Number(state && state.profile && state.profile.age) || 6;
  if (age <= 4) return 'preschool';
  if (age === 5) return 'preprimary';
  if (age <= 7) return 'grade1_2';
  return 'grade3_5';
}

export function renderArcadeHub(container, { onBack, onReward, initialGameId = null } = {}) {
  const state = loadState();
  let tier = detectDefaultTier(state);
  let subject = 'all';
  let groupFilter = 'all';

  let activeGameId = null;

  function markGamePlayed(gid, title) {
    const id = `arcade_${gid}`;
    saveExamSubmission(id, {
      subject: 'arcade',
      title: title || gid,
      score10: 10,
      got: 1,
      total: 1,
      stars: 3
    });
    recordLessonCompletion(id, 3, tier);
  }

  function grantReward(coins, energy = 0, stars = 1) {
    if (coins && typeof coins === 'object') {
      awardBonusRewards(coins);
    } else {
      awardBonusRewards({ coins, energy, stars });
    }
    if (activeGameId) {
      const gMeta = GAMES_CATALOG.find(x => x.id === activeGameId);
      markGamePlayed(activeGameId, gMeta ? gMeta.title : activeGameId);
    }
    if (onReward) onReward();
  }

  async function launchGame(gameId) {
    activeGameId = gameId;
    const gMeta = GAMES_CATALOG.find(x => x.id === gameId);
    if (gameId === 'balance') {
      const lvl = (tier === 'preschool' || tier === 'preprimary') ? 'preschool' : 'primary';
      renderBalanceThinkingGame(container, lvl, {
        onBack: drawHub,
        onReward: () => {
          markGamePlayed('balance', gMeta ? gMeta.title : 'Cân Thăng Bằng 3D');
          if (onReward) onReward();
        }
      });
      return;
    }
    if (gameId === 'sequence') {
      const lvl = (tier === 'preschool' || tier === 'preprimary') ? 'preschool' : 'primary';
      renderSequenceThinkingGame(container, lvl, {
        onBack: drawHub,
        onReward: () => {
          markGamePlayed('sequence', gMeta ? gMeta.title : 'Sắp Xếp Thứ Tự Logic');
          if (onReward) onReward();
        }
      });
      return;
    }

    container.innerHTML = `<div class="en-stage-card en-done-box"><div class="en-done-emoji">🎮⏳</div><h3>Đang nạp đồ họa nhân vật &amp; bộ 18 câu hỏi không trùng lặp...</h3></div>`;
    const allowMultiMode = !['zombie', 'dino', 'balloon', 'mole'].includes(gameId);
    const questions = await getArcadeQuestions({ tier, subject, count: 18, allowMultiMode });
    const opts = { questions, tier, onExit: drawHub, onReward: grantReward };
    if (gameId === 'zombie') runZombieDefenseGame(container, opts);
    else if (gameId === 'mine') runMinesweeperQuizGame(container, opts);
    else if (gameId === 'claw') runClawMachineGame(container, opts);
    else if (gameId === 'duck') runDuckRaceGame(container, opts);
    else if (gameId === 'sack') runSackRaceGame(container, opts);
    else if (gameId === 'treasure') runTreasureHuntRpgGame(container, opts);
    else if (gameId === 'jenga') runJengaTowerGame(container, opts);
    else if (gameId === 'dino') runDinoReadingGame(container, opts);
    else if (gameId === 'rubik') runRubik3DGame(container, opts);
    else if (gameId === 'wheel') runWheelFortuneGame(container, opts);
    else if (gameId === 'balloon') runBalloonPopGame(container, opts);
    else if (gameId === 'mole') runWhackMoleGame(container, opts);
  }

  function drawHub() {
    activeGameId = null;
    const st = loadState();
    const hist = st.examHistory || {};
    const comp = st.completedLessons || {};
    const isGameDone = gid => Boolean(hist[`arcade_${gid}`] || comp[`arcade_${gid}`]);
    const doneGamesCount = GAMES_CATALOG.filter(g => isGameDone(g.id)).length;
    const doneGamesPct = Math.round((doneGamesCount / GAMES_CATALOG.length) * 100);
    const visibleGames = GAMES_CATALOG.filter(g => groupFilter === 'all' || g.group === groupFilter);
    const mapMode = isMapMode();
    const nAction = GAMES_CATALOG.filter(g => g.group === 'action').length;
    const nSkill = GAMES_CATALOG.filter(g => g.group === 'skill').length;
    const nThink = GAMES_CATALOG.filter(g => g.group === 'thinking').length;

    container.innerHTML = `
      <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <button class="btn-icon-back" id="arc-back">← Về trang chủ</button>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          ${renderViewModeToggleBtn('btn-arcade-view-mode')}
          <span class="en-iso-pill">🎮 ${GAMES_CATALOG.length} Game Đồ Họa &amp; Tư Duy • Gom chung 1 nơi</span>
        </div>
      </div>

      <section class="arcade-hero">
        <span class="en-full-badge">🕹️ KHU TRÒ CHƠI TƯƠNG TÁC MATCHA - COCA (${GAMES_CATALOG.length} GAME)</span>
        <h1 style="margin:6px 0 6px; font-weight:900;">Tất cả trò chơi đồ họa &amp; tư duy gom gọn tại đây!</h1>
        <p style="margin:0 0 12px; color:#475569; font-weight:700; font-size:0.9rem;">
          Chọn cấp độ &amp; môn học bên dưới — câu hỏi sẽ tự động cập nhật chuẩn theo chương trình học của bé.
        </p>

        <div class="gd-filter-group">
          <div class="gd-filter-label">1. Nhóm trò chơi:</div>
          <div class="ph-subtabs" style="margin:0;">
            <button class="ph-subtab ${groupFilter === 'all' ? 'active' : ''}" data-grp="all">✨ Tất cả (${GAMES_CATALOG.length})</button>
            <button class="ph-subtab ${groupFilter === 'action' ? 'active' : ''}" data-grp="action">⚔️ Hành động &amp; Phiêu lưu (${nAction})</button>
            <button class="ph-subtab ${groupFilter === 'skill' ? 'active' : ''}" data-grp="skill">🎢 Kỹ năng &amp; Tốc độ (${nSkill})</button>
            <button class="ph-subtab ${groupFilter === 'thinking' ? 'active' : ''}" data-grp="thinking">🧠 Tư duy &amp; Đọc hiểu (${nThink})</button>
          </div>
        </div>

        <div class="gd-filter-group" style="margin-top:10px;">
          <div class="gd-filter-label">2. Cấp độ của bé:</div>
          <div class="ph-subtabs" style="margin:0;">
            <button class="ph-subtab ${tier === 'preschool' ? 'active' : ''}" data-tier="preschool">🧸 Mầm non (3–4t)</button>
            <button class="ph-subtab ${tier === 'preprimary' ? 'active' : ''}" data-tier="preprimary">🦊 Tiền tiểu học (5t)</button>
            <button class="ph-subtab ${tier === 'grade1_2' ? 'active' : ''}" data-tier="grade1_2">🎒 Lớp 1–2 (6–7t)</button>
            <button class="ph-subtab ${tier === 'grade3_5' ? 'active' : ''}" data-tier="grade3_5">🌟 Lớp 3–5 (8–10t)</button>
          </div>
        </div>

        <div class="gd-filter-group" style="margin-top:10px;">
          <div class="gd-filter-label">3. Môn học trong game:</div>
          <div class="en-filter-bar" style="margin:0;">
            <button class="en-filter-pill ${subject === 'all' ? 'active' : ''}" data-sub="all">✨ Tổng hợp</button>
            <button class="en-filter-pill ${subject === 'math' ? 'active' : ''}" data-sub="math">➗ Toán học</button>
            <button class="en-filter-pill ${subject === 'vietnamese' ? 'active' : ''}" data-sub="vietnamese">📖 Tiếng Việt</button>
            <button class="en-filter-pill ${subject === 'english' ? 'active' : ''}" data-sub="english">🇬🇧 Tiếng Anh</button>
            <button class="en-filter-pill ${subject === 'thinking' ? 'active' : ''}" data-sub="thinking">🧠 Tư duy</button>
          </div>
        </div>
      </section>

      <div class="hk1-progress-card" style="margin-bottom:14px;">
        <div class="hk1-progress-top">
          <div class="hk1-progress-title">🏆 Tiến độ chinh phục Trò chơi: <strong>${doneGamesCount}/${GAMES_CATALOG.length} game</strong> (${doneGamesPct}%)</div>
          <span class="hk1-done-badge">${doneGamesCount > 0 ? `✅ Đã chơi ${doneGamesCount} game` : '🎮 Bấm chọn 1 game để bắt đầu!'}</span>
        </div>
        <div class="hk1-progress-bar-track"><div class="hk1-progress-bar-fill" style="width:${doneGamesPct}%"></div></div>
      </div>

      ${mapMode ? `
        <div class="adventure-map arcade-adv-map">
          ${visibleGames.map((g, idx) => {
            const done = isGameDone(g.id);
            const rec = hist[`arcade_${g.id}`];
            const posPattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
            const posCls = posPattern[idx % posPattern.length];
            return `
              <div class="adv-row ${posCls}">
                <button type="button" class="adv-node lesson-card gd-map-node ${done ? 'hk1-exam-done' : ''}" data-gid="${g.id}">
                  <span class="adv-step-num ${done ? 'hk1-done-badge' : ''}">${done ? `✅ Đã chinh phục${rec && rec.attempts ? ` (${rec.attempts} lần)` : ''}` : `Chặng ${idx + 1} • ${g.tag}`}</span>
                  <img src="${g.cover}" alt="${g.title}" class="gd-map-thumb" />
                  <div class="adv-node-info">
                    <div class="adv-node-title">${g.title}</div>
                    <div class="adv-node-sub">${g.category} • ⏱️ ${g.time}</div>
                  </div>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="gd-card-grid">
          ${visibleGames.map(g => {
            const done = isGameDone(g.id);
            const rec = hist[`arcade_${g.id}`];
            return `
            <article class="gd-game-card ${done ? 'hk1-exam-done' : ''}" data-gid="${g.id}">
              <div class="gd-cover-wrap">
                <img src="${g.cover}" alt="${g.title}" class="gd-cover-img" loading="lazy" />
                <span class="gd-cover-tag">${done ? `✅ Đã chơi${rec && rec.attempts ? ` (${rec.attempts} lần)` : ''}` : g.tag}</span>
                ${g.customBadge ? `<span class="gd-cover-center-badge">${g.customBadge}</span>` : ''}
                <span class="gd-cover-time">⏱️ ${g.time}</span>
              </div>
              <div class="gd-card-body">
                <div class="gd-card-cat">${g.category}</div>
                <h3>${g.title}</h3>
                <p>${g.desc}</p>
                <button type="button" class="btn-primary gd-play-btn" data-gid="${g.id}">${done ? '🔄 Chơi lại ngay!' : '🎮 Chơi ngay!'}</button>
              </div>
            </article>
          `;
          }).join('')}
        </div>
      `}
    `;

    container.querySelector('#arc-back').onclick = () => { sound.playClick(); if (onBack) onBack(); };
    const vmBtn = container.querySelector('#btn-arcade-view-mode');
    if (vmBtn) vmBtn.onclick = () => { sound.playClick(); toggleViewMode(); drawHub(); };
    container.querySelectorAll('[data-grp]').forEach(btn => {
      btn.onclick = () => { sound.playClick(); groupFilter = btn.dataset.grp; drawHub(); };
    });
    container.querySelectorAll('[data-tier]').forEach(btn => {
      btn.onclick = () => { sound.playClick(); tier = btn.dataset.tier; drawHub(); };
    });
    container.querySelectorAll('[data-sub]').forEach(btn => {
      btn.onclick = () => { sound.playClick(); subject = btn.dataset.sub; drawHub(); };
    });
    container.querySelectorAll('.gd-game-card, .gd-map-node').forEach(card => {
      card.onclick = () => { sound.playClick(); launchGame(card.dataset.gid); };
    });
  }

  if (initialGameId) launchGame(initialGameId);
  else drawHub();
}
