// Bộ chuyển đổi Icon 3D Đất Sét thống nhất cho toàn bộ UI & Bài tập của bé
// Kết hợp 10 bảng PNG đã vẽ + SVG 3D đất sét bóng bẩy cho Hình khối, Màu sắc, Số đếm, Mũi tên & Đồng hồ

const OBJECT_EMOJI_MAP = {
  // Bảng 1: ui-icons-objects.png (16 hình cơ bản)
  '🐘': { sheet: 'clay-obj', pos: 'obj-0-0' },
  '🐭': { sheet: 'clay-obj', pos: 'obj-1-0' },
  '🍎': { sheet: 'clay-obj', pos: 'obj-2-0' },
  '🍌': { sheet: 'clay-obj', pos: 'obj-3-0' },
  '🐶': { sheet: 'clay-obj', pos: 'obj-0-1' },
  '🐱': { sheet: 'clay-obj', pos: 'obj-1-1' },
  '🐰': { sheet: 'clay-obj', pos: 'obj-2-1' },
  '🍓': { sheet: 'clay-obj', pos: 'obj-3-1' },
  '🚗': { sheet: 'clay-obj', pos: 'obj-0-2' },
  '✈️': { sheet: 'clay-obj', pos: 'obj-1-2' },
  '🚢': { sheet: 'clay-obj', pos: 'obj-2-2' },
  '⭐': { sheet: 'clay-obj', pos: 'obj-3-2' },
  '🍉': { sheet: 'clay-obj', pos: 'obj-0-3' },
  '🍇': { sheet: 'clay-obj', pos: 'obj-1-3' },
  '🦒': { sheet: 'clay-obj', pos: 'obj-2-3' },
  '🦆': { sheet: 'clay-obj', pos: 'obj-3-3' },

  // Bảng 2: clay-animals.png (16 động vật 3D đất sét)
  '🐻': { sheet: 'clay-ani', pos: 'obj-0-0' },
  '🐬': { sheet: 'clay-ani', pos: 'obj-2-0' },
  '🐙': { sheet: 'clay-ani', pos: 'obj-3-0' },
  '🐢': { sheet: 'clay-ani', pos: 'obj-0-1' },
  '🐸': { sheet: 'clay-ani', pos: 'obj-1-1' },
  '🦋': { sheet: 'clay-ani', pos: 'obj-2-1' },
  '🐝': { sheet: 'clay-ani', pos: 'obj-3-1' },
  '🦉': { sheet: 'clay-ani', pos: 'obj-0-2' },
  '🦊': { sheet: 'clay-ani', pos: 'obj-1-2' },
  '🦅': { sheet: 'clay-ani', pos: 'obj-2-2' },
  '🐟': { sheet: 'clay-ani', pos: 'obj-3-2' },
  '🐠': { sheet: 'clay-ani', pos: 'obj-3-2' },
  '🦀': { sheet: 'clay-ani', pos: 'obj-0-3' },
  '🐞': { sheet: 'clay-ani', pos: 'obj-1-3' },
  '🐦': { sheet: 'clay-ani', pos: 'obj-2-3' },
  '🐵': { sheet: 'clay-ani', pos: 'obj-3-3' },

  // Bảng 3: clay-vehicles-toys.png (16 phương tiện, đồ chơi & món ăn)
  '🚌': { sheet: 'clay-veh', pos: 'obj-0-0' },
  '🚒': { sheet: 'clay-veh', pos: 'obj-1-0' },
  '🚂': { sheet: 'clay-veh', pos: 'obj-2-0' },
  '🚁': { sheet: 'clay-veh', pos: 'obj-3-0' },
  '🚲': { sheet: 'clay-veh', pos: 'obj-0-1' },
  '🚀': { sheet: 'clay-veh', pos: 'obj-1-1' },
  '⛵': { sheet: 'clay-veh', pos: 'obj-2-1' },
  '🤖': { sheet: 'clay-veh', pos: 'obj-3-1' },
  '🎈': { sheet: 'clay-veh', pos: 'obj-0-2' },
  '🎁': { sheet: 'clay-veh', pos: 'obj-1-2' },
  '📏': { sheet: 'clay-veh', pos: 'obj-2-2' },
  '🎂': { sheet: 'clay-veh', pos: 'obj-3-2' },
  '🧁': { sheet: 'clay-veh', pos: 'obj-0-3' },
  '🍦': { sheet: 'clay-veh', pos: 'obj-1-3' },
  '🍕': { sheet: 'clay-veh', pos: 'obj-2-3' },
  '🍔': { sheet: 'clay-veh', pos: 'obj-3-3' },

  // Bảng 4: clay-food-nature.png (16 hoa quả & thiên nhiên)
  '🍊': { sheet: 'clay-nat', pos: 'obj-0-0' },
  '🍋': { sheet: 'clay-nat', pos: 'obj-1-0' },
  '🥭': { sheet: 'clay-nat', pos: 'obj-2-0' },
  '🍍': { sheet: 'clay-nat', pos: 'obj-3-0' },
  '🍑': { sheet: 'clay-nat', pos: 'obj-0-1' },
  '🍅': { sheet: 'clay-nat', pos: 'obj-1-1' },
  '🍄': { sheet: 'clay-nat', pos: 'obj-2-1' },
  '🌹': { sheet: 'clay-nat', pos: 'obj-3-1' },
  '🌻': { sheet: 'clay-nat', pos: 'obj-0-2' },
  '🌳': { sheet: 'clay-nat', pos: 'obj-1-2' },
  '☀️': { sheet: 'clay-nat', pos: 'obj-2-2' },
  '🌙': { sheet: 'clay-nat', pos: 'obj-3-2' },
  '🌈': { sheet: 'clay-nat', pos: 'obj-0-3' },
  '☁️': { sheet: 'clay-nat', pos: 'obj-1-3' },
  '🌊': { sheet: 'clay-nat', pos: 'obj-2-3' },
  '💎': { sheet: 'clay-nat', pos: 'obj-3-3' },

  // Bảng 5: clay-school-daily.png (16 đồ dùng học tập & đời sống)
  '🎒': { sheet: 'clay-sch', pos: 'obj-0-0' },
  '📖': { sheet: 'clay-sch', pos: 'obj-1-0' },
  '📚': { sheet: 'clay-sch', pos: 'obj-1-0' },
  '✏️': { sheet: 'clay-sch', pos: 'obj-2-0' },
  '✂️': { sheet: 'clay-sch', pos: 'obj-3-0' },
  '⏰': { sheet: 'clay-sch', pos: 'obj-0-1' },
  '☂️': { sheet: 'clay-sch', pos: 'obj-1-1' },
  '👟': { sheet: 'clay-sch', pos: 'obj-2-1' },
  '🧢': { sheet: 'clay-sch', pos: 'obj-3-1' },
  '🕶️': { sheet: 'clay-sch', pos: 'obj-0-2' },
  '🪥': { sheet: 'clay-sch', pos: 'obj-1-2' },
  '📦': { sheet: 'clay-sch', pos: 'obj-2-2' },
  '👑': { sheet: 'clay-sch', pos: 'obj-3-2' },
  '🎸': { sheet: 'clay-sch', pos: 'obj-0-3' },
  '📷': { sheet: 'clay-sch', pos: 'obj-1-3' },
  '🔑': { sheet: 'clay-sch', pos: 'obj-2-3' },
  '🔋': { sheet: 'clay-sch', pos: 'obj-3-3' },

  // Bổ sung từ bảng UI, Grade 3 & Icon thẻ bài Tiền tiểu học / Tiểu học
  '🥚': { sheet: 'clay-extra', pos: 'clay-pos-1-0' },
  '🧺': { sheet: 'clay-wb', pos: 'wb-pos-1-1' },
  '🧭': { sheet: 'clay-wb', pos: 'wb-pos-3-0' },
  '🔍': { sheet: 'clay-wb', pos: 'wb-pos-0-0' },
  '⚽': { sheet: 'clay-art2', pos: 'obj-3-2' },
  '✍️': { sheet: 'clay-sch', pos: 'obj-2-0' },
  '🖍️': { sheet: 'clay-sch', pos: 'obj-2-0' },
  '📝': { sheet: 'clay-tabs', pos: 'clay-pos-2-0' },
  '🔢': { sheet: 'clay-wb', pos: 'wb-pos-0-1' },
  '➕': { sheet: 'clay-wb', pos: 'wb-pos-0-1' },
  '✖️': { sheet: 'clay-wb', pos: 'wb-pos-0-1' },
  '⚖️': { sheet: 'clay-wb', pos: 'wb-pos-3-0' },
  '🎯': { sheet: 'clay-main', pos: 'clay-pos-1-1' },
  '🌍': { sheet: 'clay-main', pos: 'clay-pos-0-1' },
  '🇬🇧': { sheet: 'clay-main', pos: 'clay-pos-0-1' },
  '📐': { sheet: 'clay-veh', pos: 'obj-2-2' },
  '🧠': { sheet: 'clay-wb', pos: 'wb-pos-2-0' },
  '🔬': { sheet: 'clay-wb', pos: 'wb-pos-0-0' },
  '🎨': { sheet: 'clay-art2', pos: 'obj-0-1' },
  '🐾': { sheet: 'clay-ani', pos: 'obj-0-0' },
  '🔤': { sheet: 'clay-tabs', pos: 'clay-pos-0-0' },
  '🧮': { sheet: 'clay-wb', pos: 'wb-pos-0-1' },
  '🍝': { sheet: 'clay-veh', pos: 'obj-2-3' },
  '🍿': { sheet: 'clay-veh', pos: 'obj-0-3' },
  '🎉': { sheet: 'clay-veh', pos: 'obj-1-2' },
  '🪁': { sheet: 'clay-veh', pos: 'obj-0-2' },
  '🏡': { sheet: 'clay-nat', pos: 'obj-1-2' },
  '🏖️': { sheet: 'clay-nat', pos: 'obj-2-3' },
  '🛣️': { sheet: 'clay-nat', pos: 'obj-0-3' },
  '🏞️': { sheet: 'clay-nat', pos: 'obj-2-3' },
  '🏫': { sheet: 'clay-sch', pos: 'obj-0-0' },
  '🚜': { sheet: 'clay-veh', pos: 'obj-0-0' },
  '❓': { sheet: 'clay-wb', pos: 'wb-pos-0-0' },
  '🐂': { sheet: 'clay-ani', pos: 'obj-0-0' },
  '🍮': { sheet: 'clay-veh', pos: 'obj-0-3' },
  '🧃': { sheet: 'clay-nat', pos: 'obj-0-0' },
  '🚐': { sheet: 'clay-veh', pos: 'obj-0-0' },
  '🏐': { sheet: 'clay-art2', pos: 'obj-3-2' },
  '🎻': { sheet: 'clay-sch', pos: 'obj-0-3' },
  '🐮': { sheet: 'clay-ani', pos: 'obj-0-0' },
  '💛': { sheet: 'clay-extra', pos: 'clay-pos-2-0' },
  '🧼': { sheet: 'clay-sch', pos: 'obj-1-2' },
  '🚦': { sheet: 'clay-veh', pos: 'obj-0-0' },
  '🌱': { sheet: 'clay-nat', pos: 'obj-1-2' },
  '🌿': { sheet: 'clay-nat', pos: 'obj-1-2' },
  '🌴': { sheet: 'clay-nat', pos: 'obj-1-2' },
  '🏆': { sheet: 'clay-main', pos: 'clay-pos-1-1' },
  '🗣️': { sheet: 'clay-tabs', pos: 'clay-pos-0-0' },
  '🧩': { sheet: 'clay-wb', pos: 'wb-pos-2-0' },
  '🃏': { sheet: 'clay-wb', pos: 'wb-pos-1-0' },
  '⚡': { sheet: 'clay-tabs', pos: 'clay-pos-1-0' },
  '🎧': { sheet: 'clay-tabs', pos: 'clay-pos-2-1' },
  '✅': { sheet: 'clay-tabs', pos: 'clay-pos-0-1' },
  '👀': { sheet: 'clay-wb', pos: 'wb-pos-0-0' },
  '🖼️': { sheet: 'clay-tabs', pos: 'clay-pos-1-1' },
  '🇻🇳': { sheet: 'clay-main', pos: 'clay-pos-0-1' },
  '🔊': { sheet: 'clay-tabs', pos: 'clay-pos-2-1' },

  // Bảng 6: clay-english-extra.png (16 icon gia đình, chào hỏi & đồ dùng Tiếng Anh 3D đất sét)
  '👩': { sheet: 'clay-en', pos: 'obj-0-0' },
  '👨': { sheet: 'clay-en', pos: 'obj-1-0' },
  '👶': { sheet: 'clay-en', pos: 'obj-2-0' },
  '👵': { sheet: 'clay-en', pos: 'obj-3-0' },
  '👴': { sheet: 'clay-en', pos: 'obj-0-1' },
  '👋': { sheet: 'clay-en', pos: 'obj-1-1' },
  '🙋': { sheet: 'clay-en', pos: 'obj-2-1' },
  '🙏': { sheet: 'clay-en', pos: 'obj-3-1' },
  '🙇': { sheet: 'clay-en', pos: 'obj-0-2' },
  '☕': { sheet: 'clay-en', pos: 'obj-1-2' },
  '👒': { sheet: 'clay-en', pos: 'obj-2-2' },
  '🥫': { sheet: 'clay-en', pos: 'obj-3-2' },
  '👜': { sheet: 'clay-en', pos: 'obj-0-3' },
  '🛏️': { sheet: 'clay-en', pos: 'obj-1-3' },
  '🪑': { sheet: 'clay-en', pos: 'obj-2-3' },
  '🚪': { sheet: 'clay-en', pos: 'obj-3-3' },

  // Đồng bộ thêm các emoji còn lại trong lộ trình Tiếng Anh 5 cấp & Đề cương Lớp 2
  '🍰': { sheet: 'clay-veh', pos: 'obj-3-2' },
  '🍽️': { sheet: 'clay-veh', pos: 'obj-2-3' },
  '🍳': { sheet: 'clay-art0', pos: 'obj-0-2' },
  '🏝️': { sheet: 'clay-nat', pos: 'obj-2-3' },
  '🌾': { sheet: 'clay-nat', pos: 'obj-1-2' },
  '🏘️': { sheet: 'clay-nat', pos: 'obj-1-2' },
  '👨‍👩‍👧': { sheet: 'clay-en', pos: 'obj-0-0' },
  '🏷️': { sheet: 'clay-tabs', pos: 'clay-pos-2-0' },
  '👫': { sheet: 'clay-en', pos: 'obj-2-1' },
  '👂': { sheet: 'clay-art0', pos: 'obj-0-0' },
  '🏸': { sheet: 'clay-art2', pos: 'obj-3-2' },
  '👉📦': { sheet: 'clay-sch', pos: 'obj-2-2' },
  '👉 🏫': { sheet: 'clay-sch', pos: 'obj-0-0' },
  '👉📖': { sheet: 'clay-sch', pos: 'obj-1-0' }
};

function makeClaySphereSvg(color1, color2, label) {
  return `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="${label}">
    <defs>
      <radialGradient id="g-${label}" cx="32%" cy="28%" r="70%">
        <stop offset="0%" stop-color="${color1}"/>
        <stop offset="100%" stop-color="${color2}"/>
      </radialGradient>
    </defs>
    <circle cx="40" cy="40" r="32" fill="url(#g-${label})" filter="drop-shadow(0 6px 8px rgba(15,23,42,0.18))"/>
    <ellipse cx="30" cy="26" rx="11" ry="6" transform="rotate(-24 30 26)" fill="rgba(255,255,255,0.48)"/>
  </svg>`;
}

function makeClayShapeSvg(kind) {
  if (kind === 'square') {
    return `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Hình vuông xanh">
      <rect x="11" y="11" width="58" height="58" rx="16" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4" filter="drop-shadow(0 6px 8px rgba(37,99,235,0.25))"/>
      <rect x="18" y="18" width="22" height="10" rx="5" fill="rgba(255,255,255,0.42)"/>
    </svg>`;
  }
  if (kind === 'triangle') {
    return `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Hình tam giác đỏ">
      <path d="M40 10 L70 66 Q72 70 67 70 L13 70 Q8 70 10 66 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="4" stroke-linejoin="round" filter="drop-shadow(0 6px 8px rgba(239,68,68,0.25))"/>
      <ellipse cx="37" cy="34" rx="5" ry="10" transform="rotate(24 37 34)" fill="rgba(255,255,255,0.35)"/>
    </svg>`;
  }
  return '';
}

function makeClayNumberSvg(num) {
  return `<span class="clay-num-badge">${num}</span>`;
}

function makeClayArrowSvg(dir) {
  const rot = { right: 0, down: 90, left: 180, up: 270 }[dir] || 0;
  return `<svg class="clay-svg-icon" viewBox="0 0 80 80" style="transform:rotate(${rot}deg)">
    <rect x="8" y="8" width="64" height="64" rx="20" fill="#EFF6FF" stroke="#60A5FA" stroke-width="4"/>
    <path d="M22 40 H54 M42 26 L56 40 L42 54" fill="none" stroke="#2563EB" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

const SVG_EMOJI_MAP = {
  '🔴': () => makeClaySphereSvg('#FCA5A5', '#DC2626', 'red'),
  '🔵': () => makeClaySphereSvg('#93C5FD', '#2563EB', 'blue'),
  '🟡': () => makeClaySphereSvg('#FEF08A', '#EAB308', 'yellow'),
  '🟢': () => makeClaySphereSvg('#86EFAC', '#16A34A', 'green'),
  '🟣': () => makeClaySphereSvg('#D8B4FE', '#7C3AED', 'purple'),
  '⚫': () => makeClaySphereSvg('#64748B', '#0F172A', 'black'),
  '🟦': () => makeClayShapeSvg('square'),
  '🔺': () => makeClayShapeSvg('triangle'),
  '1️⃣': () => makeClayNumberSvg('1'),
  '2️⃣': () => makeClayNumberSvg('2'),
  '3️⃣': () => makeClayNumberSvg('3'),
  '4️⃣': () => makeClayNumberSvg('4'),
  '5️⃣': () => makeClayNumberSvg('5'),
  '6️⃣': () => makeClayNumberSvg('6'),
  '7️⃣': () => makeClayNumberSvg('7'),
  '8️⃣': () => makeClayNumberSvg('8'),
  '9️⃣': () => makeClayNumberSvg('9'),
  '🔟': () => makeClayNumberSvg('10'),
  '1': () => makeClayNumberSvg('1'),
  '2': () => makeClayNumberSvg('2'),
  '3': () => makeClayNumberSvg('3'),
  '4': () => makeClayNumberSvg('4'),
  '5': () => makeClayNumberSvg('5'),
  '6': () => makeClayNumberSvg('6'),
  '7': () => makeClayNumberSvg('7'),
  '8': () => makeClayNumberSvg('8'),
  '9': () => makeClayNumberSvg('9'),
  '10': () => makeClayNumberSvg('10'),
  '➡️': () => makeClayArrowSvg('right'),
  '⬅️': () => makeClayArrowSvg('left'),
  '⬆️': () => makeClayArrowSvg('up'),
  '⬇️': () => makeClayArrowSvg('down')
};

export function renderClayVisual(visual, sizeClass = '') {
  if (!visual) return '';
  const str = String(visual).trim();

  if (SVG_EMOJI_MAP[str]) {
    return SVG_EMOJI_MAP[str]();
  }

  if (OBJECT_EMOJI_MAP[str]) {
    const m = OBJECT_EMOJI_MAP[str];
    const sz = sizeClass === 'lg' ? 'clay-obj-lg' : sizeClass === 'sm' ? 'clay-obj-sm' : sizeClass === 'xs' ? 'clay-xs' : 'clay-obj-md';
    return `<span class="clay-icon ${m.sheet} ${sz} ${m.pos}" aria-label="${str}"></span>`;
  }

  // Chuỗi lặp cùng 1 emoji (VD: 🍎🍎🍎🍎🍎 để bé đếm)
  const chars = [...str].filter(c => c !== '\uFE0F');
  if (chars.length >= 2 && chars.length <= 8) {
    const firstKey = OBJECT_EMOJI_MAP[chars[0]] ? chars[0] : (OBJECT_EMOJI_MAP[chars[0] + '\uFE0F'] ? chars[0] + '\uFE0F' : null);
    if (firstKey && chars.every(c => c === chars[0])) {
      const m = OBJECT_EMOJI_MAP[firstKey];
      return `<span class="clay-repeat-row">${chars.map(() => `<span class="clay-icon ${m.sheet} clay-obj-mini ${m.pos}"></span>`).join('')}</span>`;
    }
  }

  // Nếu là chữ/số ngắn hoặc emoji khác: bọc hiệu ứng mềm đồng bộ
  return `<span class="clay-fallback-bubble">${str}</span>`;
}

export function clayBadge(type, size = 'xs') {
  const map = {
    arena: 'clay-main clay-pos-1-1',
    english: 'clay-main clay-pos-0-1',
    sticker: 'clay-main clay-pos-2-1',
    parent: 'clay-extra clay-pos-0-0',
    calendar: 'clay-extra clay-pos-1-1',
    violympic: 'clay-extra clay-pos-2-0',
    trangnguyen: 'clay-extra clay-pos-0-1',
    ioe: 'clay-main clay-pos-0-1',
    hk1: 'clay-tabs clay-pos-0-1',
    book: 'clay-tabs clay-pos-0-0',
    game: 'clay-tabs clay-pos-1-0',
    practice: 'clay-tabs clay-pos-2-0',
    story: 'clay-tabs clay-pos-1-1',
    mic: 'clay-tabs clay-pos-2-1'
  };
  const cls = map[type] || 'clay-main clay-pos-2-1';
  return `<span class="clay-icon clay-${size} ${cls}" aria-hidden="true"></span>`;
}
