// Trình nạp & tách nền trong suốt tự động cho Sprite nhân vật 2D trong Khu Trò Chơi
// Tự động cắt lưới 2x2 và xóa nền trắng bằng BFS từ viền (tốc độ ~4ms) để nhân vật nổi sắc nét trên mọi khung cảnh!

const imageCache = new Map();
const spriteCellCache = new Map();
const dataUrlCache = new WeakMap();
let loadedAssetsPromise = null;

export function loadImage(url) {
  if (imageCache.has(url)) return imageCache.get(url);
  const p = new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
  imageCache.set(url, p);
  return p;
}

// Xóa nền trắng từ 4 viền ngoài vào (giữ nguyên mắt trắng và áo trắng bên trong nhân vật!)
function removeWhiteBgCanvas(img, sx, sy, sw, sh) {
  const c = document.createElement('canvas');
  c.width = sw;
  c.height = sh;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

  try {
    const imgData = ctx.getImageData(0, 0, sw, sh);
    const d = imgData.data;
    const visited = new Uint8Array(sw * sh);
    const queue = new Int32Array(sw * sh);
    let head = 0;
    let tail = 0;

    const isNearWhite = idx => {
      const r = d[idx];
      const g = d[idx + 1];
      const b = d[idx + 2];
      return r > 232 && g > 232 && b > 232;
    };

    const pushIfWhite = (x, y) => {
      const pos = y * sw + x;
      if (visited[pos]) return;
      if (isNearWhite(pos * 4)) {
        visited[pos] = 1;
        queue[tail++] = pos;
      }
    };

    for (let x = 0; x < sw; x++) {
      pushIfWhite(x, 0);
      pushIfWhite(x, sh - 1);
    }
    for (let y = 0; y < sh; y++) {
      pushIfWhite(0, y);
      pushIfWhite(sw - 1, y);
    }

    while (head < tail) {
      const pos = queue[head++];
      const p4 = pos * 4;
      d[p4 + 3] = 0;
      const x = pos % sw;
      const y = (pos - x) / sw;
      if (x > 0) pushIfWhite(x - 1, y);
      if (x + 1 < sw) pushIfWhite(x + 1, y);
      if (y > 0) pushIfWhite(x, y - 1);
      if (y + 1 < sh) pushIfWhite(x, y + 1);
    }

    // Làm mịn nhẹ viền răng cưa (feather alpha)
    for (let y = 1; y < sh - 1; y++) {
      for (let x = 1; x < sw - 1; x++) {
        const pos = y * sw + x;
        const p4 = pos * 4;
        if (d[p4 + 3] === 0) continue;
        if (d[p4] > 218 && d[p4 + 1] > 218 && d[p4 + 2] > 218) {
          if (
            d[(pos - 1) * 4 + 3] === 0 ||
            d[(pos + 1) * 4 + 3] === 0 ||
            d[(pos - sw) * 4 + 3] === 0 ||
            d[(pos + sw) * 4 + 3] === 0
          ) {
            d[p4 + 3] = 70;
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
  } catch (e) {
    // Fallback giữ nguyên nếu trình duyệt hạn chế getImageData
  }
  return c;
}

export function spriteToDataUrl(canvas) {
  if (!canvas || typeof canvas.toDataURL !== 'function') return '';
  if (dataUrlCache.has(canvas)) return dataUrlCache.get(canvas);
  try {
    const url = canvas.toDataURL('image/png');
    dataUrlCache.set(canvas, url);
    return url;
  } catch (e) {
    return '';
  }
}

export async function getTransparentSpriteCell(sheetUrl, col, row, cols = 2, rows = 2) {
  const key = `${sheetUrl}:${col}:${row}:${cols}x${rows}`;
  if (spriteCellCache.has(key)) return spriteCellCache.get(key);
  const img = await loadImage(sheetUrl);
  if (!img) return null;
  const cw = Math.floor(img.width / cols);
  const ch = Math.floor(img.height / rows);
  const cellCanvas = removeWhiteBgCanvas(img, col * cw, row * ch, cw, ch);
  spriteCellCache.set(key, cellCanvas);
  return cellCanvas;
}

export function loadArcadeAssets() {
  if (loadedAssetsPromise) return loadedAssetsPromise;
  loadedAssetsPromise = Promise.all([
    getTransparentSpriteCell('./images/arcade/sprites-zombie-mine.jpg', 0, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-zombie-mine.jpg', 1, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-zombie-mine.jpg', 0, 1, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-zombie-mine.jpg', 1, 1, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-dino-ducks.jpg', 0, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-dino-ducks.jpg', 1, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-dino-ducks.jpg', 0, 1, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-dino-ducks.jpg', 1, 1, 2, 2),
    // 4 vịt đua tách nền thật
    getTransparentSpriteCell('./images/arcade/sprites-ducks-all.jpg', 0, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-ducks-all.jpg', 1, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-ducks-all.jpg', 0, 1, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-ducks-all.jpg', 1, 1, 2, 2),
    // 2 bé nhảy bao bố + 2 quái Slime RPG tách nền thật
    getTransparentSpriteCell('./images/arcade/sprites-sack-slimes.jpg', 0, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-sack-slimes.jpg', 1, 0, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-sack-slimes.jpg', 0, 1, 2, 2),
    getTransparentSpriteCell('./images/arcade/sprites-sack-slimes.jpg', 1, 1, 2, 2),
    // Nền sân khấu sạch (không cắt nhân vật bìa!)
    loadImage('./images/arcade/bg-zombie-clean.jpg'),
    loadImage('./images/arcade/bg-sack-clean.jpg'),
    loadImage('./images/arcade/cover-zombie.jpg'),
    loadImage('./images/arcade/cover-mine.jpg'),
    loadImage('./images/arcade/cover-claw.jpg'),
    loadImage('./images/arcade/cover-duck.jpg'),
    loadImage('./images/arcade/cover-sack.jpg'),
    loadImage('./images/arcade/cover-treasure.jpg'),
    loadImage('./images/arcade/cover-dino-read.jpg'),
    loadImage('./images/arcade/cover-jenga.jpg'),
    loadImage('./images/arcade/cover-rubik.jpg'),
    // Ảnh thú bông / sticker thật dùng trong Máy Gắp Quà
    loadImage('./images/avatars/dino-mint.png'),
    loadImage('./images/avatars/dino-blue.png'),
    loadImage('./images/avatars/dino-yellow.png'),
    loadImage('./images/avatars/dino-trex.png'),
    loadImage('./images/avatars/dino-egg.png'),
    loadImage('./images/brawl-stickers/bs-spike.png'),
    loadImage('./images/brawl-stickers/bs-crow.png'),
    loadImage('./images/brawl-stickers/bs-leon.png'),
    loadImage('./images/brawl-stickers/bs-sandy.png')
  ]).then(([
    heroExplorer,
    zombieWalk,
    minerHero,
    bombCrown,
    dinoHatch,
    dinoEggNest,
    captainDuck,
    sackKid,
    duckCaptain,
    duckBee,
    duckUnicorn,
    duckCrown,
    sackBoy,
    sackGirl,
    slimeGreen,
    slimeKing,
    bgZombieClean,
    bgSackClean,
    bgZombie,
    bgMine,
    bgClaw,
    bgDuck,
    bgSack,
    bgTreasure,
    bgDino,
    bgJenga,
    bgRubik,
    plushDinoMint,
    plushDinoBlue,
    plushDinoYellow,
    plushDinoTrex,
    plushDinoEgg,
    plushSpike,
    plushCrow,
    plushLeon,
    plushSandy
  ]) => ({
    heroExplorer,
    zombieWalk,
    minerHero,
    bombCrown,
    dinoHatch,
    dinoEggNest,
    captainDuck,
    sackKid,
    duckCaptain,
    duckBee,
    duckUnicorn,
    duckCrown,
    sackBoy,
    sackGirl,
    slimeGreen,
    slimeKing,
    bgZombieClean,
    bgSackClean,
    bgZombie,
    bgMine,
    bgClaw,
    bgDuck,
    bgSack,
    bgTreasure,
    bgDino,
    bgJenga,
    bgRubik,
    plushImages: [
      { img: plushDinoMint, emoji: '🦕', name: 'Khủng long Xanh' },
      { img: plushDinoBlue, emoji: '🦖', name: 'Khủng long Lam' },
      { img: plushDinoYellow, emoji: '🐥', name: 'Khủng long Vàng' },
      { img: plushDinoTrex, emoji: '🐉', name: 'T-Rex Cười' },
      { img: plushDinoEgg, emoji: '🥚', name: 'Trứng Khủng long' },
      { img: plushSpike, emoji: '🌵', name: 'Spike' },
      { img: plushCrow, emoji: '🦅', name: 'Crow' },
      { img: plushLeon, emoji: '🦎', name: 'Leon' },
      { img: plushSandy, emoji: '⭐', name: 'Sandy' }
    ]
  }));
  return loadedAssetsPromise;
}
