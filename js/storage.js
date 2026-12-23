// Quản lý lưu trữ đa hồ sơ cho 2 bé: Bé Coca (4 tuổi) & Bé Matcha (7 tuổi) + Sao lưu JSON (LocalStorage)

const LEGACY_STORAGE_KEY = 'be_hoc_vui_state_v1';
const MULTI_STORAGE_KEY = 'matcha_coca_profiles_v2';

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
  { id: 'dino-trex', name: 'T-Rex Cười', img: './images/avatars/dino-trex.png' }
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
  { id: 'ani-bee', collection: 'animal', name: 'Ong Vua Vương Miện', rarity: 'Siêu huyền thoại', rarityColor: '#F97316', sheet: 'clay-st-ani2', pos: 'obj-3-3', icon: '🐝', requiredStars: 68 }
];

export const PET_SPECIES = [
  {
    id: 'chick',
    name: 'Bạn Gà Bông',
    foodName: 'Hạt Thóc Vàng',
    foodIcon: '🌾',
    foodPos: 'obj-0-3',
    feedCost: 5,
    stages: [
      { minXp: 0, icon: '🥚', clayPos: 'obj-0-0', stageName: 'Quả trứng tò mò', quote: 'Cho tớ ăn Hạt Thóc Vàng (đủ 20 XP) để tớ nở nhé!' },
      { minXp: 20, icon: '🐣', clayPos: 'obj-1-0', stageName: 'Gà con mới nở', quote: 'Chíp chíp! Hạt thóc ngon quá, bé học siêu thật!' },
      { minXp: 60, icon: '🐥', clayPos: 'obj-1-0', stageName: 'Gà con chăm chỉ', quote: 'Kiên trì thêm chút nữa tớ sẽ hóa Chim Công đấy!' },
      { minXp: 140, icon: '🦚', clayPos: 'obj-2-0', stageName: 'Chim công thông thái', quote: 'Woa! Bé kiên trì đỉnh cao, tụi mình đạt cấp tối đa rồi!' }
    ]
  },
  {
    id: 'dino',
    name: 'Bạn Khủng Long',
    foodName: 'Lá Dương Xỉ',
    foodIcon: '🌿',
    foodPos: 'obj-1-3',
    feedCost: 5,
    stages: [
      { minXp: 0, icon: '🥚', clayPos: 'obj-0-0', stageName: 'Trứng khủng long', quote: 'Học kiếm Lá Dương Xỉ cho tớ ăn đủ 20 XP để nở nhé!' },
      { minXp: 20, icon: '🦕', clayPos: 'obj-3-0', stageName: 'Khủng long nhí', quote: 'Gầm nhẹ! Lá dương xỉ giòn tan, tớ thích học cùng bé!' },
      { minXp: 60, icon: '🦖', clayPos: 'obj-3-0', stageName: 'Khủng long dũng cảm', quote: 'Cố lên! Đủ 140 XP tớ sẽ thành Rồng Con Bác Học!' },
      { minXp: 140, icon: '🐉', clayPos: 'obj-0-1', stageName: 'Rồng con bác học', quote: 'Tuyệt đỉnh! Rồng con bác học tự hào về bé!' }
    ]
  },
  {
    id: 'cat',
    name: 'Bạn Mèo Mây',
    foodName: 'Cá Hồi Tươi',
    foodIcon: '🐟',
    foodPos: 'obj-1-3',
    feedCost: 5,
    stages: [
      { minXp: 0, icon: '☁️', clayPos: 'obj-1-1', stageName: 'Mèo mây ngủ nướng', quote: 'Meo meo~ Học bài kiếm Cá Hồi Tươi cho tớ ăn nhé!' },
      { minXp: 20, icon: '🐱', clayPos: 'obj-1-1', stageName: 'Mèo nhí tinh nghịch', quote: 'Meo! Cá hồi ngon tuyệt, bé giải thêm bài nha!' },
      { minXp: 60, icon: '😺', clayPos: 'obj-2-1', stageName: 'Mèo thám tử', quote: 'Tớ đã đội vương miện nhí rồi, tiếp tục giữ chuỗi nhé!' },
      { minXp: 140, icon: '👑', clayPos: 'obj-2-1', stageName: 'Hoàng thượng Mèo', quote: 'Hoàng thượng Mèo phong bé là Siêu Sao Kiên Trì!' }
    ]
  },
  {
    id: 'dog',
    name: 'Bạn Cún Sô-cô-la',
    foodName: 'Xương Bích Quy',
    foodIcon: '🦴',
    foodPos: 'obj-2-3',
    feedCost: 5,
    stages: [
      { minXp: 0, icon: '🐶', clayPos: 'obj-3-1', stageName: 'Cún con tò mò', quote: 'Gâu gâu! Kiếm Xương Bích Quy cho tớ lớn nhanh nhé!' },
      { minXp: 20, icon: '🐕', clayPos: 'obj-3-1', stageName: 'Cún con năng động', quote: 'Gâu! Bé chăm học quá, tớ chạy khỏe lắm luôn!' },
      { minXp: 60, icon: '🦸', clayPos: 'obj-0-2', stageName: 'Cún áo choàng sao', quote: 'Áo choàng siêu nhân xuất hiện rồi, học tiếp nào!' },
      { minXp: 140, icon: '🌟', clayPos: 'obj-0-2', stageName: 'Siêu Cún bác học', quote: 'Gâu gâu! Siêu Cún bảo vệ bảng thành tích của bé!' }
    ]
  },
  {
    id: 'rabbit',
    name: 'Bạn Thỏ Kem',
    foodName: 'Cà Rốt Giòn',
    foodIcon: '🥕',
    foodPos: 'obj-2-3',
    feedCost: 5,
    stages: [
      { minXp: 0, icon: '🐰', clayPos: 'obj-1-2', stageName: 'Thỏ bông bé xíu', quote: 'Khụt khịt~ Cho tớ ăn Cà Rốt Giòn để tai mọc dài nhé!' },
      { minXp: 20, icon: '🐇', clayPos: 'obj-1-2', stageName: 'Thỏ chạy siêu nhanh', quote: 'Cà rốt ngọt quá! Bé trả lời nhanh như thỏ luôn!' },
      { minXp: 60, icon: '🌙', clayPos: 'obj-2-2', stageName: 'Thỏ Ngọc mặt trăng', quote: 'Tớ đã có vương miện trăng khuyết rồi nè!' },
      { minXp: 140, icon: '✨', clayPos: 'obj-2-2', stageName: 'Thỏ Ngọc thông thái', quote: 'Thỏ Ngọc tặng bé ngàn lời khen vì sự kiên trì!' }
    ]
  },
  {
    id: 'tree',
    name: 'Cây Tri Thức',
    foodName: 'Giọt Nước Thần',
    foodIcon: '💧',
    foodPos: 'obj-3-3',
    feedCost: 5,
    stages: [
      { minXp: 0, icon: '🌰', clayPos: 'obj-3-3', stageName: 'Hạt giống nhỏ', quote: 'Mỗi bài học là Giọt Nước Thần tưới cho tớ nảy mầm!' },
      { minXp: 20, icon: '🌱', clayPos: 'obj-3-2', stageName: 'Mầm xanh vươn lên', quote: 'Tớ đã nảy mầm nhờ bé kiên trì tưới nước đấy!' },
      { minXp: 60, icon: '🌳', clayPos: 'obj-3-2', stageName: 'Cây xanh tỏa bóng', quote: 'Tán lá xanh rì rồi, tưới thêm để nở hoa nhé!' },
      { minXp: 140, icon: '🌸', clayPos: 'obj-3-2', stageName: 'Cây hoa anh đào rực rỡ', quote: 'Khu vườn tri thức của bé nở hoa rực rỡ quá!' }
    ]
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

function makeProfileState(overrides = {}) {
  const today = new Date().toISOString().slice(0, 10);
  return {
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
    masteredQuestions: {},
    questionHistory: [],
    totalStars: 0,
    petEnergy: 5,
    petXp: { chick: 0, dino: 0, cat: 0, dog: 0, rabbit: 0, tree: 0 },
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
    masteredQuestions: (raw && raw.masteredQuestions) || {},
    questionHistory: Array.isArray(raw && raw.questionHistory) ? raw.questionHistory : [],
    customPreschoolLessons: Array.isArray(raw && raw.customPreschoolLessons) ? raw.customPreschoolLessons : [],
    totalStars: Number((raw && raw.totalStars) || 0),
    petEnergy: raw && raw.petEnergy !== undefined ? Number(raw.petEnergy) : 5,
    petXp: { chick: 0, dino: 0, cat: 0, dog: 0, rabbit: 0, tree: 0, ...((raw && raw.petXp) || {}) },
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

function loadStore() {
  const defaults = createDefaultStore();
  try {
    const rawMulti = localStorage.getItem(MULTI_STORAGE_KEY);
    if (rawMulti) {
      const parsed = JSON.parse(rawMulti);
      const profiles = {};
      const ids = Object.keys(defaults.profiles);
      ids.forEach(id => {
        profiles[id] = normalizeChildState(parsed.profiles && parsed.profiles[id], defaults.profiles[id]);
      });
      // Keep any extra custom profiles if present
      if (parsed.profiles) {
        Object.keys(parsed.profiles).forEach(id => {
          if (!profiles[id]) {
            profiles[id] = normalizeChildState(parsed.profiles[id], makeProfileState({ id }));
          }
        });
      }
      const activeId = profiles[parsed.activeProfileId] ? parsed.activeProfileId : 'coca';
      return { activeProfileId: activeId, profiles };
    }

    // Tự động chuyển đổi dữ liệu cũ v1 vào hồ sơ Bé Coca để không mất tiến độ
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
    return defaults;
  } catch (e) {
    return defaults;
  }
}

function saveStore(store) {
  try {
    localStorage.setItem(MULTI_STORAGE_KEY, JSON.stringify(store));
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
  const defaults = createDefaultStore();
  const nextProfiles = {};
  Object.keys(defaults.profiles).forEach(id => {
    nextProfiles[id] = normalizeChildState(incoming.profiles[id], defaults.profiles[id]);
  });
  Object.keys(incoming.profiles).forEach(id => {
    if (!nextProfiles[id]) {
      nextProfiles[id] = normalizeChildState(incoming.profiles[id], makeProfileState({ id }));
    }
  });
  const activeProfileId = nextProfiles[incoming.activeProfileId] ? incoming.activeProfileId : 'coca';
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
  // Thưởng năng lượng nuôi thú & cập nhật Nhiệm vụ ngày + Chuỗi ngày (Streak)
  state.petEnergy = Number(state.petEnergy || 0) + 3;
  touchStreakAndQuest(state, { lessonsDelta: 1 });
  saveState(state);
  return { state, newlyEarnedStars: Math.max(0, delta) };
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

export function feedActivePet(targetPetId) {
  const state = loadState();
  const petId = targetPetId || state.profile.petId || 'chick';
  const species = PET_SPECIES.find(p => p.id === petId) || PET_SPECIES[0];
  const cost = species.feedCost || 5;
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
      ? `🎉 Tuyệt vời! ${species.name} đã tiến hóa lên cấp: ${after.current.stageName}!`
      : `Yummy! ${species.name} vừa ăn ${species.foodIcon} ${species.foodName} (+${cost} XP)!`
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

export function getUnlockedStickers(totalStars) {
  return STICKER_CATALOG.filter(s => totalStars >= s.requiredStars);
}
