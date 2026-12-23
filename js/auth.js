// Hệ thống Đăng nhập bằng Tên & Mật khẩu cho gia đình Matcha - Coca (lưu cục bộ trên trình duyệt)
// Hỗ trợ 3 tài khoản cài sẵn (ba mẹ đổi mật khẩu được trong Góc Phụ huynh) + Ghi nhớ đăng nhập

const AUTH_ACCOUNTS_KEY = 'matcha_coca_auth_accounts_v1';
const AUTH_SESSION_KEY = 'matcha_coca_auth_session_v1';

const DEFAULT_ACCOUNTS = [
  { username: 'coca', password: '1234', displayName: 'Bé Coca (4 tuổi)', profileId: 'coca', avatarImg: './images/brawl-colt.png', role: 'child' },
  { username: 'matcha', password: '1234', displayName: 'Bé Matcha (7 tuổi)', profileId: 'matcha', avatarImg: './images/brawl-jessie.png', role: 'child' },
  { username: 'phuhuynh', password: '123456', displayName: 'Ba Mẹ (Phụ huynh)', profileId: 'matcha', avatarImg: './images/logo-brawl-star.png', role: 'parent' }
];

export function getAuthAccounts() {
  try {
    const raw = localStorage.getItem(AUTH_ACCOUNTS_KEY);
    if (!raw) return DEFAULT_ACCOUNTS.map(a => ({ ...a }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return DEFAULT_ACCOUNTS.map(a => ({ ...a }));
    return parsed;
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
  const list = getAuthAccounts();
  const acc = list.find(a => a.username.toLowerCase() === String(username).toLowerCase());
  if (!acc) throw new Error('Không tìm thấy tài khoản.');
  acc.password = pwd;
  saveAuthAccounts(list);
  return list;
}

function computeSyncKey(username, password) {
  const normU = String(username || '').trim().toLowerCase().replace(/\s+/g, '');
  const normP = String(password || '').trim();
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
  return `mc_${normU.replace(/[^a-z0-9]/g, '').slice(0, 12) || 'user'}_${hex}`;
}

export function getAuthSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY) || sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (session && !session.syncKey && session.username) {
      const acc = getAuthAccounts().find(a => a.username.toLowerCase() === String(session.username).toLowerCase());
      if (acc) {
        session.syncKey = computeSyncKey(acc.username, acc.password);
        try { localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session)); } catch (e) {}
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

export function logout() {
  try {
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch (e) {}
}

export function authenticate(username, password, remember = true) {
  const u = String(username || '').trim().toLowerCase();
  const p = String(password || '').trim();
  const accounts = getAuthAccounts();
  const found = accounts.find(a => a.username.toLowerCase() === u && a.password === p);
  if (!found) return null;

  const session = {
    username: found.username,
    displayName: found.displayName,
    profileId: found.profileId,
    role: found.role,
    syncKey: computeSyncKey(found.username, found.password),
    loginAt: new Date().toISOString()
  };
  try {
    if (remember) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    else sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  } catch (e) {}
  return session;
}

export function renderLoginGate(overlayEl, { onLoginSuccess }) {
  const accounts = getAuthAccounts();
  overlayEl.classList.remove('hidden');
  overlayEl.innerHTML = `
    <div class="login-card">
      <img src="./images/logo-brawl-star.png" alt="Matcha - Coca" class="login-logo" />
      <h1 class="login-title">Matcha - Coca</h1>
      <p class="login-sub">Chọn nhanh nhân vật hoặc nhập tên đăng nhập &amp; mật khẩu để vào học!</p>

      <div class="login-quick-avatars">
        ${accounts.map(a => `
          <button type="button" class="login-quick-btn" data-user="${a.username}">
            <img src="${a.avatarImg}" alt="${a.displayName}" />
            <span>${a.displayName.split(' (')[0]}</span>
          </button>
        `).join('')}
      </div>

      <form id="login-form" autocomplete="on">
        <div class="form-group">
          <label for="login-username">Tên đăng nhập</label>
          <input type="text" id="login-username" name="username" class="form-input" autocomplete="username" placeholder="coca, matcha hoặc phuhuynh" required />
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

        <p id="login-error" style="color:#DC2626; font-weight:800; font-size:0.88rem; min-height:20px; margin-bottom:10px; text-align:center;"></p>

        <button type="submit" class="btn-primary" style="width:100%; min-height:48px; font-size:1rem;">🚀 Đăng nhập vào học ngay</button>
      </form>

      <div class="login-hint-box">
        💡 <strong>Mặc định:</strong> <code>coca</code> / <code>1234</code> • <code>matcha</code> / <code>1234</code> • <code>phuhuynh</code> / <code>123456</code><br/>
        (Ba mẹ có thể đổi mật khẩu riêng trong <strong>Góc Phụ huynh</strong>)
      </div>
    </div>
  `;

  const userInput = overlayEl.querySelector('#login-username');
  const pwdInput = overlayEl.querySelector('#login-password');
  const errEl = overlayEl.querySelector('#login-error');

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

  overlayEl.querySelector('#login-form').onsubmit = e => {
    e.preventDefault();
    const remember = overlayEl.querySelector('#login-remember').checked;
    const session = authenticate(userInput.value, pwdInput.value, remember);
    if (!session) {
      errEl.textContent = '❌ Sai tên đăng nhập hoặc mật khẩu. Vui lòng thử lại!';
      return;
    }
    overlayEl.classList.add('hidden');
    if (onLoginSuccess) onLoginSuccess(session);
  };
}
