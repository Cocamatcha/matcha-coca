// Ngân hàng câu hỏi động chuẩn từng cấp độ & môn học cho 9 Game Đồ Họa Canvas 60fps
// Đảm bảo:
// - Tối thiểu 15–20 câu ĐỘC NHẤT (khử trùng tuyệt đối bằng Set) cho MỌI game & MỌI cấp độ
// - Xen kẽ 4 dạng tương tác đa dạng: mcq (1-2-3-4), truefalse (Đúng/Sai), fillblank (Điền mảnh), pairmatch (Ghép đôi)
// - Xáo trộn Fisher-Yates thật (không bao giờ dồn đáp án về 1) + đọc song ngữ Việt–Anh

const enCache = new Map();

async function loadEnglishVocab(tier) {
  const fileMap = {
    preschool: './data/english/preschool_en.json',
    preprimary: './data/english/pre_primary_en.json',
    grade1_2: './data/english/grade_2_en.json',
    grade3_5: './data/english/alice_english_grade3_data.json'
  };
  const url = fileMap[tier] || fileMap.grade1_2;
  if (enCache.has(url)) return enCache.get(url);
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    const list = (data.units || []).flatMap(u => u.vocab || []);
    enCache.set(url, list);
    return list;
  } catch (e) {
    return [];
  }
}

export function trueShuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function stripEmoji(text) {
  return String(text || '')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ')
    .replace(/[🇬🇧🇻🇳]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeNumericOptions(ans, spread = 4, minVal = 0) {
  const set = new Set([ans]);
  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard++;
    const delta = randInt(-spread, spread);
    const cand = ans + delta;
    if (cand >= minVal && cand !== ans) set.add(cand);
  }
  while (set.size < 4) set.add(ans + set.size + 1);
  return trueShuffle([...set]).map(String);
}

// ===== 1. CÂU HỎI TOÁN HỌC TỰ ĐỘNG THEO TỪNG CẤP =====
function buildMathQuestions(tier, count = 16) {
  const qs = [];
  if (tier === 'preschool') {
    const items = [
      { em: '🍎', name: 'quả táo' }, { em: '⭐', name: 'ngôi sao' },
      { em: '🐶', name: 'chú cún' }, { em: '🍌', name: 'quả chuối' },
      { em: '🌸', name: 'bông hoa' }, { em: '🎈', name: 'quả bóng' },
      { em: '🍓', name: 'quả dâu' }, { em: '🐟', name: 'con cá' },
      { em: '🦆', name: 'chú vịt' }, { em: '🍪', name: 'cái bánh' },
      { em: '🚗', name: 'xe ô tô' }, { em: '🦋', name: 'chú bướm' },
      { em: '🍊', name: 'quả cam' }, { em: '🐰', name: 'chú thỏ' },
      { em: '🎁', name: 'hộp quà' }, { em: '🍭', name: 'cây kẹo' }
    ];
    for (let i = 0; i < count; i++) {
      const n = (i % 9) + 1;
      const it = items[i % items.length];
      qs.push({
        qType: 'mcq',
        subject: 'math',
        prompt: `Đếm nhanh: ${it.em.repeat(n)} có mấy ${it.name}?`,
        speak: `Con hãy đếm xem có mấy ${it.name} nhé!`,
        options: makeNumericOptions(n, 3, 1),
        answer: String(n),
        explain: `Đếm từ 1 đến ${n} — có đúng ${n} ${it.name}!`
      });
    }
    return trueShuffle(qs);
  }

  if (tier === 'preprimary') {
    const seen = new Set();
    let guard = 0;
    while (qs.length < count && guard < count * 8) {
      guard++;
      const isAdd = qs.length % 2 === 0;
      const a = isAdd ? randInt(1, 7) : randInt(4, 10);
      const b = isAdd ? randInt(1, 10 - a) : randInt(1, a - 1);
      const ans = isAdd ? a + b : a - b;
      const prompt = isAdd ? `Tính nhanh: ${a} + ${b} = ?` : `Tính nhanh: ${a} - ${b} = ?`;
      if (seen.has(prompt)) continue;
      seen.add(prompt);
      qs.push({
        qType: 'mcq',
        subject: 'math',
        prompt,
        speak: isAdd ? `${a} cộng ${b} bằng mấy?` : `${a} trừ ${b} bằng mấy?`,
        options: makeNumericOptions(ans, 3, 0),
        answer: String(ans),
        explain: isAdd ? `${a} + ${b} = ${ans}` : `${a} - ${b} = ${ans}`
      });
    }
    return trueShuffle(qs);
  }

  if (tier === 'grade1_2') {
    const fixed = [
      { prompt: '1 dm 6 cm = ... cm?', speak: 'Một đề xi mét sáu xăng ti mét bằng bao nhiêu xăng ti mét?', options: ['16 cm', '61 cm', '106 cm', '7 cm'], answer: '16 cm', explain: '1 dm = 10 cm, thêm 6 cm = 16 cm.' },
      { prompt: '14 giờ chiều là mấy giờ?', speak: '14 giờ chiều là mấy giờ?', options: ['2 giờ chiều', '4 giờ chiều', '6 giờ chiều', '3 giờ chiều'], answer: '2 giờ chiều', explain: '14 - 12 = 2 giờ chiều.' },
      { prompt: 'Số liền sau của 59 là số nào?', speak: 'Số liền sau của năm mươi chín là số nào?', options: ['60', '58', '61', '50'], answer: '60', explain: '59 + 1 = 60.' },
      { prompt: '1 ngày có bao nhiêu giờ?', speak: 'Một ngày có bao nhiêu giờ?', options: ['24 giờ', '12 giờ', '20 giờ', '60 giờ'], answer: '24 giờ', explain: 'Một ngày đêm có 24 giờ.' },
      { prompt: 'Số liền trước của 80 là số nào?', speak: 'Số liền trước của tám mươi là số nào?', options: ['79', '81', '78', '70'], answer: '79', explain: '80 - 1 = 79.' },
      { prompt: '2 dm = ... cm?', speak: 'Hai đề xi mét bằng bao nhiêu xăng ti mét?', options: ['20 cm', '12 cm', '200 cm', '2 cm'], answer: '20 cm', explain: '1 dm = 10 cm nên 2 dm = 20 cm.' },
      { prompt: '17 giờ là mấy giờ chiều?', speak: '17 giờ là mấy giờ chiều?', options: ['5 giờ chiều', '7 giờ chiều', '3 giờ chiều', '6 giờ chiều'], answer: '5 giờ chiều', explain: '17 - 12 = 5 giờ chiều.' },
      { prompt: 'Số lớn nhất có 2 chữ số là?', speak: 'Số lớn nhất có hai chữ số là số nào?', options: ['99', '90', '98', '100'], answer: '99', explain: '99 là số lớn nhất có 2 chữ số.' }
    ];
    fixed.forEach(x => qs.push({ ...x, qType: 'mcq', subject: 'math' }));
    const seen = new Set(qs.map(x => x.prompt));
    let guard = 0;
    while (qs.length < count && guard < count * 8) {
      guard++;
      const isAdd = qs.length % 2 === 0;
      const a = isAdd ? randInt(15, 58) : randInt(42, 96);
      const b = isAdd ? randInt(7, 39) : randInt(14, 38);
      const ans = isAdd ? a + b : a - b;
      const prompt = isAdd ? `Tính nhanh: ${a} + ${b} = ?` : `Tính nhanh: ${a} - ${b} = ?`;
      if (seen.has(prompt)) continue;
      seen.add(prompt);
      qs.push({
        qType: 'mcq',
        subject: 'math',
        prompt,
        speak: isAdd ? `${a} cộng ${b} bằng mấy?` : `${a} trừ ${b} bằng mấy?`,
        options: makeNumericOptions(ans, 6, 5),
        answer: String(ans),
        explain: isAdd ? `${a} + ${b} = ${ans}` : `${a} - ${b} = ${ans}`
      });
    }
    return trueShuffle(qs);
  }

  // grade3_5
  const seen = new Set();
  let guard = 0;
  while (qs.length < count && guard < count * 8) {
    guard++;
    const mode = qs.length % 3;
    let prompt = '';
    let speak = '';
    let ans = 0;
    let explain = '';
    if (mode === 0) {
      const a = randInt(3, 9);
      const b = randInt(4, 9);
      ans = a * b;
      prompt = `Tính nhanh: ${a} × ${b} = ?`;
      speak = `${a} nhân ${b} bằng mấy?`;
      explain = `${a} × ${b} = ${ans}`;
    } else if (mode === 1) {
      const b = randInt(3, 9);
      ans = randInt(3, 9);
      const a = b * ans;
      prompt = `Tính nhanh: ${a} : ${b} = ?`;
      speak = `${a} chia ${b} bằng mấy?`;
      explain = `${a} : ${b} = ${ans}`;
    } else {
      const a = randInt(12, 40);
      const b = randInt(2, 6);
      const c = randInt(3, 7);
      ans = a + b * c;
      prompt = `Giá trị biểu thức: ${a} + ${b} × ${c} = ?`;
      speak = `${a} cộng ${b} nhân ${c} bằng mấy?`;
      explain = `Nhân trước: ${b} × ${c} = ${b * c}, cộng ${a} = ${ans}`;
    }
    if (seen.has(prompt)) continue;
    seen.add(prompt);
    qs.push({ qType: 'mcq', subject: 'math', prompt, speak, options: makeNumericOptions(ans, 8, 2), answer: String(ans), explain });
  }
  return trueShuffle(qs);
}

// ===== 2. CÂU HỎI TIẾNG VIỆT & TƯ DUY (16 câu độc nhất mỗi cấp!) =====
function buildViAndThinkingQuestions(tier) {
  if (tier === 'preschool') {
    return [
      { qType: 'mcq', subject: 'thinking', prompt: 'Con vật nào sống DƯỚI NƯỚC?', speak: 'Con vật nào sống dưới nước?', options: ['🐟 Cá vàng', '🦁 Sư tử', '🐔 Gà trống', '🐵 Khỉ con'], answer: '🐟 Cá vàng', explain: 'Cá vàng bơi lội dưới nước!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Quả nào có màu VÀNG?', speak: 'Quả nào có màu vàng?', options: ['🍌 Chuối', '🍓 Dâu tây', '🍇 Nho tím', '🍏 Táo xanh'], answer: '🍌 Chuối', explain: 'Quả chuối chín có màu vàng tươi!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Hình nào lăn được như QUẢ BÓNG?', speak: 'Hình nào lăn được như quả bóng?', options: ['⭕ Hình tròn', '🟦 Hình vuông', '🔺 Tam giác', '⭐ Ngôi sao'], answer: '⭕ Hình tròn', explain: 'Hình tròn không có góc nên lăn rất mượt!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Phương tiện nào BAY TRÊN TRỜI?', speak: 'Phương tiện nào bay trên trời?', options: ['✈️ Máy bay', '🚗 Ô tô', '🚢 Tàu thủy', '🚲 Xe đạp'], answer: '✈️ Máy bay', explain: 'Máy bay bay trên bầu trời!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Con vật nào kêu "MEO MEO"?', speak: 'Con vật nào kêu meo meo?', options: ['🐱 Con mèo', '🐶 Con chó', '🦆 Con vịt', '🐮 Con bò'], answer: '🐱 Con mèo', explain: 'Chú mèo con kêu meo meo!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Thứ nào KHÔNG phải là đồ ăn?', speak: 'Thứ nào không phải là đồ ăn?', options: ['👟 Đôi giày', '🍎 Quả táo', '🍞 Bánh mì', '🥛 Sữa tươi'], answer: '👟 Đôi giày', explain: 'Đôi giày dùng để đi chân!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Buổi TỐI trên trời thường có gì?', speak: 'Buổi tối trên trời thường có gì?', options: ['🌙 Mặt trăng', '☀️ Mặt trời', '🌈 Cầu vồng', '🦋 Con bướm'], answer: '🌙 Mặt trăng', explain: 'Ban đêm mặt trăng tỏa sáng!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Con vật nào có chiếc vòi rất dài?', speak: 'Con vật nào có chiếc vòi rất dài?', options: ['🐘 Con voi', '🐰 Con thỏ', '🐸 Con ếch', '🐢 Con rùa'], answer: '🐘 Con voi', explain: 'Voi có chiếc vòi dài thật khỏe!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Khi trời MƯA bé nên mang theo gì?', speak: 'Khi trời mưa bé nên mang theo gì?', options: ['☂️ Cái ô', '🕶️ Kính râm', '⚽ Quả bóng', '🎈 Bóng bay'], answer: '☂️ Cái ô', explain: 'Cái ô giúp che mưa khỏi ướt!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Con nào chạy NHANH hơn?', speak: 'Con nào chạy nhanh hơn?', options: ['🐰 Con thỏ', '🐢 Con rùa', '🐌 Ốc sên', '🐛 Con sâu'], answer: '🐰 Con thỏ', explain: 'Thỏ nhảy rất nhanh!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Mùa ĐÔNG thời tiết thế nào?', speak: 'Mùa đông thời tiết thế nào?', options: ['❄️ Lạnh lẽo', '🔥 Nóng bức', '🌻 Nắng gắt', '🏖️ Đi tắm biển'], answer: '❄️ Lạnh lẽo', explain: 'Mùa đông lạnh, bé nhớ mặc áo ấm!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Bộ phận nào giúp bé NGHE âm thanh?', speak: 'Bộ phận nào giúp bé nghe âm thanh?', options: ['👂 Đôi tai', '👀 Đôi mắt', '👃 Cái mũi', '✋ Bàn tay'], answer: '👂 Đôi tai', explain: 'Đôi tai giúp nghe tiếng nhạc và giọng nói!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Chữ cái đầu tiên của từ "CÁ" là chữ gì?', speak: 'Chữ cái đầu tiên của từ cá là chữ gì?', options: ['C', 'B', 'M', 'N'], answer: 'C', explain: 'C - a - ca sắc cá!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào chỉ CON VẬT đáng yêu?', speak: 'Từ nào chỉ con vật đáng yêu?', options: ['Chó con', 'Cái bàn', 'Quyển vở', 'Cây bút'], answer: 'Chó con', explain: 'Chó con là bạn thú cưng đáng yêu!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Chữ cái đầu tiên của từ "MẸ" là?', speak: 'Chữ cái đầu tiên của từ mẹ là gì?', options: ['M', 'N', 'H', 'T'], answer: 'M', explain: 'M - e - me nặng mẹ!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào chỉ TRÁI CÂY ngọt?', speak: 'Từ nào chỉ trái cây ngọt?', options: ['Quả cam', 'Cái ghế', 'Cái mũ', 'Đôi tất'], answer: 'Quả cam', explain: 'Quả cam giàu vitamin C rất ngon!' }
    ];
  }

  if (tier === 'preprimary') {
    return [
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Ghép vần: "b" + "a" đọc là gì?', speak: 'Chữ bờ ghép với chữ a đọc là gì?', options: ['ba', 'ca', 'da', 'ma'], answer: 'ba', explain: 'bờ - a - ba!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Chữ nào có dấu SẮC (/)?', speak: 'Tiếng nào có dấu sắc?', options: ['cá', 'cà', 'cả', 'cạ'], answer: 'cá', explain: 'Tiếng "cá" mang thanh sắc!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Tiếng "mèo" bắt đầu bằng chữ gì?', speak: 'Tiếng mèo bắt đầu bằng chữ gì?', options: ['m', 'n', 'b', 'p'], answer: 'm', explain: 'm - eo - meo huyền mèo!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Chọn từ đúng: Con ... đang gáy sáng.', speak: 'Con gì đang gáy sáng?', options: ['gà trống', 'gà chống', 'cà trống', 'ngà trống'], answer: 'gà trống', explain: 'Gà trống gáy ò ó o!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Tiếng nào mang dấu HUYỀN (\\)?', speak: 'Tiếng nào mang dấu huyền?', options: ['bà', 'bá', 'bả', 'bạ'], answer: 'bà', explain: 'Tiếng "bà" mang thanh huyền!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Ghép vần: "c" + "ô" đọc là gì?', speak: 'Chữ cờ ghép với chữ ô đọc là gì?', options: ['cô', 'cơ', 'ca', 'cò'], answer: 'cô', explain: 'cờ - ô - cô (cô giáo)!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Tiếng "hoa" bắt đầu bằng chữ gì?', speak: 'Tiếng hoa bắt đầu bằng chữ gì?', options: ['h', 'k', 'm', 'l'], answer: 'h', explain: 'h - oa - hoa!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Đồ dùng nào để VIẾT chữ?', speak: 'Đồ dùng nào để viết chữ?', options: ['Bút chì', 'Cái bát', 'Đôi dép', 'Gối ngủ'], answer: 'Bút chì', explain: 'Bé dùng bút chì để tập viết!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Tiếng nào mang dấu HỎI (?)?', speak: 'Tiếng nào mang dấu hỏi?', options: ['cỏ', 'cò', 'có', 'cọ'], answer: 'cỏ', explain: 'Tiếng "cỏ" (bãi cỏ) mang dấu hỏi!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Ghép vần: "l" + "á" đọc là gì?', speak: 'Chữ lờ ghép với chữ á đọc là gì?', options: ['lá', 'la', 'là', 'lạ'], answer: 'lá', explain: 'lờ - a - la sắc lá (lá cây)!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Tìm hình tiếp theo: 🔴 🔵 🔴 🔵 ...?', speak: 'Tìm hình tiếp theo trong dãy đỏ, xanh, đỏ, xanh!', options: ['🔴 Đỏ', '🟢 Xanh lá', '🟡 Vàng', '🟣 Tím'], answer: '🔴 Đỏ', explain: 'Quy luật xen kẽ Đỏ → Xanh → Đỏ!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Số nào LỚN NHẤT trong các số sau?', speak: 'Số nào lớn nhất?', options: ['9', '4', '7', '2'], answer: '9', explain: '9 lớn hơn 7, 4 và 2.' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Số đứng ngay TRƯỚC số 6 là số nào?', speak: 'Số đứng ngay trước số 6 là số nào?', options: ['5', '7', '4', '8'], answer: '5', explain: 'Đếm: 4, 5, 6!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Hôm nay Thứ Hai, ngày mai là thứ mấy?', speak: 'Hôm nay thứ hai, ngày mai là thứ mấy?', options: ['Thứ Ba', 'Chủ Nhật', 'Thứ Tư', 'Thứ Năm'], answer: 'Thứ Ba', explain: 'Sau Thứ Hai là Thứ Ba!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Hình tam giác có mấy cạnh?', speak: 'Hình tam giác có mấy cạnh?', options: ['3 cạnh', '4 cạnh', '5 cạnh', '2 cạnh'], answer: '3 cạnh', explain: 'Tam giác có đúng 3 cạnh và 3 góc!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Con vật nào ĐẺ TRỨNG?', speak: 'Con vật nào đẻ trứng?', options: ['🐔 Con gà', '🐶 Con chó', '🐱 Con mèo', '🐮 Con bò'], answer: '🐔 Con gà', explain: 'Gà đẻ trứng nở thành gà con!' }
    ];
  }

  if (tier === 'grade1_2') {
    return [
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Chọn từ viết ĐÚNG chính tả:', speak: 'Từ nào viết đúng chính tả?', options: ['xinh đẹp', 'sinh đẹp', 'xinh đệp', 'sính đẹp'], answer: 'xinh đẹp', explain: '"Xinh đẹp" viết bằng chữ x.' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào là TỪ CHỈ HOẠT ĐỘNG?', speak: 'Từ nào là từ chỉ hoạt động?', options: ['chạy nhảy', 'bàn học', 'xanh biếc', 'hoa hồng'], answer: 'chạy nhảy', explain: '"Chạy nhảy" chỉ hoạt động!' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Chọn từ đúng: "Con ... cày ruộng"', speak: 'Chọn từ viết đúng cho câu con trâu cày ruộng!', options: ['con trâu', 'con châu', 'con sâu', 'con xâu'], answer: 'con trâu', explain: '"Con trâu" viết bằng tr.' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào trái nghĩa với "chăm chỉ"?', speak: 'Từ nào trái nghĩa với chăm chỉ?', options: ['lười biếng', 'siêng năng', 'ngoan ngoãn', 'nhanh nhẹn'], answer: 'lười biếng', explain: 'Chăm chỉ trái nghĩa với lười biếng.' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào chỉ ĐẶC ĐIỂM?', speak: 'Từ nào chỉ đặc điểm?', options: ['cao lớn', 'đọc sách', 'cái cặp', 'cô giáo'], answer: 'cao lớn', explain: '"Cao lớn" là từ chỉ đặc điểm.' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào viết ĐÚNG chính tả?', speak: 'Từ nào viết đúng chính tả?', options: ['cây sáo', 'cây xáo', 'cây sáu', 'cây xáu'], answer: 'cây sáo', explain: '"Cây sáo" viết bằng chữ s.' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào là TỪ CHỈ SỰ VẬT?', speak: 'Từ nào là từ chỉ sự vật?', options: ['quyển vở', 'hát múa', 'đỏ rực', 'mềm mại'], answer: 'quyển vở', explain: '"Quyển vở" chỉ đồ vật (sự vật).' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào trái nghĩa với "nóng"?', speak: 'Từ nào trái nghĩa với nóng?', options: ['lạnh', 'ấm', 'nhanh', 'cao'], answer: 'lạnh', explain: 'Nóng trái nghĩa với lạnh.' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Cuối câu HỎI dùng dấu gì?', speak: 'Cuối câu hỏi dùng dấu gì?', options: ['Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm than (!)'], answer: 'Dấu chấm hỏi (?)', explain: 'Câu hỏi kết thúc bằng dấu ?.' },
      { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào đồng nghĩa với "siêng năng"?', speak: 'Từ nào đồng nghĩa với siêng năng?', options: ['chăm chỉ', 'lười nhác', 'vội vàng', 'ồn ào'], answer: 'chăm chỉ', explain: 'Siêng năng và chăm chỉ cùng nghĩa!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Tìm số tiếp theo: 5, 10, 15, 20, ...?', speak: 'Tìm số tiếp theo của dãy 5, 10, 15, 20!', options: ['25', '22', '30', '24'], answer: '25', explain: 'Mỗi số tăng thêm 5: 20 + 5 = 25.' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Hôm nay là Thứ Tư. Ngày mai là thứ mấy?', speak: 'Hôm nay là thứ tư, ngày mai là thứ mấy?', options: ['Thứ Năm', 'Thứ Ba', 'Thứ Sáu', 'Chủ Nhật'], answer: 'Thứ Năm', explain: 'Sau Thứ Tư là Thứ Năm.' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Một tuần lễ có bao nhiêu ngày?', speak: 'Một tuần lễ có bao nhiêu ngày?', options: ['7 ngày', '5 ngày', '10 ngày', '6 ngày'], answer: '7 ngày', explain: 'Từ Thứ Hai đến Chủ Nhật là 7 ngày.' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Hình tứ giác có mấy cạnh?', speak: 'Hình tứ giác có mấy cạnh?', options: ['4 cạnh', '3 cạnh', '5 cạnh', '6 cạnh'], answer: '4 cạnh', explain: 'Tứ giác là hình có 4 cạnh!' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Tìm số tiếp theo: 2, 4, 6, 8, ...?', speak: 'Tìm số tiếp theo của dãy 2, 4, 6, 8!', options: ['10', '9', '12', '11'], answer: '10', explain: 'Dãy số chẵn tăng thêm 2: 8 + 2 = 10.' },
      { qType: 'mcq', subject: 'thinking', prompt: 'Hôm qua là Chủ Nhật. Hôm nay là?', speak: 'Hôm qua là chủ nhật, hôm nay là thứ mấy?', options: ['Thứ Hai', 'Thứ Bảy', 'Thứ Ba', 'Thứ Sáu'], answer: 'Thứ Hai', explain: 'Sau Chủ Nhật là Thứ Hai.' }
    ];
  }

  return [
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào đồng nghĩa với "dũng cảm"?', speak: 'Từ nào đồng nghĩa với dũng cảm?', options: ['gan dạ', 'nhút nhát', 'chậm chạp', 'hiền lành'], answer: 'gan dạ', explain: 'Dũng cảm và gan dạ cùng nghĩa!' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Thành ngữ nào nói về sự kiên trì?', speak: 'Thành ngữ nào nói về sự kiên trì?', options: ['Có công mài sắt...', 'Lá lành đùm lá rách', 'Uống nước nhớ nguồn', 'Đi một ngày đàng...'], answer: 'Có công mài sắt...', explain: 'Có công mài sắt, có ngày nên kim!' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Biện pháp tu từ trong "Mặt trời như hòn lửa"?', speak: 'Câu mặt trời như hòn lửa dùng biện pháp gì?', options: ['So sánh', 'Nhân hóa', 'Điệp từ', 'Ẩn dụ'], answer: 'So sánh', explain: 'Có từ so sánh "như".' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Câu "Chị Ong Nâu chăm chỉ đi tìm mật" dùng?', speak: 'Câu chị ong nâu chăm chỉ đi tìm mật dùng biện pháp gì?', options: ['Nhân hóa', 'So sánh', 'Nói giảm', 'Đảo ngữ'], answer: 'Nhân hóa', explain: 'Gọi con ong là "chị" và tả như người.' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào trái nghĩa với "khiêm tốn"?', speak: 'Từ nào trái nghĩa với khiêm tốn?', options: ['kiêu ngạo', 'hiền hậu', 'chân thật', 'tử tế'], answer: 'kiêu ngạo', explain: 'Khiêm tốn trái nghĩa với kiêu ngạo.' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Thành ngữ nói về lòng biết ơn?', speak: 'Thành ngữ nào nói về lòng biết ơn?', options: ['Uống nước nhớ nguồn', 'Chân cứng đá mềm', 'Thức khuya dậy sớm', 'Học một biết mười'], answer: 'Uống nước nhớ nguồn', explain: 'Luôn nhớ công ơn người đi trước.' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào viết ĐÚNG chính tả?', speak: 'Từ nào viết đúng chính tả?', options: ['chính xác', 'trính xác', 'chính sác', 'trính sác'], answer: 'chính xác', explain: '"Chính xác" viết bằng ch và x.' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Dòng nào gồm toàn TÍNH TỪ?', speak: 'Dòng nào gồm toàn tính từ?', options: ['rực rỡ, dịu dàng', 'chạy bộ, viết bài', 'bàn ghế, quyển sách', 'bác sĩ, học sinh'], answer: 'rực rỡ, dịu dàng', explain: 'Cả hai từ đều miêu tả đặc điểm, tính chất.' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Từ nào là TỪ LÁY?', speak: 'Từ nào là từ láy?', options: ['lung linh', 'cây xanh', 'sách vở', 'bàn học'], answer: 'lung linh', explain: 'Lặp lại âm đầu l: lung linh.' },
    { qType: 'mcq', subject: 'vietnamese', prompt: 'Dấu hai chấm (:) dùng để làm gì?', speak: 'Dấu hai chấm dùng để làm gì?', options: ['Báo hiệu phần liệt kê / lời nói', 'Kết thúc câu hỏi', 'Bày tỏ cảm xúc mạnh', 'Nối từ ghép'], answer: 'Báo hiệu phần liệt kê / lời nói', explain: 'Dấu : mở đầu lời dẫn trực tiếp hoặc liệt kê.' },
    { qType: 'mcq', subject: 'thinking', prompt: 'Tìm số tiếp theo: 2, 4, 8, 16, ...?', speak: 'Tìm số tiếp theo của dãy 2, 4, 8, 16!', options: ['32', '24', '20', '30'], answer: '32', explain: 'Mỗi số gấp đôi số trước: 16 × 2 = 32.' },
    { qType: 'mcq', subject: 'thinking', prompt: 'Hình vuông cạnh 6 cm có chu vi là?', speak: 'Hình vuông cạnh 6 xăng ti mét có chu vi là bao nhiêu?', options: ['24 cm', '36 cm', '12 cm', '18 cm'], answer: '24 cm', explain: 'Chu vi hình vuông = 6 × 4 = 24 cm.' },
    { qType: 'mcq', subject: 'thinking', prompt: '1 giờ 30 phút = ... phút?', speak: 'Một giờ ba mươi phút bằng bao nhiêu phút?', options: ['90 phút', '130 phút', '60 phút', '80 phút'], answer: '90 phút', explain: '60 + 30 = 90 phút.' },
    { qType: 'mcq', subject: 'thinking', prompt: 'Hình chữ nhật dài 8 cm, rộng 5 cm có diện tích?', speak: 'Hình chữ nhật dài 8 rộng 5 có diện tích bao nhiêu?', options: ['40 cm²', '26 cm²', '13 cm²', '35 cm²'], answer: '40 cm²', explain: 'Diện tích = 8 × 5 = 40 cm².' },
    { qType: 'mcq', subject: 'thinking', prompt: '1 km = ... m?', speak: 'Một ki lô mét bằng bao nhiêu mét?', options: ['1000 m', '100 m', '500 m', '10000 m'], answer: '1000 m', explain: '1 km = 1000 mét.' },
    { qType: 'mcq', subject: 'thinking', prompt: 'Năm nhuận có bao nhiêu ngày?', speak: 'Năm nhuận có bao nhiêu ngày?', options: ['366 ngày', '365 ngày', '364 ngày', '360 ngày'], answer: '366 ngày', explain: 'Tháng 2 năm nhuận có 29 ngày nên tổng là 366 ngày.' }
  ];
}

// ===== 3. CÂU HỎI TIẾNG ANH TỪ DỮ LIỆU THẬT (ĐỦ 100% KHỬ TRÙNG) =====
async function buildEnglishQuestions(tier, count = 12) {
  const vocab = await loadEnglishVocab(tier);
  if (vocab.length < 4) return [];
  const picked = trueShuffle(vocab).slice(0, count);
  return picked.map((v, idx) => {
    if (idx % 2 === 0) {
      const seen = new Set([String(v.vi).trim().toLowerCase()]);
      const dist = [];
      for (const cand of trueShuffle(vocab)) {
        const key = String(cand.vi || '').trim().toLowerCase();
        if (!key || seen.has(key)) continue;
        seen.add(key);
        dist.push(cand.vi);
        if (dist.length >= 3) break;
      }
      return {
        qType: 'mcq',
        subject: 'english',
        prompt: `🇬🇧 Từ "${v.en}" có nghĩa là gì?`,
        enWord: v.en,
        enDir: 'en2vi',
        speak: v.en,
        speakLang: 'en-US',
        options: trueShuffle([v.vi, ...dist]),
        answer: v.vi,
        explain: `"${v.en}" (${v.ipa || ''}) = ${v.vi}`
      };
    }
    const seen = new Set([String(v.en).trim().toLowerCase()]);
    const dist = [];
    for (const cand of trueShuffle(vocab)) {
      const key = String(cand.en || '').trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      dist.push(cand.en);
      if (dist.length >= 3) break;
    }
    return {
      qType: 'mcq',
      subject: 'english',
      prompt: `🇬🇧 Tiếng Anh của "${v.vi}" là từ nào?`,
      enWord: v.en,
      enDir: 'vi2en',
      speak: `Tiếng Anh của ${v.vi} là từ nào?`,
      options: trueShuffle([v.en, ...dist]),
      answer: v.en,
      explain: `${v.vi} = "${v.en}" (${v.ipa || ''})`
    };
  });
}

// ===== 4. DẠNG ĐÚNG / SAI (TRUE / FALSE) =====
function buildTrueFalseQuestions(tier, subject = 'all') {
  const bank = {
    preschool: [
      { subject: 'thinking', prompt: 'Đúng hay Sai: 🐟 Con cá sống dưới nước.', answer: 'true', explain: 'Đúng rồi! Cá bơi lội dưới nước.' },
      { subject: 'thinking', prompt: 'Đúng hay Sai: 🍌 Quả chuối có màu xanh dương.', answer: 'false', explain: 'Sai nhé! Quả chuối chín có màu vàng.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 🍎🍎 + 🍎 = 3 quả táo.', answer: 'true', explain: 'Chính xác! 2 thêm 1 bằng 3!' },
      { subject: 'math', prompt: 'Đúng hay Sai: ⭐⭐⭐ có 5 ngôi sao.', answer: 'false', explain: 'Sai rồi! Chỉ có 3 ngôi sao thôi.' },
      { subject: 'thinking', prompt: 'Đúng hay Sai: ☀️ Mặt trời xuất hiện vào ban ngày.', answer: 'true', explain: 'Đúng rồi! Ban ngày có mặt trời chiếu sáng.' },
      { subject: 'vietnamese', prompt: 'Đúng hay Sai: Từ "con mèo" chỉ một con vật.', answer: 'true', explain: 'Đúng rồi! Mèo là bạn thú cưng.' }
    ],
    preprimary: [
      { subject: 'math', prompt: 'Đúng hay Sai: 3 + 2 = 6.', answer: 'false', explain: 'Sai nhé! 3 + 2 = 5.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 4 + 4 = 8.', answer: 'true', explain: 'Đúng rồi! 4 cộng 4 bằng 8.' },
      { subject: 'vietnamese', prompt: 'Đúng hay Sai: Tiếng "cá" có dấu sắc.', answer: 'true', explain: 'Đúng rồi! Tiếng "cá" mang dấu sắc.' },
      { subject: 'thinking', prompt: 'Đúng hay Sai: Hình vuông có 3 cạnh.', answer: 'false', explain: 'Sai rồi! Hình vuông có 4 cạnh bằng nhau.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 9 - 2 = 7.', answer: 'true', explain: 'Chính xác! 9 trừ 2 bằng 7.' },
      { subject: 'thinking', prompt: 'Đúng hay Sai: Con gà đẻ ra trứng.', answer: 'true', explain: 'Đúng rồi! Gà đẻ trứng.' }
    ],
    grade1_2: [
      { subject: 'math', prompt: 'Đúng hay Sai: 1 dm = 10 cm.', answer: 'true', explain: 'Đúng rồi! 1 đề-xi-mét = 10 xăng-ti-mét.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 15 giờ là 5 giờ chiều.', answer: 'false', explain: 'Sai rồi! 15 giờ = 15 - 12 = 3 giờ chiều.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 27 + 15 = 42.', answer: 'true', explain: 'Chính xác! 27 + 15 = 42.' },
      { subject: 'vietnamese', prompt: 'Đúng hay Sai: "Xinh đẹp" viết bằng chữ x.', answer: 'true', explain: 'Đúng chính tả rồi!' },
      { subject: 'vietnamese', prompt: 'Đúng hay Sai: "Chạy nhảy" là từ chỉ sự vật.', answer: 'false', explain: 'Sai nhé! "Chạy nhảy" là từ chỉ hoạt động.' },
      { subject: 'thinking', prompt: 'Đúng hay Sai: Một tuần lễ có 7 ngày.', answer: 'true', explain: 'Chính xác!' }
    ],
    grade3_5: [
      { subject: 'math', prompt: 'Đúng hay Sai: 7 × 8 = 56.', answer: 'true', explain: 'Đúng rồi! 7 × 8 = 56.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 1 km = 100 m.', answer: 'false', explain: 'Sai rồi! 1 km = 1000 m.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 64 : 8 = 9.', answer: 'false', explain: 'Sai rồi! 64 : 8 = 8.' },
      { subject: 'vietnamese', prompt: 'Đúng hay Sai: "Dũng cảm" và "gan dạ" đồng nghĩa.', answer: 'true', explain: 'Đúng rồi!' },
      { subject: 'thinking', prompt: 'Đúng hay Sai: Năm nhuận có 366 ngày.', answer: 'true', explain: 'Chính xác! Tháng 2 năm nhuận có 29 ngày.' },
      { subject: 'math', prompt: 'Đúng hay Sai: 100 - 35 = 65.', answer: 'true', explain: 'Chính xác!' }
    ]
  };
  const list = (bank[tier] || bank.grade1_2)
    .filter(x => subject === 'all' || x.subject === subject)
    .map(x => ({
      ...x,
      qType: 'truefalse',
      speak: stripEmoji(x.prompt),
      options: ['Đúng', 'Sai'],
      explain: x.explain
    }));
  return trueShuffle(list);
}

// ===== 5. DẠNG ĐIỀN MẢNH CÒN THIẾU (FILL BLANK) =====
function buildFillBlankQuestions(tier, vocab = [], subject = 'all') {
  const qs = [];
  if (subject === 'all' || subject === 'math') {
    if (tier === 'preschool' || tier === 'preprimary') {
      const numSeq = [
        { masked: '1, 2, _, 4', ans: '3', opts: ['3', '5', '6', '1'], explain: 'Đếm: 1, 2, 3, 4!' },
        { masked: '4, 5, _, 7', ans: '6', opts: ['6', '8', '3', '9'], explain: 'Số 6 đứng giữa 5 và 7!' },
        { masked: '2 + _ = 5', ans: '3', opts: ['3', '2', '4', '1'], explain: '2 + 3 = 5!' }
      ];
      numSeq.forEach(x => qs.push({
        qType: 'fillblank', subject: 'math',
        prompt: 'Điền số còn thiếu vào ô trống:', speak: `Điền số còn thiếu vào ô trống: ${x.masked.replace('_', 'mấy')}`,
        masked: x.masked, options: trueShuffle(x.opts), answer: x.ans, explain: x.explain
      }));
    } else {
      const mathBlanks = [
        { masked: '12 + _ = 20', ans: '8', opts: ['8', '7', '9', '6'], explain: '20 - 12 = 8!' },
        { masked: '_ - 10 = 25', ans: '35', opts: ['35', '15', '30', '40'], explain: '25 + 10 = 35!' },
        { masked: '1 dm = _ cm', ans: '10', opts: ['10', '100', '5', '20'], explain: '1 dm = 10 cm!' }
      ];
      mathBlanks.forEach(x => qs.push({
        qType: 'fillblank', subject: 'math',
        prompt: 'Điền số đúng vào ô trống:', speak: 'Bé hãy điền số đúng vào ô trống nhé!',
        masked: x.masked, options: trueShuffle(x.opts), answer: x.ans, explain: x.explain
      }));
    }
  }

  if ((subject === 'all' || subject === 'english') && vocab.length > 0) {
    const words = trueShuffle(vocab.filter(v => v.en && v.en.length >= 3 && /^[a-z]+$/i.test(v.en))).slice(0, 3);
    words.forEach(v => {
      const pos = Math.min(1, v.en.length - 1);
      const ch = v.en[pos].toLowerCase();
      const masked = `${v.en.slice(0, pos)}_${v.en.slice(pos + 1)} (${v.vi})`;
      const alpha = trueShuffle('aeiourstlnmdcbpgk'.split('').filter(c => c !== ch)).slice(0, 3);
      qs.push({
        qType: 'fillblank', subject: 'english',
        prompt: `🇬🇧 Điền chữ cái thiếu cho "${v.vi}":`,
        enWord: v.en,
        speak: `Điền chữ cái còn thiếu cho từ ${v.vi}!`,
        masked, options: trueShuffle([ch, ...alpha]), answer: ch,
        explain: `"${v.en}" = ${v.vi}!`
      });
    });
  }
  return trueShuffle(qs);
}

// ===== 6. DẠNG GHÉP ĐÔI SIÊU TỐC (PAIR MATCH) =====
function buildPairMatchQuestions(tier, vocab = [], subject = 'all') {
  const qs = [];
  if ((subject === 'all' || subject === 'math')) {
    if (tier === 'preschool') {
      qs.push({
        qType: 'pairmatch', subject: 'math',
        prompt: 'Nối số với đúng nhóm hình nhé!',
        speak: 'Bé hãy nối số với đúng nhóm hình nhé!',
        pairs: [{ id: 'p1', left: '2', right: '🍎🍎' }, { id: 'p2', left: '4', right: '⭐⭐⭐⭐' }],
        answer: 'matched', explain: 'Ghép chuẩn rồi!'
      });
    } else {
      qs.push({
        qType: 'pairmatch', subject: 'math',
        prompt: 'Nối phép tính với kết quả đúng!',
        speak: 'Bé hãy nối phép tính với kết quả đúng nhé!',
        pairs: tier === 'grade3_5'
          ? [{ id: 'p1', left: '6 × 4', right: '24' }, { id: 'p2', left: '45 : 5', right: '9' }]
          : [{ id: 'p1', left: '5 + 4', right: '9' }, { id: 'p2', left: '10 - 3', right: '7' }],
        answer: 'matched', explain: 'Tính siêu nhanh!'
      });
    }
  }
  if ((subject === 'all' || subject === 'english') && vocab.length >= 4) {
    const picked = trueShuffle(vocab);
    const pairA = picked[0];
    const pairB = picked.find(x => x.vi !== pairA.vi && x.en !== pairA.en);
    if (pairA && pairB) {
      qs.push({
        qType: 'pairmatch', subject: 'english',
        prompt: '🇬🇧 Nối từ Tiếng Anh với nghĩa Việt!',
        speak: 'Bé hãy nối từ tiếng Anh với nghĩa tiếng Việt nhé!',
        pairs: [
          { id: 'e1', left: pairA.en, right: pairA.vi },
          { id: 'e2', left: pairB.en, right: pairB.vi }
        ],
        answer: 'matched', explain: 'Ghép từ song ngữ cực chuẩn!'
      });
    }
  }
  if (subject === 'all' || subject === 'vietnamese' || subject === 'thinking') {
    qs.push({
      qType: 'pairmatch', subject: 'thinking',
      prompt: 'Nối bạn con vật với tiếng kêu nhé!',
      speak: 'Nối con vật với tiếng kêu đúng nhé!',
      pairs: [
        { id: 'a1', left: '🐱 Con mèo', right: 'Meo meo' },
        { id: 'a2', left: '🐶 Con chó', right: 'Gâu gâu' }
      ],
      answer: 'matched', explain: 'Đáng yêu quá!'
    });
  }
  return trueShuffle(qs);
}

// Chuẩn hóa MỌI câu hỏi: xáo trộn đều 1/2/3/4 & sinh sẵn speakFull
function finalizeQuestion(q) {
  if (q.qType === 'pairmatch' || q.qType === 'truefalse') return { ...q };
  const shuffledOptions = trueShuffle(q.options || []);
  const nums = ['1', '2', '3', '4'];
  const baseSpeak = stripEmoji(q.speak || q.prompt);
  const optionsText = shuffledOptions
    .slice(0, 4)
    .map((opt, idx) => `Số ${nums[idx]}: ${stripEmoji(opt)}`)
    .join('. ');
  const speakFull = q.speakLang === 'en-US'
    ? `Từ ${baseSpeak} nghĩa là gì? ${optionsText}`
    : `${baseSpeak} ${optionsText}`;
  return { ...q, options: shuffledOptions, speakFull };
}

// API chính: luôn trả về ≥ 15 câu ĐỘC NHẤT KHÔNG TRÙNG (mặc định 18 câu)
export async function getArcadeQuestions({ tier = 'grade1_2', subject = 'all', count = 18, allowMultiMode = true } = {}) {
  const safeCount = Math.max(15, count);
  const vocab = await loadEnglishVocab(tier);

  const mathQs = (subject === 'all' || subject === 'math') ? buildMathQuestions(tier, safeCount + 4) : [];
  const viThQs = (subject === 'all' || subject === 'vietnamese' || subject === 'thinking')
    ? buildViAndThinkingQuestions(tier).filter(q => subject === 'all' || q.subject === subject)
    : [];
  const enQs = (subject === 'all' || subject === 'english') ? await buildEnglishQuestions(tier, safeCount + 4) : [];

  const extras = allowMultiMode
    ? [
        ...buildTrueFalseQuestions(tier, subject),
        ...buildFillBlankQuestions(tier, vocab, subject),
        ...buildPairMatchQuestions(tier, vocab, subject)
      ]
    : [];

  // Gộp & khử trùng tuyệt đối theo prompt + answer
  const seen = new Set();
  const deduped = [];
  const tryPush = item => {
    const key = `${item.qType || 'mcq'}::${stripEmoji(item.prompt)}::${item.masked || ''}::${item.answer}`;
    if (seen.has(key)) return;
    seen.add(key);
    deduped.push(finalizeQuestion(item));
  };

  trueShuffle([...mathQs, ...viThQs, ...enQs]).forEach(tryPush);
  if (allowMultiMode && extras.length) {
    // Chèn xen kẽ đa dạng dạng tương tác ngay từ đầu danh sách
    const mixed = [];
    const exShuf = trueShuffle(extras);
    let ei = 0;
    for (let i = 0; i < deduped.length; i++) {
      mixed.push(deduped[i]);
      if ((i + 1) % 2 === 0 && ei < exShuf.length) {
        const key = `${exShuf[ei].qType}::${stripEmoji(exShuf[ei].prompt)}::${exShuf[ei].masked || ''}::${exShuf[ei].answer}`;
        if (!seen.has(key)) {
          seen.add(key);
          mixed.push(finalizeQuestion(exShuf[ei]));
        }
        ei++;
      }
    }
    deduped.length = 0;
    deduped.push(...mixed);
  }

  // Nếu lọc riêng môn ít câu khiến < safeCount, bổ sung câu Toán/Đúng-Sai độc nhất để luôn ≥ 15 câu
  if (deduped.length < safeCount) {
    const backup = buildMathQuestions(tier, safeCount + 12);
    for (const b of backup) {
      if (deduped.length >= safeCount) break;
      tryPush(b);
    }
  }

  return deduped.slice(0, safeCount);
}
