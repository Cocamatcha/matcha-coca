// Ứng dụng chính Bé Học Vui
import { preschoolData as rawPreschoolData } from './data/preschool.js';
import { cocaWorkbooks, cocaWorkbookMeta } from './data/cocaWorkbooks.js';
import { preprimaryData as rawPreprimaryData } from './data/preprimary.js';
import { primaryData as rawPrimaryData } from './data/primary.js';
import { expandPreschoolDataset, expandPreprimaryDataset, expandPrimaryDataset } from './data/curriculumBankBuilder.js';

const preschoolData = expandPreschoolDataset(rawPreschoolData);
const preprimaryData = expandPreprimaryDataset(rawPreprimaryData);
const primaryData = expandPrimaryDataset(rawPrimaryData);
import { renderLessonEngine } from './games.js';
import { renderClayVisual } from './clayIcons.js';
import { renderParentView } from './parent.js';
import { renderEnglishHub } from './english/englishHub.js';
import { renderExamArena } from './examArena/arenaHub.js';
import { renderGrade2Hk1Hub } from './grade2Hk1Hub.js';
import { setScratchpadVisible } from './scratchpad.js';
import { initChristmasTheme, renderXmasHomeStripHtml, bindXmasHomeStrip, onFestiveModeChange } from './christmasTheme.js';
import { isMapMode, toggleViewMode } from './viewMode.js';
import { initCloudSync, pullFromCloud, pushToCloudNow, switchExtrasNamespace } from './cloudSync.js';
import { initZoomControl } from './zoomControl.js';
import { initSecurityGuard } from './securityGuard.js';
import { renderBalanceThinkingGame, renderSequenceThinkingGame } from './thinkingGames.js';
import { renderArcadeHub } from './arcadeGames.js';
import { mountPreprimaryBookHub } from './preprimaryBooks.js';
import { mountPreprimaryRoadmap21 } from './preprimaryRoadmap21.js';
import { mountKnttSection, renderKnttLessonPlayer } from './knttHub.js';
import {
  generatePreschoolPractice,
  generatePrePrimaryPractice,
  generatePrimaryMathPractice
} from './practiceGen.js';
import { drawCertificateCanvas, downloadCertificatePng } from './certificate.js';
import { sound } from './audio.js';
import { isAuthenticated, getAuthSession, logout, renderLoginGate } from './auth.js';
import {
  loadState,
  recordLessonCompletion,
  addStudySeconds,
  selectPet,
  PET_SPECIES,
  DAILY_QUEST_DEFS,
  getPetStatus,
  feedActivePet,
  claimDailyQuest,
  STICKER_CATALOG,
  getStickerCost,
  buySticker,
  getUnlockedStickers,
  getMasteredIds,
  getProfiles,
  getActiveProfileId,
  switchProfile,
  ensureCustomChildProfile
} from './storage.js';

const mainEl = document.getElementById('main-content');
const headerStarsEl = document.getElementById('header-stars');
const celebrationModal = document.getElementById('celebration-modal');
const timeLimitModal = document.getElementById('time-limit-modal');

let currentView = { name: 'home' };
let selectedPrimaryGrade = 1;
let selectedWorkbookChar = 'all';
let limitNotified = false;
let activeLessonBack = null;
const navStack = [];
let isPoppingHistory = false;

const globalBackBtn = document.getElementById('btn-global-back');
function updateGlobalBackBtn(viewId) {
  if (!globalBackBtn) return;
  globalBackBtn.classList.toggle('hidden', !viewId || viewId === 'home');
}

function trackView(viewId) {
  updateGlobalBackBtn(viewId);
  if (isPoppingHistory) return;
  if (viewId === 'home') {
    navStack.length = 0;
    try { window.history.replaceState({ viewId: 'home' }, '', window.location.pathname); } catch (e) {}
    return;
  }
  const top = navStack[navStack.length - 1];
  if (top !== viewId) {
    navStack.push(viewId);
    try { window.history.pushState({ viewId }, '', `#${viewId}`); } catch (e) {}
  }
}

function openTrackedView(viewId) {
  if (viewId === 'preschool') renderCategoryLevel(preschoolData);
  else if (viewId === 'preprimary') renderCategoryLevel(preprimaryData);
  else if (viewId === 'primary') renderPrimaryLevel();
  else if (viewId === 'hk1') {
    selectedPrimaryGrade = 2;
    trackView('hk1');
    renderGrade2Hk1Hub(mainEl, { onBack: goBackView, onStarsChange: refreshHeader });
  } else if (viewId === 'arena') {
    currentView = { name: 'arena' };
    trackView('arena');
    renderExamArena(mainEl, { onBack: goBackView });
  } else if (viewId === 'english') {
    currentView = { name: 'english' };
    trackView('english');
    renderEnglishHub(mainEl, { onBack: goBackView });
  } else if (viewId === 'arcade') {
    currentView = { name: 'arcade' };
    trackView('arcade');
    renderArcadeHub(mainEl, { onBack: goBackView, onReward: refreshHeader });
  } else if (viewId === 'stickers') {
    renderStickers();
  } else if (viewId === 'parent') {
    currentView = { name: 'parent' };
    trackView('parent');
    renderParentView(mainEl, { onBack: goBackView, onStateChange: refreshHeader });
  } else {
    renderHome();
  }
}

function goBackView() {
  const top = navStack[navStack.length - 1];
  if (top === 'lesson' && typeof activeLessonBack === 'function') {
    navStack.pop();
    const fn = activeLessonBack;
    activeLessonBack = null;
    isPoppingHistory = true;
    fn();
    isPoppingHistory = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  activeLessonBack = null;
  if (navStack.length > 0) navStack.pop();
  const prev = navStack[navStack.length - 1];
  isPoppingHistory = true;
  if (!prev || prev === 'home') renderHome();
  else openTrackedView(prev);
  isPoppingHistory = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

if (globalBackBtn) {
  globalBackBtn.onclick = () => {
    sound.playClick();
    goBackView();
  };
}
window.addEventListener('popstate', () => {
  if (currentView && currentView.name !== 'home') {
    goBackView();
  }
});

const WB_CLAY_SLOTS = [
  'wb-pos-0-0', 'wb-pos-1-0', 'wb-pos-2-0', 'wb-pos-3-0',
  'wb-pos-0-1', 'wb-pos-1-1', 'wb-pos-2-1', 'wb-pos-3-1'
];

function getClayIconForIndex(idx) {
  return `<span class="clay-icon clay-md clay-wb ${WB_CLAY_SLOTS[idx % WB_CLAY_SLOTS.length]}" aria-hidden="true"></span>`;
}

function refreshHeader() {
  const state = loadState();
  const activeId = getActiveProfileId();
  const profiles = getProfiles();
  headerStarsEl.textContent = state.totalStars;

  const switcherBar = document.getElementById('profile-switcher-bar');
  if (switcherBar) {
    switcherBar.innerHTML = profiles.map(p => `
      <button class="prof-chip ${p.id === activeId ? 'active' : ''}" data-prof-id="${p.id}" title="Chuyển sang ${p.name} (${p.age} tuổi)">
        <img src="${p.avatarImg}" alt="${p.name}" class="prof-chip-img" />
        <span>${p.name.replace(/^Bé\s+/i, '').trim()} (${p.age}t)</span>
      </button>
    `).join('') + (profiles.length <= 1 ? `
      <button class="prof-chip" id="btn-switch-or-create-kid" title="Đăng nhập hoặc tạo tài khoản bé mới">
        <span>✨ Tạo / Đổi bé</span>
      </button>
    ` : '');

    switcherBar.querySelectorAll('.prof-chip[data-prof-id]').forEach(btn => {
      btn.onclick = () => {
        const targetId = btn.dataset.profId;
        if (!targetId) return;
        sound.playClick();
        closeMegaMenu();
        const picked = getProfiles().find(p => p.id === targetId);
        if (picked) {
          switchProfile(picked.id);
          if (picked.defaultGrade) selectedPrimaryGrade = picked.defaultGrade;
          refreshHeader();
          renderHome();
        }
      };
    });

    const createBtn = switcherBar.querySelector('#btn-switch-or-create-kid');
    if (createBtn) {
      createBtn.onclick = () => {
        sound.playClick();
        closeMegaMenu();
        logout();
        startAppWithAuth();
      };
    }
  }

  const topImg = document.getElementById('topbar-child-img');
  const topName = document.getElementById('topbar-child-name');
  if (topImg && state.profile) {
    topImg.src = state.profile.avatarImg || (activeId === 'matcha' ? './images/brawl-jessie.png' : './images/brawl-colt.png');
  }
  if (topName && state.profile) {
    topName.textContent = state.profile.name.replace(/^Bé\s+/i, '').trim() || 'Coca';
  }
}

function getLessonTypeLabel(type) {
  const map = {
    'image-choice': '🖼️ Chạm chọn hình',
    'drag-classify': '🧺 Kéo thả phân loại',
    'memory-match': '🃏 Lật thẻ trí nhớ',
    'tracing-canvas': '✍️ Tập tô nét',
    'shadow-match': '🕵️ Thám tử bóng đen',
    'spot-hidden': '🔍 Kính lúp quan sát',
    'maze-grid': '🗺️ Mê cung tương tác',
    'quiz': '📝 Trắc nghiệm & Giải thích'
  };
  return map[type] || '🎮 Bài học tương tác';
}

function renderStarsBadge(lessonId, completedLessons) {
  const rec = completedLessons[lessonId];
  if (!rec) return '<span style="color:#D1D5DB;">☆☆☆</span>';
  return '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars);
}

// Trang chủ: Chọn 3 cấp độ học tập
function renderHome() {
  setScratchpadVisible(false);
  currentView = { name: 'home' };
  trackView('home');
  const state = loadState();
  const completedCount = Object.keys(state.completedLessons).length;
  const unlockedStickers = getUnlockedStickers(state).length;
  const coins = Number(state.coins || 0);
  const pet = getPetStatus(state.profile.petId, state);
  const petProgress = pet.next
    ? Math.min(100, Math.round(((pet.xp - pet.current.minXp) / (pet.next.minXp - pet.current.minXp)) * 100))
    : 100;
  const energy = Number(state.petEnergy || 0);
  const streakDays = (state.streak && state.streak.count) || 0;
  const dq = state.dailyQuests || { questionsToday: 0, lessonsToday: 0, claimed: [] };

  mainEl.innerHTML = `
    ${renderXmasHomeStripHtml(state.profile.name)}
    <div class="bento-hero-grid">
      <section class="bento-welcome">
        <div>
          <span class="bento-kicker">✨ HỌC MÀ CHƠI • CHUẨN GDPT 2018</span>
          <div class="hero-greeting">
            <img src="${state.profile.avatarImg || (state.profile.id === 'matcha' ? './images/brawl-jessie.png' : './images/brawl-colt.png')}" alt="${state.profile.name}" class="hero-brawl-avatar" />
            <div>
              <h1 class="hero-title">Chào ${state.profile.name}! Hôm nay khám phá gì nào?</h1>
              <p class="hero-sub">Chạm thẳng vào bất kỳ thẻ nào bên dưới để vào học ngay nhé!</p>
            </div>
          </div>
        </div>
        <div class="bento-stats-strip">
          <div class="mini-stat">
            <strong>⭐ ${state.totalStars}</strong>
            <span>Ngôi sao</span>
          </div>
          <div class="mini-stat">
            <strong>🪙 ${coins}</strong>
            <span>Xu đổi quà</span>
          </div>
          <div class="mini-stat">
            <strong>🎁 ${unlockedStickers}/${STICKER_CATALOG.length}</strong>
            <span>Sticker</span>
          </div>
        </div>
      </section>

      <section class="bento-pet-island" id="card-pet-island">
        <div class="bento-pet-top">
          <button class="pet-avatar-btn" id="btn-pet-play" title="Chạm để vuốt ve bạn thú cưng!" style="padding:0; overflow:hidden;">
            <span class="clay-icon ${pet.species.claySheet || 'clay-pets'} ${pet.current.clayPos || 'obj-0-0'}" style="width:68px; height:68px; display:block; border-radius:20px; box-shadow:none;"></span>
          </button>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="pet-badge">${pet.species.name} • Cấp ${pet.stageIndex + 1}/8</span>
              <span class="pet-streak-pill">🔥 ${streakDays} ngày</span>
              <span class="pet-energy-pill">${pet.species.foodIcon} ${energy} ⚡</span>
            </div>
            <p class="pet-quote" id="pet-quote">"${pet.current.quote}"</p>
          </div>
        </div>
        <div>
          <div class="pet-xp-row" style="margin-bottom:10px;">
            <div class="pet-xp-bar" style="flex:1;"><div class="pet-xp-fill" style="width:${petProgress}%"></div></div>
            <span class="pet-xp-text">${pet.next ? `${pet.xp}/${pet.next.minXp} XP → ${pet.next.stageName}` : `🏆 MAX Cấp 8/8 (${pet.xp} XP)`}</span>
          </div>
          <div class="pet-action-row">
            <button class="btn-primary pet-action-btn" id="btn-feed-pet-home">
              ${pet.species.foodIcon} Cho ăn (-${pet.species.feedCost}⚡)
            </button>
            <button class="btn-secondary pet-action-btn" id="btn-open-cert">
              🐾 Vườn thú (${PET_SPECIES.length}) &amp; Sticker
            </button>
          </div>
        </div>
        <div class="daily-quest-strip">
          <div class="dq-title">🎯 Nhiệm vụ hôm nay (Học để tích năng lượng ⚡ nuôi thú):</div>
          <div class="dq-grid">
            ${DAILY_QUEST_DEFS.map(q => {
              const cur = Math.min(q.target, Number(dq[q.metric] || 0));
              const done = cur >= q.target;
              const claimed = (dq.claimed || []).includes(q.id);
              return `
                <div class="dq-item ${claimed ? 'claimed' : done ? 'ready' : ''}">
                  <span class="dq-info">${q.icon} ${q.title} <strong>(${cur}/${q.target})</strong></span>
                  ${claimed
                    ? `<span class="dq-done-tag">✅ Đã nhận +${q.reward}⚡</span>`
                    : done
                      ? `<button type="button" class="dq-claim-btn" data-qid="${q.id}">🎁 Nhận +${q.reward}⚡</button>`
                      : `<span class="dq-reward-tag">+${q.reward}⚡</span>`}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    </div>

    <div class="bento-spotlight-grid">
      <section class="spotlight-card en-spot" id="card-open-en-hub" role="button" tabindex="0">
        <div class="spot-head-row">
          <span class="clay-icon clay-main clay-pos-0-1" aria-hidden="true"></span>
          <div>
            <span class="spot-pill">🇬🇧 MODULE ĐỘC LẬP • 7 CẤP ĐỘ</span>
            <h3 style="margin-top:6px;">Lộ trình Tiếng Anh liên cấp (Mầm non → Lớp 5)</h3>
          </div>
        </div>
        <p>4 cấp khung mở rộng &amp; <strong>Alice English Lớp 3</strong> (11 bài, 12 game, 8 luyện tập, kiểm tra 20 câu, 8 Story time &amp; Shadowing).</p>
        <button class="spot-cta" id="btn-open-en-hub">Mở Tiếng Anh liên cấp →</button>
      </section>

      <section class="spotlight-card arena-spot" id="card-open-arena" role="button" tabindex="0">
        <div class="spot-head-row">
          <span class="clay-icon clay-main clay-pos-1-1" aria-hidden="true"></span>
          <div>
            <span class="spot-pill">🏆 MÔ PHỎNG KỲ THI • THANG ĐIỂM 10</span>
            <h3 style="margin-top:6px;">Phòng Luyện Thi &amp; Lịch Thi (Violympic • Trạng Nguyên • IOE)</h3>
          </div>
        </div>
        <p>Đếm giờ 20 phút, bảng chọn nhanh câu, chấm thang 10, tự động lưu <strong>Kho câu sai</strong> &amp; thẻ <strong>Lịch thi đếm ngược</strong>.</p>
        <button class="spot-cta" id="btn-open-arena">Vào Phòng luyện thi →</button>
      </section>
    </div>

    <section class="spotlight-card" id="card-open-arcade" role="button" tabindex="0" style="margin-bottom:20px; background:linear-gradient(135deg,#FFF7ED,#FEF3C7 55%,#FCE7F3); border:2px solid #FDBA74;">
      <div class="spot-head-row">
        <span class="clay-icon clay-tabs clay-pos-1-0" style="width:62px; height:62px;" aria-hidden="true"></span>
        <div>
          <span class="spot-pill" style="background:#EA580C; color:#FFFFFF;">🎮 KHU TRÒ CHƠI HỢP NHẤT • 14 GAME ĐỒ HỌA 2D/3D</span>
          <h3 style="margin-top:6px;">Zombie • Dò Mìn • Gắp Quà • Đua Vịt • Vòng Quay • Bắn Bóng • Đập Chuột • Kho Báu • Rubik 3D</h3>
        </div>
      </div>
      <p>Gom trọn <strong>14 trò chơi đồ họa &amp; tư duy</strong> vào 1 mục duy nhất (có câu hỏi tự động theo từng cấp <strong>Mầm non → Lớp 5</strong>) — tích <strong>🪙 Xu đổi Sticker &amp; ⚡ Nuôi thú</strong>!</p>
      <button class="spot-cta" id="btn-open-arcade">Mở Khu 14 Trò Chơi →</button>
    </section>

    <h2 class="section-heading">🎯 Chọn độ tuổi của bé</h2>
    <div class="level-grid">
      <button class="level-card" data-level="preschool" style="background:${preschoolData.bgGradient}; --card-accent:${preschoolData.themeColor}">
        <div class="level-card-top">
          <span class="clay-icon clay-lg clay-main clay-pos-0-0 level-mascot" aria-hidden="true"></span>
          <span class="level-age-badge">${preschoolData.ageRange}</span>
        </div>
        <div class="level-title">${preschoolData.title}</div>
        <div class="level-sub">${preschoolData.subtitle}</div>
        <div class="level-tags">
          <span class="tag-chip">🧠 Phát triển tư duy</span>
          <span class="tag-chip">🎨 Màu sắc & Hình khối</span>
          <span class="tag-chip">🔊 Có giọng đọc</span>
        </div>
        <div class="level-cta"><span>Bắt đầu chơi & học</span><span>→</span></div>
      </button>

      <button class="level-card" data-level="preprimary" style="background:${preprimaryData.bgGradient}; --card-accent:${preprimaryData.themeColor}">
        <div class="level-card-top">
          <span class="clay-icon clay-lg clay-main clay-pos-1-0 level-mascot" aria-hidden="true"></span>
          <span class="level-age-badge">${preprimaryData.ageRange}</span>
        </div>
        <div class="level-title">${preprimaryData.title}</div>
        <div class="level-sub">${preprimaryData.subtitle}</div>
        <div class="level-tags">
          <span class="tag-chip">✍️ Tập tô chữ & số</span>
          <span class="tag-chip">➕ Toán phạm vi 10</span>
          <span class="tag-chip">🇬🇧 Tiếng Anh vui</span>
        </div>
        <div class="level-cta"><span>Chuẩn bị vào Lớp 1</span><span>→</span></div>
      </button>

      <button class="level-card" data-level="primary" style="background:${primaryData.bgGradient}; --card-accent:${primaryData.themeColor}">
        <div class="level-card-top">
          <span class="clay-icon clay-lg clay-main clay-pos-2-0 level-mascot" aria-hidden="true"></span>
          <span class="level-age-badge">${primaryData.ageRange}</span>
        </div>
        <div class="level-title">${primaryData.title}</div>
        <div class="level-sub">${primaryData.subtitle}</div>
        <div class="level-tags">
          <span class="tag-chip">🧮 Toán Lớp 1–5</span>
          <span class="tag-chip">📚 Tiếng Việt</span>
          <span class="tag-chip">🔬 Khoa học & Tiếng Anh</span>
        </div>
        <div class="level-cta"><span>Chọn lớp học ngay</span><span>→</span></div>
      </button>
    </div>
  `;

  bindXmasHomeStrip(mainEl);

  const petBtn = mainEl.querySelector('#btn-pet-play');
  if (petBtn) {
    petBtn.onclick = e => {
      e.stopPropagation();
      sound.playCorrect();
      petBtn.classList.add('pet-bounce');
      const quotes = [
        'Hihi, bé vuốt ve thích quá! Cùng học thêm 1 bài nhé!',
        'Yêu bé quá đi! Tớ đang lớn nhanh từng ngày nè!',
        'Cố lên siêu sao nhí ơi! ⭐'
      ];
      const qEl = mainEl.querySelector('#pet-quote');
      if (qEl) qEl.textContent = `"${quotes[Math.floor(Math.random() * quotes.length)]}"`;
      setTimeout(() => petBtn.classList.remove('pet-bounce'), 500);
    };
  }
  const feedHomeBtn = mainEl.querySelector('#btn-feed-pet-home');
  if (feedHomeBtn) {
    feedHomeBtn.onclick = e => {
      e.stopPropagation();
      const res = feedActivePet(state.profile.petId);
      if (res.ok) {
        if (res.leveledUp) sound.playVictory();
        else sound.playCorrect();
        renderHome();
        const qEl = mainEl.querySelector('#pet-quote');
        if (qEl) qEl.textContent = `"${res.message}"`;
      } else {
        sound.playWrong();
        const qEl = mainEl.querySelector('#pet-quote');
        if (qEl) qEl.textContent = `"${res.message}"`;
      }
    };
  }
  mainEl.querySelectorAll('.dq-claim-btn').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const r = claimDailyQuest(btn.dataset.qid);
      if (r.ok) {
        sound.playVictory();
        renderHome();
      }
    };
  });
  const petCard = mainEl.querySelector('#card-pet-island');
  if (petCard) {
    petCard.onclick = e => {
      if (e.target.closest('button')) return;
      sound.playClick();
      renderStickers();
    };
  }
  const openEn = () => { sound.playClick(); openTrackedView('english'); };
  const openArena = () => { sound.playClick(); openTrackedView('arena'); };
  const openArcade = () => { sound.playClick(); openTrackedView('arcade'); };
  const enCard = mainEl.querySelector('#card-open-en-hub');
  if (enCard) enCard.onclick = openEn;
  const arenaCard = mainEl.querySelector('#card-open-arena');
  if (arenaCard) arenaCard.onclick = openArena;
  const arcadeCard = mainEl.querySelector('#card-open-arcade');
  if (arcadeCard) arcadeCard.onclick = openArcade;

  mainEl.querySelectorAll('.level-card').forEach(card => {
    card.onclick = () => {
      sound.playClick();
      const level = card.dataset.level;
      if (level === 'preschool') renderCategoryLevel(preschoolData);
      else if (level === 'preprimary') renderCategoryLevel(preprimaryData);
      else renderPrimaryLevel();
    };
  });
}

// Bản đồ bài học Mầm non & Tiền tiểu học
function renderCategoryLevel(levelData) {
  currentView = { name: 'level', levelData };
  trackView(levelData.id);
  const useAdventureMap = isMapMode();
  const state = loadState();

  // Trộn thêm bài học tư duy mầm non do người dùng tự thêm vào nhóm "Phát triển tư duy"
  const categories = levelData.categories.map(cat => {
    if (levelData.id === 'preschool' && cat.id === 'mn-thinking' && state.customPreschoolLessons.length > 0) {
      return {
        ...cat,
        lessons: [...cat.lessons, ...state.customPreschoolLessons]
      };
    }
    return cat;
  });

  const filteredWorkbooks = selectedWorkbookChar === 'all'
    ? cocaWorkbooks
    : cocaWorkbooks.filter(w => w.character === selectedWorkbookChar);

  const wbStatusFilter = window.__mcWbFilter || 'all';
  const totalWbCount = cocaWorkbooks.length;
  const doneWbCount = cocaWorkbooks.filter(w => {
    const tq = w.totalItems || 40;
    return Boolean(state.completedLessons[w.id]) || getMasteredIds(w.id).size >= tq;
  }).length;
  const wbPct = totalWbCount ? Math.round((doneWbCount / totalWbCount) * 100) : 0;
  const visibleWorkbooks = filteredWorkbooks.filter(w => {
    const tq = w.totalItems || 40;
    const done = Boolean(state.completedLessons[w.id]) || getMasteredIds(w.id).size >= tq;
    if (wbStatusFilter === 'done') return done;
    if (wbStatusFilter === 'todo') return !done;
    return true;
  });

  const workbookSectionHtml = levelData.id === 'preschool' ? `
    <section class="category-block workbook-hub">
      <div class="category-head">
        <div class="category-title-wrap">
          <div class="category-icon" style="background:linear-gradient(135deg,#FF7A59,#FFB300)">🎓</div>
          <div>
            <h2 class="category-title">Bộ 20 Tập Tư Duy Mầm Non (Học Viện Hạt Dẻ & BrainBoo)</h2>
            <p class="category-desc">Trọn bộ 20 tập × 40 câu không lặp (800 thử thách) • Tự động lưu lịch sử & học tiếp từ câu chưa thuộc</p>
          </div>
        </div>
        <span class="custom-badge">🌟 ${doneWbCount}/${totalWbCount} tập đã xong</span>
      </div>

      <div class="hk1-progress-card" style="margin-bottom:12px;">
        <div class="hk1-progress-top">
          <div class="hk1-progress-title">📊 Tiến độ Bộ 20 Tập Tư Duy: <strong>${doneWbCount}/${totalWbCount} tập</strong> (${wbPct}%)</div>
          <div class="hk1-filter-pills">
            <button type="button" class="hk1-filter-pill ${wbStatusFilter === 'all' ? 'active' : ''}" data-wbf="all">Tất cả (${totalWbCount})</button>
            <button type="button" class="hk1-filter-pill ${wbStatusFilter === 'todo' ? 'active' : ''}" data-wbf="todo">⏳ Chưa xong (${totalWbCount - doneWbCount})</button>
            <button type="button" class="hk1-filter-pill ${wbStatusFilter === 'done' ? 'active' : ''}" data-wbf="done">✅ Đã xong (${doneWbCount})</button>
          </div>
        </div>
        <div class="hk1-progress-bar-track"><div class="hk1-progress-bar-fill" style="width:${wbPct}%"></div></div>
      </div>

      <div class="char-filter-bar" style="justify-content:space-between; align-items:center;">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${cocaWorkbookMeta.characters.map(ch => `
            <button class="char-filter-btn ${selectedWorkbookChar === ch.id ? 'active' : ''}" data-char="${ch.id}">
              ${ch.img ? `<img src="${ch.img}" alt="${ch.label}" class="mentor-mini-img" />` : `<span>${ch.icon}</span>`}
              <span>${ch.label}</span>
            </button>
          `).join('')}
        </div>
        <button class="btn-secondary" id="btn-toggle-map-view" style="padding:7px 14px; font-size:0.86rem;">
          ${useAdventureMap ? '📋 Xem dạng lưới' : '🗺️ Bản đồ khám phá'}
        </button>
      </div>

      ${visibleWorkbooks.length === 0 ? `
        <div class="hk1-empty-filter">${wbStatusFilter === 'done' ? '📝 Bé chưa hoàn thành tập nào trong nhóm này.' : '🏆 Tuyệt vời! Bé đã chinh phục hết các tập trong nhóm này!'}</div>
      ` : useAdventureMap ? `
        <div class="adventure-map">
          ${visibleWorkbooks.map((wb, idx) => {
            const totalQ = wb.totalItems || 40;
            const masteredQ = getMasteredIds(wb.id).size;
            const isDone = Boolean(state.completedLessons[wb.id]) || masteredQ >= totalQ;
            const firstUndoneIdx = visibleWorkbooks.findIndex(w => {
              const tq = w.totalItems || 40;
              return !state.completedLessons[w.id] && getMasteredIds(w.id).size < tq;
            });
            const isNext = idx === firstUndoneIdx;
            const posPattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
            const posCls = posPattern[idx % posPattern.length];
            const pct = Math.min(100, Math.round((masteredQ / totalQ) * 100));
            return `
              <div class="adv-row ${posCls}">
                <button class="adv-node workbook-card ${isDone ? 'done hk1-exam-done' : ''} ${isNext ? 'next-up' : ''}" data-wb="${wb.id}">
                  <span class="adv-step-num ${isDone ? 'hk1-done-badge' : ''}">${isDone ? '✅ Đã chinh phục' : masteredQ > 0 ? `▶ Học tiếp (${masteredQ}/${totalQ})` : isNext ? '👉 Chặng tiếp theo' : `Chặng ${wb.workbookNumber}`}</span>
                  ${getClayIconForIndex(wb.workbookNumber - 1)}
                  <div class="adv-node-info">
                    <div class="adv-node-title">${wb.title}</div>
                    <div class="adv-node-sub">${wb.character} • ${getLessonTypeLabel(wb.type)}</div>
                    <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
                      <div style="flex:1; height:7px; background:#E5E7EB; border-radius:99px; overflow:hidden;">
                        <div style="width:${pct}%; height:100%; background:linear-gradient(90deg,#10B981,#34D399); border-radius:99px;"></div>
                      </div>
                      <span style="font-size:0.78rem; font-weight:800; color:#047857;">${masteredQ}/${totalQ}</span>
                    </div>
                    <div class="adv-node-stars">${renderStarsBadge(wb.id, state.completedLessons)}</div>
                  </div>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="lesson-list workbook-grid">
          ${visibleWorkbooks.map(wb => {
            const totalQ = wb.totalItems || 40;
            const masteredQ = getMasteredIds(wb.id).size;
            const isDone = Boolean(state.completedLessons[wb.id]) || masteredQ >= totalQ;
            return `
              <button class="lesson-card workbook-card ${isDone ? 'done hk1-exam-done' : ''}" data-wb="${wb.id}">
                <div class="lesson-card-head">
                  ${getClayIconForIndex(wb.workbookNumber - 1)}
                  ${isDone ? `<span class="hk1-done-badge">✅ Đã xong</span>` : `<span class="lesson-stars">${renderStarsBadge(wb.id, state.completedLessons)}</span>`}
                </div>
                <div class="wb-char-row">
                  <span class="wb-char-pill">${wb.character}</span>
                  <span class="wb-hot-pill" style="background:#ECFDF5; color:#047857;">📊 Đã thuộc ${masteredQ}/${totalQ}</span>
                </div>
                <div class="lesson-name">${wb.title}</div>
                <div class="lesson-type-tag">${getLessonTypeLabel(wb.type)}</div>
              </button>
            `;
          }).join('')}
        </div>
      `}
    </section>
  ` : '';

  mainEl.innerHTML = `
    <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <button class="btn-icon-back" id="btn-home">← Chọn lại độ tuổi</button>
      <button class="btn-secondary" id="btn-level-view-mode" style="padding:7px 14px; font-size:0.86rem;">
        ${useAdventureMap ? '📋 Chuyển sang Dạng Lưới' : '🗺️ Chuyển sang Bản đồ khám phá'}
      </button>
    </div>

    <div class="level-banner" style="background:${levelData.bgGradient}; justify-content:space-between; flex-wrap:wrap;">
      <div style="display:flex; align-items:center; gap:16px;">
        <span class="clay-icon clay-lg clay-main ${levelData.id === 'preschool' ? 'clay-pos-0-0' : 'clay-pos-1-0'} level-mascot" aria-hidden="true"></span>
        <div>
          <h1 style="font-size:1.7rem; font-weight:900;">${levelData.title} (${levelData.ageRange})</h1>
          <p style="color:#4B5563; font-weight:700;">${levelData.subtitle}</p>
        </div>
      </div>
      <button class="btn-primary en-touch-btn" id="btn-gen-cat-practice">⚡ Luyện tập vô hạn (10 câu mới)</button>
    </div>

    <div class="thinking-lab-bar">
      <div class="tlb-info">
        <strong>🧠 Phòng Luyện Tư Duy Sâu (Thưởng +15 🪙 Xu &amp; +5 ⚡)</strong>
        <small>Thử thách logic đòi hỏi bé quan sát, so sánh và suy luận nhiều bước</small>
      </div>
      <div class="tlb-actions">
        <button class="btn-primary" id="btn-play-balance" style="padding:9px 14px; font-size:0.86rem;">⚖️ Cân Thăng Bằng 3D</button>
        <button class="btn-secondary" id="btn-play-sequence" style="padding:9px 14px; font-size:0.86rem;">🧩 Sắp Xếp Thứ Tự Logic</button>
      </div>
    </div>

    ${workbookSectionHtml}
    ${levelData.id === 'preprimary' ? '<div id="preprimary-books-host"></div><div id="preprimary-roadmap-host"></div>' : ''}

    ${categories.map(cat => {
      const catTotal = cat.lessons.length;
      const catDone = cat.lessons.filter(l => {
        const tq = l.totalItems || (l.questions || l.items || l.pairs || []).length;
        return Boolean(state.completedLessons[l.id]) || (tq > 0 && getMasteredIds(l.id).size >= tq);
      }).length;
      const catPct = catTotal ? Math.round((catDone / catTotal) * 100) : 0;
      return `
    <section class="category-block">
        <div class="category-head">
          <div class="category-title-wrap">
            <div class="category-icon" style="background:${cat.color}; padding:4px;">${renderClayVisual(cat.icon, 'sm')}</div>
            <div>
              <h2 class="category-title">${cat.title}</h2>
              <p class="category-desc">${cat.description}</p>
            </div>
          </div>
          <span class="custom-badge">${cat.badge ? `✨ ${cat.badge} • ` : ''}📊 ${catDone}/${catTotal} bài (${catPct}%)</span>
        </div>
        <div class="hk1-progress-bar-track" style="margin:0 0 14px;"><div class="hk1-progress-bar-fill" style="width:${catPct}%"></div></div>

        ${useAdventureMap ? `
          <div class="adventure-map">
            ${cat.lessons.map((lesson, idx) => {
              const totalQ = lesson.totalItems || (lesson.questions || lesson.items || lesson.pairs || []).length;
              const masteredQ = totalQ > 0 ? getMasteredIds(lesson.id).size : 0;
              const isDone = Boolean(state.completedLessons[lesson.id]) || (totalQ > 0 && masteredQ >= totalQ);
              const posPattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
              const posCls = posPattern[idx % posPattern.length];
              return `
                <div class="adv-row ${posCls}">
                  <button class="adv-node lesson-card ${isDone ? 'done hk1-exam-done' : ''}" data-cat="${cat.id}" data-lesson="${lesson.id}">
                    <span class="adv-step-num ${isDone ? 'hk1-done-badge' : ''}">${isDone ? '✅ Đã chinh phục' : `Bài ${idx + 1}`}</span>
                    <span class="lesson-icon">${renderClayVisual(lesson.icon, 'sm')}</span>
                    <div class="adv-node-info">
                      <div class="adv-node-title">${lesson.title}</div>
                      <div class="adv-node-sub">${getLessonTypeLabel(lesson.type)}${totalQ > 0 ? ` • Đã thuộc ${masteredQ}/${totalQ}` : ''}</div>
                    </div>
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="lesson-list">
            ${cat.lessons.map(lesson => {
              const totalQ = lesson.totalItems || (lesson.questions || lesson.items || lesson.pairs || []).length;
              const masteredQ = totalQ > 0 ? getMasteredIds(lesson.id).size : 0;
              const isDone = Boolean(state.completedLessons[lesson.id]) || (totalQ > 0 && masteredQ >= totalQ);
              return `
                <button class="lesson-card ${isDone ? 'done hk1-exam-done' : ''}" data-cat="${cat.id}" data-lesson="${lesson.id}">
                  <div class="lesson-card-head">
                    <span class="lesson-icon">${renderClayVisual(lesson.icon, 'sm')}</span>
                    ${isDone ? `<span class="hk1-done-badge">✅ Đã xong</span>` : `<span class="lesson-stars">${renderStarsBadge(lesson.id, state.completedLessons)}</span>`}
                  </div>
                  <div class="lesson-name">${lesson.title}</div>
                  <div class="lesson-type-tag">${getLessonTypeLabel(lesson.type)}${totalQ > 0 ? ` • Đã thuộc ${masteredQ}/${totalQ}` : ''}</div>
                </button>
              `;
            }).join('')}
          </div>
        `}
      </section>
    `;
    }).join('')}
  `;

  mainEl.querySelector('#btn-home').onclick = () => { sound.playClick(); renderHome(); };
  mainEl.querySelectorAll('[data-wbf]').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      window.__mcWbFilter = btn.dataset.wbf;
      renderCategoryLevel(levelData);
    };
  });
  const levelViewBtn = mainEl.querySelector('#btn-level-view-mode');
  if (levelViewBtn) {
    levelViewBtn.onclick = () => {
      sound.playClick();
      toggleViewMode();
      renderCategoryLevel(levelData);
    };
  }
  const balBtn = mainEl.querySelector('#btn-play-balance');
  if (balBtn) balBtn.onclick = () => {
    sound.playClick();
    renderBalanceThinkingGame(mainEl, levelData.id, { onBack: () => renderCategoryLevel(levelData), onReward: refreshHeader });
  };
  const seqBtn = mainEl.querySelector('#btn-play-sequence');
  if (seqBtn) seqBtn.onclick = () => {
    sound.playClick();
    renderSequenceThinkingGame(mainEl, levelData.id, { onBack: () => renderCategoryLevel(levelData), onReward: refreshHeader });
  };
  const ppBookHost = mainEl.querySelector('#preprimary-books-host');
  if (ppBookHost) {
    mountPreprimaryBookHub(ppBookHost, {
      onOpenLesson: lesson => openLesson(lesson, 'preprimary', () => renderCategoryLevel(levelData))
    });
  }
  const ppRoadmapHost = mainEl.querySelector('#preprimary-roadmap-host');
  if (ppRoadmapHost) {
    mountPreprimaryRoadmap21(ppRoadmapHost, {
      onOpenLesson: lesson => openLesson(lesson, 'preprimary', () => renderCategoryLevel(levelData))
    });
  }
  const genCatBtn = mainEl.querySelector('#btn-gen-cat-practice');
  if (genCatBtn) {
    genCatBtn.onclick = () => {
      sound.playClick();
      const lesson = levelData.id === 'preschool'
        ? generatePreschoolPractice()
        : generatePrePrimaryPractice();
      openLesson(lesson, levelData.id, () => renderCategoryLevel(levelData));
    };
  }
  mainEl.querySelectorAll('.char-filter-btn').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      selectedWorkbookChar = btn.dataset.char;
      renderCategoryLevel(levelData);
    };
  });
  const toggleMapBtn = mainEl.querySelector('#btn-toggle-map-view');
  if (toggleMapBtn) {
    toggleMapBtn.onclick = () => {
      sound.playClick();
      toggleViewMode();
      renderCategoryLevel(levelData);
    };
  }
  mainEl.querySelectorAll('.workbook-card').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      const wb = cocaWorkbooks.find(w => w.id === btn.dataset.wb);
      if (wb) openLesson(wb, 'preschool', () => renderCategoryLevel(levelData));
    };
  });
  mainEl.querySelectorAll('.lesson-card:not(.workbook-card):not(.pp21-card-trigger)').forEach(btn => {
    btn.onclick = () => {
      const cat = categories.find(c => c.id === btn.dataset.cat);
      const lesson = cat && cat.lessons.find(l => l.id === btn.dataset.lesson);
      if (!lesson) return;
      sound.playClick();
      openLesson(lesson, levelData.id, () => renderCategoryLevel(levelData));
    };
  });
}

// Bản đồ bài học Tiểu học (Lớp 1 - Lớp 5)
function renderPrimaryLevel() {
  currentView = { name: 'primary' };
  trackView('primary');
  const useAdventureMap = isMapMode();
  const state = loadState();
  const gradeObj = primaryData.grades.find(g => g.grade === selectedPrimaryGrade) || primaryData.grades[0];

  mainEl.innerHTML = `
    <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <button class="btn-icon-back" id="btn-home">← Chọn lại độ tuổi</button>
      <button class="btn-secondary" id="btn-primary-view-mode" style="padding:7px 14px; font-size:0.86rem;">
        ${useAdventureMap ? '📋 Chuyển sang Dạng Lưới' : '🗺️ Chuyển sang Bản đồ khám phá'}
      </button>
    </div>

    <div class="level-banner" style="background:${primaryData.bgGradient}">
      <span class="clay-icon clay-lg clay-main clay-pos-2-0 level-mascot" aria-hidden="true"></span>
      <div>
        <h1 style="font-size:1.7rem; font-weight:900;">${primaryData.title} (${primaryData.ageRange})</h1>
        <p style="color:#4B5563; font-weight:700;">${primaryData.subtitle} • Bám sát chương trình GDPT 2018</p>
      </div>
    </div>

    <div class="grade-tabs">
      ${primaryData.grades.map(g => `
        <button class="grade-tab ${g.grade === selectedPrimaryGrade ? 'active' : ''}" data-grade="${g.grade}">
          <span class="grade-tab-clay">${renderClayVisual(g.icon, 'xs')}</span>
          <span>${g.title}</span>
        </button>
      `).join('')}
    </div>

    ${selectedPrimaryGrade === 2 ? `
      <section class="hk1-promo-card" id="card-open-g2-hk1" role="button" tabindex="0" style="cursor:pointer;">
        <div style="display:flex; align-items:center; gap:14px; flex:1; min-width:240px;">
          <span class="clay-icon clay-md clay-extra clay-pos-1-1" aria-hidden="true"></span>
          <div>
            <div class="hk1-promo-badge">🔥 LỊCH THI HK1 LỚP 2: TIẾNG ANH 28/12 • TOÁN &amp; TIẾNG VIỆT 06/01/2027</div>
            <h3>Trung tâm Ôn thi HK1 Lớp 2 (Toán • Tiếng Việt • Tiếng Anh)</h3>
            <p>55 Đề Toán chuẩn phiếu thi giấy + 30 câu Bù lỗ hổng • 29 Đề Tiếng Việt • Đề cương Tiếng Anh Full Part A–B–C!</p>
          </div>
        </div>
        <button class="btn-primary en-touch-btn" id="btn-open-g2-hk1">Vào Ôn thi HK1 ngay →</button>
      </section>
    ` : ''}

    ${selectedPrimaryGrade === 1 || selectedPrimaryGrade === 2 ? '<div id="kntt-primary-host"></div>' : ''}

    <div class="thinking-lab-bar" style="margin-bottom:16px;">
      <div class="tlb-info">
        <strong>🧠 Phòng Luyện Tư Duy Toán Học (Thưởng +15 🪙 Xu &amp; +5 ⚡)</strong>
        <small>Cân bằng biểu thức &amp; Sắp xếp logic tăng dần giúp bé tư duy nhanh hơn</small>
      </div>
      <div class="tlb-actions">
        <button class="btn-primary" id="btn-pri-balance" style="padding:9px 14px; font-size:0.86rem;">⚖️ Cân Thăng Bằng 3D</button>
        <button class="btn-secondary" id="btn-pri-sequence" style="padding:9px 14px; font-size:0.86rem;">🧩 Sắp Xếp Logic</button>
      </div>
    </div>

    <section class="category-block">
      <div class="category-head">
        <div class="category-title-wrap">
          <div class="category-icon" style="background:${gradeObj.color}; padding:4px;">${renderClayVisual(gradeObj.icon, 'sm')}</div>
          <div>
            <h2 class="category-title">Chương trình ${gradeObj.title}</h2>
            <p class="category-desc">Chọn môn học để luyện tập cùng lời giải chi tiết</p>
          </div>
        </div>
        <button class="btn-primary en-touch-btn" id="btn-gen-primary-math">⚡ Luyện Toán ${gradeObj.title} vô hạn (10 câu)</button>
      </div>

      ${(() => {
        const priFilter = window.__mcPriFilter || 'all';
        const totalG = gradeObj.lessons.length;
        const doneG = gradeObj.lessons.filter(l => {
          const tq = (l.questions || []).length;
          return Boolean(state.completedLessons[l.id]) || (tq > 0 && getMasteredIds(l.id).size >= tq);
        }).length;
        const pctG = totalG ? Math.round((doneG / totalG) * 100) : 0;
        const visG = gradeObj.lessons.filter(l => {
          const tq = (l.questions || []).length;
          const d = Boolean(state.completedLessons[l.id]) || (tq > 0 && getMasteredIds(l.id).size >= tq);
          if (priFilter === 'done') return d;
          if (priFilter === 'todo') return !d;
          return true;
        });
        return `
          <div class="hk1-progress-card" style="margin-bottom:14px;">
            <div class="hk1-progress-top">
              <div class="hk1-progress-title">📊 Tiến độ ${gradeObj.title}: <strong>${doneG}/${totalG} bài học</strong> (${pctG}%)</div>
              <div class="hk1-filter-pills">
                <button type="button" class="hk1-filter-pill ${priFilter === 'all' ? 'active' : ''}" data-prif="all">Tất cả (${totalG})</button>
                <button type="button" class="hk1-filter-pill ${priFilter === 'todo' ? 'active' : ''}" data-prif="todo">⏳ Chưa xong (${totalG - doneG})</button>
                <button type="button" class="hk1-filter-pill ${priFilter === 'done' ? 'active' : ''}" data-prif="done">✅ Đã xong (${doneG})</button>
              </div>
            </div>
            <div class="hk1-progress-bar-track"><div class="hk1-progress-bar-fill" style="width:${pctG}%"></div></div>
          </div>
          ${visG.length === 0 ? `
            <div class="hk1-empty-filter">${priFilter === 'done' ? '📝 Bé chưa hoàn thành bài nào ở lớp này.' : '🏆 Xuất sắc! Bé đã hoàn thành toàn bộ bài học lớp này!'}</div>
          ` : useAdventureMap ? `
            <div class="adventure-map">
              ${visG.map((lesson, idx) => {
                const totalQ = (lesson.questions || []).length;
                const masteredQ = getMasteredIds(lesson.id).size;
                const isDone = Boolean(state.completedLessons[lesson.id]) || (totalQ > 0 && masteredQ >= totalQ);
                const posPattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
                const posCls = posPattern[idx % posPattern.length];
                return `
                  <div class="adv-row ${posCls}">
                    <button class="adv-node lesson-card ${isDone ? 'done hk1-exam-done' : ''}" data-lesson="${lesson.id}">
                      <span class="adv-step-num ${isDone ? 'hk1-done-badge' : ''}">${isDone ? '✅ Đã xong' : `Chặng ${idx + 1}`}</span>
                      <span class="lesson-icon">${renderClayVisual(lesson.icon, 'sm')}</span>
                      <div class="adv-node-info">
                        <div class="adv-node-title">${lesson.title}</div>
                        <div class="adv-node-sub">${lesson.subject} • Đã thuộc ${masteredQ}/${totalQ} câu</div>
                      </div>
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="lesson-list">
              ${visG.map(lesson => {
                const totalQ = (lesson.questions || []).length;
                const masteredQ = getMasteredIds(lesson.id).size;
                const isDone = Boolean(state.completedLessons[lesson.id]) || (totalQ > 0 && masteredQ >= totalQ);
                return `
                  <button class="lesson-card ${isDone ? 'done hk1-exam-done' : ''}" data-lesson="${lesson.id}">
                    <div class="lesson-card-head">
                      <span class="lesson-icon">${renderClayVisual(lesson.icon, 'sm')}</span>
                      ${isDone ? `<span class="hk1-done-badge">✅ Đã xong</span>` : `<span class="lesson-stars">${renderStarsBadge(lesson.id, state.completedLessons)}</span>`}
                    </div>
                    <div class="lesson-name">${lesson.title}</div>
                    <div class="lesson-type-tag">${lesson.subject} • Đã thuộc ${masteredQ}/${totalQ} câu</div>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        `;
      })()}
    </section>
  `;

  mainEl.querySelector('#btn-home').onclick = () => { sound.playClick(); renderHome(); };
  mainEl.querySelectorAll('[data-prif]').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      window.__mcPriFilter = btn.dataset.prif;
      renderPrimaryLevel();
    };
  });
  const priViewBtn = mainEl.querySelector('#btn-primary-view-mode');
  if (priViewBtn) priViewBtn.onclick = () => { sound.playClick(); toggleViewMode(); renderPrimaryLevel(); };
  const priBalBtn = mainEl.querySelector('#btn-pri-balance');
  if (priBalBtn) priBalBtn.onclick = () => {
    sound.playClick();
    renderBalanceThinkingGame(mainEl, 'primary', { onBack: renderPrimaryLevel, onReward: refreshHeader });
  };
  const priSeqBtn = mainEl.querySelector('#btn-pri-sequence');
  if (priSeqBtn) priSeqBtn.onclick = () => {
    sound.playClick();
    renderSequenceThinkingGame(mainEl, 'primary', { onBack: renderPrimaryLevel, onReward: refreshHeader });
  };
  const ppBookHost = mainEl.querySelector('#preprimary-books-host');
  if (ppBookHost) {
    mountPreprimaryBookHub(ppBookHost, {
      onOpenLesson: lesson => openLesson(lesson, 'preprimary', () => renderCategoryLevel(levelData))
    });
  }
  const ppRoadmapHost = mainEl.querySelector('#preprimary-roadmap-host');
  if (ppRoadmapHost) {
    mountPreprimaryRoadmap21(ppRoadmapHost, {
      onOpenLesson: lesson => openLesson(lesson, 'preprimary', () => renderCategoryLevel(levelData))
    });
  }
  const hk1Card = mainEl.querySelector('#card-open-g2-hk1');
  if (hk1Card) {
    hk1Card.onclick = () => {
      sound.playClick();
      renderGrade2Hk1Hub(mainEl, {
        onBack: renderPrimaryLevel,
        onStarsChange: refreshHeader
      });
    };
  }
  const knttHost = mainEl.querySelector('#kntt-primary-host');
  if (knttHost) {
    mountKnttSection(knttHost, {
      grade: selectedPrimaryGrade,
      onOpenEnglishHub: () => renderEnglishHub(mainEl, { onBack: renderPrimaryLevel }),
      onStarsChange: refreshHeader,
      onPlayLesson: lesson => {
        renderKnttLessonPlayer(mainEl, lesson, {
          onBack: renderPrimaryLevel,
          onComplete: stars => {
            sound.playVictory();
            refreshHeader();
            const updated = loadState();
            document.getElementById('celebration-stars').textContent = '⭐'.repeat(stars);
            document.getElementById('celebration-msg').textContent = `Chúc mừng ${updated.profile.name} hoàn thành bài học KNTT xuất sắc! (+3 ⚡ năng lượng nuôi thú)`;
            celebrationModal.classList.remove('hidden');
            speakCelebration(updated.profile.name, stars);
            document.getElementById('btn-celebrate-continue').onclick = () => {
              sound.playClick();
              celebrationModal.classList.add('hidden');
              renderPrimaryLevel();
            };
          }
        });
      }
    });
  }
  const genMathBtn = mainEl.querySelector('#btn-gen-primary-math');
  if (genMathBtn) {
    genMathBtn.onclick = () => {
      sound.playClick();
      const lesson = generatePrimaryMathPractice(selectedPrimaryGrade);
      openLesson(lesson, 'primary', () => renderPrimaryLevel());
    };
  }
  mainEl.querySelectorAll('.grade-tab').forEach(tab => {
    tab.onclick = () => {
      sound.playClick();
      selectedPrimaryGrade = Number(tab.dataset.grade);
      renderPrimaryLevel();
    };
  });
  mainEl.querySelectorAll('.lesson-card').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      const lesson = gradeObj.lessons.find(l => l.id === btn.dataset.lesson);
      openLesson(lesson, 'primary', () => renderPrimaryLevel());
    };
  });
}

function speakCelebration(profileName, starsEarned) {
  const cleanName = String(profileName || 'con').replace(/^Bé\s+/i, '').trim() || 'con';
  const starPhrase = starsEarned > 0
    ? `nhận thêm ${starsEarned} ngôi sao mới cùng năng lượng nuôi thú cưng`
    : 'nhận thêm năng lượng nuôi thú cưng';
  const speech = `Chúc mừng ${cleanName} đã hoàn thành xuất sắc bài học và ${starPhrase}! ${cleanName} hãy bấm nút Tiếp tục khám phá để học thêm phần khác, tích thêm thật nhiều sao mở khóa Sticker và cho bạn thú cưng ăn lớn thật nhanh nhé!`;
  setTimeout(() => sound.speak(speech, 'vi-VN'), 450);
}

// Mở phòng học tương tác
function openLesson(lesson, levelId, onExit) {
  const state = loadState();
  const safeExit = () => {
    activeLessonBack = null;
    if (navStack[navStack.length - 1] === 'lesson') navStack.pop();
    if (onExit) onExit();
  };
  activeLessonBack = onExit;
  currentView = { name: 'lesson', lessonId: lesson.id };
  trackView('lesson');
  renderLessonEngine(mainEl, lesson, {
    autoRead: state.settings.autoRead,
    levelId,
    readOptions: levelId === 'preschool' || levelId === 'preprimary',
    onBack: safeExit,
    onComplete: stars => {
      sound.playVictory();
      const { state: updated, newlyEarnedStars } = recordLessonCompletion(lesson.id, stars, levelId);
      refreshHeader();

      document.getElementById('celebration-stars').textContent = '⭐'.repeat(stars);
      document.getElementById('celebration-msg').textContent = newlyEarnedStars > 0
        ? `Chúc mừng ${updated.profile.name} nhận thêm ${newlyEarnedStars} ngôi sao mới & +3 ⚡ nuôi thú! Học thêm phần khác để tích thật nhiều điểm nhé!`
        : `${updated.profile.name} đã hoàn thành lại bài học rất xuất sắc (+3 ⚡ nuôi thú)! Học thêm phần khác để tích thêm sao nhé!`;
      celebrationModal.classList.remove('hidden');
      speakCelebration(updated.profile.name, newlyEarnedStars);

      celebrationModal.querySelectorAll('.assess-chip').forEach(chip => {
        chip.onclick = () => {
          sound.playClick();
          celebrationModal.querySelectorAll('.assess-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
        };
      });

      document.getElementById('btn-celebrate-continue').onclick = () => {
        sound.playClick();
        celebrationModal.classList.add('hidden');
        safeExit();
      };
    }
  });
}

// Bộ sưu tập Sticker, Vườn 6 Thú cưng đồng hành & Giấy Chứng Nhận
let activeStickerFilter = 'all';
function renderStickers() {
  setScratchpadVisible(false);
  const state = loadState();
  const completedCount = Object.keys(state.completedLessons).length;
  const pet = getPetStatus(state.profile.petId, state);
  const energy = Number(state.petEnergy || 0);
  const coins = Number(state.coins || 0);
  const unlockedList = getUnlockedStickers(state);
  const unlockedSet = new Set(unlockedList.map(s => s.id));
  const filteredStickers = STICKER_CATALOG.filter(st => {
    if (activeStickerFilter === 'animal') return st.collection === 'animal';
    if (activeStickerFilter === 'xmas') return st.collection === 'xmas';
    if (activeStickerFilter === 'ninja') return st.collection === 'ninja';
    if (activeStickerFilter === 'brawl') return !st.collection;
    if (activeStickerFilter === 'unlocked') return unlockedSet.has(st.id);
    if (activeStickerFilter === 'locked') return !unlockedSet.has(st.id);
    return true;
  });
  const animalCount = STICKER_CATALOG.filter(s => s.collection === 'animal').length;
  const xmasCount = STICKER_CATALOG.filter(s => s.collection === 'xmas').length;
  const ninjaCount = STICKER_CATALOG.filter(s => s.collection === 'ninja').length;
  const brawlCount = STICKER_CATALOG.length - animalCount - xmasCount - ninjaCount;

  mainEl.innerHTML = `
    <div class="view-header">
      <button class="btn-icon-back" id="btn-home">← Về trang chủ</button>
      <h2 style="font-weight:900;">🏆 Vườn ${PET_SPECIES.length} Thú Cưng &amp; ${STICKER_CATALOG.length} Sticker của ${state.profile.name}</h2>
    </div>

    <section class="category-block">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <h3 style="font-weight:900;">🐾 Vườn ${PET_SPECIES.length} Bạn Thú Cưng 3D Đất Sét (8 Cấp Tiến Hóa • Tối đa 1.200 XP)</h3>
          <p class="category-desc">Bé học đúng 1 câu = <strong>+1 ⚡</strong> • Xong 1 bài = <strong>+3 ⚡</strong> • Nhiệm vụ ngày = <strong>+5 đến +12 ⚡</strong>. Mốc tiến hóa 8 cấp: <strong>20 → 60 → 140 → 260 → 440 → 700 → 1.200 XP</strong>!</p>
        </div>
        <div class="pet-energy-pill" style="font-size:1rem; padding:8px 16px;">⚡ Kho năng lượng: <strong>${energy} ⚡</strong></div>
      </div>

      <div id="pet-garden-msg" class="pet-garden-toast hidden"></div>

      <div class="pet-garden-grid">
        ${PET_SPECIES.map(sp => {
          const st = getPetStatus(sp.id, state);
          const isSelected = state.profile.petId === sp.id;
          const pct = st.next
            ? Math.min(100, Math.round(((st.xp - st.current.minXp) / (st.next.minXp - st.current.minXp)) * 100))
            : 100;
          return `
            <div class="pet-garden-card ${isSelected ? 'active' : ''}">
              <div class="pet-garden-top">
                <span class="clay-icon ${sp.claySheet || 'clay-pets'} ${st.current.clayPos}" style="width:76px; height:76px; border-radius:18px;"></span>
                <div style="flex:1; text-align:left;">
                  <div style="font-weight:900; font-size:1.02rem;">${sp.name} ${isSelected ? '<span class="pet-active-dot">Đang đi cùng</span>' : ''}</div>
                  <div style="font-size:0.84rem; color:#0F766E; font-weight:800;">Cấp ${st.stageIndex + 1}/8 • ${st.current.stageName}</div>
                  <div style="font-size:0.8rem; color:#64748B; font-weight:700; margin-top:2px;">Thức ăn: ${sp.foodIcon} <strong>${sp.foodName}</strong> (${sp.feedCost}⚡/lần)</div>
                </div>
              </div>
              <div class="pet-xp-row" style="margin:10px 0;">
                <div class="pet-xp-bar" style="flex:1;"><div class="pet-xp-fill" style="width:${pct}%"></div></div>
                <span class="pet-xp-text">${st.next ? `${st.xp}/${st.next.minXp} XP` : `🏆 MAX (${st.xp} XP)`}</span>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button type="button" class="btn-primary en-touch-btn btn-garden-feed" data-pet="${sp.id}" data-mult="1" style="flex:1; padding:8px 8px; font-size:0.82rem;">
                  ${sp.foodIcon} -${sp.feedCost}⚡
                </button>
                ${energy >= 25 ? `
                  <button type="button" class="btn-primary en-touch-btn btn-garden-feed" data-pet="${sp.id}" data-mult="5" style="background:linear-gradient(135deg,#F59E0B,#EA580C); padding:8px 9px; font-size:0.8rem;" title="Cho ăn đại tiệc +25 XP">
                    🎉 -25⚡
                  </button>
                ` : ''}
                <button type="button" class="btn-secondary en-touch-btn btn-garden-pick" data-pet="${sp.id}" style="padding:8px 10px; font-size:0.82rem;">
                  ${isSelected ? '✅ Chọn' : 'Chọn'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="category-block">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
        <div>
          <h3 style="font-weight:900;">🎁 Cửa Hàng Đổi ${STICKER_CATALOG.length} Sticker (${unlockedList.length}/${STICKER_CATALOG.length} đã sở hữu)</h3>
          <p class="category-desc">Bé tự chọn Sticker mình thích để <strong>đổi bằng Xu thưởng (🪙)</strong>! Đúng 1 câu = <strong>+2 🪙</strong> • Xong 1 bài = <strong>+10 🪙</strong> • Nhiệm vụ ngày = <strong>+5 đến +12 🪙</strong> • Trò chơi Tư duy = <strong>+15 🪙</strong>.</p>
        </div>
        <div class="next-sticker-pill" style="background:#FEF3C7; border-color:#F59E0B; color:#B45309; font-size:1rem;">
          🪙 Kho Xu của bé: <strong>${coins} Xu</strong>
        </div>
      </div>

      <div id="sticker-shop-msg" class="pet-garden-toast hidden"></div>

      <div class="sticker-rule-tiers">
        <span style="border-color:#38BDF8; color:#0284C7;">Khởi đầu: Miễn phí</span>
        <span style="border-color:#22C55E; color:#15803D;">Hiếm: 15 🪙</span>
        <span style="border-color:#3B82F6; color:#1D4ED8;">Siêu hiếm: 30 🪙</span>
        <span style="border-color:#A855F7; color:#7E22CE;">Quý hiếm: 50 🪙</span>
        <span style="border-color:#EF4444; color:#B91C1C;">Thần thoại: 80 🪙</span>
        <span style="border-color:#F59E0B; color:#B45309;">Huyền thoại: 120 🪙</span>
        <span style="border-color:#F97316; color:#C2410C;">Siêu HT: 180 🪙</span>
      </div>

      <div class="en-mode-tabs" style="margin:12px 0 14px;">
        <button class="en-mode-tab ${activeStickerFilter === 'all' ? 'active' : ''}" data-sf="all">Tất cả (${STICKER_CATALOG.length})</button>
        <button class="en-mode-tab ${activeStickerFilter === 'ninja' ? 'active' : ''}" data-sf="ninja">🥷 Ninja (${ninjaCount})</button>
        <button class="en-mode-tab ${activeStickerFilter === 'xmas' ? 'active' : ''}" data-sf="xmas">🎄 Giáng Sinh (${xmasCount})</button>
        <button class="en-mode-tab ${activeStickerFilter === 'animal' ? 'active' : ''}" data-sf="animal">🐾 Động vật (${animalCount})</button>
        <button class="en-mode-tab ${activeStickerFilter === 'brawl' ? 'active' : ''}" data-sf="brawl">⭐ Brawl Stars (${brawlCount})</button>
        <button class="en-mode-tab ${activeStickerFilter === 'unlocked' ? 'active' : ''}" data-sf="unlocked">✅ Đã đổi (${unlockedList.length})</button>
        <button class="en-mode-tab ${activeStickerFilter === 'locked' ? 'active' : ''}" data-sf="locked">🛒 Chưa đổi (${STICKER_CATALOG.length - unlockedList.length})</button>
      </div>

      <div class="sticker-grid">
        ${filteredStickers.map(st => {
          const isUnlocked = unlockedSet.has(st.id);
          const cost = getStickerCost(st);
          const canBuy = !isUnlocked && coins >= cost;
          const visualHtml = st.img
            ? `<img src="${st.img}" alt="${st.name}" class="brawl-sticker-img" style="object-fit:cover; padding:2px;" />`
            : st.sheet
              ? `<span class="clay-icon ${st.sheet} ${st.pos} brawl-sticker-img" aria-label="${st.name}"></span>`
              : `<div class="sticker-icon">${st.icon}</div>`;
          return `
            <div class="sticker-card ${isUnlocked ? '' : 'locked'}" style="border-top:4px solid ${st.rarityColor || '#38BDF8'};">
              ${visualHtml}
              <span class="rarity-pill" style="background:${st.rarityColor || '#38BDF8'};">${st.rarity || 'Hiếm'}</span>
              <div class="sticker-name">${st.name}</div>
              ${isUnlocked
                ? `<div class="sticker-req" style="color:#15803D;">✅ Đã sở hữu</div>`
                : `<button type="button" class="sticker-buy-btn ${canBuy ? 'ready' : ''}" data-buy-st="${st.id}">
                     ${canBuy ? `🪙 Đổi mở (${cost} Xu)` : `🔒 Cần ${cost} 🪙`}
                   </button>`}
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="category-block cert-section">
      <div class="category-head">
        <div>
          <h3 style="font-weight:900;">🎓 Giấy Chứng Nhận Bé Học Vui</h3>
          <p class="category-desc">Ba mẹ có thể tải ảnh PNG hoặc in giấy khen tặng bé làm kỷ niệm!</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn-primary" id="btn-download-cert">📥 Tải ảnh PNG</button>
          <button class="btn-secondary" id="btn-print-cert">🖨️ In giấy khen</button>
        </div>
      </div>
      <div class="cert-canvas-wrap">
        <canvas id="cert-canvas" width="840" height="560"></canvas>
      </div>
    </section>
  `;

  const certCanvas = mainEl.querySelector('#cert-canvas');
  drawCertificateCanvas(certCanvas, {
    childName: state.profile.name,
    totalStars: state.totalStars,
    completedCount,
    petIcon: pet.current.icon,
    petStage: `${pet.species.name} (${pet.current.stageName})`
  });

  mainEl.querySelector('#btn-home').onclick = () => { sound.playClick(); renderHome(); };
  mainEl.querySelector('#btn-download-cert').onclick = () => {
    sound.playCorrect();
    downloadCertificatePng(certCanvas, state.profile.name);
  };
  mainEl.querySelector('#btn-print-cert').onclick = () => {
    sound.playClick();
    window.print();
  };
  mainEl.querySelectorAll('.btn-garden-pick').forEach(btn => {
    btn.onclick = () => {
      sound.playCorrect();
      selectPet(btn.dataset.pet);
      renderStickers();
    };
  });
  mainEl.querySelectorAll('.btn-garden-feed').forEach(btn => {
    btn.onclick = () => {
      const res = feedActivePet(btn.dataset.pet, Number(btn.dataset.mult || 1));
      if (res.ok) {
        if (res.leveledUp) sound.playVictory();
        else sound.playCorrect();
        renderStickers();
        const toast = mainEl.querySelector('#pet-garden-msg');
        if (toast) {
          toast.textContent = res.message;
          toast.classList.remove('hidden');
        }
      } else {
        sound.playWrong();
        const toast = mainEl.querySelector('#pet-garden-msg');
        if (toast) {
          toast.textContent = res.message;
          toast.classList.remove('hidden');
        }
      }
    };
  });
  mainEl.querySelectorAll('[data-sf]').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      activeStickerFilter = btn.dataset.sf;
      renderStickers();
    };
  });
  mainEl.querySelectorAll('[data-buy-st]').forEach(btn => {
    btn.onclick = () => {
      const res = buySticker(btn.dataset.buySt);
      if (res.ok) {
        sound.playVictory();
        refreshHeader();
        renderStickers();
        const toast = mainEl.querySelector('#sticker-shop-msg');
        if (toast) {
          toast.textContent = res.message;
          toast.classList.remove('hidden');
        }
      } else {
        sound.playWrong();
        const toast = mainEl.querySelector('#sticker-shop-msg');
        if (toast) {
          toast.textContent = res.message;
          toast.classList.remove('hidden');
        }
      }
    };
  });
}

// Sự kiện thanh điều hướng Mega Menu trên cùng (định vị động theo chiều cao topbar, không bao giờ bị che)
const megaPanel = document.getElementById('mega-explore-panel');
const megaBackdrop = document.getElementById('mega-explore-backdrop');
const megaBtn = document.getElementById('btn-mega-explore');
const closeMegaBtn = document.getElementById('btn-close-mega');

function positionMegaPanel() {
  if (!megaPanel) return;
  const topbar = document.querySelector('.mega-topbar');
  const rect = topbar ? topbar.getBoundingClientRect() : null;
  const topPx = rect ? Math.max(60, Math.min(160, Math.round(rect.bottom + 8))) : 72;
  megaPanel.style.top = `${topPx}px`;
  megaPanel.style.maxHeight = `calc(100dvh - ${topPx + 14}px)`;
}

function closeMegaMenu() {
  if (megaPanel) megaPanel.classList.add('hidden');
  if (megaBackdrop) megaBackdrop.classList.add('hidden');
  if (megaBtn) megaBtn.setAttribute('aria-expanded', 'false');
}

function toggleMegaMenu() {
  if (!megaPanel) return;
  const willOpen = megaPanel.classList.contains('hidden');
  if (willOpen) {
    positionMegaPanel();
    megaPanel.classList.remove('hidden');
    if (megaBackdrop) megaBackdrop.classList.remove('hidden');
    if (megaBtn) megaBtn.setAttribute('aria-expanded', 'true');
  } else {
    closeMegaMenu();
  }
}

if (megaBtn && megaPanel) {
  megaBtn.onclick = e => {
    e.stopPropagation();
    sound.playClick();
    toggleMegaMenu();
  };
  if (megaBackdrop) megaBackdrop.onclick = () => closeMegaMenu();
  if (closeMegaBtn) closeMegaBtn.onclick = () => { sound.playClick(); closeMegaMenu(); };
  window.addEventListener('resize', () => {
    if (megaPanel && !megaPanel.classList.contains('hidden')) positionMegaPanel();
  }, { passive: true });
  document.addEventListener('click', e => {
    const wrap = document.getElementById('mega-explore-wrap');
    const qBtn = document.getElementById('btn-quick-child');
    if (
      megaPanel && !megaPanel.contains(e.target) &&
      (!wrap || !wrap.contains(e.target)) &&
      (!qBtn || !qBtn.contains(e.target))
    ) {
      closeMegaMenu();
    }
  });
}

document.querySelectorAll('[data-mega-action]').forEach(btn => {
  btn.onclick = () => {
    sound.playClick();
    closeMegaMenu();
    const act = btn.dataset.megaAction;
    if (act === 'preschool') openTrackedView('preschool');
    else if (act === 'preprimary') openTrackedView('preprimary');
    else if (act === 'primary') openTrackedView('primary');
    else if (act === 'hk1') openTrackedView('hk1');
    else if (act === 'arena') openTrackedView('arena');
    else if (act === 'english') openTrackedView('english');
    else if (act === 'arcade') openTrackedView('arcade');
  };
});

document.getElementById('nav-home').onclick = () => { sound.playClick(); closeMegaMenu(); renderHome(); };
const homeLink = document.getElementById('nav-home-link');
if (homeLink) homeLink.onclick = () => { sound.playClick(); closeMegaMenu(); renderHome(); };

const quickChildBtn = document.getElementById('btn-quick-child');
if (quickChildBtn) {
  quickChildBtn.onclick = e => {
    e.stopPropagation();
    sound.playClick();
    toggleMegaMenu();
  };
}

document.querySelectorAll('.prof-chip').forEach(btn => {
  btn.onclick = () => {
    const targetId = btn.dataset.profId;
    if (!targetId) return;
    sound.playClick();
    closeMegaMenu();
    const profiles = getProfiles();
    const picked = profiles.find(p => p.id === targetId);
    if (picked) {
      switchProfile(picked.id);
      if (picked.defaultGrade) selectedPrimaryGrade = picked.defaultGrade;
      refreshHeader();
      renderHome();
    }
  };
});
document.getElementById('nav-arena').onclick = () => {
  sound.playClick();
  closeMegaMenu();
  openTrackedView('arena');
};
document.getElementById('nav-english').onclick = () => {
  sound.playClick();
  closeMegaMenu();
  openTrackedView('english');
};
document.getElementById('nav-stickers').onclick = () => { sound.playClick(); closeMegaMenu(); openTrackedView('stickers'); };
document.getElementById('nav-parent').onclick = () => {
  sound.playClick();
  closeMegaMenu();
  openTrackedView('parent');
};

const muteBtn = document.getElementById('btn-mute');
muteBtn.onclick = () => {
  const isMuted = sound.toggleMute();
  muteBtn.textContent = isMuted ? '🔇 Đã tắt tiếng' : '🔊 Âm thanh';
};

const logoutBtn = document.getElementById('btn-logout');
if (logoutBtn) {
  logoutBtn.onclick = () => {
    if (confirm('Bạn muốn đăng xuất khỏi tài khoản hiện tại?')) {
      sound.playClick();
      closeMegaMenu();
      logout();
      startAppWithAuth();
    }
  };
}

document.getElementById('btn-close-limit').onclick = () => {
  timeLimitModal.classList.add('hidden');
};

// Theo dõi thời gian học mỗi 15 giây — CHỈ nhắc nghỉ mắt khi Phụ huynh bật cài đặt này
setInterval(() => {
  const state = addStudySeconds(15);
  if (!state.settings || !state.settings.eyeBreakEnabled) return;
  const limitSeconds = (state.settings.dailyLimitMinutes || 30) * 60;
  if (!limitNotified && state.studyLog.secondsToday >= limitSeconds) {
    limitNotified = true;
    timeLimitModal.classList.remove('hidden');
  }
}, 15000);

// Nút kéo nhanh lên đầu trang
const scrollTopBtn = document.getElementById('btn-scroll-top');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('hidden', window.scrollY < 260);
  }, { passive: true });
  scrollTopBtn.onclick = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

// Khởi chạy cùng màn hình Đăng nhập Tên + Mật khẩu
function bootSession(session) {
  if (session && session.syncKey) {
    switchExtrasNamespace(session.syncKey);
  }
  if (session && session.isCustom) {
    ensureCustomChildProfile({
      profileId: session.profileId,
      name: (session.displayName || session.username || 'Bé yêu').split(' (')[0].trim(),
      age: session.age || 5,
      avatarImg: session.avatarImg || './images/avatars/dino-mint.png'
    });
  }
  if (session && session.profileId) {
    switchProfile(session.profileId);
    const prof = getProfiles().find(p => p.id === session.profileId);
    if (prof && prof.defaultGrade) selectedPrimaryGrade = prof.defaultGrade;
  }
  refreshHeader();
  renderHome();
}

function startAppWithAuth() {
  const overlay = document.getElementById('login-overlay');
  if (isAuthenticated()) {
    bootSession(getAuthSession());
  } else if (overlay) {
    refreshHeader();
    renderHome();
    renderLoginGate(overlay, {
      onLoginSuccess: (session, opts = {}) => {
        sound.playCorrect();
        bootSession(session);
        if (opts.isNewAccount) {
          pushToCloudNow();
        } else {
          pullFromCloud({ force: true });
        }
      }
    });
  } else {
    refreshHeader();
    renderHome();
  }
}

initSecurityGuard();
initZoomControl();
initChristmasTheme();
onFestiveModeChange(() => {
  if (currentView && currentView.name === 'home') renderHome();
});
startAppWithAuth();
initCloudSync({
  onCloudApplied: () => {
    refreshHeader();
    if (currentView && currentView.name === 'home') renderHome();
  }
});
