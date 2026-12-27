// Shared Media Renderer cho toàn bộ 5 cấp Tiếng Anh liên cấp
// Hỗ trợ: sprite (sheet/cols/rows/x/y + fallback an toàn), color, emoji_or_text
import { sound } from '../audio.js';
import { renderClayVisual } from '../clayIcons.js';

const spriteCheckCache = new Map();

function checkSheetAvailable(sheetPath) {
  if (!sheetPath) return Promise.resolve(false);
  if (spriteCheckCache.has(sheetPath)) return spriteCheckCache.get(sheetPath);

  const p = new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = sheetPath;
  });
  spriteCheckCache.set(sheetPath, p);
  return p;
}

export function renderMediaHtml(media, fallbackText = '🌟', size = 'md') {
  const safeFallback = (media && media.fallback) || fallbackText || '🌟';
  const sizeClass = `en-media-${size}`;

  if (!media || !media.type) {
    return `<div class="en-media ${sizeClass} en-media-emoji">${safeFallback}</div>`;
  }

  if (media.type === 'color') {
    const colorVal = media.value || '#FF7A59';
    return `
      <div class="en-media ${sizeClass} en-media-color-wrap" aria-label="${colorVal}">
        <span class="en-color-swatch" style="background:${colorVal};"></span>
      </div>
    `;
  }

  if (media.type === 'sprite') {
    const cols = Number(media.cols) || 1;
    const rows = Number(media.rows) || 1;
    const x = Number(media.x) || 0;
    const y = Number(media.y) || 0;
    const posX = cols > 1 ? (x / (cols - 1)) * 100 : 0;
    const posY = rows > 1 ? (y / (rows - 1)) * 100 : 0;
    const sheet = media.sheet || '';

    return `
      <div class="en-media ${sizeClass} en-media-sprite"
           data-sheet="${sheet}"
           data-bg-size="${cols * 100}% ${rows * 100}%"
           data-bg-pos="${posX}% ${posY}%">
        <span class="en-sprite-fallback">${safeFallback}</span>
      </div>
    `;
  }

  // Default: emoji_or_text -> ưu tiên icon 3D đất sét đồng bộ
  const val = media.value || safeFallback;
  const claySize = size === 'lg' ? 'lg' : size === 'sm' ? 'sm' : 'md';
  const clayHtml = renderClayVisual(val, claySize);
  if (clayHtml && !clayHtml.includes('clay-fallback-bubble')) {
    return `<div class="en-media ${sizeClass} en-media-clay">${clayHtml}</div>`;
  }
  const isShortEmoji = [...String(val)].length <= 3;
  return `<div class="en-media ${sizeClass} ${isShortEmoji ? 'en-media-emoji' : 'en-media-text'}">${val}</div>`;
}

// Sau khi gắn HTML vào DOM, kiểm tra các sprite sheet (nếu có file ảnh thật thì hiện sprite, thiếu ảnh thì giữ fallback an toàn không báo lỗi)
export function hydrateSprites(rootEl) {
  if (!rootEl) return;
  const nodes = rootEl.querySelectorAll('.en-media-sprite[data-sheet]');
  nodes.forEach(node => {
    const sheet = node.dataset.sheet;
    if (!sheet) return;
    checkSheetAvailable(sheet).then(ok => {
      if (ok && node.isConnected) {
        node.style.backgroundImage = `url("${sheet}")`;
        node.style.backgroundSize = node.dataset.bgSize;
        node.style.backgroundPosition = node.dataset.bgPos;
        node.classList.add('sprite-loaded');
      }
    });
  });
}

export function speakEnglish(text, rate = 0.88) {
  sound.speak(text, 'en-US', rate);
}

export function speakEnglishSlow(text) {
  sound.speak(text, 'en-US', 0.68);
}

export function stopSpeaking() {
  try {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } catch (e) {}
}
