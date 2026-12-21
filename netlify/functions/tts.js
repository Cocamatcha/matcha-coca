// Netlify Function: Proxy Google Neural TTS (tiếng Việt & tiếng Anh) — miễn phí trên Netlify Free
// Route: /api/tts?lang=vi|en&text=...

exports.handler = async function (event) {
  try {
    const params = event.queryStringParameters || {};
    const lang = params.lang === 'en' ? 'en' : 'vi';
    const text = String(params.text || '').trim().slice(0, 200);

    if (!text) {
      return { statusCode: 400, body: 'Missing text' };
    }

    const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${lang}&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });

    if (!res.ok) {
      return { statusCode: 502, body: 'TTS upstream error' };
    }

    const arrayBuf = await res.arrayBuffer();
    const base64Audio = Buffer.from(arrayBuf).toString('base64');

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=604800',
        'Access-Control-Allow-Origin': '*'
      },
      body: base64Audio,
      isBase64Encoded: true
    };
  } catch (err) {
    return { statusCode: 500, body: 'TTS error' };
  }
};
