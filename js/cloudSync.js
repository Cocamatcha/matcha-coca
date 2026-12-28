// Hệ thống Tự động Đồng bộ Cloud Ngầm 4 Lớp theo từng tài khoản (Netlify Blobs /api/sync)
// - Mỗi tài khoản (Tên đăng nhập + Mật khẩu) có 1 kho lưu trữ cục bộ & 1 kho Cloud hoàn toàn tách biệt.
// - Gia đình Matcha - Coca (coca / matcha / phuhuynh) giữ nguyên kho Cloud gia đình dùng chung.
// - Các bé mới tạo tài khoản riêng sẽ đồng bộ toàn bộ: Sao, Xu đổi Sticker, Sticker đã mở,
//   12 Thú cưng & XP, Năng lượng, Chuỗi ngày, Nhiệm vụ ngày, Câu đã thuộc, Bài đã xong, Tiếng Anh 5 cấp & Phòng luyện thi.

import { getAuthSession, mergeAuthAccountLists } from './auth.js';
import { getActiveStorageKey, isCustomAccountSession } from './storage.js';

const SYNC_ENDPOINT = '/api/sync';
const SYNC_META_KEY = 'matcha_coca_cloud_meta_v1';
const LAST_EXTRAS_OWNER_KEY = 'matcha_coca_extras_owner_v1';
const LEARNING_EXTRA_PREFIXES = [
  'be_hoc_vui_en_tracks.',
  'alice3.progress.v1',
  'matcha_coca_math_remedial_',
  'matcha_coca_exam_arena'
];

let _isApplyingCloudProfile = false;
let _cloudPullInFlight = false;
let _pushTimer = null;
let _hasPendingPush = false;
let _lastPullAt = 0;
let _lastSyncedAt = null;
let _onCloudApplied = null;

function setDotState(state, tooltip) {
  const dot = document.getElementById('cloud-sync-dot');
  if (!dot) return;
  dot.className = `cloud-sync-dot state-${state}`;
  if (tooltip) dot.title = tooltip;
}

function formatTimeHHMM(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  } catch (e) {
    return '';
  }
}

export function getLastSyncInfo() {
  const session = getAuthSession();
  return {
    loggedIn: Boolean(session && session.syncKey),
    username: session ? session.username : null,
    lastSyncedAt: _lastSyncedAt,
    online: navigator.onLine
  };
}

function getSyncKey() {
  const session = getAuthSession();
  if (!session || !session.syncKey) return null;
  return session.syncKey;
}

function isLearningExtraKey(k) {
  return LEARNING_EXTRA_PREFIXES.some(p => k === p || k.startsWith(p));
}

// Khi đổi sang tài khoản khác trên CÙNG 1 thiết bị (ví dụ từ Bé Coca sang Bé Bin):
// Cất riêng tiến độ Tiếng Anh / Phòng Luyện Thi của tài khoản cũ, và nạp lại của tài khoản mới để KHÔNG BỊ LẪN!
export function switchExtrasNamespace(newSyncKey) {
  if (!newSyncKey) return;
  try {
    const prevOwner = localStorage.getItem(LAST_EXTRAS_OWNER_KEY);
    if (prevOwner && prevOwner === newSyncKey) return;

    if (prevOwner) {
      const prevExtras = {};
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && isLearningExtraKey(k)) {
          prevExtras[k] = localStorage.getItem(k);
          keysToRemove.push(k);
        }
      }
      localStorage.setItem(`mc_extras_cache_${prevOwner}`, JSON.stringify(prevExtras));
      keysToRemove.forEach(k => localStorage.removeItem(k));
    } else {
      // Lần đầu nâng cấp: nếu đang chuyển sang tài khoản mới (không phải gia đình), cất dữ liệu cũ về gia đình
      const curExtras = {};
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && isLearningExtraKey(k)) {
          curExtras[k] = localStorage.getItem(k);
          keysToRemove.push(k);
        }
      }
      if (newSyncKey !== 'mc_family_matcha_coca_cloud_v2' && keysToRemove.length) {
        localStorage.setItem('mc_extras_cache_mc_family_matcha_coca_cloud_v2', JSON.stringify(curExtras));
        keysToRemove.forEach(k => localStorage.removeItem(k));
      }
    }

    const cachedRaw = localStorage.getItem(`mc_extras_cache_${newSyncKey}`);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      Object.entries(cached).forEach(([k, val]) => {
        if (val !== null && val !== undefined) localStorage.setItem(k, val);
      });
    }
    localStorage.setItem(LAST_EXTRAS_OWNER_KEY, newSyncKey);
  } catch (e) {}
}

function collectLocalSnapshot() {
  const storageKey = getActiveStorageKey();
  const isCustom = isCustomAccountSession();
  const session = getAuthSession();
  const profilesRaw = localStorage.getItem(storageKey);
  const extras = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k) continue;
    if (isLearningExtraKey(k) || (!isCustom && k === 'matcha_coca_auth_accounts_v1')) {
      extras[k] = localStorage.getItem(k);
    }
  }
  return {
    profilesStore: profilesRaw ? JSON.parse(profilesRaw) : null,
    accountMeta: session ? {
      username: session.username,
      displayName: session.displayName,
      profileId: session.profileId,
      age: session.age,
      avatarImg: session.avatarImg,
      isCustom: Boolean(session.isCustom)
    } : null,
    extras,
    savedAt: new Date().toISOString()
  };
}

function mergeChildProfile(localP, cloudP) {
  if (!localP) return cloudP;
  if (!cloudP) return localP;

  const localTs = Date.parse(localP.updatedAt || 0) || 0;
  const cloudTs = Date.parse(cloudP.updatedAt || 0) || 0;
  const newer = cloudTs > localTs ? cloudP : localP;
  const older = cloudTs > localTs ? localP : cloudP;

  const mergedCompleted = { ...(cloudP.completedLessons || {}), ...(localP.completedLessons || {}) };
  Object.keys(cloudP.completedLessons || {}).forEach(k => {
    const c = cloudP.completedLessons[k];
    const l = localP.completedLessons && localP.completedLessons[k];
    if (l && c && (c.stars || 0) > (l.stars || 0)) mergedCompleted[k] = c;
  });

  const mergedExamHistory = {};
  const allExamIds = new Set([
    ...Object.keys(localP.examHistory || {}),
    ...Object.keys(cloudP.examHistory || {})
  ]);
  allExamIds.forEach(eid => {
    const l = localP.examHistory && localP.examHistory[eid];
    const c = cloudP.examHistory && cloudP.examHistory[eid];
    if (!l) { mergedExamHistory[eid] = c; return; }
    if (!c) { mergedExamHistory[eid] = l; return; }
    const lTs = Date.parse(l.submittedAt || 0) || 0;
    const cTs = Date.parse(c.submittedAt || 0) || 0;
    const latest = cTs > lTs ? c : l;
    mergedExamHistory[eid] = {
      ...latest,
      attempts: Math.max(Number(l.attempts || 1), Number(c.attempts || 1)),
      bestScore10: Math.max(Number(l.bestScore10 ?? l.score10 ?? 0), Number(c.bestScore10 ?? c.score10 ?? 0))
    };
  });

  const mergedMastered = {};
  const allLessonKeys = new Set([
    ...Object.keys(localP.masteredQuestions || {}),
    ...Object.keys(cloudP.masteredQuestions || {})
  ]);
  allLessonKeys.forEach(k => {
    mergedMastered[k] = Array.from(new Set([
      ...((localP.masteredQuestions && localP.masteredQuestions[k]) || []),
      ...((cloudP.masteredQuestions && cloudP.masteredQuestions[k]) || [])
    ]));
  });

  const mergedPetXp = {};
  const petIds = new Set([...Object.keys(localP.petXp || {}), ...Object.keys(cloudP.petXp || {})]);
  petIds.forEach(pid => {
    mergedPetXp[pid] = Math.max(
      Number((localP.petXp && localP.petXp[pid]) || 0),
      Number((cloudP.petXp && cloudP.petXp[pid]) || 0)
    );
  });

  const mergedStickers = Array.from(new Set([
    ...(Array.isArray(localP.unlockedStickers) ? localP.unlockedStickers : []),
    ...(Array.isArray(cloudP.unlockedStickers) ? cloudP.unlockedStickers : [])
  ]));

  const today = new Date().toISOString().slice(0, 10);
  const lq = (localP.dailyQuests && localP.dailyQuests.date === today) ? localP.dailyQuests : null;
  const cq = (cloudP.dailyQuests && cloudP.dailyQuests.date === today) ? cloudP.dailyQuests : null;
  const mergedQuests = {
    date: today,
    questionsToday: Math.max(Number(lq?.questionsToday || 0), Number(cq?.questionsToday || 0)),
    lessonsToday: Math.max(Number(lq?.lessonsToday || 0), Number(cq?.lessonsToday || 0)),
    claimed: Array.from(new Set([...(lq?.claimed || []), ...(cq?.claimed || [])]))
  };

  const lLog = (localP.studyLog && localP.studyLog.date === today) ? localP.studyLog.secondsToday : 0;
  const cLog = (cloudP.studyLog && cloudP.studyLog.date === today) ? cloudP.studyLog.secondsToday : 0;

  return {
    ...cloudP,
    ...localP,
    updatedAt: newer.updatedAt || new Date().toISOString(),
    profile: { ...(older.profile || {}), ...(newer.profile || {}) },
    settings: { ...(older.settings || {}), ...(newer.settings || {}) },
    completedLessons: mergedCompleted,
    examHistory: mergedExamHistory,
    masteredQuestions: mergedMastered,
    unlockedStickers: mergedStickers,
    totalStars: Math.max(Number(localP.totalStars || 0), Number(cloudP.totalStars || 0)),
    coins: newer.coins !== undefined ? Number(newer.coins) : Math.max(Number(localP.coins || 0), Number(cloudP.coins || 0)),
    petEnergy: newer.petEnergy !== undefined ? Number(newer.petEnergy) : Math.max(Number(localP.petEnergy || 0), Number(cloudP.petEnergy || 0)),
    petXp: mergedPetXp,
    dailyQuests: mergedQuests,
    studyLog: { date: today, secondsToday: Math.max(lLog, cLog) },
    streak: (cloudP.streak && (!localP.streak || (cloudP.streak.count || 0) > (localP.streak.count || 0)))
      ? cloudP.streak
      : (localP.streak || cloudP.streak)
  };
}

function applyCloudSnapshot(cloudData) {
  if (!cloudData || !cloudData.profilesStore) return false;
  _isApplyingCloudProfile = true;
  try {
    const storageKey = getActiveStorageKey();
    const isCustom = isCustomAccountSession();
    const localRaw = localStorage.getItem(storageKey);
    const localStore = localRaw ? JSON.parse(localRaw) : null;
    const cloudStore = cloudData.profilesStore;

    if (!localStore || !localStore.profiles) {
      localStorage.setItem(storageKey, JSON.stringify(cloudStore));
    } else {
      const mergedProfiles = { ...cloudStore.profiles };
      const allIds = new Set([...Object.keys(localStore.profiles || {}), ...Object.keys(cloudStore.profiles || {})]);
      allIds.forEach(id => {
        mergedProfiles[id] = mergeChildProfile(localStore.profiles[id], cloudStore.profiles[id]);
      });
      const fallbackId = Object.keys(mergedProfiles)[0] || 'coca';
      localStorage.setItem(storageKey, JSON.stringify({
        activeProfileId: mergedProfiles[localStore.activeProfileId] ? localStore.activeProfileId : (mergedProfiles[cloudStore.activeProfileId] ? cloudStore.activeProfileId : fallbackId),
        profiles: mergedProfiles
      }));
    }

    if (cloudData.extras && typeof cloudData.extras === 'object') {
      Object.entries(cloudData.extras).forEach(([k, val]) => {
        if (!val) return;
        // Không bao giờ ghi đè danh sách tài khoản máy này khi đang dùng tài khoản bé mới
        if (isCustom && k === 'matcha_coca_auth_accounts_v1') return;
        if (k === 'matcha_coca_auth_accounts_v1') {
          try {
            const localRawAcc = localStorage.getItem(k);
            const localAccList = localRawAcc ? JSON.parse(localRawAcc) : [];
            const cloudAccList = JSON.parse(val);
            const mergedAccList = mergeAuthAccountLists(localAccList, cloudAccList);
            localStorage.setItem(k, JSON.stringify(mergedAccList));
          } catch (e) {}
          return;
        }
        const cur = localStorage.getItem(k);
        if (!cur || String(val).length >= String(cur).length) {
          localStorage.setItem(k, val);
        }
      });
    }
    return true;
  } catch (e) {
    return false;
  } finally {
    _isApplyingCloudProfile = false;
  }
}

export async function pullFromCloud({ force = false } = {}) {
  const key = getSyncKey();
  if (!key) {
    setDotState('local', 'Chưa đăng nhập tài khoản — chỉ lưu trên máy');
    return false;
  }
  switchExtrasNamespace(key);
  if (!navigator.onLine) {
    setDotState('offline', 'Tạm mất mạng — tự đồng bộ ngay khi có mạng lại');
    return false;
  }
  const now = Date.now();
  if (!force && now - _lastPullAt < 30000) return false;
  if (_cloudPullInFlight) return false;

  _cloudPullInFlight = true;
  setDotState('syncing', 'Đang đồng bộ ngầm với Cloud...');
  try {
    const res = await fetch(`${SYNC_ENDPOINT}?key=${encodeURIComponent(key)}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    _lastPullAt = Date.now();

    if (payload && payload.ok && payload.found && payload.data) {
      applyCloudSnapshot(payload.data);
      _lastSyncedAt = payload.updatedAt || new Date().toISOString();
      localStorage.setItem(SYNC_META_KEY, JSON.stringify({ lastSyncedAt: _lastSyncedAt }));
      setDotState('synced', `Đã đồng bộ Cloud lúc ${formatTimeHHMM(_lastSyncedAt)} (Bấm để đồng bộ ngay)`);
      if (typeof _onCloudApplied === 'function') _onCloudApplied();
      await pushToCloudNow();
      return true;
    }

    await pushToCloudNow();
    return true;
  } catch (e) {
    setDotState('offline', 'Tạm chưa kết nối được Cloud (dữ liệu vẫn an toàn trên máy)');
    return false;
  } finally {
    _cloudPullInFlight = false;
  }
}

export async function pushToCloudNow({ useKeepalive = false } = {}) {
  const key = getSyncKey();
  if (!key) {
    setDotState('local', 'Chưa đăng nhập — chỉ lưu trên máy');
    return false;
  }
  if (!navigator.onLine) {
    _hasPendingPush = true;
    setDotState('offline', 'Tạm mất mạng — tự đẩy lên Cloud ngay khi có mạng lại');
    return false;
  }

  const data = collectLocalSnapshot();
  const updatedAt = new Date().toISOString();
  _hasPendingPush = false;
  if (!useKeepalive) setDotState('syncing', 'Đang tự động lưu lên Cloud...');

  try {
    const res = await fetch(SYNC_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, updatedAt, data }),
      keepalive: useKeepalive
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    _lastSyncedAt = updatedAt;
    localStorage.setItem(SYNC_META_KEY, JSON.stringify({ lastSyncedAt: _lastSyncedAt }));
    setDotState('synced', `Đã tự động đồng bộ Cloud lúc ${formatTimeHHMM(_lastSyncedAt)}`);
    return true;
  } catch (e) {
    _hasPendingPush = true;
    setDotState('offline', 'Tạm mất kết nối Cloud — sẽ tự đồng bộ lại');
    return false;
  }
}

export function scheduleCloudPush() {
  if (_isApplyingCloudProfile) return;
  if (!getSyncKey()) return;
  _hasPendingPush = true;
  setDotState('syncing', 'Đang chuẩn bị tự động lưu lên Cloud...');
  if (_pushTimer) clearTimeout(_pushTimer);
  _pushTimer = setTimeout(() => {
    _pushTimer = null;
    pushToCloudNow();
  }, 1500);
}

export function initCloudSync({ onCloudApplied } = {}) {
  _onCloudApplied = onCloudApplied || null;

  try {
    const meta = JSON.parse(localStorage.getItem(SYNC_META_KEY) || '{}');
    if (meta.lastSyncedAt) _lastSyncedAt = meta.lastSyncedAt;
  } catch (e) {}

  const curKey = getSyncKey();
  if (curKey) switchExtrasNamespace(curKey);

  if (!curKey) {
    setDotState('local', 'Chưa đăng nhập — chỉ lưu trên máy');
  } else if (!navigator.onLine) {
    setDotState('offline', 'Tạm mất mạng — tự đồng bộ khi có mạng lại');
  } else {
    setDotState('synced', _lastSyncedAt ? `Đã đồng bộ Cloud lúc ${formatTimeHHMM(_lastSyncedAt)}` : 'Sẵn sàng đồng bộ Cloud');
  }

  window.addEventListener('mc-storage-dirty', () => scheduleCloudPush());

  setTimeout(() => {
    pullFromCloud({ force: true });
  }, 1200);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      pullFromCloud({ force: false });
    } else if (_hasPendingPush) {
      if (_pushTimer) { clearTimeout(_pushTimer); _pushTimer = null; }
      pushToCloudNow({ useKeepalive: true });
    }
  });

  window.addEventListener('pagehide', () => {
    if (_hasPendingPush) {
      if (_pushTimer) { clearTimeout(_pushTimer); _pushTimer = null; }
      pushToCloudNow({ useKeepalive: true });
    }
  });

  window.addEventListener('online', () => {
    setDotState('syncing', 'Đã có mạng lại — đang đồng bộ Cloud...');
    if (_hasPendingPush) pushToCloudNow();
    pullFromCloud({ force: true });
  });

  window.addEventListener('offline', () => {
    setDotState('offline', 'Tạm mất mạng — tự đồng bộ ngay khi có mạng lại');
  });

  const dot = document.getElementById('cloud-sync-dot');
  if (dot) {
    dot.addEventListener('click', e => {
      e.stopPropagation();
      pullFromCloud({ force: true });
    });
  }
}
