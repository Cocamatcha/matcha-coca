// Netlify Function v2 (ESM .mjs): Đồng bộ Cloud an toàn theo tài khoản bằng Netlify Blobs
// Endpoint: GET/POST /api/sync
import { getStore } from '@netlify/blobs';

export const config = {
  path: '/api/sync'
};

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function isValidKey(k) {
  return typeof k === 'string' && /^[a-z0-9_-]{8,96}$/i.test(k);
}

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  try {
    const store = getStore('matcha-coca-cloud-v1');
    const url = new URL(req.url);

    if (req.method === 'GET') {
      const key = url.searchParams.get('key') || '';
      if (!isValidKey(key)) {
        return new Response(JSON.stringify({ ok: false, error: 'Invalid sync key' }), { status: 400, headers: CORS_HEADERS });
      }
      const raw = await store.get(key, { type: 'text' });
      if (!raw) {
        return new Response(JSON.stringify({ ok: true, found: false }), { status: 200, headers: CORS_HEADERS });
      }
      const parsed = JSON.parse(raw);
      return new Response(JSON.stringify({
        ok: true,
        found: true,
        updatedAt: parsed.updatedAt || null,
        data: parsed.data || null
      }), { status: 200, headers: CORS_HEADERS });
    }

    if (req.method === 'POST') {
      const body = await req.json();
      const key = body && body.key;
      if (!isValidKey(key) || !body.data) {
        return new Response(JSON.stringify({ ok: false, error: 'Missing key or data' }), { status: 400, headers: CORS_HEADERS });
      }
      const payload = {
        updatedAt: body.updatedAt || new Date().toISOString(),
        data: body.data
      };
      const serialized = JSON.stringify(payload);
      if (serialized.length > 950000) {
        return new Response(JSON.stringify({ ok: false, error: 'Payload too large' }), { status: 413, headers: CORS_HEADERS });
      }
      await store.set(key, serialized);
      return new Response(JSON.stringify({ ok: true, updatedAt: payload.updatedAt }), { status: 200, headers: CORS_HEADERS });
    }

    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), { status: 405, headers: CORS_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: err && err.message ? err.message : 'Cloud sync error' }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};
