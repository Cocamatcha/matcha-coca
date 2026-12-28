// Lịch trình 21 Ngày học tập tại nhà cho bé (độ tuổi 2–6 / Tiền tiểu học)
// Phân tách rõ: 'upgraded' (Nâng cấp từ bài sẵn có) và 'new' (Mới bổ sung hoàn toàn)

import { sound } from './audio.js';
import { loadState } from './storage.js';
import { renderClayVisual } from './clayIcons.js';
import { isMapMode, toggleViewMode, renderViewModeToggleBtn } from './viewMode.js';

const CUSTOM_NAME_KEY = 'matcha_coca_pp21_child_name_v1';

function buildMcq(prefix, rawItems) {
  const ids = ['a', 'b', 'c', 'd'];
  return rawItems.map((it, idx) => ({
    qid: `${prefix}_q${String(idx + 1).padStart(2, '0')}`,
    prompt: it.prompt,
    speak: it.speak || it.prompt,
    lang: it.lang || 'vi-VN',
    options: it.options.map((o, oi) => ({
      id: ids[oi],
      visual: o.visual,
      label: o.label
    })),
    answer: ids[it.answerIdx],
    feedback: it.feedback
  }));
}

function normalizeNameToChars(rawName) {
  const cleaned = String(rawName || 'COCA')
    .toUpperCase()
    .replace(/[^A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ]/g, '');
  const chars = Array.from(cleaned.slice(0, 12));
  return chars.length ? chars : ['C', 'O', 'C', 'A'];
}

function getSavedChildName() {
  try {
    const saved = localStorage.getItem(CUSTOM_NAME_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch (e) {}
  try {
    const st = loadState();
    if (st && st.profile && st.profile.name) return String(st.profile.name).trim();
  } catch (e) {}
  return 'Coca';
}

function saveChildName(name) {
  try {
    localStorage.setItem(CUSTOM_NAME_KEY, String(name || '').trim());
  } catch (e) {}
}

export function buildDay17NameLesson(rawName) {
  const displayName = String(rawName || getSavedChildName() || 'Coca').trim() || 'Coca';
  const chars = normalizeNameToChars(displayName);
  return {
    id: 'pp21-day-17',
    title: `Ngày 17: Viết tên của bé (${displayName.toUpperCase()})`,
    icon: '✍️',
    type: 'tracing-canvas',
    stars: 3,
    instruction: `Bé hãy tô thật đẹp từng chữ cái trong tên "${displayName.toUpperCase()}" nhé!`,
    speak: `Hôm nay bé hãy tập viết tên của mình là ${displayName}!`,
    characters: chars.map((ch, idx) => ({
      char: ch,
      hint: `Chữ thứ ${idx + 1} trong tên ${displayName.toUpperCase()}: chữ ${ch}`,
      emoji: idx === chars.length - 1 ? '🏆' : '⭐'
    }))
  };
}

export const PREPRIMARY_ROADMAP_21 = [
  // ==================== TUẦN 1: NGÀY 1 – 7 ====================
  {
    day: 1,
    week: 1,
    status: 'new',
    skill: 'Chữ cái',
    minutes: 10,
    color: '#FF7043',
    summary: 'Làm quen A, Ă, Â, B, C qua âm thanh & hình ảnh gần gũi',
    lesson: {
      id: 'pp21-day-01',
      title: 'Ngày 1: Làm quen A, B, C cùng âm thanh',
      icon: '🅰️',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d01', [
        { prompt: 'Chữ cái đầu tiên trong bảng chữ cái Tiếng Việt là chữ gì?', speak: 'Chữ cái đầu tiên trong bảng chữ cái tiếng Việt là chữ gì?', options: [{ visual: 'A', label: 'Chữ A' }, { visual: 'B', label: 'Chữ B' }, { visual: 'C', label: 'Chữ C' }], answerIdx: 0, feedback: 'Chính xác! Chữ A đứng đầu tiên.' },
        { prompt: 'Hình 👕 "Cái áo" bắt đầu bằng chữ cái nào?', speak: 'Từ cái áo bắt đầu bằng chữ cái nào?', options: [{ visual: 'A', label: 'Chữ A' }, { visual: 'B', label: 'Chữ B' }, { visual: 'C', label: 'Chữ C' }], answerIdx: 0, feedback: 'Đúng rồi! A — cái áo.' },
        { prompt: 'Nghe âm "bờ", bé chọn đúng chữ nào?', speak: 'Bé hãy chọn chữ bờ!', options: [{ visual: 'A', label: 'Chữ A' }, { visual: 'B', label: 'Chữ B' }, { visual: 'C', label: 'Chữ C' }], answerIdx: 1, feedback: 'Tuyệt vời! Chữ B đọc là bờ.' },
        { prompt: 'Hình ⚽ "Quả bóng" bắt đầu bằng chữ cái nào?', speak: 'Quả bóng bắt đầu bằng chữ cái nào?', options: [{ visual: 'C', label: 'Chữ C' }, { visual: 'B', label: 'Chữ B' }, { visual: 'A', label: 'Chữ A' }], answerIdx: 1, feedback: 'Chuẩn luôn! B — quả bóng.' },
        { prompt: 'Nghe âm "cờ", bé chọn đúng chữ nào?', speak: 'Bé hãy chọn chữ cờ!', options: [{ visual: 'B', label: 'Chữ B' }, { visual: 'A', label: 'Chữ A' }, { visual: 'C', label: 'Chữ C' }], answerIdx: 2, feedback: 'Giỏi lắm! Chữ C đọc là cờ.' },
        { prompt: 'Hình 🦀 "Con cua" bắt đầu bằng chữ cái nào?', speak: 'Con cua bắt đầu bằng chữ cái nào?', options: [{ visual: 'C', label: 'Chữ C' }, { visual: 'B', label: 'Chữ B' }, { visual: 'A', label: 'Chữ A' }], answerIdx: 0, feedback: 'Đúng rồi! C — con cua.' },
        { prompt: 'Chữ A có thêm dấu trăng nhỏ ở trên (🌙) thành chữ gì?', speak: 'Chữ a có thêm dấu trăng ở trên đọc là chữ gì?', options: [{ visual: 'Ă', label: 'Chữ Ă' }, { visual: 'Â', label: 'Chữ Â' }, { visual: 'A', label: 'Chữ A' }], answerIdx: 0, feedback: 'Rất giỏi! Đó là chữ Ă.' },
        { prompt: 'Chữ A đội chiếc mũ nhọn ở trên thành chữ gì?', speak: 'Chữ a đội chiếc mũ ở trên đọc là chữ gì?', options: [{ visual: 'Ă', label: 'Chữ Ă' }, { visual: 'Â', label: 'Chữ Â' }, { visual: 'B', label: 'Chữ B' }], answerIdx: 1, feedback: 'Đúng rồi! Đó là chữ Â (con gấu).' },
        { prompt: 'Hình 🐟 "Con cá" bắt đầu bằng chữ gì?', speak: 'Con cá bắt đầu bằng chữ gì?', options: [{ visual: 'A', label: 'Chữ A' }, { visual: 'B', label: 'Chữ B' }, { visual: 'C', label: 'Chữ C' }], answerIdx: 2, feedback: 'Xuất sắc! C — con cá.' },
        { prompt: 'Tìm đúng cặp chữ in hoa và chữ in thường của chữ B:', speak: 'Đâu là cặp chữ B in hoa và chữ b thường?', options: [{ visual: 'B – b', label: 'B – b' }, { visual: 'A – a', label: 'A – a' }, { visual: 'C – c', label: 'C – c' }], answerIdx: 0, feedback: 'Hoan hô! B in hoa đi cùng b in thường.' }
      ])
    }
  },
  {
    day: 2,
    week: 1,
    status: 'upgraded',
    skill: 'Số đếm',
    minutes: 10,
    color: '#FFA726',
    summary: 'Tập đếm vui nhộn từ 1 đến 5 bằng hình ảnh trực quan',
    lesson: {
      id: 'pp21-day-02',
      title: 'Ngày 2: Tập đếm vui nhộn đến 5',
      icon: '5️⃣',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d02', [
        { prompt: 'Đếm xem có mấy mặt trời?  ☀️', speak: 'Có mấy ông mặt trời bé nhỉ?', options: [{ visual: '1', label: 'Số 1' }, { visual: '2', label: 'Số 2' }, { visual: '3', label: 'Số 3' }], answerIdx: 0, feedback: 'Đúng rồi! Có 1 ông mặt trời.' },
        { prompt: 'Có mấy chú vịt?  🦆🦆', speak: 'Đếm xem có mấy chú vịt nhé!', options: [{ visual: '1', label: 'Số 1' }, { visual: '2', label: 'Số 2' }, { visual: '3', label: 'Số 3' }], answerIdx: 1, feedback: 'Chính xác! Có 2 chú vịt.' },
        { prompt: 'Có mấy quả táo đỏ?  🍎🍎🍎', speak: 'Có tất cả mấy quả táo?', options: [{ visual: '2', label: 'Số 2' }, { visual: '3', label: 'Số 3' }, { visual: '4', label: 'Số 4' }], answerIdx: 1, feedback: 'Giỏi lắm! 1, 2, 3 — có 3 quả táo.' },
        { prompt: 'Có mấy ngôi sao vàng?  ⭐⭐⭐⭐', speak: 'Đếm xem có mấy ngôi sao vàng!', options: [{ visual: '3', label: 'Số 3' }, { visual: '4', label: 'Số 4' }, { visual: '5', label: 'Số 5' }], answerIdx: 1, feedback: 'Tuyệt vời! Có 4 ngôi sao.' },
        { prompt: 'Có mấy quả bóng bay?  🎈🎈🎈🎈🎈', speak: 'Có tất cả mấy quả bóng bay?', options: [{ visual: '3', label: 'Số 3' }, { visual: '4', label: 'Số 4' }, { visual: '5', label: 'Số 5' }], answerIdx: 2, feedback: 'Chuẩn luôn! Có 5 quả bóng bay.' },
        { prompt: 'Nhóm nào có ĐÚNG 3 bông hoa?', speak: 'Nhóm nào có đúng ba bông hoa?', options: [{ visual: '🌸🌸', label: '2 hoa' }, { visual: '🌸🌸🌸', label: '3 hoa' }, { visual: '🌸🌸🌸🌸', label: '4 hoa' }], answerIdx: 1, feedback: 'Đúng rồi! 3 bông hoa.' },
        { prompt: 'Điền số còn thiếu:  1, 2, ❓, 4, 5', speak: 'Một, hai, rồi đến số mấy rồi tới bốn, năm?', options: [{ visual: '3', label: 'Số 3' }, { visual: '5', label: 'Số 5' }, { visual: '0', label: 'Số 0' }], answerIdx: 0, feedback: 'Xuất sắc! 1, 2, 3, 4, 5.' },
        { prompt: 'Một bàn tay của bé có mấy ngón tay?  🖐️', speak: 'Một bàn tay có mấy ngón tay?', options: [{ visual: '4', label: '4 ngón' }, { visual: '5', label: '5 ngón' }, { visual: '3', label: '3 ngón' }], answerIdx: 1, feedback: 'Chuẩn! Một bàn tay có 5 ngón.' },
        { prompt: 'Số nào đứng NGAY SAU số 3?', speak: 'Số nào đứng ngay sau số ba?', options: [{ visual: '2', label: 'Số 2' }, { visual: '4', label: 'Số 4' }, { visual: '5', label: 'Số 5' }], answerIdx: 1, feedback: 'Giỏi quá! Sau số 3 là số 4.' },
        { prompt: 'Có mấy chú cún con?  🐶🐶🐶🐶', speak: 'Đếm xem có mấy chú cún con?', options: [{ visual: '4', label: '4 chú cún' }, { visual: '2', label: '2 chú cún' }, { visual: '5', label: '5 chú cún' }], answerIdx: 0, feedback: 'Đúng rồi! Có 4 chú cún.' }
      ])
    }
  },
  {
    day: 3,
    week: 1,
    status: 'new',
    skill: 'Màu sắc',
    minutes: 8,
    color: '#EC407A',
    summary: 'Trò chơi tìm màu sắc qua hoa quả & đồ vật quanh bé',
    lesson: {
      id: 'pp21-day-03',
      title: 'Ngày 3: Trò chơi tìm màu sắc',
      icon: '🎨',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d03', [
        { prompt: 'Quả nào có MÀU ĐỎ?', speak: 'Bé hãy tìm quả có màu đỏ!', options: [{ visual: '🍎', label: 'Quả táo' }, { visual: '🍌', label: 'Quả chuối' }, { visual: '🥒', label: 'Dưa chuột' }], answerIdx: 0, feedback: 'Đúng rồi! Quả táo có màu đỏ.' },
        { prompt: 'Quả nào có MÀU VÀNG?', speak: 'Quả nào có màu vàng rực rỡ?', options: [{ visual: '🍇', label: 'Chùm nho' }, { visual: '🍌', label: 'Quả chuối' }, { visual: '🍓', label: 'Quả dâu' }], answerIdx: 1, feedback: 'Chính xác! Quả chuối màu vàng.' },
        { prompt: 'Vật nào có MÀU XANH LÁ?', speak: 'Bé tìm vật có màu xanh lá cây nhé!', options: [{ visual: '🍃', label: 'Chiếc lá' }, { visual: '🍊', label: 'Quả cam' }, { visual: '☁️', label: 'Đám mây' }], answerIdx: 0, feedback: 'Tuyệt vời! Chiếc lá màu xanh lá.' },
        { prompt: 'Bầu trời và biển thường có màu gì?', speak: 'Bầu trời quang đãng có màu gì?', options: [{ visual: '🔴', label: 'Màu đỏ' }, { visual: '🔵', label: 'Xanh dương' }, { visual: '🟡', label: 'Màu vàng' }], answerIdx: 1, feedback: 'Chuẩn luôn! Màu xanh dương.' },
        { prompt: 'Đâu là quả có MÀU CAM?', speak: 'Bé chọn hình có màu cam nhé!', options: [{ visual: '🥕', label: 'Củ cà rốt' }, { visual: '🍆', label: 'Cà tím' }, { visual: '🥦', label: 'Súp lơ' }], answerIdx: 0, feedback: 'Giỏi lắm! Củ cà rốt màu cam.' },
        { prompt: 'Quả nào có MÀU TÍM?', speak: 'Hình nào có màu tím bé nhỉ?', options: [{ visual: '🍋', label: 'Quả chanh' }, { visual: '🍇', label: 'Chùm nho' }, { visual: '🍉', label: 'Dưa hấu' }], answerIdx: 1, feedback: 'Đúng rồi! Chùm nho màu tím.' },
        { prompt: 'Con vật nào thường có màu TRẮNG?', speak: 'Bạn nào thường có bộ lông màu trắng?', options: [{ visual: '🐑', label: 'Cừu bông' }, { visual: '🐸', label: 'Chú ếch' }, { visual: '🐥', label: 'Gà con' }], answerIdx: 0, feedback: 'Xuất sắc! Chú cừu trắng muốt.' },
        { prompt: 'Quả dưa hấu bên trong ruột màu gì?', speak: 'Ruột quả dưa hấu chín có màu gì?', options: [{ visual: '🔴', label: 'Màu đỏ' }, { visual: '🔵', label: 'Xanh dương' }, { visual: '⚫', label: 'Màu đen' }], answerIdx: 0, feedback: 'Đúng rồi! Ruột dưa hấu đỏ tươi.' },
        { prompt: 'Pha màu ĐỎ và màu VÀNG sẽ ra màu gì?', speak: 'Khi trộn màu đỏ với màu vàng ta được màu gì?', options: [{ visual: '🟠', label: 'Màu cam' }, { visual: '🔵', label: 'Xanh dương' }, { visual: '⚫', label: 'Màu đen' }], answerIdx: 0, feedback: 'Quá giỏi! Đỏ + vàng = màu cam.' },
        { prompt: 'Đèn giao thông báo DỪNG LẠI là màu gì?', speak: 'Đèn giao thông màu gì thì xe dừng lại?', options: [{ visual: '🟢', label: 'Xanh lá' }, { visual: '🔴', label: 'Màu đỏ' }, { visual: '⚪', label: 'Màu trắng' }], answerIdx: 1, feedback: 'Chuẩn xác! Đèn đỏ dừng lại.' }
      ])
    }
  },
  {
    day: 4,
    week: 1,
    status: 'new',
    skill: 'Tư duy logic',
    minutes: 10,
    color: '#7E57C2',
    summary: 'Ghép 6 cặp hình có mối liên hệ logic ngoài đời sống',
    lesson: {
      id: 'pp21-day-04',
      title: 'Ngày 4: Ghép các cặp hình liên quan',
      icon: '🧩',
      type: 'memory-match',
      stars: 3,
      instruction: 'Lật thẻ và ghép đúng các cặp hình có mối liên hệ với nhau (ong–hoa, cá–biển, bút–vở...)!',
      speak: 'Bé hãy tìm và ghép đúng sáu cặp hình có liên quan với nhau nhé!',
      pairs: [
        { id: 'd4p1', a: '🐝', b: '🌸', label: 'Ong – Hoa' },
        { id: 'd4p2', a: '🐟', b: '🌊', label: 'Cá – Nước' },
        { id: 'd4p3', a: '✏️', b: '📓', label: 'Bút – Vở' },
        { id: 'd4p4', a: '🌧️', b: '☂️', label: 'Mưa – Ô' },
        { id: 'd4p5', a: '🔑', b: '🔒', label: 'Chìa – Khóa' },
        { id: 'd4p6', a: '🌙', b: '⭐', label: 'Trăng – Sao' }
      ]
    }
  },
  {
    day: 5,
    week: 1,
    status: 'new',
    skill: 'Chữ cái',
    minutes: 10,
    color: '#26A69A',
    summary: 'Làm quen D, Đ, E, Ê, F (song ngữ nhẹ) & âm thanh đầu tiên',
    lesson: {
      id: 'pp21-day-05',
      title: 'Ngày 5: D, E, F và những âm thanh đầu tiên',
      icon: '📘',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d05', [
        { prompt: 'Hình 🍉 "Quả dưa" bắt đầu bằng chữ cái nào?', speak: 'Quả dưa bắt đầu bằng chữ cái nào?', options: [{ visual: 'D', label: 'Chữ D' }, { visual: 'E', label: 'Chữ E' }, { visual: 'F', label: 'Chữ F' }], answerIdx: 0, feedback: 'Đúng rồi! D — quả dưa.' },
        { prompt: 'Chữ D có thêm nét gạch ngang ở giữa thành chữ gì?', speak: 'Chữ dờ thêm nét gạch ngang thành chữ gì?', options: [{ visual: 'Đ', label: 'Chữ Đ' }, { visual: 'E', label: 'Chữ E' }, { visual: 'B', label: 'Chữ B' }], answerIdx: 0, feedback: 'Chính xác! Chữ Đ (đám mây, đèn).' },
        { prompt: 'Hình 👶 "Em bé" bắt đầu bằng chữ gì?', speak: 'Từ em bé bắt đầu bằng chữ cái nào?', options: [{ visual: 'D', label: 'Chữ D' }, { visual: 'E', label: 'Chữ E' }, { visual: 'F', label: 'Chữ F' }], answerIdx: 1, feedback: 'Giỏi lắm! E — em bé.' },
        { prompt: 'Hình 🐸 "Con ếch" bắt đầu bằng chữ cái nào?', speak: 'Con ếch bắt đầu bằng chữ gì?', options: [{ visual: 'E', label: 'Chữ E' }, { visual: 'Ê', label: 'Chữ Ê' }, { visual: 'Đ', label: 'Chữ Đ' }], answerIdx: 1, feedback: 'Tuyệt vời! Ê — con ếch.' },
        { prompt: 'Trong tiếng Anh, "Fish" (🐟 con cá) bắt đầu bằng chữ gì?', speak: 'Fish starts with which letter?', lang: 'en-US', options: [{ visual: 'D', label: 'Letter D' }, { visual: 'E', label: 'Letter E' }, { visual: 'F', label: 'Letter F' }], answerIdx: 2, feedback: 'Awesome! F is for Fish!' },
        { prompt: 'Trong tiếng Anh, "Dog" (🐶 chú chó) bắt đầu bằng chữ gì?', speak: 'Dog starts with which letter?', lang: 'en-US', options: [{ visual: 'D', label: 'Letter D' }, { visual: 'E', label: 'Letter E' }, { visual: 'F', label: 'Letter F' }], answerIdx: 0, feedback: 'Great! D is for Dog!' },
        { prompt: 'Trong tiếng Anh, "Egg" (🥚 quả trứng) bắt đầu bằng chữ gì?', speak: 'Egg starts with which letter?', lang: 'en-US', options: [{ visual: 'F', label: 'Letter F' }, { visual: 'E', label: 'Letter E' }, { visual: 'D', label: 'Letter D' }], answerIdx: 1, feedback: 'Very good! E is for Egg!' },
        { prompt: 'Từ ☁️ "Đám mây" bắt đầu bằng chữ gì?', speak: 'Từ đám mây bắt đầu bằng chữ gì?', options: [{ visual: 'Đ', label: 'Chữ Đ' }, { visual: 'D', label: 'Chữ D' }, { visual: 'E', label: 'Chữ E' }], answerIdx: 0, feedback: 'Chuẩn luôn! Đ — đám mây.' },
        { prompt: 'Chữ cái nào có thêm dấu mũ tạo thành âm "ê"?', speak: 'Chữ nào đội mũ thành chữ ê?', options: [{ visual: 'E', label: 'Chữ E' }, { visual: 'A', label: 'Chữ A' }, { visual: 'D', label: 'Chữ D' }], answerIdx: 0, feedback: 'Đúng rồi! E đội mũ thành Ê.' },
        { prompt: 'Chọn thứ tự đúng của 3 chữ cái: D – ❓ – F', speak: 'Đọc theo thứ tự D, chữ gì, rồi đến F?', options: [{ visual: 'E', label: 'Chữ E' }, { visual: 'A', label: 'Chữ A' }, { visual: 'B', label: 'Chữ B' }], answerIdx: 0, feedback: 'Chuẩn xác! A, B, C, D, E, F.' }
      ])
    }
  },
  {
    day: 6,
    week: 1,
    status: 'upgraded',
    skill: 'Số đếm',
    minutes: 10,
    color: '#FB8C00',
    summary: 'Đếm số lượng đồ chơi quen thuộc từ 6 đến 10',
    lesson: {
      id: 'pp21-day-06',
      title: 'Ngày 6: Đếm đồ chơi đến 10',
      icon: '🧸',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d06', [
        { prompt: 'Đếm xem có mấy ô tô đồ chơi?  🚗🚗🚗🚗🚗🚗', speak: 'Có tất cả mấy chiếc ô tô đồ chơi?', options: [{ visual: '5', label: '5 xe' }, { visual: '6', label: '6 xe' }, { visual: '7', label: '7 xe' }], answerIdx: 1, feedback: 'Chính xác! Có 6 chiếc ô tô.' },
        { prompt: 'Có mấy bạn gấu bông?  🧸🧸🧸🧸🧸🧸🧸', speak: 'Đếm xem có mấy bạn gấu bông!', options: [{ visual: '6', label: '6 gấu' }, { visual: '7', label: '7 gấu' }, { visual: '8', label: '8 gấu' }], answerIdx: 1, feedback: 'Đúng rồi! Có 7 bạn gấu bông.' },
        { prompt: 'Có mấy quả bóng đá?  ⚽⚽⚽⚽⚽⚽⚽⚽', speak: 'Có mấy quả bóng đá bé nhỉ?', options: [{ visual: '7', label: '7 quả' }, { visual: '8', label: '8 quả' }, { visual: '9', label: '9 quả' }], answerIdx: 1, feedback: 'Tuyệt vời! Có 8 quả bóng.' },
        { prompt: 'Có mấy con vịt cao su?  🦆🦆🦆🦆🦆🦆🦆🦆🦆', speak: 'Đếm xem có mấy con vịt cao su!', options: [{ visual: '8', label: '8 con' }, { visual: '9', label: '9 con' }, { visual: '10', label: '10 con' }], answerIdx: 1, feedback: 'Giỏi lắm! Có 9 chú vịt.' },
        { prompt: 'Có mấy khối rubik?  🎲🎲🎲🎲🎲🎲🎲🎲🎲🎲', speak: 'Đếm xem có mấy khối đồ chơi?', options: [{ visual: '9', label: '9 khối' }, { visual: '10', label: '10 khối' }, { visual: '8', label: '8 khối' }], answerIdx: 1, feedback: 'Xuất sắc! Tròn 10 khối.' },
        { prompt: 'Điền số còn thiếu:  5, 6, 7, ❓, 9, 10', speak: 'Năm, sáu, bảy, rồi đến số mấy?', options: [{ visual: '8', label: 'Số 8' }, { visual: '4', label: 'Số 4' }, { visual: '10', label: 'Số 10' }], answerIdx: 0, feedback: 'Đúng rồi! Số 8.' },
        { prompt: 'Hai bàn tay bé có tất cả mấy ngón?  👐', speak: 'Hai bàn tay của bé có tất cả mấy ngón tay?', options: [{ visual: '8', label: '8 ngón' }, { visual: '9', label: '9 ngón' }, { visual: '10', label: '10 ngón' }], answerIdx: 2, feedback: 'Chuẩn luôn! 10 ngón tay xinh.' },
        { prompt: 'Số nào đứng NGAY TRƯỚC số 10?', speak: 'Số nào đứng ngay trước số mười?', options: [{ visual: '9', label: 'Số 9' }, { visual: '8', label: 'Số 8' }, { visual: '7', label: 'Số 7' }], answerIdx: 0, feedback: 'Chính xác! Trước số 10 là số 9.' },
        { prompt: 'Có mấy đoàn tàu đồ chơi?  🚂🚂🚂🚂🚂🚂', speak: 'Có mấy đoàn tàu đồ chơi?', options: [{ visual: '5', label: '5 tàu' }, { visual: '6', label: '6 tàu' }, { visual: '7', label: '7 tàu' }], answerIdx: 1, feedback: 'Đúng rồi! Có 6 đoàn tàu.' },
        { prompt: 'Có mấy chiếc diều bay?  🪁🪁🪁🪁🪁🪁🪁', speak: 'Có mấy chiếc diều trên bầu trời?', options: [{ visual: '6', label: '6 diều' }, { visual: '7', label: '7 diều' }, { visual: '8', label: '8 diều' }], answerIdx: 1, feedback: 'Giỏi quá! 7 chiếc diều.' }
      ])
    }
  },
  {
    day: 7,
    week: 1,
    status: 'new',
    skill: 'Hình khối',
    minutes: 8,
    color: '#42A5F5',
    summary: 'Truy tìm hình tròn, hình vuông, hình tam giác ngoài đời thực',
    lesson: {
      id: 'pp21-day-07',
      title: 'Ngày 7: Truy tìm hình tròn, vuông, tam giác',
      icon: '🔺',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d07', [
        { prompt: 'Hình nào lăn tròn được như quả bóng ⚽?', speak: 'Hình nào tròn xoe và lăn được?', options: [{ visual: '🔴', label: 'Hình tròn' }, { visual: '🟦', label: 'Hình vuông' }, { visual: '🔺', label: 'Hình tam giác' }], answerIdx: 0, feedback: 'Đúng rồi! Hình tròn không có góc nhọn nên lăn được.' },
        { prompt: 'Miếng bánh pizza 🍕 giống hình gì?', speak: 'Miếng bánh pizza giống hình gì?', options: [{ visual: '🔴', label: 'Hình tròn' }, { visual: '🔺', label: 'Hình tam giác' }, { visual: '🟦', label: 'Hình vuông' }], answerIdx: 1, feedback: 'Tuyệt vời! Hình tam giác có 3 cạnh.' },
        { prompt: 'Hình nào có 4 cạnh bằng nhau?', speak: 'Hình nào có bốn cạnh bằng nhau?', options: [{ visual: '🟦', label: 'Hình vuông' }, { visual: '🔺', label: 'Hình tam giác' }, { visual: '🔴', label: 'Hình tròn' }], answerIdx: 0, feedback: 'Chính xác! Hình vuông có 4 cạnh bằng nhau.' },
        { prompt: 'Mặt chiếc đồng hồ treo tường 🕒 thường là hình gì?', speak: 'Mặt chiếc đồng hồ treo tường thường có hình gì?', options: [{ visual: '🔴', label: 'Hình tròn' }, { visual: '🔺', label: 'Hình tam giác' }, { visual: '▬', label: 'Chữ nhật' }], answerIdx: 0, feedback: 'Đúng rồi! Hình tròn.' },
        { prompt: 'Hình tam giác có bao nhiêu cạnh?', speak: 'Hình tam giác có mấy cạnh?', options: [{ visual: '3', label: '3 cạnh' }, { visual: '4', label: '4 cạnh' }, { visual: '5', label: '5 cạnh' }], answerIdx: 0, feedback: 'Chuẩn! Tam giác có 3 cạnh, 3 đỉnh.' },
        { prompt: 'Cánh cửa và quyển vở giống hình gì?', speak: 'Quyển vở học tập giống hình gì?', options: [{ visual: '▬', label: 'Chữ nhật' }, { visual: '🔴', label: 'Hình tròn' }, { visual: '🔺', label: 'Tam giác' }], answerIdx: 0, feedback: 'Giỏi lắm! Hình chữ nhật.' },
        { prompt: 'Mái nhà nhọn trong tranh vẽ thường là hình gì?', speak: 'Mái nhà nhọn giống hình gì?', options: [{ visual: '🔺', label: 'Hình tam giác' }, { visual: '🟦', label: 'Hình vuông' }, { visual: '🔴', label: 'Hình tròn' }], answerIdx: 0, feedback: 'Xuất sắc! Mái nhà hình tam giác.' },
        { prompt: 'Viên xúc xắc nhìn thẳng một mặt là hình gì?', speak: 'Một mặt của viên xúc xắc có hình gì?', options: [{ visual: '🟦', label: 'Hình vuông' }, { visual: '🔴', label: 'Hình tròn' }, { visual: '🔺', label: 'Tam giác' }], answerIdx: 0, feedback: 'Đúng rồi! Hình vuông.' },
        { prompt: 'Bánh xe ô tô 🚗 có dạng hình gì?', speak: 'Bánh xe ô tô có dạng hình gì?', options: [{ visual: '🔴', label: 'Hình tròn' }, { visual: '🟦', label: 'Hình vuông' }, { visual: '🔺', label: 'Tam giác' }], answerIdx: 0, feedback: 'Chính xác! Bánh xe hình tròn.' },
        { prompt: 'Hình nào có 4 góc vuông và 2 cạnh dài hơn 2 cạnh ngắn?', speak: 'Hình nào có hai cạnh dài và hai cạnh ngắn?', options: [{ visual: '▬', label: 'Chữ nhật' }, { visual: '🔺', label: 'Tam giác' }, { visual: '🔴', label: 'Hình tròn' }], answerIdx: 0, feedback: 'Hoan hô! Đó là hình chữ nhật.' }
      ])
    }
  },

  // ==================== TUẦN 2: NGÀY 8 – 14 ====================
  {
    day: 8,
    week: 2,
    status: 'new',
    skill: 'Sự tập trung',
    minutes: 10,
    color: '#AB47BC',
    summary: 'Rèn mắt tinh nhanh: tìm hình khác biệt trong nhóm',
    lesson: {
      id: 'pp21-day-08',
      title: 'Ngày 8: Tìm điểm khác biệt',
      icon: '🔍',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d08', [
        { prompt: 'Tìm hình KHÁC BIỆT:  🍎   🍎   🍌   🍎', speak: 'Nhìn thật kỹ xem quả nào khác với các quả còn lại!', options: [{ visual: '🍎', label: 'Quả táo' }, { visual: '🍌', label: 'Quả chuối' }, { visual: '🍎', label: 'Táo đỏ' }], answerIdx: 1, feedback: 'Tinh mắt quá! Quả chuối khác loại.' },
        { prompt: 'Tìm con vật KHÁC BIỆT:  🐶   🐱   🐰   🚗', speak: 'Trong bốn hình, hình nào không phải là con vật?', options: [{ visual: '🐶', label: 'Chú chó' }, { visual: '🚗', label: 'Xe ô tô' }, { visual: '🐱', label: 'Chú mèo' }], answerIdx: 1, feedback: 'Đúng rồi! Xe ô tô là phương tiện giao thông.' },
        { prompt: 'Tìm hình KHÁC BIỆT:  🔵   🔵   🔴   🔵', speak: 'Hình nào có màu khác với những hình còn lại?', options: [{ visual: '🔵', label: 'Xanh dương' }, { visual: '🔴', label: 'Màu đỏ' }, { visual: '🔵', label: 'Hình xanh' }], answerIdx: 1, feedback: 'Chuẩn luôn! Hình màu đỏ khác màu.' },
        { prompt: 'Tìm hình KHÁC BIỆT:  😊   😊   😢   😊', speak: 'Bạn mặt cười nào đang có cảm xúc khác?', options: [{ visual: '😊', label: 'Đang cười' }, { visual: '😢', label: 'Đang buồn' }, { visual: '😊', label: 'Vui vẻ' }], answerIdx: 1, feedback: 'Tinh mắt! Có 1 bạn đang buồn.' },
        { prompt: 'Tìm đồ dùng KHÁC BIỆT:  ✏️   📏   📓   🍉', speak: 'Vật nào không phải là đồ dùng học tập?', options: [{ visual: '✏️', label: 'Bút chì' }, { visual: '🍉', label: 'Dưa hấu' }, { visual: '📓', label: 'Quyển vở' }], answerIdx: 1, feedback: 'Chính xác! Dưa hấu là hoa quả.' },
        { prompt: 'Tìm hình KHÁC BIỆT:  🐟   🐙   🐋   🦅', speak: 'Con vật nào KHÔNG sống ở dưới nước?', options: [{ visual: '🐟', label: 'Con cá' }, { visual: '🦅', label: 'Chim đại bàng' }, { visual: '🐙', label: 'Bạch tuộc' }], answerIdx: 1, feedback: 'Giỏi quá! Chim bay trên bầu trời.' },
        { prompt: 'Tìm hình KHÁC BIỆT:  🔺   🔺   🟦   🔺', speak: 'Tìm hình có dạng khác trong hàng nhé!', options: [{ visual: '🔺', label: 'Tam giác' }, { visual: '🟦', label: 'Hình vuông' }, { visual: '🔺', label: 'Hình nhọn' }], answerIdx: 1, feedback: 'Đúng rồi! Hình vuông khác biệt.' },
        { prompt: 'Tìm hình KHÁC BIỆT:  ☀️   ⭐   🌙   🍦', speak: 'Hình nào không ở trên bầu trời?', options: [{ visual: '☀️', label: 'Mặt trời' }, { visual: '🍦', label: 'Cây kem' }, { visual: '🌙', label: 'Mặt trăng' }], answerIdx: 1, feedback: 'Chính xác! Cây kem là đồ ăn.' },
        { prompt: 'Tìm số KHÁC BIỆT:  3   3   8   3', speak: 'Số nào khác với các số còn lại?', options: [{ visual: '3', label: 'Số 3' }, { visual: '8', label: 'Số 8' }, { visual: '3', label: 'Số ba' }], answerIdx: 1, feedback: 'Tuyệt vời! Số 8 khác số 3.' },
        { prompt: 'Tìm chữ KHÁC BIỆT:  A   A   A   B', speak: 'Chữ cái nào khác trong bốn chữ?', options: [{ visual: 'A', label: 'Chữ A' }, { visual: 'B', label: 'Chữ B' }, { visual: 'A', label: 'Chữ a' }], answerIdx: 1, feedback: 'Xuất sắc! Chữ B.' }
      ])
    }
  },
  {
    day: 9,
    week: 2,
    status: 'upgraded',
    skill: 'Chữ cái',
    minutes: 12,
    color: '#26A69A',
    summary: 'Tập tô chuẩn nét các chữ cái đầu tiên: A, B, C, D, Đ, E, O',
    lesson: {
      id: 'pp21-day-09',
      title: 'Ngày 9: Tập viết những chữ cái đầu tiên',
      icon: '✏️',
      type: 'tracing-canvas',
      stars: 3,
      instruction: 'Dùng ngón tay hoặc chuột tô theo nét mờ 7 chữ cái đầu tiên thật gọn đẹp!',
      speak: 'Hôm nay bé hãy tập tô bảy chữ cái đầu tiên nhé!',
      characters: [
        { char: 'A', hint: 'Chữ A — Cái áo', emoji: '👕' },
        { char: 'B', hint: 'Chữ B — Quả bóng', emoji: '⚽' },
        { char: 'C', hint: 'Chữ C — Con cua', emoji: '🦀' },
        { char: 'D', hint: 'Chữ D — Quả dưa', emoji: '🍉' },
        { char: 'Đ', hint: 'Chữ Đ — Đám mây', emoji: '☁️' },
        { char: 'E', hint: 'Chữ E — Em bé', emoji: '👶' },
        { char: 'O', hint: 'Chữ O — Quả bóng tròn', emoji: '🔵' }
      ]
    }
  },
  {
    day: 10,
    week: 2,
    status: 'upgraded',
    skill: 'Số đếm',
    minutes: 10,
    color: '#EF5350',
    summary: 'So sánh trực quan 2 nhóm đồ vật: nhiều hơn, ít hơn, bằng nhau',
    lesson: {
      id: 'pp21-day-10',
      title: 'Ngày 10: Nhóm nào có nhiều hơn?',
      icon: '⚖️',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d10', [
        { prompt: 'Nhóm nào có NHIỀU quả táo hơn?', speak: 'Nhóm nào có nhiều quả táo hơn?', options: [{ visual: '🍎🍎', label: '2 quả táo' }, { visual: '🍎🍎🍎🍎', label: '4 quả táo' }], answerIdx: 1, feedback: 'Đúng rồi! 4 nhiều hơn 2.' },
        { prompt: 'Nhóm nào có NHIỀU ngôi sao hơn?', speak: 'Bên nào có nhiều ngôi sao hơn?', options: [{ visual: '⭐⭐⭐⭐⭐', label: '5 ngôi sao' }, { visual: '⭐⭐⭐', label: '3 ngôi sao' }], answerIdx: 0, feedback: 'Chính xác! 5 nhiều hơn 3.' },
        { prompt: 'Nhóm nào có ÍT quả chuối hơn?', speak: 'Chú ý nghe nhé! Nhóm nào có ít quả chuối hơn?', options: [{ visual: '🍌', label: '1 quả chuối' }, { visual: '🍌🍌🍌', label: '3 quả chuối' }], answerIdx: 0, feedback: 'Tinh ý lắm! 1 ít hơn 3.' },
        { prompt: 'So sánh 2 nhóm:  🐶🐶🐶  và  🐱🐱🐱', speak: 'Số chú chó và số chú mèo như thế nào với nhau?', options: [{ visual: '>', label: 'Chó nhiều hơn' }, { visual: '=', label: 'Bằng nhau (3 = 3)' }, { visual: '<', label: 'Mèo nhiều hơn' }], answerIdx: 1, feedback: 'Chuẩn luôn! 3 bằng 3.' },
        { prompt: 'Nhóm nào có NHIỀU bánh ngọt hơn?', speak: 'Nhóm nào nhiều bánh hơn?', options: [{ visual: '🧁🧁🧁', label: '3 cái bánh' }, { visual: '🧁🧁🧁🧁🧁🧁', label: '6 cái bánh' }], answerIdx: 1, feedback: 'Đúng rồi! 6 cái bánh nhiều hơn.' },
        { prompt: 'Nhóm nào có ÍT kẹo hơn?', speak: 'Nhóm nào ít kẹo hơn?', options: [{ visual: '🍬🍬🍬🍬', label: '4 viên kẹo' }, { visual: '🍬🍬', label: '2 viên kẹo' }], answerIdx: 1, feedback: 'Giỏi lắm! 2 viên ít hơn 4 viên.' },
        { prompt: 'Số nào LỚN HƠN giữa 7 và 5?', speak: 'Số bảy hay số năm lớn hơn?', options: [{ visual: '7', label: 'Số 7' }, { visual: '5', label: 'Số 5' }], answerIdx: 0, feedback: 'Chính xác! 7 > 5.' },
        { prompt: 'Số nào LỚN HƠN giữa 4 và 9?', speak: 'Số bốn hay số chín lớn hơn?', options: [{ visual: '4', label: 'Số 4' }, { visual: '9', label: 'Số 9' }], answerIdx: 1, feedback: 'Đúng rồi! 9 > 4.' },
        { prompt: 'Nhóm nào có NHIỀU quả dâu hơn?', speak: 'Bên nào có nhiều quả dâu hơn?', options: [{ visual: '🍓🍓🍓🍓🍓🍓🍓', label: '7 quả dâu' }, { visual: '🍓🍓🍓🍓🍓', label: '5 quả dâu' }], answerIdx: 0, feedback: 'Tuyệt vời! 7 > 5.' },
        { prompt: 'Điền dấu thích hợp:  6  ❓  6', speak: 'Số sáu lớn hơn, nhỏ hơn hay bằng số sáu?', options: [{ visual: '>', label: 'Lớn hơn (>)' }, { visual: '<', label: 'Nhỏ hơn (<)' }, { visual: '=', label: 'Bằng nhau (=)' }], answerIdx: 2, feedback: 'Hoan hô! 6 = 6.' }
      ])
    }
  },
  {
    day: 11,
    week: 2,
    status: 'new',
    skill: 'Trí nhớ',
    minutes: 8,
    color: '#EC407A',
    summary: 'Lật mở và ghi nhớ vị trí 6 cặp thẻ con vật đáng yêu',
    lesson: {
      id: 'pp21-day-11',
      title: 'Ngày 11: Ghi nhớ các tấm thẻ',
      icon: '🃏',
      type: 'memory-match',
      stars: 3,
      instruction: 'Hãy ghi nhớ vị trí và tìm đủ 6 cặp thẻ giống hệt nhau nhé!',
      speak: 'Bé hãy lật và ghi nhớ vị trí các tấm thẻ giống nhau nhé!',
      pairs: [
        { id: 'd11p1', a: '🐶', b: '🐶', label: 'Chú cún' },
        { id: 'd11p2', a: '🐱', b: '🐱', label: 'Chú mèo' },
        { id: 'd11p3', a: '🐰', b: '🐰', label: 'Bạn thỏ' },
        { id: 'd11p4', a: '🐼', b: '🐼', label: 'Gấu trúc' },
        { id: 'd11p5', a: '🦁', b: '🦁', label: 'Sư tử' },
        { id: 'd11p6', a: '🐸', b: '🐸', label: 'Chú ếch' }
      ]
    }
  },
  {
    day: 12,
    week: 2,
    status: 'upgraded',
    skill: 'Chữ cái',
    minutes: 10,
    color: '#5C6BC0',
    summary: 'Nghe phát âm âm đầu và chọn đúng chữ cái tương ứng (12 câu)',
    lesson: {
      id: 'pp21-day-12',
      title: 'Ngày 12: Phát âm và tìm chữ cái tương ứng',
      icon: '🔊',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d12', [
        { prompt: 'Nghe và chọn chữ cái của âm "gờ":', speak: 'Chữ gờ — con gà', options: [{ visual: 'G', label: 'Chữ G' }, { visual: 'H', label: 'Chữ H' }, { visual: 'K', label: 'Chữ K' }], answerIdx: 0, feedback: 'Chính xác! G — con gà.' },
        { prompt: 'Nghe và chọn chữ cái của âm "hờ":', speak: 'Chữ hờ — bông hoa', options: [{ visual: 'G', label: 'Chữ G' }, { visual: 'H', label: 'Chữ H' }, { visual: 'L', label: 'Chữ L' }], answerIdx: 1, feedback: 'Đúng rồi! H — bông hoa.' },
        { prompt: 'Nghe và chọn chữ "ca":', speak: 'Chữ ca — cây kem', options: [{ visual: 'K', label: 'Chữ K' }, { visual: 'L', label: 'Chữ L' }, { visual: 'M', label: 'Chữ M' }], answerIdx: 0, feedback: 'Giỏi lắm! K — cây kem.' },
        { prompt: 'Nghe và chọn chữ "lờ":', speak: 'Chữ lờ — chiếc lá', options: [{ visual: 'N', label: 'Chữ N' }, { visual: 'L', label: 'Chữ L' }, { visual: 'M', label: 'Chữ M' }], answerIdx: 1, feedback: 'Tuyệt vời! L — chiếc lá.' },
        { prompt: 'Nghe và chọn chữ "mờ":', speak: 'Chữ mờ — con mèo', options: [{ visual: 'M', label: 'Chữ M' }, { visual: 'N', label: 'Chữ N' }, { visual: 'P', label: 'Chữ P' }], answerIdx: 0, feedback: 'Chuẩn! M — con mèo.' },
        { prompt: 'Nghe và chọn chữ "nờ":', speak: 'Chữ nờ — quả na', options: [{ visual: 'M', label: 'Chữ M' }, { visual: 'N', label: 'Chữ N' }, { visual: 'R', label: 'Chữ R' }], answerIdx: 1, feedback: 'Đúng rồi! N — quả na.' },
        { prompt: 'Nghe và chọn chữ "ô":', speak: 'Chữ ô — xe ô tô', options: [{ visual: 'O', label: 'Chữ O' }, { visual: 'Ô', label: 'Chữ Ô' }, { visual: 'Ơ', label: 'Chữ Ơ' }], answerIdx: 1, feedback: 'Chính xác! Ô — xe ô tô.' },
        { prompt: 'Nghe và chọn chữ "ơ":', speak: 'Chữ ơ — quả bơ', options: [{ visual: 'O', label: 'Chữ O' }, { visual: 'Ô', label: 'Chữ Ô' }, { visual: 'Ơ', label: 'Chữ Ơ' }], answerIdx: 2, feedback: 'Giỏi quá! Ơ — quả bơ.' },
        { prompt: 'Nghe và chọn chữ "tờ":', speak: 'Chữ tờ — quả táo', options: [{ visual: 'S', label: 'Chữ S' }, { visual: 'T', label: 'Chữ T' }, { visual: 'V', label: 'Chữ V' }], answerIdx: 1, feedback: 'Chuẩn luôn! T — quả táo.' },
        { prompt: 'Nghe và chọn chữ "sờ":', speak: 'Chữ sờ — ngôi sao', options: [{ visual: 'S', label: 'Chữ S' }, { visual: 'X', label: 'Chữ X' }, { visual: 'T', label: 'Chữ T' }], answerIdx: 0, feedback: 'Đúng rồi! S — ngôi sao.' },
        { prompt: 'Nghe và chọn chữ "vờ":', speak: 'Chữ vờ — con voi', options: [{ visual: 'U', label: 'Chữ U' }, { visual: 'V', label: 'Chữ V' }, { visual: 'X', label: 'Chữ X' }], answerIdx: 1, feedback: 'Tuyệt vời! V — con voi.' },
        { prompt: 'Nghe và chọn chữ "rờ":', speak: 'Chữ rờ — con rùa', options: [{ visual: 'R', label: 'Chữ R' }, { visual: 'P', label: 'Chữ P' }, { visual: 'Q', label: 'Chữ Q' }], answerIdx: 0, feedback: 'Xuất sắc! R — con rùa.' }
      ])
    }
  },
  {
    day: 13,
    week: 2,
    status: 'new',
    skill: 'Tư duy logic',
    minutes: 10,
    color: '#66BB6A',
    summary: 'Đoán quy luật dãy hình và trình tự sự kiện đời sống',
    lesson: {
      id: 'pp21-day-13',
      title: 'Ngày 13: Điều gì sẽ xảy ra tiếp theo?',
      icon: '🔮',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d13', [
        { prompt: 'Quy luật:  🔴  🔵  🔴  🔵  🔴  ❓', speak: 'Đỏ, xanh, đỏ, xanh, đỏ, rồi đến hình màu gì?', options: [{ visual: '🔵', label: 'Xanh dương' }, { visual: '🔴', label: 'Màu đỏ' }, { visual: '🟡', label: 'Màu vàng' }], answerIdx: 0, feedback: 'Chuẩn luôn! Xen kẽ đỏ – xanh.' },
        { prompt: 'Quy luật:  🍎  🍎  🍌  🍎  🍎  ❓', speak: 'Táo, táo, chuối, táo, táo, rồi đến quả gì?', options: [{ visual: '🍎', label: 'Quả táo' }, { visual: '🍌', label: 'Quả chuối' }, { visual: '🍇', label: 'Chùm nho' }], answerIdx: 1, feedback: 'Giỏi quá! Quy luật 2 táo – 1 chuối.' },
        { prompt: 'Trời kéo mây đen kịt ⛈️, điều gì sắp xảy ra?', speak: 'Khi trời kéo mây đen thì sắp có hiện tượng gì?', options: [{ visual: '🌧️', label: 'Trời sắp mưa' }, { visual: '❄️', label: 'Rất nóng' }, { visual: '🌙', label: 'Đi ngủ' }], answerIdx: 0, feedback: 'Đúng rồi! Mây đen báo hiệu trời mưa.' },
        { prompt: 'Gieo hạt giống xuống đất và tưới nước 🌱 → tiếp theo?', speak: 'Hạt giống được tưới nước hằng ngày sẽ thế nào?', options: [{ visual: '🌸', label: 'Cây lớn & nở hoa' }, { visual: '🚗', label: 'Biến thành ô tô' }, { visual: '🍦', label: 'Thành cây kem' }], answerIdx: 0, feedback: 'Chính xác! Hạt nảy mầm thành cây lớn.' },
        { prompt: 'Quy luật:  ▲  ■  ●  ▲  ■  ❓', speak: 'Tam giác, vuông, tròn, tam giác, vuông, tiếp theo là hình nào?', options: [{ visual: '●', label: 'Hình tròn' }, { visual: '▲', label: 'Tam giác' }, { visual: '■', label: 'Hình vuông' }], answerIdx: 0, feedback: 'Tuyệt vời! Quy luật 3 hình lặp lại.' },
        { prompt: 'Buổi sáng mặt trời mọc 🌅, tối đến bầu trời có gì?', speak: 'Khi mặt trời lặn xuống thì bầu trời xuất hiện gì?', options: [{ visual: '🌙', label: 'Trăng và sao' }, { visual: '🌈', label: 'Cầu vồng' }, { visual: '☀️', label: 'Nắng gắt' }], answerIdx: 0, feedback: 'Đúng rồi! Buổi tối có trăng và sao.' },
        { prompt: 'Quả trứng gà được gà mẹ ấp ấm 🥚 → tiếp theo?', speak: 'Sau khi gà mẹ ấp trứng thì điều gì xảy ra?', options: [{ visual: '🐥', label: 'Gà con nở ra' }, { visual: '🐟', label: 'Cá bơi ra' }, { visual: '🍎', label: 'Quả táo rơi' }], answerIdx: 0, feedback: 'Xuất sắc! Chú gà con chui ra khỏi vỏ.' },
        { prompt: 'Quy luật:  🐶  🐱  🐶  🐱  ❓', speak: 'Chó, mèo, chó, mèo, rồi đến bạn nào?', options: [{ visual: '🐶', label: 'Chú chó' }, { visual: '🐱', label: 'Chú mèo' }, { visual: '🐰', label: 'Bạn thỏ' }], answerIdx: 0, feedback: 'Chuẩn luôn! Chú chó.' },
        { prompt: 'Bỏ viên đá lạnh vào cốc nước ấm 🧊 → tiếp theo?', speak: 'Viên đá gặp nước ấm sẽ thế nào?', options: [{ visual: '💧', label: 'Tan thành nước' }, { visual: '🔥', label: 'Bốc cháy' }, { visual: '🌱', label: 'Mọc lá' }], answerIdx: 0, feedback: 'Rất thông minh! Đá sẽ tan chảy.' },
        { prompt: 'Sau khi ăn xong và trước khi đi ngủ, bé cần làm gì?', speak: 'Trước khi đi ngủ để răng sạch khỏe, bé làm gì?', options: [{ visual: '🪥', label: 'Đánh răng' }, { visual: '🍭', label: 'Ăn thêm kẹo' }, { visual: '📺', label: 'Xem tivi khuya' }], answerIdx: 0, feedback: 'Ngoan quá! Đánh răng sạch sẽ.' }
      ])
    }
  },
  {
    day: 14,
    week: 2,
    status: 'upgraded',
    skill: 'Số đếm',
    minutes: 12,
    color: '#FFA726',
    summary: 'Tập đếm, đọc số và tìm số liền trước/sau đến 20 (12 câu)',
    lesson: {
      id: 'pp21-day-14',
      title: 'Ngày 14: Tập đếm đến 20',
      icon: '🔢',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d14', [
        { prompt: 'Số nào đứng ngay sau số 10?', speak: 'Số nào đứng ngay sau số mười?', options: [{ visual: '11', label: 'Số 11' }, { visual: '12', label: 'Số 12' }, { visual: '9', label: 'Số 9' }], answerIdx: 0, feedback: 'Chính xác! Sau 10 là 11.' },
        { prompt: 'Điền số còn thiếu:  11, 12, ❓, 14', speak: 'Mười một, mười hai, rồi đến số mấy?', options: [{ visual: '13', label: 'Số 13' }, { visual: '15', label: 'Số 15' }, { visual: '10', label: 'Số 10' }], answerIdx: 0, feedback: 'Đúng rồi! Số 13.' },
        { prompt: 'Chọn đúng chữ số "MƯỜI LĂM":', speak: 'Bé hãy chọn số mười lăm!', options: [{ visual: '14', label: 'Số 14' }, { visual: '15', label: 'Số 15' }, { visual: '16', label: 'Số 16' }], answerIdx: 1, feedback: 'Giỏi lắm! Số 15.' },
        { prompt: 'Điền số còn thiếu:  16, 17, ❓, 19, 20', speak: 'Mười sáu, mười bảy, số mấy, mười chín, hai mươi?', options: [{ visual: '18', label: 'Số 18' }, { visual: '15', label: 'Số 15' }, { visual: '20', label: 'Số 20' }], answerIdx: 0, feedback: 'Tuyệt vời! Số 18.' },
        { prompt: 'Đếm nhanh:  ⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐ + ⭐⭐ =', speak: 'Mười ngôi sao thêm hai ngôi sao là mấy ngôi sao?', options: [{ visual: '11', label: '11 sao' }, { visual: '12', label: '12 sao' }, { visual: '13', label: '13 sao' }], answerIdx: 1, feedback: 'Chuẩn luôn! 10 + 2 = 12.' },
        { prompt: '1 chục quả táo và 4 quả táo lẻ là tất cả bao nhiêu quả?', speak: 'Một chục và bốn là số mấy?', options: [{ visual: '13', label: '13 quả' }, { visual: '14', label: '14 quả' }, { visual: '15', label: '15 quả' }], answerIdx: 1, feedback: 'Đúng rồi! 14 quả.' },
        { prompt: 'Chọn đúng chữ số "MƯỜI CHÍN":', speak: 'Bé chọn số mười chín nhé!', options: [{ visual: '18', label: 'Số 18' }, { visual: '19', label: 'Số 19' }, { visual: '20', label: 'Số 20' }], answerIdx: 1, feedback: 'Chính xác! Số 19.' },
        { prompt: 'Số nào đứng ngay trước số 20?', speak: 'Số nào đứng ngay trước số hai mươi?', options: [{ visual: '18', label: 'Số 18' }, { visual: '19', label: 'Số 19' }, { visual: '17', label: 'Số 17' }], answerIdx: 1, feedback: 'Giỏi quá! Trước 20 là 19.' },
        { prompt: 'Chọn đúng chữ số "HAI MƯƠI":', speak: 'Đâu là số hai mươi?', options: [{ visual: '12', label: 'Số 12' }, { visual: '20', label: 'Số 20' }, { visual: '10', label: 'Số 10' }], answerIdx: 1, feedback: 'Đúng rồi! 20 gồm 2 chục.' },
        { prompt: 'Số nào LỚN NHẤT trong các số: 13, 18, 15?', speak: 'Số nào lớn nhất trong ba số mười ba, mười tám và mười lăm?', options: [{ visual: '13', label: 'Số 13' }, { visual: '18', label: 'Số 18' }, { visual: '15', label: 'Số 15' }], answerIdx: 1, feedback: 'Xuất sắc! 18 là lớn nhất.' },
        { prompt: 'Đếm lùi:  20, 19, 18, ❓', speak: 'Hai mươi, mười chín, mười tám, rồi đến số mấy?', options: [{ visual: '17', label: 'Số 17' }, { visual: '16', label: 'Số 16' }, { visual: '19', label: 'Số 19' }], answerIdx: 0, feedback: 'Rất giỏi! Đếm lùi tới 17.' },
        { prompt: 'Số 16 gồm 1 chục và mấy đơn vị?', speak: 'Số mười sáu gồm một chục và mấy đơn vị?', options: [{ visual: '5', label: '5 đơn vị' }, { visual: '6', label: '6 đơn vị' }, { visual: '7', label: '7 đơn vị' }], answerIdx: 1, feedback: 'Chuẩn xác! 1 chục và 6 đơn vị.' }
      ])
    }
  },

  // ==================== TUẦN 3: NGÀY 15 – 21 ====================
  {
    day: 15,
    week: 3,
    status: 'upgraded',
    skill: 'Đọc hiểu',
    minutes: 10,
    color: '#29B6F6',
    summary: 'Ghép 2 âm thanh (phụ âm + nguyên âm) để đọc tiếng đầu tiên',
    lesson: {
      id: 'pp21-day-15',
      title: 'Ngày 15: Ghép hai âm thanh lại với nhau',
      icon: '🔗',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d15', [
        { prompt: 'Ghép âm "B" + "A" ta đọc là tiếng gì?', speak: 'Bờ ghép với a đọc là gì?', options: [{ visual: 'ba', label: 'ba' }, { visual: 'ca', label: 'ca' }, { visual: 'da', label: 'da' }], answerIdx: 0, feedback: 'Đúng rồi! Bờ – a – ba!' },
        { prompt: 'Ghép âm "C" + "A" ta đọc là tiếng gì?', speak: 'Cờ ghép với a đọc là gì?', options: [{ visual: 'ba', label: 'ba' }, { visual: 'ca', label: 'ca' }, { visual: 'la', label: 'la' }], answerIdx: 1, feedback: 'Chính xác! Cờ – a – ca!' },
        { prompt: 'Ghép âm "B" + "A" + dấu huyền = ?', speak: 'Bờ – a – ba – huyền – gì bé nhỉ?', options: [{ visual: 'bá', label: 'bá' }, { visual: 'bà', label: 'bà 👵' }, { visual: 'ba', label: 'ba' }], answerIdx: 1, feedback: 'Giỏi quá! Bờ – a – ba – huyền – bà!' },
        { prompt: 'Ghép âm "C" + "Ô" ta được tiếng gì?', speak: 'Cờ ghép với ô đọc là gì?', options: [{ visual: 'co', label: 'co' }, { visual: 'cô', label: 'cô 👩‍🏫' }, { visual: 'cơ', label: 'cơ' }], answerIdx: 1, feedback: 'Tuyệt vời! Cờ – ô – cô!' },
        { prompt: 'Ghép âm "M" + "E" ta được tiếng gì?', speak: 'Mờ ghép với e đọc là gì?', options: [{ visual: 'me', label: 'me' }, { visual: 'mê', label: 'mê' }, { visual: 'ma', label: 'ma' }], answerIdx: 0, feedback: 'Đúng rồi! Mờ – e – me!' },
        { prompt: 'Ghép âm "B" + "Ò" (dấu huyền) ta được tiếng gì?', speak: 'Bờ – o – bo – huyền – gì?', options: [{ visual: 'bó', label: 'bó' }, { visual: 'bò', label: 'bò 🐄' }, { visual: 'bô', label: 'bô' }], answerIdx: 1, feedback: 'Chuẩn! Bờ – o – bo – huyền – bò!' },
        { prompt: 'Ghép âm "G" + "À" (dấu huyền) ta được tiếng gì?', speak: 'Gờ – a – ga – huyền – gì?', options: [{ visual: 'gà', label: 'gà 🐓' }, { visual: 'gá', label: 'gá' }, { visual: 'ga', label: 'ga' }], answerIdx: 0, feedback: 'Xuất sắc! Gờ – a – ga – huyền – gà!' },
        { prompt: 'Ghép âm "C" + "Á" (dấu sắc) ta được tiếng gì?', speak: 'Cờ – a – ca – sắc – gì?', options: [{ visual: 'cà', label: 'cà' }, { visual: 'cá', label: 'cá 🐟' }, { visual: 'cả', label: 'cả' }], answerIdx: 1, feedback: 'Đúng rồi! Cờ – a – ca – sắc – cá!' },
        { prompt: 'Ghép âm "L" + "Á" (dấu sắc) ta được tiếng gì?', speak: 'Lờ – a – la – sắc – gì?', options: [{ visual: 'lá', label: 'lá 🍃' }, { visual: 'là', label: 'là' }, { visual: 'la', label: 'la' }], answerIdx: 0, feedback: 'Giỏi lắm! Lờ – a – la – sắc – lá!' },
        { prompt: 'Ghép âm "M" + "Ẹ" (dấu nặng) ta được tiếng gì?', speak: 'Mờ – e – me – nặng – gì?', options: [{ visual: 'mé', label: 'mé' }, { visual: 'mè', label: 'mè' }, { visual: 'mẹ', label: 'mẹ 👩' }], answerIdx: 2, feedback: 'Tuyệt vời! Mờ – e – me – nặng – mẹ!' },
        { prompt: 'Ghép âm "B" + "É" (dấu sắc) ta được tiếng gì?', speak: 'Bờ – e – be – sắc – gì?', options: [{ visual: 'bé', label: 'bé 👶' }, { visual: 'bè', label: 'bè' }, { visual: 'bế', label: 'bế' }], answerIdx: 0, feedback: 'Đúng rồi! Bờ – e – be – sắc – bé!' },
        { prompt: 'Ghép âm "D" + "Ê" ta được tiếng gì?', speak: 'Dờ ghép với ê đọc là gì?', options: [{ visual: 'de', label: 'de' }, { visual: 'dê', label: 'dê 🐐' }, { visual: 'da', label: 'da' }], answerIdx: 1, feedback: 'Chính xác! Dờ – ê – dê!' }
      ])
    }
  },
  {
    day: 16,
    week: 3,
    status: 'new',
    skill: 'Hình khối',
    minutes: 10,
    color: '#26C6DA',
    summary: 'Tư duy lắp ghép hình mới từ các khối hình học cơ bản',
    lesson: {
      id: 'pp21-day-16',
      title: 'Ngày 16: Xếp hình từ các khối hình học',
      icon: '🏗️',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d16', [
        { prompt: 'Đặt 1 hình TAM GIÁC (🔺) lên trên 1 hình VUÔNG (🟦) sẽ được hình gì?', speak: 'Tam giác đặt lên trên hình vuông sẽ tạo thành đồ vật gì?', options: [{ visual: '🏠', label: 'Ngôi nhà' }, { visual: '⚽', label: 'Quả bóng' }, { visual: '🐟', label: 'Con cá' }], answerIdx: 0, feedback: 'Đúng rồi! Ngôi nhà xinh xắn.' },
        { prompt: 'Ghép 2 hình TRÒN bên dưới 1 hình CHỮ NHẬT sẽ giống gì?', speak: 'Một hình chữ nhật có hai bánh tròn ở dưới là xe gì?', options: [{ visual: '🚗', label: 'Xe ô tô' }, { visual: '🏠', label: 'Ngôi nhà' }, { visual: '🍦', label: 'Cây kem' }], answerIdx: 0, feedback: 'Chính xác! Chiếc xe ô tô.' },
        { prompt: 'Đặt 1 hình TRÒN (🔴) lên đỉnh 1 hình TAM GIÁC lộn ngược (🔻) giống món gì?', speak: 'Hình tròn đặt trên tam giác ngược giống món ăn nào?', options: [{ visual: '🍦', label: 'Cây kem ốc quế' }, { visual: '🏠', label: 'Ngôi nhà' }, { visual: '🚗', label: 'Ô tô' }], answerIdx: 0, feedback: 'Ngon quá! Cây kem ốc quế!' },
        { prompt: 'Ghép 2 hình vuông bằng nhau đặt cạnh nhau ta được hình gì?', speak: 'Hai hình vuông đặt sát nhau tạo thành hình gì?', options: [{ visual: '▬', label: 'Hình chữ nhật' }, { visual: '🔴', label: 'Hình tròn' }, { visual: '🔺', label: 'Hình tam giác' }], answerIdx: 0, feedback: 'Giỏi lắm! Hình chữ nhật dài hơn.' },
        { prompt: 'Xếp 3 hình tam giác xanh (🌲) chồng lên thân chữ nhật màu nâu được gì?', speak: 'Ba tam giác xanh đặt trên thân gỗ nâu tạo thành cây gì?', options: [{ visual: '🌲', label: 'Cây thông' }, { visual: '🚗', label: 'Ô tô' }, { visual: '⛵', label: 'Thuyền buồm' }], answerIdx: 0, feedback: 'Tuyệt vời! Cây thông Noel.' },
        { prompt: 'Ghép 1 cánh buồm tam giác lên thân thuyền hình thang tạo thành gì?', speak: 'Cánh buồm tam giác đặt lên thân thuyền thành hình gì?', options: [{ visual: '⛵', label: 'Thuyền buồm' }, { visual: '🏠', label: 'Ngôi nhà' }, { visual: '🍦', label: 'Cây kem' }], answerIdx: 0, feedback: 'Chuẩn luôn! Chiếc thuyền buồm.' },
        { prompt: 'Đầu tròn, thân chữ nhật, chân tay thẳng — bé xếp được gì?', speak: 'Đầu hình tròn, thân hình chữ nhật là bạn gì?', options: [{ visual: '🤖', label: 'Bạn rô-bốt' }, { visual: '🍎', label: 'Quả táo' }, { visual: '⭐', label: 'Ngôi sao' }], answerIdx: 0, feedback: 'Quá sáng tạo! Bạn rô-bốt.' },
        { prompt: 'Để xếp 1 hình tam giác bằng que tính, bé cần ít nhất mấy que?', speak: 'Cần mấy que tính để xếp thành hình tam giác?', options: [{ visual: '3', label: '3 que tính' }, { visual: '4', label: '4 que tính' }, { visual: '2', label: '2 que tính' }], answerIdx: 0, feedback: 'Đúng rồi! 3 que tính.' },
        { prompt: 'Để xếp 1 hình vuông bằng que tính, bé cần mấy que bằng nhau?', speak: 'Cần mấy que tính bằng nhau để xếp hình vuông?', options: [{ visual: '3', label: '3 que' }, { visual: '4', label: '4 que' }, { visual: '5', label: '5 que' }], answerIdx: 1, feedback: 'Chính xác! 4 que tính.' },
        { prompt: 'Cắt đôi hình tròn theo đường giữa sẽ được 2 hình gì?', speak: 'Cắt đôi một hình tròn ta được hai hình gì?', options: [{ visual: '🌓', label: '2 nửa hình tròn' }, { visual: '🟦', label: '2 hình vuông' }, { visual: '🔺', label: '2 hình tam giác' }], answerIdx: 0, feedback: 'Hoan hô! Hai nửa hình tròn.' }
      ])
    }
  },
  {
    day: 17,
    week: 3,
    status: 'new',
    skill: 'Chữ cái',
    minutes: 12,
    color: '#FF7043',
    summary: 'Tập tô từng chữ cái trong chính tên của bé (đổi tên tùy ý!)',
    isDynamicName: true
  },
  {
    day: 18,
    week: 3,
    status: 'upgraded',
    skill: 'Số đếm',
    minutes: 10,
    color: '#FFA726',
    summary: 'Phép cộng đơn giản bằng đồ chơi trực quan trong phạm vi 10 (12 câu)',
    lesson: {
      id: 'pp21-day-18',
      title: 'Ngày 18: Phép cộng đơn giản với đồ chơi',
      icon: '➕',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d18', [
        { prompt: '🚗  +  🚗  =  ?', speak: 'Một ô tô thêm một ô tô bằng mấy ô tô?', options: [{ visual: '2', label: '2 ô tô' }, { visual: '3', label: '3 ô tô' }, { visual: '1', label: '1 ô tô' }], answerIdx: 0, feedback: 'Đúng rồi! 1 + 1 = 2.' },
        { prompt: '🧸🧸  +  🧸  =  ?', speak: 'Hai gấu bông thêm một gấu bông là mấy?', options: [{ visual: '2', label: '2 gấu' }, { visual: '3', label: '3 gấu' }, { visual: '4', label: '4 gấu' }], answerIdx: 1, feedback: 'Chính xác! 2 + 1 = 3.' },
        { prompt: '⚽⚽  +  ⚽⚽  =  ?', speak: 'Hai quả bóng cộng hai quả bóng bằng mấy?', options: [{ visual: '3', label: '3 quả' }, { visual: '4', label: '4 quả' }, { visual: '5', label: '5 quả' }], answerIdx: 1, feedback: 'Giỏi lắm! 2 + 2 = 4.' },
        { prompt: '🎈🎈🎈  +  🎈🎈  =  ?', speak: 'Ba bóng bay thêm hai bóng bay bằng mấy?', options: [{ visual: '4', label: '4 bóng' }, { visual: '5', label: '5 bóng' }, { visual: '6', label: '6 bóng' }], answerIdx: 1, feedback: 'Tuyệt vời! 3 + 2 = 5.' },
        { prompt: '🦆🦆🦆  +  🦆  =  ?', speak: 'Ba chú vịt thêm một chú vịt bằng mấy?', options: [{ visual: '3', label: '3 vịt' }, { visual: '4', label: '4 vịt' }, { visual: '5', label: '5 vịt' }], answerIdx: 1, feedback: 'Đúng rồi! 3 + 1 = 4.' },
        { prompt: '🎲🎲🎲  +  🎲🎲🎲  =  ?', speak: 'Ba cộng ba bằng mấy?', options: [{ visual: '5', label: '5 khối' }, { visual: '6', label: '6 khối' }, { visual: '7', label: '7 khối' }], answerIdx: 1, feedback: 'Chuẩn! 3 + 3 = 6.' },
        { prompt: '🚗🚗🚗🚗  +  🚗🚗  =  ?', speak: 'Bốn ô tô cộng hai ô tô bằng mấy?', options: [{ visual: '5', label: '5 xe' }, { visual: '6', label: '6 xe' }, { visual: '7', label: '7 xe' }], answerIdx: 1, feedback: 'Chính xác! 4 + 2 = 6.' },
        { prompt: '🧸🧸🧸🧸  +  🧸🧸🧸  =  ?', speak: 'Bốn gấu bông thêm ba gấu bông bằng mấy?', options: [{ visual: '6', label: '6 gấu' }, { visual: '7', label: '7 gấu' }, { visual: '8', label: '8 gấu' }], answerIdx: 1, feedback: 'Giỏi quá! 4 + 3 = 7.' },
        { prompt: '⚽⚽⚽⚽⚽  +  ⚽⚽⚽  =  ?', speak: 'Năm quả bóng cộng ba quả bóng bằng mấy?', options: [{ visual: '7', label: '7 quả' }, { visual: '8', label: '8 quả' }, { visual: '9', label: '9 quả' }], answerIdx: 1, feedback: 'Xuất sắc! 5 + 3 = 8.' },
        { prompt: '🎈🎈🎈🎈🎈  +  🎈🎈🎈🎈  =  ?', speak: 'Năm bóng bay thêm bốn bóng bay bằng mấy?', options: [{ visual: '8', label: '8 bóng' }, { visual: '9', label: '9 bóng' }, { visual: '10', label: '10 bóng' }], answerIdx: 1, feedback: 'Đúng rồi! 5 + 4 = 9.' },
        { prompt: '🚗🚗🚗🚗🚗  +  🚗🚗🚗🚗🚗  =  ?', speak: 'Năm ô tô cộng năm ô tô bằng mấy?', options: [{ visual: '9', label: '9 xe' }, { visual: '10', label: '10 xe' }, { visual: '8', label: '8 xe' }], answerIdx: 1, feedback: 'Tuyệt vời! 5 + 5 = 10.' },
        { prompt: '2 + 5 = ?', speak: 'Hai cộng năm bằng mấy bé nhỉ?', options: [{ visual: '6', label: 'Số 6' }, { visual: '7', label: 'Số 7' }, { visual: '8', label: 'Số 8' }], answerIdx: 1, feedback: 'Chuẩn xác! 2 + 5 = 7.' }
      ])
    }
  },
  {
    day: 19,
    week: 3,
    status: 'new',
    skill: 'Đọc hiểu',
    minutes: 12,
    color: '#EC407A',
    summary: 'Nhận diện & đọc hiểu 12 từ 3 chữ cái quen thuộc',
    lesson: {
      id: 'pp21-day-19',
      title: 'Ngày 19: Những từ 3 chữ cái đầu tiên',
      icon: '📖',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d19', [
        { prompt: 'Đọc từ sau và chọn hình đúng:  "MÈO"', speak: 'Từ mèo ứng với hình nào?', options: [{ visual: '🐱', label: 'Con mèo' }, { visual: '🐶', label: 'Con chó' }, { visual: '🐟', label: 'Con cá' }], answerIdx: 0, feedback: 'Đúng rồi! M-È-O — Mèo.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "HOA"', speak: 'Từ hoa ứng với hình nào?', options: [{ visual: '🍃', label: 'Chiếc lá' }, { visual: '🌸', label: 'Bông hoa' }, { visual: '🌳', label: 'Cái cây' }], answerIdx: 1, feedback: 'Chính xác! H-O-A — Hoa.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "BÀN"', speak: 'Từ bàn ứng với đồ vật nào?', options: [{ visual: '🪑', label: 'Cái ghế' }, { visual: '🛋️', label: 'Ghế dài' }, { visual: '🪵', label: 'Cái bàn gỗ' }], answerIdx: 2, feedback: 'Giỏi lắm! B-À-N — Bàn.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "NÓN"', speak: 'Từ nón ứng với hình nào?', options: [{ visual: '👒', label: 'Chiếc nón' }, { visual: '👕', label: 'Cái áo' }, { visual: '👟', label: 'Đôi giày' }], answerIdx: 0, feedback: 'Tuyệt vời! N-Ó-N — Nón.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "ĐÈN"', speak: 'Từ đèn ứng với hình nào?', options: [{ visual: '🔦', label: 'Cái đèn' }, { visual: '🔔', label: 'Cái chuông' }, { visual: '📚', label: 'Quyển sách' }], answerIdx: 0, feedback: 'Đúng rồi! Đ-È-N — Đèn.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "CÂY"', speak: 'Từ cây ứng với hình nào?', options: [{ visual: '🌳', label: 'Cái cây' }, { visual: '☀️', label: 'Mặt trời' }, { visual: '☁️', label: 'Đám mây' }], answerIdx: 0, feedback: 'Chuẩn luôn! C-Â-Y — Cây.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "TÁO"', speak: 'Từ táo ứng với quả nào?', options: [{ visual: '🍌', label: 'Quả chuối' }, { visual: '🍎', label: 'Quả táo' }, { visual: '🍊', label: 'Quả cam' }], answerIdx: 1, feedback: 'Chính xác! T-Á-O — Táo.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "SỮA"', speak: 'Từ sữa ứng với hình nào?', options: [{ visual: '🥛', label: 'Cốc sữa' }, { visual: '🍚', label: 'Bát cơm' }, { visual: '🍞', label: 'Bánh mì' }], answerIdx: 0, feedback: 'Đúng rồi! S-Ữ-A — Sữa.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "MƯA"', speak: 'Từ mưa ứng với hình nào?', options: [{ visual: '🌧️', label: 'Cơn mưa' }, { visual: '☀️', label: 'Nắng ấm' }, { visual: '🌈', label: 'Cầu vồng' }], answerIdx: 0, feedback: 'Giỏi quá! M-Ư-A — Mưa.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "CƠM"', speak: 'Từ cơm ứng với hình nào?', options: [{ visual: '🍚', label: 'Bát cơm' }, { visual: '🍦', label: 'Cây kem' }, { visual: '🍉', label: 'Dưa hấu' }], answerIdx: 0, feedback: 'Tuyệt vời! C-Ơ-M — Cơm.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "VỊT"', speak: 'Từ vịt ứng với con vật nào?', options: [{ visual: '🐓', label: 'Con gà' }, { visual: '🦆', label: 'Con vịt' }, { visual: '🐸', label: 'Con ếch' }], answerIdx: 1, feedback: 'Đúng rồi! V-Ị-T — Vịt.' },
        { prompt: 'Đọc từ sau và chọn hình đúng:  "ONG"', speak: 'Từ ong ứng với bạn nào?', options: [{ visual: '🐝', label: 'Chú ong' }, { visual: '🦋', label: 'Con bướm' }, { visual: '🐞', label: 'Bọ rùa' }], answerIdx: 0, feedback: 'Xuất sắc! O-N-G — Ong.' }
      ])
    }
  },
  {
    day: 20,
    week: 3,
    status: 'new',
    skill: 'Tư duy logic',
    minutes: 10,
    color: '#AB47BC',
    summary: 'Kéo thả phân loại đồ vật theo màu sắc & kích thước',
    lesson: {
      id: 'pp21-day-20',
      title: 'Ngày 20: Phân loại theo màu sắc & kích thước',
      icon: '🧺',
      type: 'drag-classify',
      stars: 3,
      instruction: 'Xếp các đồ vật vào đúng 2 giỏ: Màu ĐỎ hay Màu VÀNG (để ý cả các vật TO và NHỎ nhé)!',
      speak: 'Bé hãy xếp các đồ vật vào đúng giỏ màu đỏ hoặc màu vàng nhé!',
      bins: [
        { id: 'red', label: 'Nhóm Màu Đỏ', icon: '🔴', color: '#EF5350' },
        { id: 'yellow', label: 'Nhóm Màu Vàng', icon: '🟡', color: '#FBC02D' }
      ],
      items: [
        { id: 'd20i1', visual: '🍎', label: 'Quả táo (nhỏ)', bin: 'red' },
        { id: 'd20i2', visual: '🍌', label: 'Quả chuối (nhỏ)', bin: 'yellow' },
        { id: 'd20i3', visual: '🚒', label: 'Xe cứu hỏa (to)', bin: 'red' },
        { id: 'd20i4', visual: '🚌', label: 'Xe buýt vàng (to)', bin: 'yellow' },
        { id: 'd20i5', visual: '🍓', label: 'Quả dâu (nhỏ)', bin: 'red' },
        { id: 'd20i6', visual: '🌻', label: 'Hoa hướng dương (to)', bin: 'yellow' },
        { id: 'd20i7', visual: '🎈', label: 'Bóng bay đỏ (nhỏ)', bin: 'red' },
        { id: 'd20i8', visual: '🐥', label: 'Gà con (nhỏ)', bin: 'yellow' }
      ]
    }
  },
  {
    day: 21,
    week: 3,
    status: 'new',
    skill: 'Đọc hiểu',
    minutes: 15,
    color: '#2E7D32',
    summary: 'Về đích! Đọc hiểu những câu ngắn đầu tiên của bé (10 câu)',
    lesson: {
      id: 'pp21-day-21',
      title: 'Ngày 21: Đọc câu ngắn đầu tiên của bé!',
      icon: '🎓',
      type: 'image-choice',
      stars: 3,
      questions: buildMcq('pp21_d21', [
        { prompt: 'Đọc câu: "Bé cho cá ăn." — Bé đang cho bạn nào ăn?', speak: 'Bé cho cá ăn. Hỏi bé đang cho bạn nào ăn?', options: [{ visual: '🐟', label: 'Con cá' }, { visual: '🐱', label: 'Con mèo' }, { visual: '🐶', label: 'Con chó' }], answerIdx: 0, feedback: 'Tuyệt vời! Bé tự đọc hiểu câu rồi!' },
        { prompt: 'Đọc câu: "Bà có bó hoa đỏ." — Bà có gì?', speak: 'Bà có bó hoa đỏ. Hỏi bà có gì?', options: [{ visual: '🌹', label: 'Bó hoa đỏ' }, { visual: '🍎', label: 'Giỏ táo' }, { visual: '👒', label: 'Cái nón' }], answerIdx: 0, feedback: 'Giỏi lắm! Bó hoa đỏ.' },
        { prompt: 'Đọc câu: "Mèo con ngủ trên thảm." — Mèo con đang làm gì?', speak: 'Mèo con ngủ trên thảm. Hỏi mèo con đang làm gì?', options: [{ visual: '😴', label: 'Đang ngủ' }, { visual: '🏃', label: 'Đang chạy' }, { visual: '🍽️', label: 'Đang ăn' }], answerIdx: 0, feedback: 'Chính xác! Mèo con đang ngủ.' },
        { prompt: 'Đọc câu: "Mẹ mua cho bé quả táo." — Mẹ mua quả gì?', speak: 'Mẹ mua cho bé quả táo. Mẹ mua quả gì?', options: [{ visual: '🍌', label: 'Quả chuối' }, { visual: '🍎', label: 'Quả táo' }, { visual: '🍇', label: 'Chùm nho' }], answerIdx: 1, feedback: 'Đúng rồi! Quả táo.' },
        { prompt: 'Đọc câu: "Chú chó vẫy đuôi vui." — Bạn chó cảm thấy thế nào?', speak: 'Chú chó vẫy đuôi vui. Chú chó đang thế nào?', options: [{ visual: '😊', label: 'Rất vui' }, { visual: '😢', label: 'Đang buồn' }, { visual: '😡', label: 'Tức giận' }], answerIdx: 0, feedback: 'Chuẩn luôn! Chú chó rất vui.' },
        { prompt: 'Đọc câu: "Bố lái ô tô xanh." — Xe ô tô của bố màu gì?', speak: 'Bố lái ô tô xanh. Hỏi xe ô tô màu gì?', options: [{ visual: '🔵', label: 'Màu xanh' }, { visual: '🔴', label: 'Màu đỏ' }, { visual: '🟡', label: 'Màu vàng' }], answerIdx: 0, feedback: 'Rất giỏi! Ô tô màu xanh.' },
        { prompt: 'Đọc câu: "Trời nắng, bé đội mũ." — Bé đội gì khi trời nắng?', speak: 'Trời nắng, bé đội mũ. Hỏi bé đội gì?', options: [{ visual: '👒', label: 'Cái mũ' }, { visual: '👟', label: 'Đôi giày' }, { visual: '🧤', label: 'Găng tay' }], answerIdx: 0, feedback: 'Xuất sắc! Bé đội mũ.' },
        { prompt: 'Đọc câu: "Bạn vịt bơi dưới ao." — Bạn vịt bơi ở đâu?', speak: 'Bạn vịt bơi dưới ao. Vịt đang bơi ở đâu?', options: [{ visual: '🌊', label: 'Dưới ao' }, { visual: '🌳', label: 'Trên cây' }, { visual: '🏠', label: 'Trong nhà' }], answerIdx: 0, feedback: 'Đúng rồi! Vịt bơi dưới ao.' },
        { prompt: 'Đọc câu: "Bé rửa tay trước khi ăn." — Khi nào bé rửa tay?', speak: 'Bé rửa tay trước khi ăn. Bé rửa tay lúc nào?', options: [{ visual: '🧼', label: 'Trước khi ăn' }, { visual: '😴', label: 'Lúc đang ngủ' }, { visual: '📺', label: 'Khi xem tivi' }], answerIdx: 0, feedback: 'Ngoan quá! Rửa tay trước khi ăn.' },
        { prompt: 'Đọc câu: "Cả nhà cùng đi chơi." — Ai cùng đi chơi?', speak: 'Cả nhà cùng đi chơi. Hỏi ai đi chơi?', options: [{ visual: '👨‍👩‍👧', label: 'Cả nhà' }, { visual: '🐻', label: 'Con gấu' }, { visual: '🦆', label: 'Con vịt' }], answerIdx: 0, feedback: 'Chúc mừng bé hoàn thành xuất sắc Lịch trình 21 Ngày!' }
      ])
    }
  }
];

export function mountPreprimaryRoadmap21(hostEl, { onOpenLesson }) {
  let activeWeek = 0; // 0 = all, 1/2/3 = week
  let statusFilter = 'all'; // 'all' | 'todo' | 'done'
  let childName = getSavedChildName();

  function draw() {
    const state = loadState();
    const completed = state.completedLessons || {};
    const doneCount = PREPRIMARY_ROADMAP_21.filter(d => Boolean(completed[`pp21-day-${String(d.day).padStart(2, '0')}`])).length;
    const pct = Math.round((doneCount / PREPRIMARY_ROADMAP_21.length) * 100);
    const weekItems = activeWeek === 0 ? PREPRIMARY_ROADMAP_21 : PREPRIMARY_ROADMAP_21.filter(d => d.week === activeWeek);
    const items = weekItems.filter(d => {
      const isDone = Boolean(completed[`pp21-day-${String(d.day).padStart(2, '0')}`]);
      if (statusFilter === 'done') return isDone;
      if (statusFilter === 'todo') return !isDone;
      return true;
    });

    hostEl.innerHTML = `
      <section class="category-block pp21-hub">
        <div class="pp21-hero">
          <div>
            <div class="pp21-kicker">🗓️ KẾ HOẠCH HỌC TẬP TẠI NHÀ • ĐỘ TUỔI 2–6</div>
            <h2>Lịch trình 21 Ngày Tiền Tiểu Học</h2>
            <p>8–15 phút mỗi ngày • Kết hợp <strong>Chữ cái, Số đếm, Màu sắc, Hình khối, Tư duy logic, Tập trung, Trí nhớ &amp; Đọc hiểu</strong>. Đánh dấu rõ bài <strong>✨ Mới bổ sung</strong> và <strong>⬆️ Nâng cấp</strong>.</p>
          </div>
          <div class="pp21-progress-pill">
            <div class="pp21-prog-num">${doneCount}/21 ngày</div>
            <div class="pp21-prog-bar"><div style="width:${pct}%"></div></div>
            <small>${pct}% hoàn thành</small>
          </div>
        </div>

        <div class="pp21-week-tabs" style="align-items:center; justify-content:space-between;">
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button class="pp21-week-btn ${activeWeek === 0 ? 'active' : ''}" data-week="0">Tất cả 21 ngày</button>
            <button class="pp21-week-btn ${activeWeek === 1 ? 'active' : ''}" data-week="1">Tuần 1 (Ngày 1–7)</button>
            <button class="pp21-week-btn ${activeWeek === 2 ? 'active' : ''}" data-week="2">Tuần 2 (Ngày 8–14)</button>
            <button class="pp21-week-btn ${activeWeek === 3 ? 'active' : ''}" data-week="3">Tuần 3 (Ngày 15–21)</button>
          </div>
          ${renderViewModeToggleBtn('btn-pp21-view-mode')}
        </div>

        <div class="hk1-filter-pills" style="margin:8px 0 12px;">
          <button type="button" class="hk1-filter-pill ${statusFilter === 'all' ? 'active' : ''}" data-pp21-f="all">Tất cả (${PREPRIMARY_ROADMAP_21.length})</button>
          <button type="button" class="hk1-filter-pill ${statusFilter === 'todo' ? 'active' : ''}" data-pp21-f="todo">⏳ Chưa làm (${PREPRIMARY_ROADMAP_21.length - doneCount})</button>
          <button type="button" class="hk1-filter-pill ${statusFilter === 'done' ? 'active' : ''}" data-pp21-f="done">✅ Đã làm (${doneCount})</button>
        </div>

        ${items.length === 0 ? `
          <div class="hk1-empty-filter">${statusFilter === 'done' ? '📝 Bé chưa hoàn thành ngày nào trong mục đang lọc.' : '🏆 Tuyệt vời! Bé đã hoàn thành hết các ngày trong mục này!'}</div>
        ` : isMapMode() ? `
          <div class="adventure-map pp21-adv-map">
            ${items.map((d, idx) => {
              const lid = `pp21-day-${String(d.day).padStart(2, '0')}`;
              const isDone = Boolean(completed[lid]);
              const iconEmoji = d.isDynamicName ? '✍️' : d.lesson.icon;
              const titleText = d.isDynamicName ? `Viết tên của bé (${childName.toUpperCase()})` : d.lesson.title.replace(/^Ngày \d+:\s*/, '');
              const posPattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
              const posCls = posPattern[idx % posPattern.length];
              return `
                <div class="adv-row ${posCls}">
                  <button type="button" class="adv-node lesson-card pp21-card-trigger ${isDone ? 'done' : ''}" data-day="${d.day}" style="--pp-accent:${d.color}">
                    <span class="adv-step-num">${isDone ? `✓ Đã xong Ngày ${d.day}` : `Ngày ${d.day} • ${d.status === 'new' ? '✨ Mới' : '⬆️ Nâng cấp'}`}</span>
                    <span class="lesson-icon">${renderClayVisual(iconEmoji, 'sm')}</span>
                    <div class="adv-node-info">
                      <div class="adv-node-title">${titleText}</div>
                      <div class="adv-node-sub">${d.skill} • ⏱️ ${d.minutes} phút</div>
                    </div>
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="pp21-grid">
            ${items.map(d => {
              const lid = `pp21-day-${String(d.day).padStart(2, '0')}`;
              const isDone = Boolean(completed[lid]);
              const iconEmoji = d.isDynamicName ? '✍️' : d.lesson.icon;
              const titleText = d.isDynamicName ? `Viết tên của bé (${childName.toUpperCase()})` : d.lesson.title.replace(/^Ngày \d+:\s*/, '');
              return `
                <div class="pp21-card pp21-card-trigger ${isDone ? 'pp21-done' : ''}" data-day="${d.day}" role="button" tabindex="0" style="--pp-accent:${d.color}; cursor:pointer;">
                  <div class="pp21-card-top">
                    <span class="pp21-day-chip">Ngày ${d.day}</span>
                    <span class="pp21-badge ${d.status === 'new' ? 'pp21-badge-new' : 'pp21-badge-up'}">
                      ${d.status === 'new' ? '✨ Mới' : '⬆️ Nâng cấp'}
                    </span>
                  </div>
                  <div class="pp21-card-mid">
                    <span class="pp21-icon">${renderClayVisual(iconEmoji, 'sm')}</span>
                    <div>
                      <div class="pp21-skill-tag">${d.skill} • ⏱️ ${d.minutes} phút</div>
                      <h3 class="pp21-title">${titleText}</h3>
                    </div>
                  </div>
                  <p class="pp21-summary">${d.summary}</p>
                  ${d.isDynamicName ? `
                    <div class="pp21-name-row">
                      <input type="text" id="pp21-child-name-in" class="pp21-name-input" maxlength="12" value="${childName.replace(/"/g, '&quot;')}" placeholder="Tên bé (VD: Coca)" />
                    </div>
                  ` : ''}
                  <button type="button" class="pp21-play-btn" data-day="${d.day}">
                    ${isDone ? '✅ Học lại ngày ' + d.day : '▶ Bắt đầu Ngày ' + d.day}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </section>
    `;

    hostEl.querySelectorAll('.pp21-week-btn').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        activeWeek = Number(btn.dataset.week);
        draw();
      };
    });

    hostEl.querySelectorAll('[data-pp21-f]').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        statusFilter = btn.dataset.pp21F;
        draw();
      };
    });

    const vmBtn = hostEl.querySelector('#btn-pp21-view-mode');
    if (vmBtn) {
      vmBtn.onclick = () => {
        sound.playClick();
        toggleViewMode();
        draw();
      };
    }

    const nameIn = hostEl.querySelector('#pp21-child-name-in');
    if (nameIn) {
      nameIn.onclick = e => e.stopPropagation();
      nameIn.oninput = () => {
        childName = nameIn.value.trim() || getSavedChildName();
        saveChildName(childName);
      };
    }

    const openDay = dayNum => {
      const item = PREPRIMARY_ROADMAP_21.find(x => x.day === dayNum);
      if (!item) return;
      const lessonObj = item.isDynamicName
        ? buildDay17NameLesson(nameIn ? nameIn.value : childName)
        : item.lesson;
      if (onOpenLesson) onOpenLesson(lessonObj);
    };

    hostEl.querySelectorAll('.pp21-card-trigger').forEach(el => {
      el.onclick = e => {
        if (e.target.closest('input')) return;
        sound.playClick();
        openDay(Number(el.dataset.day));
      };
    });
  }

  draw();
}
