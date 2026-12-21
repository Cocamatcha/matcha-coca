// Dữ liệu Học viện Tư duy Mầm non — Trọn bộ 20 Tập (Đồng hành cùng Mortis, Shelly, Crow & Nita)
import { cocaWorkbooksPart1 } from './cocaWorkbooksPart1.js';
import { cocaWorkbooksPart2 } from './cocaWorkbooksPart2.js';
import { expandWorkbookTo40 } from './cocaBankBuilder.js';

const BRAWL_MENTOR_MAP = {
  'Thầy Bobo': { name: 'Mortis', img: './images/brawl-mortis.png', icon: '🦇' },
  'Cô Mây': { name: 'Shelly', img: './images/brawl-shelly.png', icon: '🟣' },
  'Thầy Cú Khoa': { name: 'Crow', img: './images/brawl-crow.png', icon: '🦅' },
  'Cô Hiệu trưởng Hạt Dẻ': { name: 'Nita', img: './images/brawl-nita.png', icon: '🐻' }
};

function applyBrawlMentor(wb) {
  const m = BRAWL_MENTOR_MAP[wb.character];
  if (!m) return wb;
  return {
    ...wb,
    character: m.name,
    characterIcon: m.icon,
    characterImg: m.img,
    title: wb.title
      .replace('Cô Mây', 'Shelly')
      .replace('Thầy Bobo', 'Mortis')
      .replace('Thầy Cú Khoa', 'Crow')
      .replace('Học Viện Hạt Dẻ', 'Đấu Trường Nita')
  };
}

export const cocaWorkbookMeta = {
  student: 'Coca',
  totalWorkbooks: 20,
  characters: [
    { id: 'all', label: 'Tất cả (20 Tập)', icon: '⭐', img: './images/logo-brawl-star.png' },
    { id: 'Mortis', label: 'Mortis (1–7)', icon: '🦇', img: './images/brawl-mortis.png' },
    { id: 'Shelly', label: 'Shelly (8–13)', icon: '🟣', img: './images/brawl-shelly.png' },
    { id: 'Crow', label: 'Crow (14–15)', icon: '🦅', img: './images/brawl-crow.png' },
    { id: 'Nita', label: 'Nita (16–20)', icon: '🐻', img: './images/brawl-nita.png' }
  ]
};

export const cocaWorkbooks = [
  ...cocaWorkbooksPart1,
  ...cocaWorkbooksPart2
].map(expandWorkbookTo40).map(applyBrawlMentor);
