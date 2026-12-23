// Hệ thống Tự động Đồng bộ Cloud Ngầm 4 Lớp (tương tự bản JLPT N2)
// 1. Auto-Pull khi mở web (1.2s), quay lại tab (>=30s), có mạng lại (online) với khóa chống lặp
// 2. Auto-Push sau 1.5s + Chống rớt dữ liệu khi đóng tab / khóa màn hình (keepalive: true)
// 3. Chấm trạng thái sống ngay cạnh Tên bé trên thanh bar (Xanh lá / Vàng cam / Xám / Đỏ hồng)
// 4. Chuẩn hóa Tên đăng nhập + Mật khẩu/PIN để khớp tuyệt đối giữa Điện thoại, iPad và Máy tính

import { getAuthSession } from './auth.js';

const SYNC_ENDPOINT = '/api/sync';
const SYNC_META_KEY = 'matcha_coca_cloud_meta_v1';
const EXTRA_SYNC_PREFIXES = [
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

function getSyncKey() {
  const session = getAuthSession();
  if (!session || !session.syncKey) return null;
  return session.syncKey;
}

function collectLocalSnapshot() {
  const profilesRaw = localStorage.getItem('matcha_coca_profiles_v2');
  const extras = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k) continue;
    if (EXTRA_SYNC_PREFIXES.some(p => k === p || k.startsWith(p))) {
      extras[k] = localStorage.getItem(k);
    }
  }
  return {
    profilesStore: profilesRaw ? JSON.parse(profilesRaw) : null,
    extras
  };
}

function mergeChildProfile(localP, cloudP) {
  if (!localP) return cloudP;
  if (!cloudP) return localP;
  const mergedCompleted = { ...(cloudP.completedLessons || {}), ...(localP.completedLessons || {}) };
  Object.keys(cloudP.completedLessons || {}).forEach(k => {
    const c = cloudP.completedLessons[k];
    const l = localP.completedLessons && localP.completedLessons[k];
    if (l && c && (c.stars || 0) > (l.stars || 0)) mergedCompleted[k] = c;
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
    mergedPetXp[pid] = Math.max(Number((localP.petXp && localP.petXp[pid]) || 0), Number((cloudP.petXp && cloudP.petXp[pid]) || 0));
  });

  const localTotalStars = Number(localP.totalStars || 0);
  const cloudTotalStars = Number(cloudP.totalStars || 0);

  return {
    ...cloudP,
    ...localP,
    profile: { ...(cloudP.profile || {}), ...(localP.profile || {}) },
    completedLessons: mergedCompleted,
    masteredQuestions: mergedMastered,
    totalStars: Math.max(localTotalStars, cloudTotalStars),
    petEnergy: Math.max(Number(localP.petEnergy || 0), Number(cloudP.petEnergy || 0)),
    petXp: mergedPetXp,
    streak: (cloudP.streak && (!localP.streak || (cloudP.streak.count || 0) > (localP.streak.count || 0)))
      ? cloudP.streak
      : (localP.streak || cloudP.streak)
  };
}

function applyCloudSnapshot(cloudData) {
  if (!cloudData || !cloudData.profilesStore) return false;
  _isApplyingCloudProfile = true;
  try {
    const localRaw = localStorage.getItem('matcha_coca_profiles_v2');
    const localStore = localRaw ? JSON.parse(localRaw) : null;
    const cloudStore = cloudData.profilesStore;

    if (!localStore || !localStore.profiles) {
      localStorage.setItem('matcha_coca_profiles_v2', JSON.stringify(cloudStore));
    } else {
      const mergedProfiles = { ...cloudStore.profiles };
      const allIds = new Set([...Object.keys(localStore.profiles || {}), ...Object.keys(cloudStore.profiles || {})]);
      allIds.forEach(id => {
        mergedProfiles[id] = mergeChildProfile(localStore.profiles[id], cloudStore.profiles[id]);
      });
      localStorage.setItem('matcha_coca_profiles_v2', JSON.stringify({
        activeProfileId: localStore.activeProfileId || cloudStore.activeProfileId || 'coca',
        profiles: mergedProfiles
      }));
    }

    // Gộp các kho Tiếng Anh liên cấp & Bù lỗ hổng Toán nếu máy cục bộ chưa có
    if (cloudData.extras && typeof cloudData.extras === 'object') {
      Object.entries(cloudData.extras).forEach(([k, val]) => {
        if (!val) return;
        const cur = localStorage.getItem(k);
        if (!cur || String(val).length > String(cur).length) {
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
  if (!navigator.onLine) {
    setDotState('offline', 'Tạm mất mạng — sẽ tự đồng bộ ngay khi có mạng lại');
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
      return true;
    }

    // Chưa có bản lưu trên Cloud -> đẩy bản hiện tại lên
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

  // Khôi phục giờ đồng bộ gần nhất
  try {
    const meta = JSON.parse(localStorage.getItem(SYNC_META_KEY) || '{}');
    if (meta.lastSyncedAt) _lastSyncedAt = meta.lastSyncedAt;
  } catch (e) {}

  if (!getSyncKey()) {
    setDotState('local', 'Chưa đăng nhập — chỉ lưu trên máy');
  } else if (!navigator.onLine) {
    setDotState('offline', 'Tạm mất mạng — tự đồng bộ khi có mạng lại');
  } else {
    setDotState('synced', _lastSyncedAt ? `Đã đồng bộ Cloud lúc ${formatTimeHHMM(_lastSyncedAt)}` : 'Sẵn sàng đồng bộ Cloud');
  }

  // Lắng nghe mọi thay đổi từ storage.js
  window.addEventListener('mc-storage-dirty', () => scheduleCloudPush());

  // 1. Auto-Pull sau 1.2s kể từ khi mở trang để không làm chậm hiển thị
  setTimeout(() => {
    pullFromCloud({ force: true });
  }, 1200);

  // 2. Auto-Pull khi quay lại tab & Auto-Push keepalive khi ẩn tab
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (_hasPendingPush) {
        if (_pushTimer) { clearTimeout(_pushTimer); _pushTimer = null; }
        pushToCloudNow({ useKeepalive: true });
      }
    } else if (document.visibilityState === 'visible') {
      pullFromCloud({ force: false });
    }
  });

  // 3. Chống rớt dữ liệu phút chót khi đóng tab / khóa điện thoại
  window.addEventListener('pagehide', () => {
    if (_hasPendingPush) {
      if (_pushTimer) { clearTimeout(_pushTimer); _pushTimer = null; }
      pushToCloudNow({ useKeepalive: true });
    }
  });

  // 4. Tự đồng bộ ngay khi có mạng trở lại
  window.addEventListener('online', () => {
    if (_hasPendingPush) pushToCloudNow();
    else pullFromCloud({ force: true });
  });
  window.addEventListener('offline', () => {
    setDotState('offline', 'Tạm mất mạng — sẽ tự đồng bộ ngay khi có mạng lại');
  });
}
