// Hệ thống Đăng nhập & Tạo tài khoản bé mới bằng Tên + Mật khẩu
// - Gia đình Matcha - Coca (coca, matcha, phuhuynh) giữ nguyên kho Cloud gia đình dùng chung
// - Bạn bè / bé mới tạo tài khoản riêng (Tên đăng nhập + Mật khẩu) sẽ có kho lưu trữ cục bộ
//   và kho Cloud hoàn toàn độc lập theo cặp Tên + Mật khẩu, đăng nhập được trên mọi điện thoại/iPad!

import { AVATAR_GALLERY, ensureCustomChildProfile } from './storage.js';

const AUTH_ACCOUNTS_KEY = 'matcha_coca_auth_accounts_v1';
const AUTH_SESSION_KEY = 'matcha_coca_auth_session_v1';
const SYNC_ENDPOINT = '/api/sync';
const FAMILY_USERNAMES = ['coca', 'matcha'];
const FAMILY_SYNC_KEY = 'mc_family_matcha_coca_cloud_v2';
const ADMIN_CRED_HASH = 'adm_63380543dbc92871c38eee93';

function hashAdminCreds(email, pwd) {
  const seed = 'mc_adm_2026_salt:' + String(email || '').trim().toLowerCase() + '::' + String(pwd || '').trim();
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  let h3 = 0x85ebca6b;
  for (let i = 0; i < seed.length; i++) {
    const c = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x27d4eb2d);
    h3 = Math.imul(h3 ^ (c * 31), 0x165667b1);
  }
  return 'adm_' + (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0') + (h3 >>> 0).toString(16).padStart(8, '0');
}

const DEFAULT_ACCOUNTS = [
  { username: 'coca', password: '1234', displayName: 'Bé Coca (4 tuổi)', profileId: 'coca', age: 4, avatarImg: './images/brawl-colt.png', role: 'child', isCustom: false },
  { username: 'matcha', password: '1234', displayName: 'Bé Matcha (7 tuổi)', profileId: 'matcha', age: 7, avatarImg: './images/brawl-jessie.png', role: 'child', isCustom: false }
];

export function normalizeUsername(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9_-]/g, '');
}

export function isFamilyUsername(username) {
  const raw = String(username || '').trim().toLowerCase();
  if (raw.includes('@')) return true;
  return FAMILY_USERNAMES.includes(normalizeUsername(raw));
}

export function getAuthAccounts() {
  try {
    const raw = localStorage.getItem(AUTH_ACCOUNTS_KEY);
    if (!raw) return DEFAULT_ACCOUNTS.map(a => ({ ...a }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return DEFAULT_ACCOUNTS.map(a => ({ ...a }));
    // Ẩn tài khoản phuhuynh cũ khỏi màn hình công khai (Admin nay đăng nhập kín bằng Gmail riêng)
    const filtered = parsed.filter(a => a && normalizeUsername(a.username) !== 'phuhuynh');
    return filtered.length ? filtered : DEFAULT_ACCOUNTS.map(a => ({ ...a }));
  } catch (e) {
    return DEFAULT_ACCOUNTS.map(a => ({ ...a }));
  }
}

function saveAuthAccounts(list) {
  try {
    localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(list));
  } catch (e) {}
}

export function updateAccountPassword(username, newPassword) {
  const pwd = String(newPassword || '').trim();
  if (pwd.length < 3) throw new Error('Mật khẩu cần ít nhất 3 ký tự.');
  const norm = normalizeUsername(username);
  const list = getAuthAccounts();
  const acc = list.find(a => normalizeUsername(a.username) === norm);
  if (!acc) throw new Error('Không tìm thấy tài khoản.');
  acc.password = pwd;
  acc.passwordUpdatedAt = new Date().toISOString();
  saveAuthAccounts(list);
  // Thông báo hệ thống đồng bộ Cloud biết danh sách tài khoản vừa thay đổi
  try {
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('mc-storage-dirty'));
    }
  } catch (e) {}
  // Nếu đang đăng nhập tài khoản này, cập nhật lại syncKey trong session
  const cur = getAuthSession();
  if (cur && normalizeUsername(cur.username) === norm) {
    cur.syncKey = computeSyncKey(acc.username, pwd);
    try {
      if (localStorage.getItem(AUTH_SESSION_KEY)) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(cur));
      else sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(cur));
    } catch (e) {}
  }
  return list;
}

export function mergeAuthAccountLists(localList, cloudList) {
  const map = new Map();
  const addOrMerge = acc => {
    if (!acc || !acc.username) return;
    const norm = normalizeUsername(acc.username);
    if (!norm || norm === 'phuhuynh') return;
    const existing = map.get(norm);
    if (!existing) {
      map.set(norm, { ...acc });
      return;
    }
    const existingTs = Date.parse(existing.passwordUpdatedAt || 0) || 0;
    const incomingTs = Date.parse(acc.passwordUpdatedAt || 0) || 0;
    if (incomingTs > existingTs) {
      map.set(norm, { ...existing, ...acc });
    } else if (incomingTs === existingTs && existingTs === 0) {
      // Nếu cả hai chưa từng có passwordUpdatedAt: ưu tiên mật khẩu khác mặc định '1234'
      const exDef = existing.password === '1234';
      const inDef = acc.password === '1234';
      if (exDef && !inDef) map.set(norm, { ...existing, ...acc });
    }
  };
  (Array.isArray(localList) ? localList : []).forEach(addOrMerge);
  (Array.isArray(cloudList) ? cloudList : []).forEach(addOrMerge);
  return Array.from(map.values());
}

export function computeSyncKey(username, password) {
  const normU = normalizeUsername(username);
  const normP = String(password || '').trim();
  // Nhóm tài khoản gia đình mặc định (coca / matcha / phuhuynh) dùng chung 1 kho Cloud gia đình
  if (FAMILY_USERNAMES.includes(normU)) {
    return FAMILY_SYNC_KEY;
  }
  const seed = `mc2026:${normU}:${normP}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 = Math.imul(h2 ^ ch, 0x27d4eb2d);
  }
  const hex = ((h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0'));
  return `mc_${normU.slice(0, 12) || 'user'}_${hex}`;
}

export function getAuthSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY) || sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (session && session.username) {
      const acc = getAuthAccounts().find(a => normalizeUsername(a.username) === normalizeUsername(session.username));
      if (acc) {
        const expectedKey = computeSyncKey(acc.username, acc.password);
        if (session.syncKey !== expectedKey) {
          session.syncKey = expectedKey;
          try {
            if (localStorage.getItem(AUTH_SESSION_KEY)) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
            else sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
          } catch (e) {}
        }
      }
    }
    return session;
  } catch (e) {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(getAuthSession());
}

export function isAdminSession() {
  const s = getAuthSession();
  return Boolean(s && s.role === 'admin' && s.adminProof === ADMIN_CRED_HASH);
}

export async function fetchAdminAccountsRegistry() {
  const s = getAuthSession();
  if (!isAdminSession() || !s) {
    return { ok: false, error: 'Chỉ tài khoản Admin chính chủ mới có quyền xem danh sách này.' };
  }
  try {
    const res = await fetch(`${SYNC_ENDPOINT}?action=admin_list`, {
      cache: 'no-store',
      headers: {
        'X-Admin-Proof': s.adminProof
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    return { ok: false, error: 'Chưa kết nối được máy chủ Cloud (chỉ hoạt động khi chạy trên Netlify).' };
  }
}

function reportLoginEvent(session) {
  if (!session || !session.username || typeof navigator === 'undefined' || !navigator.onLine) return;
  try {
    fetch(SYNC_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        action: 'login_event',
        meta: {
          username: session.username,
          displayName: session.displayName,
          age: session.age,
          avatarImg: session.avatarImg,
          isCustom: Boolean(session.isCustom)
        }
      })
    }).catch(() => {});
  } catch (e) {}
}

export function logout() {
  try {
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch (e) {}
}

function persistSession(acc, remember = true) {
  const session = {
    username: acc.username,
    displayName: acc.displayName,
    profileId: acc.profileId,
    age: acc.age || 5,
    avatarImg: acc.avatarImg || './images/avatars/dino-mint.png',
    role: acc.role || 'child',
    isCustom: !isFamilyUsername(acc.username),
    syncKey: computeSyncKey(acc.username, acc.password),
    loginAt: new Date().toISOString()
  };
  try {
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    if (remember) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    else sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  } catch (e) {}
  reportLoginEvent(session);
  return session;
}

export function authenticate(username, password, remember = true) {
  const rawU = String(username || '').trim().toLowerCase();
  const rawP = String(password || '').trim();

  // Xác thực kín tài khoản Admin chính chủ bằng mã băm Gmail + Mật khẩu (không lộ mật khẩu gốc)
  if (hashAdminCreds(rawU, rawP) === ADMIN_CRED_HASH) {
    const adminSession = {
      username: rawU,
      displayName: 'Ba Mẹ (Admin)',
      profileId: 'coca',
      age: 4,
      avatarImg: './images/logo-mcc-clay.png',
      role: 'admin',
      isCustom: false,
      adminProof: ADMIN_CRED_HASH,
      syncKey: FAMILY_SYNC_KEY,
      loginAt: new Date().toISOString()
    };
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      if (remember) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(adminSession));
      else sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(adminSession));
    } catch (e) {}
    reportLoginEvent(adminSession);
    return adminSession;
  }

  const u = normalizeUsername(rawU);
  const accounts = getAuthAccounts();
  const found = accounts.find(a => normalizeUsername(a.username) === u && a.password === rawP);
  if (!found) return null;
  return persistSession(found, remember);
}

// Đăng nhập thông minh: kiểm tra trên máy trước, nếu là tài khoản bé mới tạo ở máy khác
// thì tự động kiểm tra & khôi phục từ Cloud bằng đúng cặp Tên đăng nhập + Mật khẩu!
export async function authenticateAsync(username, password, remember = true) {
  const localSession = authenticate(username, password, remember);
  if (localSession) {
    return { ok: true, session: localSession, fromCloud: false };
  }

  const normU = normalizeUsername(username);
  const pwd = String(password || '').trim();
  if (!normU || pwd.length < 3) {
    return { ok: false, error: '❌ Sai tên đăng nhập hoặc mật khẩu. Vui lòng thử lại!' };
  }

  // Nếu là tài khoản gia đình (coca / matcha) đăng nhập trên thiết bị mới sau khi đã đổi mật khẩu ở máy khác:
  // Kéo danh sách mật khẩu gia đình mới nhất từ Cloud về hợp nhất rồi xác thực lại!
  if (isFamilyUsername(normU)) {
    if (navigator.onLine) {
      try {
        const res = await fetch(`${SYNC_ENDPOINT}?key=${encodeURIComponent(FAMILY_SYNC_KEY)}`, { cache: 'no-store' });
        if (res.ok) {
          const payload = await res.json();
          const cloudAccountsRaw = payload?.data?.extras?.matcha_coca_auth_accounts_v1;
          if (cloudAccountsRaw) {
            const cloudList = JSON.parse(cloudAccountsRaw);
            const merged = mergeAuthAccountLists(getAuthAccounts(), cloudList);
            saveAuthAccounts(merged);
            const retried = authenticate(username, password, remember);
            if (retried) return { ok: true, session: retried, fromCloud: true };
          }
        }
      } catch (e) {}
    }
    return { ok: false, error: '❌ Sai tên đăng nhập hoặc mật khẩu. Vui lòng thử lại!' };
  }

  if (!navigator.onLine) {
    return { ok: false, error: '❌ Chưa tìm thấy tài khoản trên máy này (đang mất mạng nên không kiểm tra được Cloud).' };
  }

  const syncKey = computeSyncKey(normU, pwd);
  try {
    const res = await fetch(`${SYNC_ENDPOINT}?key=${encodeURIComponent(syncKey)}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    if (payload && payload.ok && payload.found && payload.data) {
      const meta = payload.data.accountMeta || {};
      const profilesMap = (payload.data.profilesStore && payload.data.profilesStore.profiles) || {};
      const firstProf = Object.values(profilesMap)[0]?.profile || {};
      const profileId = meta.profileId || firstProf.id || `kid_${normU}`;
      const age = Number(meta.age || firstProf.age || 5);
      const rawName = (meta.displayName || firstProf.name || normU).split(' (')[0].trim();
      const avatarImg = meta.avatarImg || firstProf.avatarImg || './images/avatars/dino-mint.png';

      const restoredAcc = {
        username: normU,
        password: pwd,
        displayName: `${rawName} (${age} tuổi)`,
        profileId,
        age,
        avatarImg,
        role: 'child',
        isCustom: true
      };
      const list = getAuthAccounts().filter(a => normalizeUsername(a.username) !== normU);
      list.push(restoredAcc);
      saveAuthAccounts(list);

      const session = persistSession(restoredAcc, remember);
      return { ok: true, session, fromCloud: true };
    }
  } catch (e) {
    return { ok: false, error: '⚠️ Không kết nối được máy chủ đồng bộ. Vui lòng thử lại sau vài giây!' };
  }

  return { ok: false, error: '❌ Không tìm thấy tài khoản hoặc sai mật khẩu. Nếu là bé mới, hãy bấm sang thẻ "✨ Tạo bé mới"!' };
}

export async function registerChildAccount({ displayName, username, password, age = 5, avatarImg = './images/avatars/dino-mint.png', remember = true }) {
  const cleanName = String(displayName || '').trim();
  const normU = normalizeUsername(username);
  const pwd = String(password || '').trim();
  const cleanAge = Math.max(3, Math.min(11, Number(age) || 5));

  if (cleanName.length < 1) {
    return { ok: false, error: 'Vui lòng nhập tên hiển thị của bé (ví dụ: Bé Bin).' };
  }
  if (normU.length < 2 || normU.length > 24) {
    return { ok: false, error: 'Tên đăng nhập cần từ 2–24 ký tự (chữ không dấu hoặc số, ví dụ: bin, bong2020).' };
  }
  if (isFamilyUsername(normU) || ['phuhuynh', 'admin'].includes(normU) || String(username || '').includes('@')) {
    return { ok: false, error: 'Tên đăng nhập này đã được hệ thống giữ riêng. Hãy chọn tên khác cho bé nhé!' };
  }
  if (pwd.length < 3) {
    return { ok: false, error: 'Mật khẩu cần ít nhất 3 ký tự để bảo vệ dữ liệu của bé.' };
  }

  const list = getAuthAccounts();
  const existingLocal = list.find(a => normalizeUsername(a.username) === normU);
  if (existingLocal && existingLocal.password !== pwd) {
    return { ok: false, error: `Tên đăng nhập "${normU}" đã tồn tại trên máy này với mật khẩu khác. Hãy đổi tên khác (ví dụ: ${normU}2) hoặc đăng nhập!` };
  }

  // Nếu cặp Tên + Mật khẩu đã tồn tại trên Cloud thì tự động đăng nhập vào luôn (tránh ghi đè mất dữ liệu cũ)
  const syncKey = computeSyncKey(normU, pwd);
  let existedOnCloud = false;
  if (navigator.onLine) {
    try {
      const res = await fetch(`${SYNC_ENDPOINT}?key=${encodeURIComponent(syncKey)}`, { cache: 'no-store' });
      if (res.ok) {
        const payload = await res.json();
        if (payload && payload.ok && payload.found && payload.data) {
          existedOnCloud = true;
        }
      }
    } catch (e) {}
  }

  const profileId = `kid_${normU}`;
  const formattedDisplay = `${cleanName} (${cleanAge} tuổi)`;
  const newAcc = {
    username: normU,
    password: pwd,
    displayName: formattedDisplay,
    profileId,
    age: cleanAge,
    avatarImg: avatarImg || './images/avatars/dino-mint.png',
    role: 'child',
    isCustom: true
  };

  const nextList = list.filter(a => normalizeUsername(a.username) !== normU);
  nextList.push(newAcc);
  saveAuthAccounts(nextList);

  const session = persistSession(newAcc, remember);
  ensureCustomChildProfile({
    profileId,
    name: cleanName,
    age: cleanAge,
    avatarImg: newAcc.avatarImg
  });

  return { ok: true, session, isNewAccount: !existedOnCloud, restoredFromCloud: existedOnCloud };
}

export function renderLoginGate(overlayEl, { onLoginSuccess }) {
  const accounts = getAuthAccounts();
  let activeTab = 'login';
  let selectedAvatar = './images/avatars/dino-mint.png';

  const draw = () => {
    overlayEl.classList.remove('hidden');
    overlayEl.innerHTML = `
      <div class="login-card">
        <img src="./images/logo-mcc-clay.png" alt="Matcha - Coca" class="login-logo" />
        <h1 class="login-title">Matcha - Coca</h1>
        <p class="login-sub">Mỗi bé có 1 tài khoản riêng — Sao, Sticker, Thú cưng &amp; Tiến độ đồng bộ riêng theo Tên + Mật khẩu!</p>

        <div class="login-mode-tabs" role="tablist">
          <button type="button" class="login-mode-tab ${activeTab === 'login' ? 'active' : ''}" data-tab="login">🔑 Đăng nhập</button>
          <button type="button" class="login-mode-tab ${activeTab === 'register' ? 'active' : ''}" data-tab="register">✨ Tạo bé mới</button>
        </div>

        ${activeTab === 'login' ? `
          <div class="login-quick-avatars">
            ${accounts.map(a => `
              <button type="button" class="login-quick-btn" data-user="${a.username}">
                <img src="${a.avatarImg || './images/avatars/dino-mint.png'}" alt="${a.displayName}" />
                <span>${a.displayName.split(' (')[0]}</span>
              </button>
            `).join('')}
          </div>

          <form id="login-form" autocomplete="on">
            <div class="form-group">
              <label for="login-username">Tên đăng nhập của bé</label>
              <input type="text" id="login-username" name="username" class="form-input" autocomplete="username" placeholder="Nhập tên đăng nhập của bé..." required />
            </div>

            <div class="form-group">
              <label for="login-password">Mật khẩu</label>
              <div class="pwd-wrap">
                <input type="password" id="login-password" name="password" class="form-input" autocomplete="current-password" placeholder="Nhập mật khẩu..." required />
                <button type="button" class="pwd-toggle-btn" id="btn-toggle-pwd" aria-label="Hiện hoặc ẩn mật khẩu">👁️</button>
              </div>
            </div>

            <div class="form-group" style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
              <label style="display:flex; align-items:center; gap:8px; margin:0; cursor:pointer; font-weight:700; font-size:0.88rem;">
                <input type="checkbox" id="login-remember" checked />
                Ghi nhớ đăng nhập trên thiết bị này
              </label>
            </div>

            <p id="login-error" style="color:#DC2626; font-weight:800; font-size:0.86rem; min-height:20px; margin-bottom:10px; text-align:center;"></p>

            <button type="submit" id="btn-login-submit" class="btn-primary" style="width:100%; min-height:48px; font-size:1rem;">🚀 Đăng nhập vào học ngay</button>
          </form>

          <div class="login-hint-box">
            ☁️ <strong>Đã tạo bé mới ở máy khác?</strong> Chỉ cần nhập đúng <strong>Tên đăng nhập + Mật khẩu</strong> để tự động kéo toàn bộ dữ liệu về máy này!<br/>
            👶 <strong>Bạn mới dùng lần đầu?</strong> Bấm thẻ <strong>"✨ Tạo bé mới"</strong> ở trên để tạo hồ sơ riêng không bị lẫn nhé.
          </div>
        ` : `
          <form id="register-form" autocomplete="off">
            <div class="form-group">
              <label for="reg-display-name">Tên gọi của bé</label>
              <input type="text" id="reg-display-name" class="form-input" placeholder="Ví dụ: Bé Bin, Bông, Minh Anh..." required />
            </div>

            <div style="display:grid; grid-template-columns: 1.2fr 0.8fr; gap:10px;">
              <div class="form-group">
                <label for="reg-username">Tên đăng nhập (viết liền)</label>
                <input type="text" id="reg-username" class="form-input" placeholder="vd: bin, bong20" required />
              </div>
              <div class="form-group">
                <label for="reg-age">Độ tuổi</label>
                <select id="reg-age" class="form-input">
                  <option value="3">3 tuổi (Mầm non)</option>
                  <option value="4">4 tuổi (Mầm non)</option>
                  <option value="5" selected>5 tuổi (Tiền tiểu học)</option>
                  <option value="6">6 tuổi (Lớp 1)</option>
                  <option value="7">7 tuổi (Lớp 2)</option>
                  <option value="8">8 tuổi (Lớp 3)</option>
                  <option value="9">9 tuổi (Lớp 4)</option>
                  <option value="10">10 tuổi (Lớp 5)</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="reg-password">Mật khẩu riêng (từ 3 ký tự trở lên)</label>
              <div class="pwd-wrap">
                <input type="password" id="reg-password" class="form-input" placeholder="Ví dụ: 1234 hoặc ngày sinh bé..." required />
                <button type="button" class="pwd-toggle-btn" id="btn-toggle-reg-pwd" aria-label="Hiện hoặc ẩn mật khẩu">👁️</button>
              </div>
            </div>

            <div class="form-group">
              <label>Chọn nhân vật đại diện cho bé</label>
              <div class="reg-avatar-strip" id="reg-avatar-picker">
                ${AVATAR_GALLERY.map(av => `
                  <button type="button" class="reg-avatar-opt ${av.img === selectedAvatar ? 'active' : ''}" data-av="${av.img}" title="${av.name}">
                    <img src="${av.img}" alt="${av.name}" />
                  </button>
                `).join('')}
              </div>
            </div>

            <p id="reg-error" style="color:#DC2626; font-weight:800; font-size:0.86rem; min-height:20px; margin-bottom:10px; text-align:center;"></p>

            <button type="submit" id="btn-reg-submit" class="btn-primary" style="width:100%; min-height:48px; font-size:1rem;">🎉 Tạo tài khoản &amp; Vào học ngay</button>
          </form>

          <div class="login-hint-box">
            🔒 Dữ liệu học tập, Xu đổi Sticker, Thú cưng &amp; Bài thi của bé sẽ tự động đồng bộ Cloud theo đúng <strong>Tên đăng nhập + Mật khẩu</strong> này, hoàn toàn tách biệt với các bé khác!
          </div>
        `}
      </div>
    `;

    overlayEl.querySelectorAll('.login-mode-tab').forEach(btn => {
      btn.onclick = () => {
        activeTab = btn.dataset.tab;
        draw();
      };
    });

    if (activeTab === 'login') {
      const userInput = overlayEl.querySelector('#login-username');
      const pwdInput = overlayEl.querySelector('#login-password');
      const errEl = overlayEl.querySelector('#login-error');
      const submitBtn = overlayEl.querySelector('#btn-login-submit');

      overlayEl.querySelectorAll('.login-quick-btn').forEach(btn => {
        btn.onclick = () => {
          overlayEl.querySelectorAll('.login-quick-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          userInput.value = btn.dataset.user;
          errEl.textContent = '';
          pwdInput.focus();
        };
      });

      overlayEl.querySelector('#btn-toggle-pwd').onclick = () => {
        const isPwd = pwdInput.type === 'password';
        pwdInput.type = isPwd ? 'text' : 'password';
        overlayEl.querySelector('#btn-toggle-pwd').textContent = isPwd ? '🙈' : '👁️';
      };

      overlayEl.querySelector('#login-form').onsubmit = async e => {
        e.preventDefault();
        const remember = overlayEl.querySelector('#login-remember').checked;
        errEl.textContent = '';
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ Đang kiểm tra & đồng bộ...';
        const res = await authenticateAsync(userInput.value, pwdInput.value, remember);
        submitBtn.disabled = false;
        submitBtn.textContent = '🚀 Đăng nhập vào học ngay';
        if (!res.ok) {
          errEl.textContent = res.error;
          return;
        }
        overlayEl.classList.add('hidden');
        if (onLoginSuccess) onLoginSuccess(res.session, { isNewAccount: false, fromCloud: res.fromCloud });
      };
    } else {
      const nameInput = overlayEl.querySelector('#reg-display-name');
      const userInput = overlayEl.querySelector('#reg-username');
      const pwdInput = overlayEl.querySelector('#reg-password');
      const ageSelect = overlayEl.querySelector('#reg-age');
      const errEl = overlayEl.querySelector('#reg-error');
      const submitBtn = overlayEl.querySelector('#btn-reg-submit');
      let userEditedSlug = false;

      userInput.addEventListener('input', () => { userEditedSlug = true; });
      nameInput.addEventListener('input', () => {
        if (!userEditedSlug) {
          const slug = normalizeUsername(nameInput.value.replace(/^bé\s+/i, ''));
          userInput.value = slug.slice(0, 18);
        }
      });

      overlayEl.querySelector('#btn-toggle-reg-pwd').onclick = () => {
        const isPwd = pwdInput.type === 'password';
        pwdInput.type = isPwd ? 'text' : 'password';
        overlayEl.querySelector('#btn-toggle-reg-pwd').textContent = isPwd ? '🙈' : '👁️';
      };

      overlayEl.querySelectorAll('.reg-avatar-opt').forEach(btn => {
        btn.onclick = () => {
          selectedAvatar = btn.dataset.av;
          overlayEl.querySelectorAll('.reg-avatar-opt').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        };
      });

      overlayEl.querySelector('#register-form').onsubmit = async e => {
        e.preventDefault();
        errEl.textContent = '';
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ Đang tạo kho học tập riêng...';
        const res = await registerChildAccount({
          displayName: nameInput.value,
          username: userInput.value,
          password: pwdInput.value,
          age: Number(ageSelect.value),
          avatarImg: selectedAvatar,
          remember: true
        });
        submitBtn.disabled = false;
        submitBtn.textContent = '🎉 Tạo tài khoản & Vào học ngay';
        if (!res.ok) {
          errEl.textContent = res.error;
          return;
        }
        overlayEl.classList.add('hidden');
        if (onLoginSuccess) {
          onLoginSuccess(res.session, { isNewAccount: res.isNewAccount, fromCloud: res.restoredFromCloud });
        }
      };
    }
  };

  draw();
}
