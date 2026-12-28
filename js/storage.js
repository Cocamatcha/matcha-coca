// Quản lý lưu trữ đa hồ sơ cho 2 bé: Bé Coca (4 tuổi) & Bé Matcha (7 tuổi) + Sao lưu JSON (LocalStorage)

const LEGACY_STORAGE_KEY = 'be_hoc_vui_state_v1';
const MULTI_STORAGE_KEY = 'matcha_coca_profiles_v2';
const FAMILY_SYNC_KEY = 'mc_family_matcha_coca_cloud_v2';
const AUTH_SESSION_STORAGE_KEY = 'matcha_coca_auth_session_v1';

function readRawSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_STORAGE_KEY) || sessionStorage.getItem(AUTH_SESSION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function isCustomAccountSession() {
  const s = readRawSession();
  return Boolean(s && s.syncKey && s.syncKey !== FAMILY_SYNC_KEY);
}

export function getActiveStorageKey() {
  const s = readRawSession();
  if (s && s.syncKey && s.syncKey !== FAMILY_SYNC_KEY) {
    return `matcha_coca_user_${s.syncKey}_v2`;
  }
  return MULTI_STORAGE_KEY;
}

function buildLevelMetaFromAge(age) {
  const a = Math.max(3, Math.min(12, Number(age) || 5));
  if (a <= 4) {
    return { gradeLabel: `Mầm non (${a} tuổi)`, defaultLevel: 'preschool', defaultGrade: 1, autoRead: true, dailyLimitMinutes: 25 };
  }
  if (a === 5) {
    return { gradeLabel: `Tiền tiểu học (${a} tuổi)`, defaultLevel: 'preprimary', defaultGrade: 1, autoRead: true, dailyLimitMinutes: 30 };
  }
  const g = Math.max(1, Math.min(5, a - 5));
  return { gradeLabel: `Tiểu học • Lớp ${g} (${a} tuổi)`, defaultLevel: 'primary', defaultGrade: g, autoRead: false, dailyLimitMinutes: 40 };
}

export const AVATAR_GALLERY = [
  { id: 'colt', name: 'Colt', img: './images/brawl-colt.png' },
  { id: 'jessie', name: 'Jessie', img: './images/brawl-jessie.png' },
  { id: 'shelly', name: 'Shelly', img: './images/brawl-shelly.png' },
  { id: 'spike', name: 'Spike', img: './images/avatars/brawl-spike.png' },
  { id: 'nita', name: 'Nita', img: './images/brawl-nita.png' },
  { id: 'mortis', name: 'Mortis', img: './images/brawl-mortis.png' },
  { id: 'crow', name: 'Crow', img: './images/brawl-crow.png' },
  { id: 'poco', name: 'Poco', img: './images/avatars/brawl-poco.png' },
  { id: 'dino-mint', name: 'Khủng long Xanh lá', img: './images/avatars/dino-mint.png' },
  { id: 'dino-blue', name: 'Khủng long Xanh dương', img: './images/avatars/dino-blue.png' },
  { id: 'dino-yellow', name: 'Khủng long Vàng', img: './images/avatars/dino-yellow.png' },
  { id: 'dino-egg', name: 'Trứng Khủng long', img: './images/avatars/dino-egg.png' },
  { id: 'dino-trex', name: 'T-Rex Cười', img: './images/avatars/dino-trex.png' },
  { id: 'ninja-naruto', name: 'Ninja Tóc Vàng', img: './images/avatars/ninja-naruto.webp' },
  { id: 'ninja-sasuke', name: 'Ninja Kiếm Sét', img: './images/avatars/ninja-sasuke.webp' },
  { id: 'ninja-sakura', name: 'Ninja Sakura', img: './images/avatars/ninja-sakura.webp' },
  { id: 'ninja-kakashi', name: 'Ninja Tóc Bạc', img: './images/avatars/ninja-kakashi.webp' },
  { id: 'ninja-gaara', name: 'Ninja Hồ Lô', img: './images/avatars/ninja-gaara.webp' },
  { id: 'ninja-pink', name: 'Ninja Tóc Hồng', img: './images/avatars/ninja-pink.webp' },
  { id: 'ninja-shadow', name: 'Ninja Bóng Đêm', img: './images/avatars/ninja-shadow.webp' }
];

export const STICKER_CATALOG = [
  // Khởi đầu
  { id: 'bs-shelly', name: 'Shelly', rarity: 'Khởi đầu', rarityColor: '#38BDF8', img: './images/brawl-stickers/bs-shelly.png', icon: '🟣', requiredStars: 0 },
  // Hiếm
  { id: 'bs-colt', name: 'Colt', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-colt.png', icon: '🔴', requiredStars: 1 },
  { id: 'bs-bull', name: 'Bull', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-bull.png', icon: '🐂', requiredStars: 2 },
  { id: 'bs-nita', name: 'Nita', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-nita.png', icon: '🐻', requiredStars: 3 },
  { id: 'bs-elprimo', name: 'El Primo', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-elprimo.png', icon: '💪', requiredStars: 4 },
  { id: 'bs-poco', name: 'Poco', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/brawl-stickers/bs-poco.png', icon: '🎸', requiredStars: 5 },
  // Siêu hiếm
  { id: 'bs-jessie', name: 'Jessie', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-jessie.png', icon: '🔧', requiredStars: 6 },
  { id: 'bs-rico', name: 'Rico', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-rico.png', icon: '🤖', requiredStars: 7 },
  { id: 'bs-dynamike', name: 'Dynamike', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-dynamike.png', icon: '🧨', requiredStars: 8 },
  { id: 'bs-darryl', name: 'Darryl', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-darryl.png', icon: '🏴‍☠️', requiredStars: 9 },
  { id: 'bs-8bit', name: '8-Bit', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/brawl-stickers/bs-8bit.png', icon: '🕹️', requiredStars: 10 },
  // Quý hiếm
  { id: 'bs-piper', name: 'Piper', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-piper.png', icon: '☂️', requiredStars: 12 },
  { id: 'bs-bibi', name: 'Bibi', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-bibi.png', icon: '🍬', requiredStars: 14 },
  { id: 'bs-bea', name: 'Bea', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-bea.png', icon: '🐝', requiredStars: 16 },
  { id: 'bs-edgar', name: 'Edgar', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-edgar.png', icon: '🧣', requiredStars: 18 },
  { id: 'bs-colette', name: 'Colette', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/brawl-stickers/bs-colette.png', icon: '📓', requiredStars: 20 },
  // Thần thoại
  { id: 'bs-mortis', name: 'Mortis', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-mortis.png', icon: '🦇', requiredStars: 22 },
  { id: 'bs-tara', name: 'Tara', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-tara.png', icon: '🃏', requiredStars: 24 },
  { id: 'bs-gene', name: 'Thần Đèn', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-gene.png', icon: '🧞', requiredStars: 26 },
  { id: 'bs-mrp', name: 'Mr. P', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-mrp.png', icon: '🐧', requiredStars: 28 },
  { id: 'bs-max', name: 'Max', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-max.png', icon: '⚡', requiredStars: 30 },
  { id: 'bs-squeak', name: 'Squeak', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-squeak.png', icon: '💧', requiredStars: 32 },
  { id: 'bs-buzz', name: 'Buzz', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-buzz.png', icon: '🦖', requiredStars: 34 },
  { id: 'bs-fang', name: 'Fang', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/brawl-stickers/bs-fang.png', icon: '🥋', requiredStars: 36 },
  // Huyền thoại
  { id: 'bs-spike', name: 'Spike', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-spike.png', icon: '🌵', requiredStars: 39 },
  { id: 'bs-crow', name: 'Crow (Quạ)', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-crow.png', icon: '🦅', requiredStars: 42 },
  { id: 'bs-leon', name: 'Leon', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-leon.png', icon: '🦎', requiredStars: 45 },
  { id: 'bs-sandy', name: 'Sandy', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-sandy.png', icon: '⭐', requiredStars: 48 },
  { id: 'bs-surge', name: 'Surge', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-surge.png', icon: '🤖', requiredStars: 51 },
  { id: 'bs-amber', name: 'Amber', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-amber.png', icon: '🔥', requiredStars: 54 },
  { id: 'bs-kit', name: 'Kit', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-kit.png', icon: '🐱', requiredStars: 57 },
  { id: 'bs-draco', name: 'Draco', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/brawl-stickers/bs-draco.png', icon: '🐉', requiredStars: 60 },
  // Siêu huyền thoại (Brawl Stars)
  { id: 'bs-kaze', name: 'Kaze', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', img: './images/brawl-stickers/bs-kaze.png', icon: '⚔️', requiredStars: 65 },
  { id: 'bs-sirius', name: 'Sirius', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', img: './images/brawl-stickers/bs-sirius.png', icon: '✨', requiredStars: 70 },

  // ===== BỘ 32 STICKER ĐỘNG VẬT ĐẤT SÉT 3D ĐÁNG YÊU =====
  // Bảng 1 (stickers-animals-1.png)
  { id: 'ani-panda', collection: 'animal', name: 'Gấu Trúc Nhí', rarity: 'Khởi đầu', rarityColor: '#38BDF8', sheet: 'clay-st-ani1', pos: 'obj-0-0', icon: '🐼', requiredStars: 0 },
  { id: 'ani-corgi', collection: 'animal', name: 'Cún Corgi Tim', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-st-ani1', pos: 'obj-1-0', icon: '🐶', requiredStars: 1 },
  { id: 'ani-fold', collection: 'animal', name: 'Mèo Tai Cụp', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-st-ani1', pos: 'obj-2-0', icon: '🐱', requiredStars: 2 },
  { id: 'ani-bunny', collection: 'animal', name: 'Thỏ Nơ Hồng', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-st-ani1', pos: 'obj-3-0', icon: '🐰', requiredStars: 3 },
  { id: 'ani-fox', collection: 'animal', name: 'Cáo Con Vui Vẻ', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-st-ani1', pos: 'obj-0-1', icon: '🦊', requiredStars: 4 },
  { id: 'ani-koala', collection: 'animal', name: 'Gấu Koala Lá Xanh', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-st-ani1', pos: 'obj-1-1', icon: '🐨', requiredStars: 5 },
  { id: 'ani-hamster', collection: 'animal', name: 'Hamster Hạt Dưa', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', sheet: 'clay-st-ani1', pos: 'obj-2-1', icon: '🐹', requiredStars: 6 },
  { id: 'ani-bear', collection: 'animal', name: 'Gấu Nâu Khăn Đỏ', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', sheet: 'clay-st-ani1', pos: 'obj-3-1', icon: '🐻', requiredStars: 8 },
  { id: 'ani-lion', collection: 'animal', name: 'Sư Tử Con Bờm Xù', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', sheet: 'clay-st-ani1', pos: 'obj-0-2', icon: '🦁', requiredStars: 10 },
  { id: 'ani-tiger', collection: 'animal', name: 'Hổ Con Tinh Nghịch', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani1', pos: 'obj-1-2', icon: '🐯', requiredStars: 12 },
  { id: 'ani-elephant', collection: 'animal', name: 'Voi Phun Trái Tim', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani1', pos: 'obj-2-2', icon: '🐘', requiredStars: 14 },
  { id: 'ani-giraffe', collection: 'animal', name: 'Hươu Cao Cổ Nhí', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani1', pos: 'obj-3-2', icon: '🦒', requiredStars: 16 },
  { id: 'ani-sheep', collection: 'animal', name: 'Cừu Bông Trắng', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani1', pos: 'obj-0-3', icon: '🐑', requiredStars: 18 },
  { id: 'ani-piggy', collection: 'animal', name: 'Heo Hồng Xinh', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani1', pos: 'obj-1-3', icon: '🐷', requiredStars: 20 },
  { id: 'ani-penguin', collection: 'animal', name: 'Cánh Cụt Nơ Đỏ', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani1', pos: 'obj-2-3', icon: '🐧', requiredStars: 22 },
  { id: 'ani-dolphin', collection: 'animal', name: 'Cá Heo Lấp Lánh', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani1', pos: 'obj-3-3', icon: '🐬', requiredStars: 24 },
  // Bảng 2 (stickers-animals-2.png)
  { id: 'ani-redpanda', collection: 'animal', name: 'Gấu Trúc Đỏ', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani2', pos: 'obj-0-0', icon: '🦝', requiredStars: 26 },
  { id: 'ani-capybara', collection: 'animal', name: 'Capybara Đội Cam', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani2', pos: 'obj-1-0', icon: '🍊', requiredStars: 28 },
  { id: 'ani-hedgehog', collection: 'animal', name: 'Nhím Hoa Xinh', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani2', pos: 'obj-2-0', icon: '🦔', requiredStars: 30 },
  { id: 'ani-squirrel', collection: 'animal', name: 'Sóc Hạt Dẻ', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani2', pos: 'obj-3-0', icon: '🐿️', requiredStars: 32 },
  { id: 'ani-fawn', collection: 'animal', name: 'Nai Sao Nhí', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani2', pos: 'obj-0-1', icon: '🦌', requiredStars: 34 },
  { id: 'ani-alpaca', collection: 'animal', name: 'Lạc Đà Alpaca Bông', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani2', pos: 'obj-1-1', icon: '🦙', requiredStars: 36 },
  { id: 'ani-otter', collection: 'animal', name: 'Rái Cá Vỏ Sò', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-2-1', icon: '🦦', requiredStars: 39 },
  { id: 'ani-seal', collection: 'animal', name: 'Hải Cẩu Vẫy Tay', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-3-1', icon: '🦭', requiredStars: 42 },
  { id: 'ani-unicorn', collection: 'animal', name: 'Kỳ Lân Cầu Vồng', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-0-2', icon: '🦄', requiredStars: 45 },
  { id: 'ani-turtle', collection: 'animal', name: 'Rùa Biển Xanh', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-1-2', icon: '🐢', requiredStars: 48 },
  { id: 'ani-octopus', collection: 'animal', name: 'Bạch Tuộc Hồng', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-2-2', icon: '🐙', requiredStars: 51 },
  { id: 'ani-whale', collection: 'animal', name: 'Cá Voi Phun Nước', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-3-2', icon: '🐳', requiredStars: 54 },
  { id: 'ani-owl', collection: 'animal', name: 'Cú Mèo Mắt Tròn', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-0-3', icon: '🦉', requiredStars: 57 },
  { id: 'ani-duckling', collection: 'animal', name: 'Vịt Vàng Nơ Hồng', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani2', pos: 'obj-1-3', icon: '🐥', requiredStars: 60 },
  { id: 'ani-flamingo', collection: 'animal', name: 'Hồng Hạc Múa Ba-lê', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-st-ani2', pos: 'obj-2-3', icon: '🦩', requiredStars: 64 },
  { id: 'ani-bee', collection: 'animal', name: 'Ong Vua Vương Miện', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-st-ani2', pos: 'obj-3-3', icon: '🐝', requiredStars: 68 },

  // Bảng 3: +16 Sticker Động Vật 3D Đất Sét mới (stickers-animals-3.png)
  { id: 'ani-dragon', collection: 'animal', name: 'Rồng Xanh Bạc Hà', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-st-ani3', pos: 'obj-0-0', icon: '🐉', requiredStars: 2 },
  { id: 'ani-tabby', collection: 'animal', name: 'Mèo Mướp Cuộn Len', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-st-ani3', pos: 'obj-1-0', icon: '🐈', requiredStars: 4 },
  { id: 'ani-shiba', collection: 'animal', name: 'Cún Shiba Khăn Đỏ', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', sheet: 'clay-st-ani3', pos: 'obj-2-0', icon: '🐕', requiredStars: 7 },
  { id: 'ani-polar', collection: 'animal', name: 'Gấu Bắc Cực Nhí', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', sheet: 'clay-st-ani3', pos: 'obj-3-0', icon: '🐻‍❄️', requiredStars: 9 },
  { id: 'ani-pony', collection: 'animal', name: 'Ngựa Pony Sao Hồng', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani3', pos: 'obj-0-1', icon: '🦄', requiredStars: 13 },
  { id: 'ani-croc', collection: 'animal', name: 'Cá Sấu Cười Hiền', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani3', pos: 'obj-1-1', icon: '🐊', requiredStars: 17 },
  { id: 'ani-parrot', collection: 'animal', name: 'Vẹt Cầu Vồng', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-st-ani3', pos: 'obj-2-1', icon: '🦜', requiredStars: 21 },
  { id: 'ani-monkey', collection: 'animal', name: 'Khỉ Con Ăn Chuối', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani3', pos: 'obj-3-1', icon: '🐵', requiredStars: 27 },
  { id: 'ani-kangaroo', collection: 'animal', name: 'Chuột Túi Mẹ Con', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani3', pos: 'obj-0-2', icon: '🦘', requiredStars: 33 },
  { id: 'ani-butterfly', collection: 'animal', name: 'Bướm Tím Mộng Mơ', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-st-ani3', pos: 'obj-1-2', icon: '🦋', requiredStars: 38 },
  { id: 'ani-ladybug', collection: 'animal', name: 'Bọ Rùa Đỏ Xinh', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani3', pos: 'obj-2-2', icon: '🐞', requiredStars: 46 },
  { id: 'ani-frogking', collection: 'animal', name: 'Hoàng Tử Ếch Xanh', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani3', pos: 'obj-3-2', icon: '🐸', requiredStars: 55 },
  { id: 'ani-jellyfish', collection: 'animal', name: 'Sứa Hồng Phát Sáng', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-st-ani3', pos: 'obj-0-3', icon: '🪼', requiredStars: 62 },
  { id: 'ani-swan', collection: 'animal', name: 'Thiên Nga Vương Miện', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-st-ani3', pos: 'obj-1-3', icon: '🦢', requiredStars: 76 },
  { id: 'ani-hippo', collection: 'animal', name: 'Hà Mã Má Hồng', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-st-ani3', pos: 'obj-2-3', icon: '🦛', requiredStars: 88 },
  { id: 'ani-cowflower', collection: 'animal', name: 'Bò Sữa Cài Hoa', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-st-ani3', pos: 'obj-3-3', icon: '🐮', requiredStars: 100 },

  // ===== BỘ 16 STICKER GIÁNG SINH NOEL 3D ĐẤT SÉT (clay-xmas.png) =====
  { id: 'xmas-santa', collection: 'xmas', name: 'Ông Già Noel Vui Vẻ', rarity: 'Khởi đầu', rarityColor: '#DC2626', sheet: 'clay-xmas', pos: 'obj-0-0', icon: '🎅', requiredStars: 0 },
  { id: 'xmas-rudolph', collection: 'xmas', name: 'Tuần Lộc Rudolph', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-xmas', pos: 'obj-1-0', icon: '🦌', requiredStars: 1 },
  { id: 'xmas-snowman', collection: 'xmas', name: 'Người Tuyết Bông', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-xmas', pos: 'obj-2-0', icon: '⛄', requiredStars: 3 },
  { id: 'xmas-tree', collection: 'xmas', name: 'Cây Thông Noel', rarity: 'Hiếm', rarityColor: '#22C55E', sheet: 'clay-xmas', pos: 'obj-3-0', icon: '🎄', requiredStars: 5 },
  { id: 'xmas-gift', collection: 'xmas', name: 'Hộp Quà Bí Mật', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', sheet: 'clay-xmas', pos: 'obj-0-1', icon: '🎁', requiredStars: 8 },
  { id: 'xmas-ginger', collection: 'xmas', name: 'Bánh Gừng Cười', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', sheet: 'clay-xmas', pos: 'obj-1-1', icon: '🍪', requiredStars: 11 },
  { id: 'xmas-hat', collection: 'xmas', name: 'Mũ Ông Già Noel', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-xmas', pos: 'obj-2-1', icon: '🎅', requiredStars: 15 },
  { id: 'xmas-bell', collection: 'xmas', name: 'Chuông Vàng Noel', rarity: 'Quý hiếm', rarityColor: '#A855F7', sheet: 'clay-xmas', pos: 'obj-3-1', icon: '🔔', requiredStars: 19 },
  { id: 'xmas-candy', collection: 'xmas', name: 'Kẹo Gậy Đỏ Trắng', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-xmas', pos: 'obj-0-2', icon: '🍬', requiredStars: 25 },
  { id: 'xmas-stocking', collection: 'xmas', name: 'Tất Quà Giáng Sinh', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-xmas', pos: 'obj-1-2', icon: '🧦', requiredStars: 31 },
  { id: 'xmas-wreath', collection: 'xmas', name: 'Vòng Nguyệt Quế', rarity: 'Thần thoại', rarityColor: '#EF4444', sheet: 'clay-xmas', pos: 'obj-2-2', icon: '🌿', requiredStars: 37 },
  { id: 'xmas-globe', collection: 'xmas', name: 'Quả Cầu Tuyết', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-xmas', pos: 'obj-3-2', icon: '❄️', requiredStars: 44 },
  { id: 'xmas-sleigh', collection: 'xmas', name: 'Xe Trượt Tuyết Quà', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-xmas', pos: 'obj-0-3', icon: '🛷', requiredStars: 52 },
  { id: 'xmas-star', collection: 'xmas', name: 'Ngôi Sao Noel Cười', rarity: 'Huyền thoại', rarityColor: '#F59E0B', sheet: 'clay-xmas', pos: 'obj-1-3', icon: '🌟', requiredStars: 66 },
  { id: 'xmas-cocoa', collection: 'xmas', name: 'Cốc Ca Cao Kẹo Dẻo', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-xmas', pos: 'obj-2-3', icon: '☕', requiredStars: 95 },
  { id: 'xmas-penguin', collection: 'xmas', name: 'Cánh Cụt Đội Mũ Noel', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-xmas', pos: 'obj-3-3', icon: '🐧', requiredStars: 120 },

  // ===== BỘ 7 STICKER NINJA CHIBI SIÊU NGẦU =====
  { id: 'ninja-pink', collection: 'ninja', name: 'Ninja Tóc Hồng', rarity: 'Hiếm', rarityColor: '#22C55E', img: './images/avatars/ninja-pink.webp', icon: '🥷', requiredStars: 2 },
  { id: 'ninja-sakura', collection: 'ninja', name: 'Ninja Sakura', rarity: 'Siêu hiếm', rarityColor: '#3B82F6', img: './images/avatars/ninja-sakura.webp', icon: '🌸', requiredStars: 6 },
  { id: 'ninja-shadow', collection: 'ninja', name: 'Ninja Bóng Đêm', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/avatars/ninja-shadow.webp', icon: '🌙', requiredStars: 14 },
  { id: 'ninja-gaara', collection: 'ninja', name: 'Ninja Hồ Lô', rarity: 'Quý hiếm', rarityColor: '#A855F7', img: './images/avatars/ninja-gaara.webp', icon: '🏺', requiredStars: 18 },
  { id: 'ninja-naruto', collection: 'ninja', name: 'Ninja Tóc Vàng', rarity: 'Thần thoại', rarityColor: '#EF4444', img: './images/avatars/ninja-naruto.webp', icon: '⚡', requiredStars: 26 },
  { id: 'ninja-sasuke', collection: 'ninja', name: 'Ninja Kiếm Sét', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/avatars/ninja-sasuke.webp', icon: '⚔️', requiredStars: 42 },
  { id: 'ninja-kakashi', collection: 'ninja', name: 'Ninja Tóc Bạc', rarity: 'Huyền thoại', rarityColor: '#F59E0B', img: './images/avatars/ninja-kakashi.webp', icon: '🌪️', requiredStars: 48 }
];

// Hàm tạo lộ trình 8 cấp tiến hóa dài hơi (0 -> 20 -> 60 -> 140 -> 260 -> 440 -> 700 -> 1200 XP)
function make8Stages(babyIcon, evolvedIcon, babyPos, evolvedPos, names, quotes) {
  const xps = [0, 20, 60, 140, 260, 440, 700, 1200];
  return xps.map((minXp, i) => ({
    minXp,
    icon: i < 3 ? babyIcon : evolvedIcon,
    clayPos: i < 3 ? babyPos : evolvedPos,
    stageName: names[i],
    quote: quotes[i]
  }));
}

export const PET_SPECIES = [
  {
    id: 'chick', name: 'Bạn Gà Bông', claySheet: 'clay-pets',
    foodName: 'Hạt Thóc Vàng', foodIcon: '🌾', feedCost: 5,
    stages: [
      { minXp: 0, icon: '🥚', clayPos: 'obj-0-0', stageName: 'Quả trứng tò mò', quote: 'Cho tớ ăn Hạt Thóc Vàng (20 XP) để tớ nở nhé!' },
      { minXp: 20, icon: '🐣', clayPos: 'obj-1-0', stageName: 'Gà con mới nở', quote: 'Chíp chíp! Hạt thóc ngon quá, bé học siêu thật!' },
      { minXp: 60, icon: '🐥', clayPos: 'obj-1-0', stageName: 'Gà con chăm chỉ', quote: 'Kiên trì thêm chút nữa tớ sẽ mọc cánh cầu vồng đấy!' },
      { minXp: 140, icon: '🦚', clayPos: 'obj-2-0', stageName: 'Chim công nhí', quote: 'Woa! Tớ đã biến thành Chim Công lấp lánh rồi!' },
      { minXp: 260, icon: '🦚', clayPos: 'obj-2-0', stageName: 'Chim công thông thái', quote: 'Bé kiên trì quá, cùng chinh phục mốc 440 XP nhé!' },
      { minXp: 440, icon: '👑', clayPos: 'obj-2-0', stageName: 'Siêu sao Gà Bông', quote: 'Đỉnh quá! Tớ đã đội vương miện Siêu Sao Học Đường!' },
      { minXp: 700, icon: '🌟', clayPos: 'obj-2-0', stageName: 'Đại sứ Tri thức', quote: 'Còn 1 bậc nữa thôi là chạm mốc Huyền Thoại 1.200 XP!' },
      { minXp: 1200, icon: '🏆', clayPos: 'obj-2-0', stageName: 'Huyền thoại Chim Công', quote: 'Chúc mừng Siêu Sao Kiên Trì đạt cấp tối đa 8/8!' }
    ]
  },
  {
    id: 'dino', name: 'Bạn Khủng Long', claySheet: 'clay-pets',
    foodName: 'Lá Dương Xỉ', foodIcon: '🌿', feedCost: 5,
    stages: [
      { minXp: 0, icon: '🥚', clayPos: 'obj-0-0', stageName: 'Trứng khủng long', quote: 'Kiếm Lá Dương Xỉ cho tớ ăn đủ 20 XP để nở nhé!' },
      { minXp: 20, icon: '🦕', clayPos: 'obj-3-0', stageName: 'Khủng long nhí', quote: 'Gầm nhẹ! Lá dương xỉ giòn tan, tớ thích học cùng bé!' },
      { minXp: 60, icon: '🦖', clayPos: 'obj-3-0', stageName: 'Khủng long dũng cảm', quote: 'Không bài toán nào làm khó được tụi mình!' },
      { minXp: 140, icon: '🐉', clayPos: 'obj-0-1', stageName: 'Rồng con đeo kính', quote: 'Tớ đã tiến hóa thành Rồng Con Bác Học rồi nè!' },
      { minXp: 260, icon: '🐉', clayPos: 'obj-0-1', stageName: 'Rồng con thông thái', quote: 'Tiếp tục cho ăn để mở khóa cấp 6 nhé!' },
      { minXp: 440, icon: '👑', clayPos: 'obj-0-1', stageName: 'Học giả Rồng Xanh', quote: 'Tớ đã là Học Giả Rồng Xanh siêu đỉnh rồi!' },
      { minXp: 700, icon: '🌟', clayPos: 'obj-0-1', stageName: 'Đại sứ Khủng Long', quote: 'Chỉ còn một chặng nữa là tới Huyền Thoại 1.200 XP!' },
      { minXp: 1200, icon: '🏆', clayPos: 'obj-0-1', stageName: 'Vua Rồng Bác Học', quote: 'Tuyệt đỉnh! Vua Rồng Bác Học tự hào về bé!' }
    ]
  },
  {
    id: 'cat', name: 'Bạn Mèo Mây', claySheet: 'clay-pets',
    foodName: 'Cá Hồi Tươi', foodIcon: '🐟', feedCost: 5,
    stages: make8Stages('🐱', '👑', 'obj-1-1', 'obj-2-1',
      ['Mèo mây ngủ nướng', 'Mèo nhí tinh nghịch', 'Mèo con chăm học', 'Mèo thám tử nhí', 'Mèo đội vương miện', 'Hoàng tử Mèo Mây', 'Đại sứ Mèo Thông Thái', 'Hoàng Thượng Mèo 8/8'],
      ['Meo meo~ Học kiếm Cá Hồi Tươi cho tớ ăn nhé!', 'Cá hồi ngon tuyệt, bé giải thêm bài nha!', 'Tớ lớn nhanh quá, sắp đội vương miện rồi!', 'Meo! Vương miện vàng xuất hiện rồi nè!', 'Bé chăm chỉ quá, tiến tới 440 XP nào!', 'Hoàng tử Mèo Mây cổ vũ bé mỗi ngày!', 'Sắp đạt cấp Huyền Thoại 1.200 XP rồi!', 'Hoàng Thượng Mèo phong bé là Siêu Sao Kiên Trì!']
    )
  },
  {
    id: 'dog', name: 'Bạn Cún Sô-cô-la', claySheet: 'clay-pets',
    foodName: 'Xương Bích Quy', foodIcon: '🦴', feedCost: 5,
    stages: make8Stages('🐶', '🦸', 'obj-3-1', 'obj-0-2',
      ['Cún con tò mò', 'Cún con năng động', 'Cún con nhanh nhẹn', 'Cún áo choàng sao', 'Cún cảnh sát nhí', 'Siêu Cún Học Đường', 'Đội trưởng Siêu Cún', 'Huyền thoại Siêu Cún'],
      ['Gâu gâu! Kiếm Xương Bích Quy cho tớ lớn nhanh nhé!', 'Gâu! Bé chăm học quá, tớ chạy khỏe lắm luôn!', 'Sắp mở khóa áo choàng siêu nhân rồi bé ơi!', 'Áo choàng sao xuất hiện rồi, học tiếp nào!', 'Cùng nhau chinh phục 440 XP nhé!', 'Siêu Cún Học Đường luôn đồng hành cùng bé!', 'Chỉ còn 1 cấp nữa là chạm đỉnh 1.200 XP!', 'Huyền thoại Siêu Cún bảo vệ bảng vàng của bé!']
    )
  },
  {
    id: 'rabbit', name: 'Bạn Thỏ Kem', claySheet: 'clay-pets',
    foodName: 'Cà Rốt Giòn', foodIcon: '🥕', feedCost: 5,
    stages: make8Stages('🐰', '🌙', 'obj-1-2', 'obj-2-2',
      ['Thỏ bông bé xíu', 'Thỏ nhảy siêu nhanh', 'Thỏ đầu bếp nhí', 'Thỏ Ngọc mặt trăng', 'Thỏ Ngọc thông thái', 'Công chúa Thỏ Ngọc', 'Đại sứ Cung Trăng', 'Huyền thoại Thỏ Ngọc'],
      ['Khụt khịt~ Cho tớ ăn Cà Rốt Giòn nhé!', 'Cà rốt ngọt quá! Bé trả lời nhanh như thỏ luôn!', 'Sắp tiến hóa thành Thỏ Ngọc rồi nè!', 'Tớ đã có vương miện trăng khuyết rồi!', 'Cố lên mốc 440 XP nhé bạn nhỏ!', 'Công chúa Thỏ Ngọc tặng bé ngàn lời khen!', 'Sắp đạt cấp 8 Huyền Thoại rồi!', 'Huyền thoại Thỏ Ngọc siêu tự hào về bé!']
    )
  },
  {
    id: 'tree', name: 'Cây Tri Thức', claySheet: 'clay-pets',
    foodName: 'Giọt Nước Thần', foodIcon: '💧', feedCost: 5,
    stages: [
      { minXp: 0, icon: '🌰', clayPos: 'obj-3-3', stageName: 'Hạt giống nhỏ', quote: 'Mỗi bài học là Giọt Nước Thần tưới cho tớ nảy mầm!' },
      { minXp: 20, icon: '🌱', clayPos: 'obj-3-2', stageName: 'Mầm xanh vươn lên', quote: 'Tớ đã nảy mầm nhờ bé kiên trì tưới nước đấy!' },
      { minXp: 60, icon: '🌳', clayPos: 'obj-3-2', stageName: 'Cây xanh tỏa bóng', quote: 'Tán lá xanh rì rồi, tưới thêm để nở hoa nhé!' },
      { minXp: 140, icon: '🌸', clayPos: 'obj-3-2', stageName: 'Cây hoa anh đào', quote: 'Hoa anh đào nở rộ rực rỡ quá!' },
      { minXp: 260, icon: '🌸', clayPos: 'obj-3-2', stageName: 'Vườn hoa tri thức', quote: 'Hương hoa tỏa ngát khắp khu vườn học tập!' },
      { minXp: 440, icon: '✨', clayPos: 'obj-3-2', stageName: 'Cây thần lấp lánh', quote: 'Mỗi bông hoa là một kiến thức bé đã thuộc!' },
      { minXp: 700, icon: '🌟', clayPos: 'obj-3-2', stageName: 'Cổ thụ thông thái', quote: 'Sắp chạm mốc 1.200 XP Huyền Thoại rồi!' },
      { minXp: 1200, icon: '🏆', clayPos: 'obj-3-2', stageName: 'Thần Mộc Tri Thức', quote: 'Thần Mộc Tri Thức đạt cấp tối đa 8/8!' }
    ]
  },
  // ===== 6 BẠN THÚ CƯNG 3D ĐẤT SÉT MỚI (clay-pets-2.png) =====
  {
    id: 'panda', name: 'Bạn Gấu Trúc Pô', claySheet: 'clay-pets-2',
    foodName: 'Măng Tre Tươi', foodIcon: '🎋', feedCost: 5,
    stages: make8Stages('🐼', '👑', 'obj-0-0', 'obj-1-0',
      ['Gấu trúc mũm mĩm', 'Gấu trúc gặm măng', 'Gấu trúc võ sĩ nhí', 'Vua Gấu Trúc nhí', 'Gấu Trúc áo choàng đỏ', 'Võ sư Gấu Trúc', 'Đại sứ Rừng Tre', 'Hoàng Đế Gấu Trúc'],
      ['Cho tớ ăn Măng Tre Tươi để lớn thật nhanh nhé!', 'Măng tre giòn quá, bé học siêu thật!', 'Sắp mở khóa áo choàng Hoàng Gia rồi!', 'Woa! Tớ đã đội vương miện Vua Gấu Trúc!', 'Tiếp tục luyện tập tới mốc 440 XP nào!', 'Võ sư Gấu Trúc cổ vũ bé mỗi tối!', 'Gần chạm đỉnh 1.200 XP rồi cố lên!', 'Hoàng Đế Gấu Trúc phong bé là Bậc Thầy Kiên Trì!']
    )
  },
  {
    id: 'fox', name: 'Bạn Cáo Lửa Mini', claySheet: 'clay-pets-2',
    foodName: 'Dâu Tây Ngọt', foodIcon: '🍓', feedCost: 5,
    stages: make8Stages('🦊', '✨', 'obj-2-0', 'obj-3-0',
      ['Cáo con tinh anh', 'Cáo con nhanh trí', 'Cáo con thám hiểm', 'Cáo Vàng phép thuật', 'Cáo đội vương miện sao', 'Cáo Thông Thái', 'Hiệp sĩ Cáo Vàng', 'Huyền thoại Cáo Chín Đuôi'],
      ['Chào bé! Kiếm Dâu Tây Ngọt cho tớ ăn nha!', 'Dâu tây ngọt lịm, bé thông minh quá!', 'Đuôi tớ đang phát sáng, sắp tiến hóa rồi!', 'Tớ đã hóa Cáo Vàng đội vương miện sao!', 'Học đều mỗi ngày để chinh phục 440 XP nhé!', 'Cáo Thông Thái rất tự hào về bé!', 'Chỉ còn 1 cấp nữa là đạt 1.200 XP!', 'Huyền thoại Cáo Chín Đuôi cấp tối đa 8/8!']
    )
  },
  {
    id: 'unicorn', name: 'Bạn Kỳ Lân Mây', claySheet: 'clay-pets-2',
    foodName: 'Kẹo Sao Cầu Vồng', foodIcon: '⭐', feedCost: 5,
    stages: make8Stages('🦄', '🌈', 'obj-0-1', 'obj-1-1',
      ['Kỳ lân bé xíu', 'Kỳ lân bờm cầu vồng', 'Kỳ lân chạy trên mây', 'Kỳ lân có cánh', 'Kỳ lân vương miện vàng', 'Thiên mã cầu vồng', 'Đại sứ Phép Thuật', 'Huyền thoại Kỳ Lân Bay'],
      ['Kiếm Kẹo Sao Cầu Vồng cho tớ mọc cánh nhé!', 'Kẹo sao ngon quá, bờm cầu vồng lấp lánh nè!', 'Đôi cánh nhỏ đang mọc ra rồi bé ơi!', 'Woa! Tớ đã có cánh bay lượn trên mây rồi!', 'Cố lên mốc 440 XP nhé siêu sao!', 'Thiên mã cầu vồng luôn bay cùng bé!', 'Sắp tới đỉnh cao 1.200 XP rồi!', 'Huyền thoại Kỳ Lân Bay chúc mừng bé đạt cấp 8/8!']
    )
  },
  {
    id: 'capybara', name: 'Bạn Capybara Cam', claySheet: 'clay-pets-2',
    foodName: 'Quả Cam Chín', foodIcon: '🍊', feedCost: 5,
    stages: make8Stages('🍊', '👑', 'obj-2-1', 'obj-3-1',
      ['Capybara bình tĩnh', 'Capybara đội cam', 'Capybara thư giãn', 'Hoàng tử Capybara', 'Capybara áo choàng tím', 'Quốc vương Capybara', 'Đại sứ Bình Yên', 'Hoàng Đế Capybara'],
      ['Tớ rất bình tĩnh chờ bé kiếm Quả Cam Chín nha!', 'Cam ngọt quá, học chậm mà chắc nhé bé!', 'Sắp biến thành Hoàng tử Capybara rồi!', 'Woa! Vương miện & áo choàng hoàng gia xuất hiện!', 'Cứ kiên trì từng ngày hướng tới 440 XP nhé!', 'Quốc vương Capybara vỗ tay khen bé!', 'Còn 1 cấp nữa là chạm mốc 1.200 XP!', 'Hoàng Đế Capybara đạt cấp tối đa 8/8!']
    )
  },
  {
    id: 'penguin', name: 'Bạn Cánh Cụt Băng', claySheet: 'clay-pets-2',
    foodName: 'Kem Cá Tuyết', foodIcon: '🧊', feedCost: 5,
    stages: make8Stages('🐧', '❄️', 'obj-0-2', 'obj-1-2',
      ['Cánh cụt vẫy tay', 'Cánh cụt trượt băng', 'Cánh cụt bơi siêu nhanh', 'Hoàng tử Cánh Cụt', 'Cánh cụt vương miện băng', 'Thủ lĩnh Nam Cực', 'Đại sứ Tuyết Trắng', 'Hoàng Đế Cánh Cụt'],
      ['Brrrr~ Kiếm Kem Cá Tuyết cho tớ ăn nhé!', 'Kem cá tuyết mát lạnh, bé học siêu quá!', 'Sắp mở khóa vương miện pha lê băng rồi!', 'Vương miện băng & áo choàng xanh siêu ngầu!', 'Tiếp tục tích năng lượng lên 440 XP nha!', 'Thủ lĩnh Nam Cực cổ vũ bé mỗi ngày!', 'Sắp đạt cấp 8 Huyền Thoại 1.200 XP rồi!', 'Hoàng Đế Cánh Cụt tự hào về bé!']
    )
  },
  {
    id: 'reindeer', name: 'Bạn Tuần Lộc Noel', claySheet: 'clay-pets-2',
    foodName: 'Bánh Gừng Thơm', foodIcon: '🍪', feedCost: 5,
    stages: make8Stages('🦌', '🎄', 'obj-2-2', 'obj-3-2',
      ['Tuần lộc mũi đỏ', 'Tuần lộc tập chạy', 'Tuần lộc kéo xe quà', 'Tuần lộc sừng vàng', 'Tuần lộc áo choàng Noel', 'Đội trưởng Tuần Lộc', 'Sứ giả Ông Già Noel', 'Huyền thoại Tuần Lộc Vàng'],
      ['Mũi đỏ của tớ thích Bánh Gừng Thơm lắm nè!', 'Bánh gừng thơm lừng! Bé học thật chăm chỉ!', 'Sừng vàng lấp lánh sắp xuất hiện rồi!', 'Woa! Sừng vàng & chuông Noel đã phát sáng!', 'Học tiếp để chinh phục 440 XP nhé bé!', 'Đội trưởng Tuần Lộc mang quà tới cho bé!', 'Chỉ còn 1 bước nữa tới 1.200 XP!', 'Huyền thoại Tuần Lộc Vàng đạt cấp tối đa 8/8!']
    )
  }
];

export const DAILY_QUEST_DEFS = [
  { id: 'q_5_ans', title: 'Làm đúng 5 câu hỏi hôm nay', metric: 'questionsToday', target: 5, reward: 5, icon: '⚡' },
  { id: 'q_1_les', title: 'Hoàn thành 1 bài học hôm nay', metric: 'lessonsToday', target: 1, reward: 8, icon: '📘' },
  { id: 'q_12_ans', title: 'Kiên trì đúng 12 câu hôm nay', metric: 'questionsToday', target: 12, reward: 12, icon: '🔥' }
];

export function getPetStatus(petId, stateOrStars) {
  const species = PET_SPECIES.find(p => p.id === petId) || PET_SPECIES[0];
  let xp = 0;
  if (typeof stateOrStars === 'object' && stateOrStars !== null) {
    xp = Number((stateOrStars.petXp && stateOrStars.petXp[species.id]) || 0);
  } else {
    xp = Number(stateOrStars || 0) * 2;
  }
  let current = species.stages[0];
  let next = null;
  let stageIndex = 0;
  for (let i = 0; i < species.stages.length; i++) {
    if (xp >= species.stages[i].minXp) {
      current = species.stages[i];
      next = species.stages[i + 1] || null;
      stageIndex = i;
    }
  }
  return { species, current, next, xp, stageIndex };
}

const DEFAULT_PET_XP = {
  chick: 0, dino: 0, cat: 0, dog: 0, rabbit: 0, tree: 0,
  panda: 0, fox: 0, unicorn: 0, capybara: 0, penguin: 0, reindeer: 0
};
const STARTER_STICKER_IDS = ['bs-shelly', 'ani-panda', 'xmas-santa'];

export function getStickerCost(sticker) {
  if (!sticker) return 20;
  if (sticker.requiredStars === 0 || STARTER_STICKER_IDS.includes(sticker.id)) return 0;
  const byRarity = {
    'Khởi đầu': 0,
    'Hiếm': 15,
    'Siêu hiếm': 30,
    'Quý hiếm': 50,
    'Thần thoại': 80,
    'Huyền thoại': 120,
    'Siêu huyền thoại': 180
  };
  return byRarity[sticker.rarity] !== undefined ? byRarity[sticker.rarity] : 25;
}

function makeProfileState(overrides = {}) {
  const today = new Date().toISOString().slice(0, 10);
  return {
    updatedAt: new Date().toISOString(),
    profile: {
      id: overrides.id || 'coca',
      name: overrides.name || 'Bé Coca',
      age: overrides.age || 4,
      gradeLabel: overrides.gradeLabel || 'Mầm non (4 tuổi)',
      defaultLevel: overrides.defaultLevel || 'preschool',
      defaultGrade: overrides.defaultGrade || 1,
      avatar: overrides.avatar || '🐻',
      avatarImg: overrides.avatarImg || './images/brawl-colt.png',
      petId: overrides.petId || 'chick'
    },
    completedLessons: {},
    examHistory: {},
    masteredQuestions: {},
    questionHistory: [],
    totalStars: 0,
    coins: 20,
    unlockedStickers: [...STARTER_STICKER_IDS],
    petEnergy: 5,
    petXp: { ...DEFAULT_PET_XP },
    streak: { count: 0, lastActiveDate: null },
    dailyQuests: { date: today, questionsToday: 0, lessonsToday: 0, claimed: [] },
    settings: {
      dailyLimitMinutes: overrides.dailyLimitMinutes || 30,
      eyeBreakEnabled: overrides.eyeBreakEnabled !== undefined ? overrides.eyeBreakEnabled : false,
      autoRead: overrides.autoRead !== undefined ? overrides.autoRead : true
    },
    studyLog: {
      date: today,
      secondsToday: 0
    },
    customPreschoolLessons: []
  };
}

function createDefaultStore() {
  return {
    activeProfileId: 'coca',
    profiles: {
      coca: makeProfileState({
        id: 'coca',
        name: 'Bé Coca',
        age: 4,
        gradeLabel: 'Mầm non (4 tuổi)',
        defaultLevel: 'preschool',
        defaultGrade: 1,
        avatar: '🔴',
        avatarImg: './images/brawl-colt.png',
        petId: 'chick',
        dailyLimitMinutes: 25,
        autoRead: true
      }),
      matcha: makeProfileState({
        id: 'matcha',
        name: 'Bé Matcha',
        age: 7,
        gradeLabel: 'Tiểu học • Lớp 2 (7 tuổi)',
        defaultLevel: 'primary',
        defaultGrade: 2,
        avatar: '🟠',
        avatarImg: './images/brawl-jessie.png',
        petId: 'dino',
        dailyLimitMinutes: 40,
        autoRead: false
      })
    }
  };
}

function normalizeChildState(raw, fallback) {
  const today = new Date().toISOString().slice(0, 10);
  const merged = {
    ...fallback,
    ...(raw || {}),
    profile: { ...fallback.profile, ...((raw && raw.profile) || {}) },
    settings: { ...fallback.settings, ...((raw && raw.settings) || {}) },
    completedLessons: (raw && raw.completedLessons) || {},
    examHistory: (raw && raw.examHistory && typeof raw.examHistory === 'object') ? raw.examHistory : {},
    masteredQuestions: (raw && raw.masteredQuestions) || {},
    questionHistory: Array.isArray(raw && raw.questionHistory) ? raw.questionHistory : [],
    customPreschoolLessons: Array.isArray(raw && raw.customPreschoolLessons) ? raw.customPreschoolLessons : [],
    totalStars: Number((raw && raw.totalStars) || 0),
    coins: raw && raw.coins !== undefined ? Number(raw.coins) : Math.max(20, Number((raw && raw.totalStars) || 0) * 10),
    unlockedStickers: Array.isArray(raw && raw.unlockedStickers)
      ? Array.from(new Set([...STARTER_STICKER_IDS, ...raw.unlockedStickers]))
      : [...STARTER_STICKER_IDS],
    petEnergy: raw && raw.petEnergy !== undefined ? Number(raw.petEnergy) : 5,
    petXp: { ...DEFAULT_PET_XP, ...((raw && raw.petXp) || {}) },
    updatedAt: (raw && raw.updatedAt) || null,
    streak: (raw && raw.streak) ? { count: Number(raw.streak.count || 0), lastActiveDate: raw.streak.lastActiveDate || null } : { count: 0, lastActiveDate: null },
    dailyQuests: (raw && raw.dailyQuests && raw.dailyQuests.date === today)
      ? { date: today, questionsToday: Number(raw.dailyQuests.questionsToday || 0), lessonsToday: Number(raw.dailyQuests.lessonsToday || 0), claimed: Array.isArray(raw.dailyQuests.claimed) ? raw.dailyQuests.claimed : [] }
      : { date: today, questionsToday: 0, lessonsToday: 0, claimed: [] }
  };
  // Tương thích ngược: nếu bé đã có sao trước khi nâng cấp XP thú cưng thì quy đổi sẵn cho thú đang chọn
  if ((!raw || !raw.petXp) && merged.totalStars > 0) {
    const pid = merged.profile.petId || 'chick';
    merged.petXp[pid] = Math.max(merged.petXp[pid] || 0, merged.totalStars * 2);
  }
  if (!merged.studyLog || merged.studyLog.date !== today) {
    merged.studyLog = { date: today, secondsToday: 0 };
  }
  return merged;
}

function createDefaultStoreForSession() {
  const s = readRawSession();
  if (s && s.syncKey && s.syncKey !== FAMILY_SYNC_KEY) {
    const pid = s.profileId || s.username || 'kid';
    const age = Number(s.age) || 5;
    const meta = buildLevelMetaFromAge(age);
    const displayName = (s.displayName || s.username || 'Bé yêu').split(' (')[0].trim();
    return {
      activeProfileId: pid,
      profiles: {
        [pid]: makeProfileState({
          id: pid,
          name: displayName,
          age,
          gradeLabel: meta.gradeLabel,
          defaultLevel: meta.defaultLevel,
          defaultGrade: meta.defaultGrade,
          avatar: '⭐',
          avatarImg: s.avatarImg || './images/avatars/dino-mint.png',
          petId: 'chick',
          dailyLimitMinutes: meta.dailyLimitMinutes,
          autoRead: meta.autoRead
        })
      }
    };
  }
  return createDefaultStore();
}

export function ensureCustomChildProfile({ profileId, name, age = 5, avatarImg = './images/avatars/dino-mint.png' } = {}) {
  const store = loadStore();
  const pid = profileId || store.activeProfileId;
  const meta = buildLevelMetaFromAge(age);
  if (!store.profiles[pid]) {
    store.profiles[pid] = makeProfileState({
      id: pid,
      name: name || 'Bé yêu',
      age: Number(age) || 5,
      gradeLabel: meta.gradeLabel,
      defaultLevel: meta.defaultLevel,
      defaultGrade: meta.defaultGrade,
      avatar: '⭐',
      avatarImg,
      petId: 'chick',
      dailyLimitMinutes: meta.dailyLimitMinutes,
      autoRead: meta.autoRead
    });
  } else {
    const p = store.profiles[pid].profile;
    if (name && (!p.name || p.name === 'Bé yêu')) p.name = name;
    if (avatarImg && !p.avatarImg) p.avatarImg = avatarImg;
  }
  store.activeProfileId = pid;
  saveStore(store);
  return store.profiles[pid];
}

function loadStore() {
  const storageKey = getActiveStorageKey();
  const isCustom = isCustomAccountSession();
  const defaults = createDefaultStoreForSession();
  try {
    const rawMulti = localStorage.getItem(storageKey);
    if (rawMulti) {
      const parsed = JSON.parse(rawMulti);
      const profiles = {};
      const ids = Object.keys(defaults.profiles);
      ids.forEach(id => {
        profiles[id] = normalizeChildState(parsed.profiles && parsed.profiles[id], defaults.profiles[id]);
      });
      // Keep any extra custom profiles if present in this isolated store
      if (parsed.profiles) {
        Object.keys(parsed.profiles).forEach(id => {
          if (!profiles[id]) {
            profiles[id] = normalizeChildState(parsed.profiles[id], makeProfileState({ id }));
          }
        });
      }
      const fallbackId = Object.keys(profiles)[0] || 'coca';
      const activeId = profiles[parsed.activeProfileId] ? parsed.activeProfileId : fallbackId;
      return { activeProfileId: activeId, profiles };
    }

    // Chỉ chuyển đổi dữ liệu cũ v1 vào hồ sơ Bé Coca (không áp dụng cho tài khoản bé mới)
    if (!isCustom) {
      const rawLegacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (rawLegacy) {
        const legacy = JSON.parse(rawLegacy);
        defaults.profiles.coca = normalizeChildState({
          ...legacy,
          profile: {
            ...defaults.profiles.coca.profile,
            ...(legacy.profile || {}),
            name: legacy.profile && legacy.profile.name && legacy.profile.name !== 'Bé yêu'
              ? legacy.profile.name
              : 'Bé Coca'
          }
        }, defaults.profiles.coca);
        saveStore(defaults);
      }
    }
    return defaults;
  } catch (e) {
    return defaults;
  }
}

function saveStore(store) {
  try {
    const storageKey = getActiveStorageKey();
    localStorage.setItem(storageKey, JSON.stringify(store));
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('mc-storage-dirty'));
    }
  } catch (e) {
    // Ignore quota errors
  }
}

export function getProfiles() {
  const store = loadStore();
  return Object.values(store.profiles).map(s => ({
    id: s.profile.id,
    name: s.profile.name,
    age: s.profile.age,
    gradeLabel: s.profile.gradeLabel,
    defaultLevel: s.profile.defaultLevel,
    defaultGrade: s.profile.defaultGrade,
    avatar: s.profile.avatar,
    avatarImg: s.profile.avatarImg || (s.profile.id === 'matcha' ? './images/brawl-jessie.png' : './images/brawl-colt.png'),
    totalStars: s.totalStars || 0
  }));
}

export function getActiveProfileId() {
  return loadStore().activeProfileId;
}

export function switchProfile(profileId) {
  const store = loadStore();
  if (store.profiles[profileId]) {
    store.activeProfileId = profileId;
    saveStore(store);
  }
  return store.profiles[store.activeProfileId];
}

export function loadState() {
  const store = loadStore();
  return store.profiles[store.activeProfileId];
}

export function saveState(childState) {
  const store = loadStore();
  childState.updatedAt = new Date().toISOString();
  store.profiles[store.activeProfileId] = childState;
  saveStore(store);
}

export function exportBackupJson() {
  const store = loadStore();
  return JSON.stringify({
    app: 'Matcha-Coca',
    version: 2,
    exportedAt: new Date().toISOString(),
    store
  }, null, 2);
}

export function importBackupJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  const incoming = parsed.store || parsed;
  if (!incoming || !incoming.profiles) {
    throw new Error('File sao lưu không hợp lệ.');
  }
  const defaults = createDefaultStoreForSession();
  const nextProfiles = {};
  Object.keys(defaults.profiles).forEach(id => {
    nextProfiles[id] = normalizeChildState(incoming.profiles[id], defaults.profiles[id]);
  });
  Object.keys(incoming.profiles).forEach(id => {
    if (!nextProfiles[id]) {
      nextProfiles[id] = normalizeChildState(incoming.profiles[id], makeProfileState({ id }));
    }
  });
  const fallbackId = Object.keys(nextProfiles)[0] || 'coca';
  const activeProfileId = nextProfiles[incoming.activeProfileId] ? incoming.activeProfileId : fallbackId;
  const nextStore = { activeProfileId, profiles: nextProfiles };
  saveStore(nextStore);
  return nextStore;
}

export function recordLessonCompletion(lessonId, starsEarned, levelId) {
  const state = loadState();
  const prev = state.completedLessons[lessonId];
  const bestStars = Math.max(prev ? prev.stars : 0, starsEarned);
  const delta = bestStars - (prev ? prev.stars : 0);

  state.completedLessons[lessonId] = {
    stars: bestStars,
    level: levelId,
    date: new Date().toISOString()
  };
  state.totalStars = (state.totalStars || 0) + Math.max(0, delta);
  // Thưởng Xu đổi Sticker (+10 🪙), năng lượng nuôi thú (+3 ⚡) & cập nhật Nhiệm vụ ngày + Chuỗi ngày
  state.coins = Number(state.coins || 0) + 10;
  state.petEnergy = Number(state.petEnergy || 0) + 3;
  touchStreakAndQuest(state, { lessonsDelta: 1 });
  saveState(state);
  return { state, newlyEarnedStars: Math.max(0, delta) };
}

export function saveExamSubmission(examId, record = {}) {
  if (!examId) return null;
  const state = loadState();
  state.examHistory = state.examHistory || {};
  const prev = state.examHistory[examId] || null;
  const score10 = record.score10 !== undefined ? Number(record.score10) : null;
  const bestScore10 = score10 !== null
    ? Math.max(prev && prev.bestScore10 !== undefined ? Number(prev.bestScore10) : 0, score10)
    : (prev && prev.bestScore10 !== undefined ? Number(prev.bestScore10) : null);

  const entry = {
    examId,
    subject: record.subject || 'math',
    title: record.title || examId,
    score10,
    bestScore10,
    got: Number(record.got || 0),
    total: Number(record.total || 0),
    stars: Number(record.stars || 1),
    teacherComment: record.teacherComment || '',
    answers: record.answers || {},
    attempts: Number(prev && prev.attempts ? prev.attempts : 0) + 1,
    submittedAt: new Date().toISOString()
  };
  state.examHistory[examId] = entry;
  saveState(state);
  return entry;
}

export function getExamSubmission(examId) {
  if (!examId) return null;
  const state = loadState();
  return (state.examHistory && state.examHistory[examId]) || null;
}

export function getAllExamHistory() {
  const state = loadState();
  return (state.examHistory && typeof state.examHistory === 'object') ? state.examHistory : {};
}

export function awardBonusRewards({ coins = 0, energy = 0, stars = 0 } = {}) {
  const state = loadState();
  state.coins = Number(state.coins || 0) + Number(coins || 0);
  state.petEnergy = Number(state.petEnergy || 0) + Number(energy || 0);
  state.totalStars = Number(state.totalStars || 0) + Number(stars || 0);
  touchStreakAndQuest(state, { questionsDelta: 1 });
  saveState(state);
  return state;
}

function touchStreakAndQuest(state, { questionsDelta = 0, lessonsDelta = 0 } = {}) {
  const today = new Date().toISOString().slice(0, 10);
  if (!state.dailyQuests || state.dailyQuests.date !== today) {
    state.dailyQuests = { date: today, questionsToday: 0, lessonsToday: 0, claimed: [] };
  }
  state.dailyQuests.questionsToday += questionsDelta;
  state.dailyQuests.lessonsToday += lessonsDelta;

  if (!state.streak) state.streak = { count: 0, lastActiveDate: null };
  if (state.streak.lastActiveDate !== today) {
    const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak.count = (state.streak.lastActiveDate === yest) ? (state.streak.count + 1) : 1;
    state.streak.lastActiveDate = today;
  }
}

export function feedActivePet(targetPetId, multiplier = 1) {
  const state = loadState();
  const petId = targetPetId || state.profile.petId || 'chick';
  const species = PET_SPECIES.find(p => p.id === petId) || PET_SPECIES[0];
  const times = Math.max(1, Number(multiplier) || 1);
  const cost = (species.feedCost || 5) * times;
  const energy = Number(state.petEnergy || 0);
  if (energy < cost) {
    return {
      ok: false,
      energyLeft: energy,
      message: `Cần ${cost} ⚡ năng lượng để mua ${species.foodName} (bé đang có ${energy} ⚡). Hãy học thêm bài hoặc nhận thưởng Nhiệm vụ ngày nhé!`
    };
  }
  const before = getPetStatus(petId, state);
  state.petEnergy = energy - cost;
  state.petXp = state.petXp || {};
  state.petXp[petId] = Number(state.petXp[petId] || 0) + cost;
  saveState(state);
  const after = getPetStatus(petId, state);
  return {
    ok: true,
    leveledUp: after.stageIndex > before.stageIndex,
    pet: after,
    energyLeft: state.petEnergy,
    message: after.stageIndex > before.stageIndex
      ? `🎉 Tuyệt vời! ${species.name} đã tiến hóa lên Cấp ${after.stageIndex + 1}/8: ${after.current.stageName}!`
      : `Yummy! ${species.name} vừa ăn ${times > 1 ? 'đại tiệc ' : ''}${species.foodIcon} ${species.foodName} (+${cost} XP)!`
  };
}

export function claimDailyQuest(questId) {
  const state = loadState();
  const def = DAILY_QUEST_DEFS.find(q => q.id === questId);
  if (!def) return { ok: false };
  const today = new Date().toISOString().slice(0, 10);
  if (!state.dailyQuests || state.dailyQuests.date !== today) {
    state.dailyQuests = { date: today, questionsToday: 0, lessonsToday: 0, claimed: [] };
  }
  if (state.dailyQuests.claimed.includes(questId)) return { ok: false };
  const val = Number(state.dailyQuests[def.metric] || 0);
  if (val < def.target) return { ok: false };
  state.dailyQuests.claimed.push(questId);
  state.petEnergy = Number(state.petEnergy || 0) + def.reward;
  state.coins = Number(state.coins || 0) + def.reward;
  saveState(state);
  return { ok: true, reward: def.reward, state };
}

export function addStudySeconds(seconds) {
  const state = loadState();
  const today = new Date().toISOString().slice(0, 10);
  if (state.studyLog.date !== today) {
    state.studyLog = { date: today, secondsToday: 0 };
  }
  state.studyLog.secondsToday += seconds;
  saveState(state);
  return state;
}

export function addCustomPreschoolLesson(lesson) {
  const state = loadState();
  state.customPreschoolLessons.push(lesson);
  saveState(state);
  return state;
}

export function deleteCustomPreschoolLesson(lessonId) {
  const state = loadState();
  state.customPreschoolLessons = state.customPreschoolLessons.filter(l => l.id !== lessonId);
  saveState(state);
  return state;
}

export function updateProfile(name, avatar, petId, age, avatarImg) {
  const state = loadState();
  state.profile = {
    ...state.profile,
    name: (name || state.profile.name || 'Bé yêu').trim() || 'Bé yêu',
    avatar: avatar || state.profile.avatar || '🐻',
    avatarImg: avatarImg || state.profile.avatarImg || './images/brawl-colt.png',
    petId: petId || state.profile.petId || 'chick',
    age: age ? Number(age) : state.profile.age
  };
  saveState(state);
  return state;
}

export function selectPet(petId) {
  const state = loadState();
  state.profile.petId = petId;
  saveState(state);
  return state;
}

export function updateSettings(newSettings) {
  const state = loadState();
  state.settings = { ...state.settings, ...newSettings };
  saveState(state);
  return state;
}

export function resetProgress() {
  const state = loadState();
  state.completedLessons = {};
  state.masteredQuestions = {};
  state.questionHistory = [];
  state.totalStars = 0;
  saveState(state);
  return state;
}

export function getMasteredIds(lessonId) {
  const state = loadState();
  return new Set((state.masteredQuestions && state.masteredQuestions[lessonId]) || []);
}

export function markQuestionMastered(lessonId, qid) {
  if (!lessonId || !qid) return;
  const state = loadState();
  if (!state.masteredQuestions) state.masteredQuestions = {};
  if (!Array.isArray(state.masteredQuestions[lessonId])) {
    state.masteredQuestions[lessonId] = [];
  }
  if (!state.masteredQuestions[lessonId].includes(qid)) {
    state.masteredQuestions[lessonId].push(qid);
    state.petEnergy = Number(state.petEnergy || 0) + 1;
    state.coins = Number(state.coins || 0) + 2;
  }
  touchStreakAndQuest(state, { questionsDelta: 1 });
  state.questionHistory = state.questionHistory || [];
  state.questionHistory.unshift({
    lessonId,
    qid,
    correct: true,
    date: new Date().toISOString()
  });
  if (state.questionHistory.length > 500) {
    state.questionHistory = state.questionHistory.slice(0, 500);
  }
  saveState(state);
  return state.masteredQuestions[lessonId].length;
}

export function recordWrongAttempt(lessonId, qid) {
  if (!lessonId || !qid) return;
  const state = loadState();
  state.questionHistory = state.questionHistory || [];
  state.questionHistory.unshift({
    lessonId,
    qid,
    correct: false,
    date: new Date().toISOString()
  });
  if (state.questionHistory.length > 500) {
    state.questionHistory = state.questionHistory.slice(0, 500);
  }
  saveState(state);
}

export function resetLessonMastery(lessonId) {
  const state = loadState();
  if (state.masteredQuestions && state.masteredQuestions[lessonId]) {
    state.masteredQuestions[lessonId] = [];
  }
  saveState(state);
}

export function getUnlockedStickers(stateOrStars) {
  let unlockedIds = STARTER_STICKER_IDS;
  if (stateOrStars && typeof stateOrStars === 'object') {
    unlockedIds = Array.isArray(stateOrStars.unlockedStickers) ? stateOrStars.unlockedStickers : STARTER_STICKER_IDS;
  } else {
    const st = loadState();
    unlockedIds = Array.isArray(st.unlockedStickers) ? st.unlockedStickers : STARTER_STICKER_IDS;
  }
  const set = new Set([...STARTER_STICKER_IDS, ...unlockedIds]);
  return STICKER_CATALOG.filter(s => set.has(s.id));
}

export function buySticker(stickerId) {
  const st = STICKER_CATALOG.find(s => s.id === stickerId);
  if (!st) return { ok: false, message: 'Không tìm thấy Sticker này.' };
  const state = loadState();
  state.unlockedStickers = Array.isArray(state.unlockedStickers)
    ? Array.from(new Set([...STARTER_STICKER_IDS, ...state.unlockedStickers]))
    : [...STARTER_STICKER_IDS];
  if (state.unlockedStickers.includes(stickerId)) {
    return { ok: false, message: `${st.name} đã có trong bộ sưu tập rồi!` };
  }
  const cost = getStickerCost(st);
  const coins = Number(state.coins || 0);
  if (coins < cost) {
    return {
      ok: false,
      coinsLeft: coins,
      message: `Cần ${cost} 🪙 Xu để đổi ${st.name} (bé đang có ${coins} 🪙). Học thêm bài để kiếm Xu nhé!`
    };
  }
  state.coins = coins - cost;
  state.unlockedStickers.push(stickerId);
  saveState(state);
  return {
    ok: true,
    coinsLeft: state.coins,
    sticker: st,
    message: `🎉 Chúc mừng! Bé đã đổi thành công Sticker "${st.name}" (-${cost} 🪙)!`
  };
}
