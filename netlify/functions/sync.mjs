// Netlify Function v2 (ESM .mjs): Đồng bộ Cloud an toàn + Chống truy cập trái phép + Sổ theo dõi tài khoản cho Admin
// Endpoint: GET/POST /api/sync
import { getStore } from '@netlify/blobs';

export const config = {
  path: '/api/sync'
};

const ADMIN_REGISTRY_KEY = '__admin_registry_v1';
const ADMIN_CRED_HASH = 'adm_63380543dbc92871c38eee93';

function getAllowedOrigin(req) {
  const origin = req.headers.get('origin') || '';
  if (!origin) return 'https://matcha-coca.netlify.app';
  try {
    const u = new URL(origin);
    const host = u.hostname.toLowerCase();
    if (
      host === 'matcha-coca.netlify.app' ||
      host.endsWith('.netlify.app') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    ) {
      return origin;
    }
  } catch (e) {}
  return null;
}

function buildHeaders(origin) {
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': origin || 'https://matcha-coca.netlify.app',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Proof',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store'
  };
}

function isValidKey(k) {
  // Chặn tuyệt đối các key nội bộ bắt đầu bằng __
  return typeof k === 'string' && !k.startsWith('__') && /^mc_[a-z0-9_-]{6,92}$/i.test(k);
}

function isAuthorizedAdmin(req) {
  const proof = String(req.headers.get('x-admin-proof') || '').trim();
  const expected = (typeof process !== 'undefined' && process.env && process.env.ADMIN_CRED_HASH) || ADMIN_CRED_HASH;
  return proof.length > 10 && proof === expected;
}

function parseDeviceHint(ua) {
  const s = String(ua || '');
  if (/iPad/i.test(s)) return 'iPad';
  if (/iPhone/i.test(s)) return 'iPhone';
  if (/Android/i.test(s)) return /Mobile/i.test(s) ? 'Điện thoại Android' : 'Máy tính bảng Android';
  if (/Macintosh|Mac OS X/i.test(s)) return 'MacBook / iMac';
  if (/Windows/i.test(s)) return 'Máy tính Windows';
  return 'Trình duyệt web';
}

async function upsertAdminRegistry(store, entry) {
  if (!entry || !entry.username) return;
  try {
    const raw = await store.get(ADMIN_REGISTRY_KEY, { type: 'text' });
    const reg = raw ? JSON.parse(raw) : { accounts: {}, updatedAt: null };
    reg.accounts = reg.accounts || {};

    const uKey = String(entry.username).trim().toLowerCase();
    const prev = reg.accounts[uKey] || {
      username: uKey,
      firstSeenAt: new Date().toISOString(),
      loginCount: 0
    };

    const nowIso = new Date().toISOString();
    reg.accounts[uKey] = {
      ...prev,
      username: uKey,
      displayName: entry.displayName || prev.displayName || uKey,
      age: entry.age !== undefined ? entry.age : prev.age,
      avatarImg: entry.avatarImg || prev.avatarImg || './images/avatars/dino-mint.png',
      isCustom: entry.isCustom !== undefined ? Boolean(entry.isCustom) : Boolean(prev.isCustom),
      totalStars: entry.totalStars !== undefined ? Number(entry.totalStars) : (prev.totalStars || 0),
      coins: entry.coins !== undefined ? Number(entry.coins) : (prev.coins || 0),
      completedLessonsCount: entry.completedLessonsCount !== undefined ? Number(entry.completedLessonsCount) : (prev.completedLessonsCount || 0),
      unlockedStickersCount: entry.unlockedStickersCount !== undefined ? Number(entry.unlockedStickersCount) : (prev.unlockedStickersCount || 0),
      device: entry.device || prev.device || 'Trình duyệt web',
      lastLoginAt: entry.isLoginEvent ? nowIso : (prev.lastLoginAt || nowIso),
      lastSyncAt: nowIso,
      loginCount: entry.isLoginEvent ? (Number(prev.loginCount || 0) + 1) : Math.max(1, Number(prev.loginCount || 0))
    };
    reg.updatedAt = nowIso;
    await store.set(ADMIN_REGISTRY_KEY, JSON.stringify(reg));
  } catch (e) {
    // Không làm gián đoạn luồng đồng bộ chính nếu ghi sổ phụ gặp lỗi
  }
}

export default async (req) => {
  const allowedOrigin = getAllowedOrigin(req);
  if (allowedOrigin === null) {
    return new Response(JSON.stringify({ ok: false, error: 'Forbidden origin' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }
  const headers = buildHeaders(allowedOrigin);

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  try {
    const store = getStore('matcha-coca-cloud-v1');
    const url = new URL(req.url);
    const action = url.searchParams.get('action') || '';

    // Endpoint riêng cho Admin (phuhuynh) xem danh sách toàn bộ tài khoản đã đăng nhập
    if (req.method === 'GET' && action === 'admin_list') {
      if (!isAuthorizedAdmin(req)) {
        return new Response(JSON.stringify({ ok: false, error: 'Admin access required' }), { status: 403, headers });
      }
      const raw = await store.get(ADMIN_REGISTRY_KEY, { type: 'text' });
      const reg = raw ? JSON.parse(raw) : { accounts: {}, updatedAt: null };
      const list = Object.values(reg.accounts || {}).sort((a, b) =>
        (Date.parse(b.lastSyncAt || b.lastLoginAt || 0) || 0) - (Date.parse(a.lastSyncAt || a.lastLoginAt || 0) || 0)
      );
      return new Response(JSON.stringify({ ok: true, accounts: list, updatedAt: reg.updatedAt }), { status: 200, headers });
    }

    if (req.method === 'GET') {
      const key = url.searchParams.get('key') || '';
      if (!isValidKey(key)) {
        return new Response(JSON.stringify({ ok: false, error: 'Invalid sync key' }), { status: 400, headers });
      }
      const raw = await store.get(key, { type: 'text' });
      if (!raw) {
        return new Response(JSON.stringify({ ok: true, found: false }), { status: 200, headers });
      }
      const parsed = JSON.parse(raw);
      return new Response(JSON.stringify({
        ok: true,
        found: true,
        updatedAt: parsed.updatedAt || null,
        data: parsed.data || null
      }), { status: 200, headers });
    }

    if (req.method === 'POST') {
      const body = await req.json();
      const device = parseDeviceHint(req.headers.get('user-agent'));

      // Ghi nhận sự kiện đăng nhập / tạo tài khoản mới vào Sổ Admin
      if (body && body.action === 'login_event' && body.meta && body.meta.username) {
        await upsertAdminRegistry(store, {
          ...body.meta,
          device,
          isLoginEvent: true
        });
        return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
      }

      const key = body && body.key;
      if (!isValidKey(key) || !body.data) {
        return new Response(JSON.stringify({ ok: false, error: 'Missing key or data' }), { status: 400, headers });
      }
      const payload = {
        updatedAt: body.updatedAt || new Date().toISOString(),
        data: body.data
      };
      const serialized = JSON.stringify(payload);
      if (serialized.length > 950000) {
        return new Response(JSON.stringify({ ok: false, error: 'Payload too large' }), { status: 413, headers });
      }
      await store.set(key, serialized);

      // Cập nhật thống kê mới nhất vào Sổ Admin (tuyệt đối không lưu mật khẩu)
      const meta = body.data.accountMeta || null;
      const profilesMap = (body.data.profilesStore && body.data.profilesStore.profiles) || {};
      if (meta && meta.username) {
        const activePid = (body.data.profilesStore && body.data.profilesStore.activeProfileId) || meta.profileId;
        const prof = profilesMap[activePid] || Object.values(profilesMap)[0] || {};
        await upsertAdminRegistry(store, {
          username: meta.username,
          displayName: meta.displayName || (prof.profile && prof.profile.name) || meta.username,
          age: meta.age || (prof.profile && prof.profile.age),
          avatarImg: meta.avatarImg || (prof.profile && prof.profile.avatarImg),
          isCustom: Boolean(meta.isCustom),
          totalStars: prof.totalStars || 0,
          coins: prof.coins || 0,
          completedLessonsCount: Object.keys(prof.completedLessons || {}).length,
          unlockedStickersCount: Array.isArray(prof.unlockedStickers) ? prof.unlockedStickers.length : 0,
          device,
          isLoginEvent: false
        });
      }

      return new Response(JSON.stringify({ ok: true, updatedAt: payload.updatedAt }), { status: 200, headers });
    }

    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), { status: 405, headers });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: err && err.message ? err.message : 'Cloud sync error' }), {
      status: 500,
      headers
    });
  }
};
