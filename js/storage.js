// Quản lý lưu trữ đa hồ sơ cho 2 bé: Bé Coca (4 tuổi) & Bé Matcha (7 tuổi) + Sao lưu JSON (LocalStorage)

const LEGACY_STORAGE_KEY = 'be_hoc_vui_state_v1';
const MULTI_STORAGE_KEY = 'matcha_coca_profiles_v2';

export const AVATAR_GALLERY = [
  { id: 'colt', name: 'Colt', img: './images/brawl-colt.png' },
  { id: 'jessie', name: 'Jessie', img: './images/brawl-jessie.png' },
  { id: 'shelly', name: 'Shelly', img: './images/brawl-shelly.png' },
  { id: 'spike', name: 'Spike', img: './images/avatars/brawl-spike.png' },
  { id: 'nita', name: 'Nita', img: './images/brawl-nita.png' },
  { id: 'mortis', name: 'Mortis', img: './images/brawl-mortis.png' },
  { id: 'crow', name: 'Crow', img: './images/brawl-crow.png' },
  { id: 'poco', name: 'Poco', img: './images/avatars/brawl-poco.png' },
  { id: 'dino-mint', name: 'Khủng long Xanh lá', img: './images/avatars/dino-mint.png' },
  { id: 'dino-blue', name: 'Khủng long Xanh dương', img: './images/avatars/dino-blue.png' },
  { id: 'dino-yellow', name: 'Khủng long Vàng', img: './images/avatars/dino-yellow.png' },
  { id: 'dino-egg', name: 'Trứng Khủng long', img: './images/avatars/dino-egg.png' },
  { id: 'dino-trex', name: 'T-Rex Cười', img: './images/avatars/dino-trex.png' }
];

export const STICKER_CATALOG = [
  // Khởi đầu
  { id: 'bs-shelly', name: 'Shelly', rarity: 'Khởi đầu', rarityColor: '#38BDF8', img: './images/brawl-stickers/bs-shelly.png', icon: '🟣', requiredStars: 0 },
  // Hiếm
  { id: 'bs-colt', name: 'Colt', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-colt.png', icon: '🔴', requiredStars: 1 },
  { id: 'bs-bull', name: 'Bull', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-bull.png', icon: '🐂', requiredStars: 2 },
  { id: 'bs-nita', name: 'Nita', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-nita.png', icon: '🐻', requiredStars: 3 },
  { id: 'bs-elprimo', name: 'El Primo', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-elprimo.png', icon: '💪', requiredStars: 4 },
  { id: 'bs-poco', name: 'Poco', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-poco.png', icon: '🎸', requiredStars: 5 },
  // Siêu hiếm
  { id: 'bs-jessie', name: 'Jessie', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-jessie.png', icon: '🔧', requiredStars: 6 },
  { id: 'bs-rico', name: 'Rico', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-rico.png', icon: '🤖', requiredStars: 7 },
  { id: 'bs-dynamike', name: 'Dynamike', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-dynamike.png', icon: '🧨', requiredStars: 8 },
  { id: 'bs-darryl', name: 'Darryl', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-darryl.png', icon: '🏴‍☠️', requiredStars: 9 },
  { id: 'bs-8bit', name: '8-Bit', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-8bit.png', icon: '🕹️', requiredStars: 10 },
  // Quý hiếm
  { id: 'bs-piper', name: 'Piper', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-piper.png', icon: '☂️', requiredStars: 12 },
  { id: 'bs-bibi', name: 'Bibi', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-bibi.png', icon: '🍬', requiredStars: 14 },
  { id: 'bs-bea', name: 'Bea', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-bea.png', icon: '🐝', requiredStars: 16 },
  { id: 'bs-edgar', name: 'Edgar', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-edgar.png', icon: '🧣', requiredStars: 18 },
  { id: 'bs-colette', name: 'Colette', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-colette.png', icon: '📓', requiredStars: 20 },
  // Thần thoại
  { id: 'bs-mortis', name: 'Mortis', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-mortis.png', icon: '🦇', requiredStars: 22 },
  { id: 'bs-tara', name: 'Tara', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-tara.png', icon: '🃏', requiredStars: 24 },
  { id: 'bs-gene', name: 'Thần Đèn', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-gene.png', icon: '🧞', requiredStars: 26 },
  { id: 'bs-mrp', name: 'Mr. P', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-mrp.png', icon: '🐧', requiredStars: 28 },
  { id: 'bs-max', name: 'Max', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-max.png', icon: '⚡', requiredStars: 30 },
  { id: 'bs-squeak', name: 'Squeak', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-squeak.png', icon: '💧', requiredStars: 32 },
  { id: 'bs-buzz', name: 'Buzz', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-buzz.png', icon: '🦖', requiredStars: 34 },
  { id: 'bs-fang', name: 'Fang', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-fang.png', icon: '🥋', requiredStars: 36 },
  // Huyền thoại
  { id: 'bs-spike', name: 'Spike', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-spike.png', icon: '🌵', requiredStars: 39 },
  { id: 'bs-crow', name: 'Crow (Quạ)', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-crow.png', icon: '🦅', requiredStars: 42 },
  { id: 'bs-leon', name: 'Leon', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-leon.png', icon: '🦎', requiredStars: 45 },
  { id: 'bs-sandy', name: 'Sandy', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-sandy.png', icon: '⭐', requiredStars: 48 },
  { id: 'bs-surge', name: 'Surge', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-surge.png', icon: '🤖', requiredStars: 51 },
  { id: 'bs-amber', name: 'Amber', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-amber.png', icon: '🔥', requiredStars: 54 },
  { id: 'bs-kit', name: 'Kit', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-kit.png', icon: '🐱', requiredStars: 57 },
  { id: 'bs-draco', name: 'Draco', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-draco.png', icon: '🐉', requiredStars: 60 },
  // Siêu huyền thoại
  { id: 'bs-kaze', name: 'Kaze', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', img: './images/brawl-stickers/bs-kaze.png', icon: '⚔️', requiredStars: 65 },
  { id: 'bs-sirius', name: 'Sirius', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', img: './images/brawl-stickers/bs-sirius.png', icon: '✨', requiredStars: 70 }
];

export const PET_SPECIES = [
  {
    id: 'chick',
    name: 'Bạn Gà Bông',
    stages: [
      { minStars: 0, icon: '🥚', stageName: 'Quả trứng tò mò', quote: 'Học thêm vài bài để tớ nở ra nhé!' },
      { minStars: 6, icon: '🐣', stageName: 'Gà con mới nở', quote: 'Chíp chíp! Bé học giỏi quá!' },
      { minStars: 15, icon: '🐥', stageName: 'Gà con chăm chỉ', quote: 'Cùng nhau chinh phục thêm nhiều sao nào!' },
      { minStars: 30, icon: '🦚', stageName: 'Chim công thông thái', quote: 'Woa! Bé thật là siêu sao học tập!' }
    ]
  },
  {
    id: 'dino',
    name: 'Bạn Khủng Long',
    stages: [
      { minStars: 0, icon: '🥚', stageName: 'Trứng khủng long', quote: 'Chỉ cần 6 sao là tớ sẽ chào đời!' },
      { minStars: 6, icon: '🦕', stageName: 'Khủng long nhí', quote: 'Gầm nhẹ! Tớ rất thích học cùng bé!' },
      { minStars: 15, icon: '🦖', stageName: 'Khủng long dũng cảm', quote: 'Không thử thách nào làm khó được tụi mình!' },
      { minStars: 30, icon: '🐉', stageName: 'Rồng con bác học', quote: 'Tuyệt đỉnh! Tụi mình đã đạt cấp cao nhất!' }
    ]
  },
  {
    id: 'tree',
    name: 'Cây Tri Thức',
    stages: [
      { minStars: 0, icon: '🌰', stageName: 'Hạt giống nhỏ', quote: 'Mỗi ngôi sao là một giọt nước tưới cho tớ!' },
      { minStars: 6, icon: '🌱', stageName: 'Mầm xanh vươn lên', quote: 'Tớ đã nảy mầm nhờ bé chăm học đấy!' },
      { minStars: 15, icon: '🌳', stageName: 'Cây xanh tỏa bóng', quote: 'Tớ lớn nhanh quá, cảm ơn bé nhé!' },
      { minStars: 30, icon: '🌸', stageName: 'Cây hoa nở rộ', quote: 'Khu vườn tri thức của bé thật rực rỡ!' }
    ]
  }
];

export function getPetStatus(petId, totalStars) {
  const species = PET_SPECIES.find(p => p.id === petId) || PET_SPECIES[0];
  let current = species.stages[0];
  let next = null;
  for (let i = 0; i < species.stages.length; i++) {
    if (totalStars >= species.stages[i].minStars) {
      current = species.stages[i];
      next = species.stages[i + 1] || null;
    }
  }
  return { species, current, next };
}

function makeProfileState(overrides = {}) {
  const today = new Date().toISOString().slice(0, 10);
  return {
    profile: {
      id: overrides.id || 'coca',
      name: overrides.name || 'Bé Coca',
      age: overrides.age || 4,
      gradeLabel: overrides.gradeLabel || 'Mầm non (4 tuổi)',
      defaultLevel: overrides.defaultLevel || 'preschool',
      defaultGrade: overrides.defaultGrade || 1,
      avatar: overrides.avatar || '🐻',
      avatarImg: overrides.avatarImg || './images/brawl-colt.png',
      petId: overrides.petId || 'chick'
    },
    completedLessons: {},
    masteredQuestions: {},
    questionHistory: [],
    totalStars: 0,
    settings: {
      dailyLimitMinutes: overrides.dailyLimitMinutes || 30,
      eyeBreakEnabled: overrides.eyeBreakEnabled !== undefined ? overrides.eyeBreakEnabled : false,
      autoRead: overrides.autoRead !== undefined ? overrides.autoRead : true
    },
    studyLog: {
      date: today,
      secondsToday: 0
    },
    customPreschoolLessons: []
  };
}

function createDefaultStore() {
  return {
    activeProfileId: 'coca',
    profiles: {
      coca: makeProfileState({
        id: 'coca',
        name: 'Bé Coca',
        age: 4,
        gradeLabel: 'Mầm non (4 tuổi)',
        defaultLevel: 'preschool',
        defaultGrade: 1,
        avatar: '🔴',
        avatarImg: './images/brawl-colt.png',
        petId: 'chick',
        dailyLimitMinutes: 25,
        autoRead: true
      }),
      matcha: makeProfileState({
        id: 'matcha',
        name: 'Bé Matcha',
        age: 7,
        gradeLabel: 'Tiểu học • Lớp 2 (7 tuổi)',
        defaultLevel: 'primary',
        defaultGrade: 2,
        avatar: '🟠',
        avatarImg: './images/brawl-jessie.png',
        petId: 'dino',
        dailyLimitMinutes: 40,
        autoRead: false
      })
    }
  };
}

function normalizeChildState(raw, fallback) {
  const today = new Date().toISOString().slice(0, 10);
  const merged = {
    ...fallback,
    ...(raw || {}),
    profile: { ...fallback.profile, ...((raw && raw.profile) || {}) },
    settings: { ...fallback.settings, ...((raw && raw.settings) || {}) },
    completedLessons: (raw && raw.completedLessons) || {},
    masteredQuestions: (raw && raw.masteredQuestions) || {},
    questionHistory: Array.isArray(raw && raw.questionHistory) ? raw.questionHistory : [],
    customPreschoolLessons: Array.isArray(raw && raw.customPreschoolLessons) ? raw.customPreschoolLessons : [],
    totalStars: Number((raw && raw.totalStars) || 0)
  };
  if (!merged.studyLog || merged.studyLog.date !== today) {
    merged.studyLog = { date: today, secondsToday: 0 };
  }
  return merged;
}

function loadStore() {
  const defaults = createDefaultStore();
  try {
    const rawMulti = localStorage.getItem(MULTI_STORAGE_KEY);
    if (rawMulti) {
      const parsed = JSON.parse(rawMulti);
      const profiles = {};
      const ids = Object.keys(defaults.profiles);
      ids.forEach(id => {
        profiles[id] = normalizeChildState(parsed.profiles && parsed.profiles[id], defaults.profiles[id]);
      });
      // Keep any extra custom profiles if present
      if (parsed.profiles) {
        Object.keys(parsed.profiles).forEach(id => {
          if (!profiles[id]) {
            profiles[id] = normalizeChildState(parsed.profiles[id], makeProfileState({ id }));
          }
        });
      }
      const activeId = profiles[parsed.activeProfileId] ? parsed.activeProfileId : 'coca';
      return { activeProfileId: activeId, profiles };
    }

    // Tự động chuyển đổi dữ liệu cũ v1 vào hồ sơ Bé Coca để không mất tiến độ
    const rawLegacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawLegacy) {
      const legacy = JSON.parse(rawLegacy);
      defaults.profiles.coca = normalizeChildState({
        ...legacy,
        profile: {
          ...defaults.profiles.coca.profile,
          ...(legacy.profile || {}),
          name: legacy.profile && legacy.profile.name && legacy.profile.name !== 'Bé yêu'
            ? legacy.profile.name
            : 'Bé Coca'
        }
      }, defaults.profiles.coca);
      saveStore(defaults);
    }
    return defaults;
  } catch (e) {
    return defaults;
  }
}

function saveStore(store) {
  try {
    localStorage.setItem(MULTI_STORAGE_KEY, JSON.stringify(store));
  } catch (e) {
    // Ignore quota errors
  }
}

export function getProfiles() {
  const store = loadStore();
  return Object.values(store.profiles).map(s => ({
    id: s.profile.id,
    name: s.profile.name,
    age: s.profile.age,
    gradeLabel: s.profile.gradeLabel,
    defaultLevel: s.profile.defaultLevel,
    defaultGrade: s.profile.defaultGrade,
    avatar: s.profile.avatar,
    avatarImg: s.profile.avatarImg || (s.profile.id === 'matcha' ? './images/brawl-jessie.png' : './images/brawl-colt.png'),
    totalStars: s.totalStars || 0
  }));
}

export function getActiveProfileId() {
  return loadStore().activeProfileId;
}

export function switchProfile(profileId) {
  const store = loadStore();
  if (store.profiles[profileId]) {
    store.activeProfileId = profileId;
    saveStore(store);
  }
  return store.profiles[store.activeProfileId];
}

export function loadState() {
  const store = loadStore();
  return store.profiles[store.activeProfileId];
}

export function saveState(childState) {
  const store = loadStore();
  store.profiles[store.activeProfileId] = childState;
  saveStore(store);
}

export function exportBackupJson() {
  const store = loadStore();
  return JSON.stringify({
    app: 'Matcha-Coca',
    version: 2,
    exportedAt: new Date().toISOString(),
    store
  }, null, 2);
}

export function importBackupJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  const incoming = parsed.store || parsed;
  if (!incoming || !incoming.profiles) {
    throw new Error('File sao lưu không hợp lệ.');
  }
  const defaults = createDefaultStore();
  const nextProfiles = {};
  Object.keys(defaults.profiles).forEach(id => {
    nextProfiles[id] = normalizeChildState(incoming.profiles[id], defaults.profiles[id]);
  });
  Object.keys(incoming.profiles).forEach(id => {
    if (!nextProfiles[id]) {
      nextProfiles[id] = normalizeChildState(incoming.profiles[id], makeProfileState({ id }));
    }
  });
  const activeProfileId = nextProfiles[incoming.activeProfileId] ? incoming.activeProfileId : 'coca';
  const nextStore = { activeProfileId, profiles: nextProfiles };
  saveStore(nextStore);
  return nextStore;
}

export function recordLessonCompletion(lessonId, starsEarned, levelId) {
  const state = loadState();
  const prev = state.completedLessons[lessonId];
  const bestStars = Math.max(prev ? prev.stars : 0, starsEarned);
  const delta = bestStars - (prev ? prev.stars : 0);

  state.completedLessons[lessonId] = {
    stars: bestStars,
    level: levelId,
    date: new Date().toISOString()
  };
  state.totalStars = (state.totalStars || 0) + Math.max(0, delta);
  saveState(state);
  return { state, newlyEarnedStars: Math.max(0, delta) };
}

export function addStudySeconds(seconds) {
  const state = loadState();
  const today = new Date().toISOString().slice(0, 10);
  if (state.studyLog.date !== today) {
    state.studyLog = { date: today, secondsToday: 0 };
  }
  state.studyLog.secondsToday += seconds;
  saveState(state);
  return state;
}

export function addCustomPreschoolLesson(lesson) {
  const state = loadState();
  state.customPreschoolLessons.push(lesson);
  saveState(state);
  return state;
}

export function deleteCustomPreschoolLesson(lessonId) {
  const state = loadState();
  state.customPreschoolLessons = state.customPreschoolLessons.filter(l => l.id !== lessonId);
  saveState(state);
  return state;
}

export function updateProfile(name, avatar, petId, age, avatarImg) {
  const state = loadState();
  state.profile = {
    ...state.profile,
    name: (name || state.profile.name || 'Bé yêu').trim() || 'Bé yêu',
    avatar: avatar || state.profile.avatar || '🐻',
    avatarImg: avatarImg || state.profile.avatarImg || './images/brawl-colt.png',
    petId: petId || state.profile.petId || 'chick',
    age: age ? Number(age) : state.profile.age
  };
  saveState(state);
  return state;
}

export function selectPet(petId) {
  const state = loadState();
  state.profile.petId = petId;
  saveState(state);
  return state;
}

export function updateSettings(newSettings) {
  const state = loadState();
  state.settings = { ...state.settings, ...newSettings };
  saveState(state);
  return state;
}

export function resetProgress() {
  const state = loadState();
  state.completedLessons = {};
  state.masteredQuestions = {};
  state.questionHistory = [];
  state.totalStars = 0;
  saveState(state);
  return state;
}

export function getMasteredIds(lessonId) {
  const state = loadState();
  return new Set((state.masteredQuestions && state.masteredQuestions[lessonId]) || []);
}

export function markQuestionMastered(lessonId, qid) {
  if (!lessonId || !qid) return;
  const state = loadState();
  if (!state.masteredQuestions) state.masteredQuestions = {};
  if (!Array.isArray(state.masteredQuestions[lessonId])) {
    state.masteredQuestions[lessonId] = [];
  }
  if (!state.masteredQuestions[lessonId].includes(qid)) {
    state.masteredQuestions[lessonId].push(qid);
  }
  state.questionHistory = state.questionHistory || [];
  state.questionHistory.unshift({
    lessonId,
    qid,
    correct: true,
    date: new Date().toISOString()
  });
  if (state.questionHistory.length > 500) {
    state.questionHistory = state.questionHistory.slice(0, 500);
  }
  saveState(state);
  return state.masteredQuestions[lessonId].length;
}

export function recordWrongAttempt(lessonId, qid) {
  if (!lessonId || !qid) return;
  const state = loadState();
  state.questionHistory = state.questionHistory || [];
  state.questionHistory.unshift({
    lessonId,
    qid,
    correct: false,
    date: new Date().toISOString()
  });
  if (state.questionHistory.length > 500) {
    state.questionHistory = state.questionHistory.slice(0, 500);
  }
  saveState(state);
}

export function resetLessonMastery(lessonId) {
  const state = loadState();
  if (state.masteredQuestions && state.masteredQuestions[lessonId]) {
    state.masteredQuestions[lessonId] = [];
  }
  saveState(state);
}

export function getUnlockedStickers(totalStars) {
  return STICKER_CATALOG.filter(s => totalStars >= s.requiredStars);
}
