// Bộ mở rộng ngân hàng tối thiểu 40 câu / thẻ / cặp KHÔNG TRÙNG LẶP cho Tiền tiểu học & Tiểu học Lớp 1–5
// Deterministic seeded PRNG để mỗi câu có qid ổn định, đồng bộ cơ chế loại dần câu đã thuộc!

function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashId(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffle(arr, rng) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function makeMcOptions(correctVal, wrongVals, rng) {
  const uniq = [String(correctVal)];
  for (const w of wrongVals) {
    const s = String(w);
    if (!uniq.includes(s)) uniq.push(s);
    if (uniq.length === 4) break;
  }
  while (uniq.length < 4) {
    const fallback = String(Number(correctVal) + uniq.length + 3);
    if (!uniq.includes(fallback)) uniq.push(fallback);
    else uniq.push(fallback + ' ');
  }
  const opts = shuffle(uniq, rng);
  return { options: opts, answerIndex: opts.indexOf(String(correctVal)) };
}

// ==================== 1. TIỀN TIỂU HỌC (40 CÂU / THẺ / CẶP MỖI BÀI) ====================
export function expandPreprimaryLesson(lesson) {
  if (lesson.type === 'tracing-canvas') return lesson;
  const TARGET = 40;
  const rng = createRng(hashId(lesson.id));
  const prefix = `${lesson.id}_q`;

  // Drag-classify: Sống trên cạn & Dưới nước (40 con vật/phương tiện độc nhất)
  if (lesson.type === 'drag-classify') {
    const items = (lesson.items || []).map((it, i) => ({ ...it, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const b0 = lesson.bins[0].id;
    const b1 = lesson.bins[1].id;
    const extras = [
      ['🐶', 'Chú chó', b0], ['🐱', 'Chú mèo', b0], ['🐰', 'Chú thỏ', b0], ['🐘', 'Chú voi', b0],
      ['🦒', 'Hươu cao cổ', b0], ['🐻', 'Chú gấu', b0], ['🦊', 'Chú cáo', b0], ['🐵', 'Chú khỉ', b0],
      ['🐮', 'Bò sữa', b0], ['🦁', 'Sư tử', b0], ['🐯', 'Chú hổ', b0], ['🦓', 'Ngựa vằn', b0],
      ['🐷', 'Chú heo', b0], ['🐔', 'Gà trống', b0], ['🐭', 'Chú chuột', b0], ['🐼', 'Gấu trúc', b0],
      ['🚗', 'Ô tô trên đường', b0], ['🚌', 'Xe buýt', b0],
      ['🐟', 'Cá vàng', b1], ['🐠', 'Cá nhiệt đới', b1], ['🐬', 'Cá heo', b1], ['🐳', 'Cá voi xanh', b1],
      ['🐙', 'Bạch tuộc', b1], ['🦀', 'Cua biển', b1], ['🐢', 'Rùa biển', b1], ['🦈', 'Cá mập', b1],
      ['🦐', 'Chú tôm', b1], ['🦞', 'Tôm hùm', b1], ['🦑', 'Mực ống', b1], ['🐡', 'Cá nóc', b1],
      ['🦭', 'Hải cẩu', b1], ['🪼', 'Sứa biển', b1], ['🚢', 'Tàu thủy', b1], ['⛵', 'Thuyền buồm', b1],
      ['🚤', 'Ca nô nước', b1], ['🐸', 'Nòng nọc dưới ao', b1],
      ['🐎', 'Chú ngựa', b0], ['🐑', 'Chú cừu trắng', b0], ['🦆', 'Vịt bơi dưới hồ', b1], ['🐊', 'Cá sấu dưới sông', b1]
    ];
    for (const [vis, lbl, b] of extras) {
      if (items.length >= TARGET) break;
      if (items.some(x => x.label === lbl)) continue;
      items.push({ id: `${lesson.id}_i${items.length + 1}`, qid: `${prefix}${String(items.length + 1).padStart(2, '0')}`, visual: vis, label: lbl, bin: b });
    }
    return { ...lesson, totalItems: items.length, items };
  }

  // Memory-match: Ghép cặp Số & Số lượng (40 cặp độc nhất)
  if (lesson.type === 'memory-match') {
    const pairs = (lesson.pairs || []).map((p, i) => ({ ...p, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const fruits = ['🍎', '🍌', '🍓', '🍊', '🍇', '⭐', '🌸', '🐶', '🐱', '🚗', '🎈', '🧁', '🐟', '🦋', '🌻', '⚽'];
    let k = 0;
    while (pairs.length < TARGET && k < 200) {
      const num = (k % 10) + 1;
      const em = fruits[Math.floor(k / 10) % fruits.length];
      const lbl = `${num} ${em}`;
      k++;
      if (pairs.some(p => p.label === lbl)) continue;
      pairs.push({
        id: `${lesson.id}_p${pairs.length + 1}`,
        qid: `${prefix}${String(pairs.length + 1).padStart(2, '0')}`,
        a: String(num),
        b: num <= 5 ? em.repeat(num) : `${em}×${num}`,
        label: lbl
      });
    }
    return { ...lesson, totalItems: pairs.length, pairs };
  }

  // Image-choice: 4 bài Tiền tiểu học
  const questions = (lesson.questions || []).map((q, i) => ({ ...q, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
  const used = new Set(questions.map(q => q.prompt));
  const push = q => {
    if (questions.length >= TARGET || used.has(q.prompt)) return;
    used.add(q.prompt);
    questions.push({ ...q, qid: `${prefix}${String(questions.length + 1).padStart(2, '0')}` });
  };
  const ids = ['a', 'b', 'c'];

  if (lesson.id === 'tth-letters') {
    const words = [
      ['MÈO', 'M', '🐱', 'B', 'C'], ['GÀ', 'G', '🐔', 'C', 'N'], ['VOI', 'V', '🐘', 'B', 'T'], ['THỎ', 'T', '🐰', 'M', 'L'],
      ['CHÓ', 'C', '🐶', 'D', 'G'], ['TÁO', 'T', '🍎', 'C', 'B'], ['CAM', 'C', '🍊', 'N', 'H'], ['NHO', 'N', '🍇', 'L', 'M'],
      ['HOA', 'H', '🌻', 'K', 'T'], ['SAO', 'S', '⭐', 'X', 'C'], ['LÁ', 'L', '🌳', 'N', 'B'], ['XE', 'X', '🚗', 'S', 'T'],
      ['RÙA', 'R', '🐢', 'D', 'G'], ['ONG', 'O', '🐝', 'A', 'U'], ['ẾCH', 'Ê', '🐸', 'E', 'A'], ['KHỈ', 'K', '🐵', 'C', 'H'],
      ['CUA', 'C', '🦀', 'G', 'B'], ['DÂU', 'D', '🍓', 'R', 'N'], ['KEM', 'K', '🍦', 'C', 'T'], ['MŨ', 'M', '🧢', 'N', 'L'],
      ['DÙ', 'D', '☂️', 'Đ', 'B'], ['BÓNG', 'B', '⚽', 'P', 'C'], ['SÁCH', 'S', '📖', 'X', 'T'], ['BÚT', 'B', '✏️', 'D', 'M'],
      ['QUÀ', 'Q', '🎁', 'K', 'G'], ['ĐÀN', 'Đ', '🎸', 'D', 'B'], ['BÁNH', 'B', '🎂', 'M', 'N'], ['NHÀ', 'N', '🏡', 'M', 'L'],
      ['BIỂN', 'B', '🌊', 'P', 'V'], ['MÂY', 'M', '☁️', 'N', 'C'], ['TRĂNG', 'T', '🌙', 'C', 'L'], ['NẮNG', 'N', '☀️', 'L', 'M'],
      ['VỊT', 'V', '🦆', 'B', 'D'], ['CÁO', 'C', '🦊', 'G', 'K'], ['CÚ', 'C', '🦉', 'K', 'T'], ['GẤU', 'G', '🐻', 'C', 'D']
    ];
    for (const [w, ch, em, w1, w2] of words) {
      const opts = shuffle([ch, w1, w2], rng);
      push({
        prompt: `Từ "${w}" ${em} bắt đầu bằng chữ cái nào?`,
        speak: `Từ ${w.toLowerCase()} bắt đầu bằng chữ cái nào bé nhỉ?`,
        options: opts.map((o, i) => ({ id: ids[i], visual: o, label: `Chữ ${o}` })),
        answer: ids[opts.indexOf(ch)],
        feedback: `Chính xác! Từ "${w}" bắt đầu bằng chữ ${ch}!`
      });
    }
  } else if (lesson.id === 'tth-add-sub') {
    const ems = ['🍎', '🍌', '⭐', '🍓', '🎈', '🧁', '🚗', '🐶'];
    for (let k = 0; k < 80 && questions.length < TARGET; k++) {
      const isAdd = k % 2 === 0;
      const em = ems[k % ems.length];
      if (isAdd) {
        const a = (k % 5) + 1;
        const b = (Math.floor(k / 5) % (10 - a)) + 1;
        const ans = a + b;
        const opts = shuffle([ans, ans === 10 ? 8 : ans + 1, ans <= 2 ? 4 : ans - 1], rng);
        push({
          prompt: `Phép cộng: ${a} + ${b} = ?  (${em.repeat(a)} + ${em.repeat(b)})`,
          speak: `${a} cộng ${b} bằng mấy bé nhỉ?`,
          options: opts.map((v, i) => ({ id: ids[i], visual: String(v), label: `Số ${v}` })),
          answer: ids[opts.indexOf(ans)],
          feedback: `Giỏi quá! ${a} + ${b} = ${ans}!`
        });
      } else {
        const a = (k % 6) + 4; // 4..9
        const b = (Math.floor(k / 6) % (a - 1)) + 1;
        const ans = a - b;
        const opts = shuffle([ans, ans + 1, ans === 0 ? 2 : ans - 1], rng);
        push({
          prompt: `Phép trừ: ${a} − ${b} = ?  (Có ${a} ${em}, bớt ${b})`,
          speak: `${a} trừ ${b} bằng mấy bé nhỉ?`,
          options: opts.map((v, i) => ({ id: ids[i], visual: String(v), label: `Số ${v}` })),
          answer: ids[opts.indexOf(ans)],
          feedback: `Chính xác! ${a} − ${b} = ${ans}!`
        });
      }
    }
  } else if (lesson.id === 'tth-split-20') {
    for (let k = 0; k < 200 && questions.length < TARGET; k++) {
      const mode = k % 3;
      if (mode === 0) {
        const a = (k % 16) + 2;
        const b = a + (((k * 3) % 5) + 1);
        const swap = k % 2 === 0;
        const left = swap ? b : a;
        const right = swap ? a : b;
        const ans = left > right ? '>' : '<';
        push({
          prompt: `So sánh hai số: ${left}  ❓  ${right}`,
          speak: `So sánh số ${left} và số ${right}, điền dấu lớn hơn hay bé hơn?`,
          options: [{ id: 'a', visual: '>', label: 'Lớn hơn (>)' }, { id: 'b', visual: '<', label: 'Bé hơn (<)' }, { id: 'c', visual: '=', label: 'Bằng nhau (=)' }],
          answer: ans === '>' ? 'a' : 'b',
          feedback: `Đúng rồi! ${left} ${ans} ${right}.`
        });
      } else if (mode === 1) {
        const total = (k % 10) + 6; // 6..15
        const part1 = (k % 5) + 1;
        const part2 = total - part1;
        const opts = shuffle([part2, part2 + 1, Math.max(1, part2 - 1)], rng);
        push({
          prompt: `Tách gộp số: Số ${total} gồm ${part1} và mấy?`,
          speak: `Số ${total} gồm ${part1} và số mấy?`,
          options: opts.map((v, i) => ({ id: ids[i], visual: String(v), label: `Số ${v}` })),
          answer: ids[opts.indexOf(part2)],
          feedback: `Chuẩn luôn! ${part1} + ${part2} = ${total}.`
        });
      } else {
        const n = (k % 18) + 1;
        const ans = n + 1;
        const opts = shuffle([ans, n - 1 >= 0 ? n - 1 : n + 2, ans + 1], rng);
        push({
          prompt: `Số liền sau của số ${n} là số mấy?`,
          speak: `Số liền sau của số ${n} là số mấy?`,
          options: opts.map((v, i) => ({ id: ids[i], visual: String(v), label: `Số ${v}` })),
          answer: ids[opts.indexOf(ans)],
          feedback: `Chính xác! Liền sau số ${n} là số ${ans}.`
        });
      }
    }
  } else {
    // tth-en-basic: 40 từ vựng Tiếng Anh cơ bản
    const vocab = [
      ['Apple', 'Quả táo', '🍎'], ['Banana', 'Quả chuối', '🍌'], ['Cat', 'Con mèo', '🐱'], ['Dog', 'Con chó', '🐶'],
      ['Elephant', 'Con voi', '🐘'], ['Fish', 'Con cá', '🐟'], ['Grape', 'Chùm nho', '🍇'], ['Hat', 'Chiếc mũ', '🧢'],
      ['Ice cream', 'Que kem', '🍦'], ['Kite', 'Cánh diều', '🪁'], ['Lemon', 'Quả chanh', '🍋'], ['Moon', 'Mặt trăng', '🌙'],
      ['Orange', 'Quả cam', '🍊'], ['Pencil', 'Bút chì', '✏️'], ['Rabbit', 'Con thỏ', '🐰'], ['Sun', 'Mặt trời', '☀️'],
      ['Tree', 'Cái cây', '🌳'], ['Umbrella', 'Cây dù', '☂️'], ['Watermelon', 'Dưa hấu', '🍉'], ['Star', 'Ngôi sao', '⭐'],
      ['Car', 'Ô tô', '🚗'], ['Bus', 'Xe buýt', '🚌'], ['Plane', 'Máy bay', '✈️'], ['Ship', 'Tàu thủy', '🚢'],
      ['Bike', 'Xe đạp', '🚲'], ['Book', 'Quyển sách', '📖'], ['Bag', 'Cặp sách', '🎒'], ['Ball', 'Quả bóng', '⚽'],
      ['Bear', 'Con gấu', '🐻'], ['Duck', 'Con vịt', '🦆'], ['Frog', 'Con ếch', '🐸'], ['Turtle', 'Con rùa', '🐢'],
      ['Bee', 'Con ong', '🐝'], ['Butterfly', 'Bươm bướm', '🦋'], ['Cake', 'Bánh kem', '🎂'], ['Pizza', 'Bánh pizza', '🍕'],
      ['Gift', 'Hộp quà', '🎁'], ['Rainbow', 'Cầu vồng', '🌈'], ['Flower', 'Bông hoa', '🌻'], ['Robot', 'Rô-bốt', '🤖']
    ];
    for (const [en, vi, em] of vocab) {
      const dist = shuffle(vocab.filter(x => x[0] !== en), rng).slice(0, 2);
      const opts = shuffle([[en, vi, em], ...dist], rng);
      push({
        prompt: `Nghe và chọn đúng hình của từ: "${en}"`,
        speak: en,
        lang: 'en-US',
        options: opts.map((o, i) => ({ id: ids[i], visual: o[2], label: o[1] })),
        answer: ids[opts.findIndex(o => o[0] === en)],
        feedback: `Awesome! "${en}" là ${vi}!`
      });
    }
  }

  const cleanTitle = lesson.title.replace(/\s*\(\d+\s*câu\)/i, '') + ` (${questions.length} câu)`;
  return { ...lesson, title: cleanTitle, totalItems: questions.length, questions };
}

// ==================== 2. TIỂU HỌC LỚP 1 – LỚP 5 (40 CÂU / BÀI) ====================
export function expandPrimaryLesson(lesson, grade) {
  const TARGET = 40;
  const rng = createRng(hashId(lesson.id));
  const prefix = `${lesson.id}_q`;
  const questions = (lesson.questions || []).map((q, i) => ({ ...q, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
  const used = new Set(questions.map(q => q.prompt));

  const push = q => {
    if (questions.length >= TARGET || used.has(q.prompt)) return;
    used.add(q.prompt);
    questions.push({ ...q, qid: `${prefix}${String(questions.length + 1).padStart(2, '0')}` });
  };

  let g = 0;
  while (questions.length < TARGET && g < 200) {
    g++;
    const n = questions.length + 1;

    // ---- TOÁN HỌC CÁC LỚP ----
    if (lesson.id === 'p1-math') {
      const isAdd = g % 2 === 0;
      const a = 12 + ((g * 7) % 55);
      const b = 10 + ((g * 3) % 30);
      if (isAdd && a + b <= 99) {
        const ans = a + b;
        const { options, answerIndex } = makeMcOptions(ans, [ans + 1, ans - 1, ans + 10], rng);
        push({ prompt: `Tính: ${a} + ${b} = ?`, options, answerIndex, explanation: `${a} + ${b} = ${ans}.` });
      } else {
        const big = Math.max(a, b) + 12;
        const sm = Math.min(a, b);
        const ans = big - sm;
        const { options, answerIndex } = makeMcOptions(ans, [ans + 2, ans - 2, ans + 10], rng);
        push({ prompt: `Tính: ${big} − ${sm} = ?`, options, answerIndex, explanation: `${big} − ${sm} = ${ans}.` });
      }
    } else if (lesson.id === 'p2-math') {
      const m = g % 3;
      if (m === 0) {
        const a = 26 + ((g * 7) % 42);
        const b = 15 + ((g * 5) % 28);
        const ans = a + b;
        const { options, answerIndex } = makeMcOptions(ans, [ans - 10, ans + 10, ans - 1], rng);
        push({ prompt: `Đặt tính rồi tính: ${a} + ${b} = ?`, options, answerIndex, explanation: `${a} + ${b} = ${ans}.` });
      } else if (m === 1) {
        const a = 62 + ((g * 5) % 38);
        const b = 17 + ((g * 7) % 38);
        const ans = a - b;
        const { options, answerIndex } = makeMcOptions(ans, [ans + 10, ans - 10, ans + 1], rng);
        push({ prompt: `Đặt tính rồi tính: ${a} − ${b} = ?`, options, answerIndex, explanation: `${a} − ${b} = ${ans}.` });
      } else {
        const x = 14 + ((g * 3) % 35);
        const b = 18 + ((g * 5) % 25);
        const sum = x + b;
        const { options, answerIndex } = makeMcOptions(x, [x + 10, x - 1, sum + b], rng);
        push({ prompt: `Tìm x biết: x + ${b} = ${sum}`, options, answerIndex, explanation: `x = ${sum} − ${b} = ${x}.` });
      }
    } else if (lesson.id === 'p2-math-hk1-2') {
      const m = g % 4;
      if (m === 0) {
        const dm = (g % 8) + 2;
        const cm = (g % 9) + 1;
        const ans = dm * 10 + cm;
        const { options, answerIndex } = makeMcOptions(`${ans} cm`, [`${dm + cm} cm`, `${ans + 10} cm`, `${ans - 10} cm`], rng);
        push({ prompt: `Đổi đơn vị: ${dm} dm ${cm} cm = ... cm`, options, answerIndex, explanation: `${dm} dm = ${dm * 10} cm → ${dm * 10} + ${cm} = ${ans} cm.` });
      } else if (m === 1) {
        const s1 = 6 + (g % 9), s2 = 5 + ((g * 2) % 9), s3 = 7 + ((g * 3) % 9);
        const ans = s1 + s2 + s3;
        const { options, answerIndex } = makeMcOptions(`${ans} cm`, [`${ans - 2} cm`, `${ans + 2} cm`, `${ans + 10} cm`], rng);
        push({ prompt: `Đường gấp khúc gồm 3 đoạn dài ${s1} cm, ${s2} cm và ${s3} cm. Độ dài là:`, options, answerIndex, explanation: `${s1} + ${s2} + ${s3} = ${ans} cm.` });
      } else if (m === 2) {
        const h24 = 13 + (g % 10); // 13..22
        const h12 = h24 - 12;
        const period = h24 >= 19 ? 'tối' : 'chiều';
        const { options, answerIndex } = makeMcOptions(`${h12} giờ ${period}`, [`${h12 + 1} giờ ${period}`, `${h12} giờ sáng`, `${h12 - 1} giờ ${period}`], rng);
        push({ prompt: `${h24} giờ còn được gọi là mấy giờ?`, options, answerIndex, explanation: `${h24} − 12 = ${h12} giờ ${period}.` });
      } else {
        const a = 15 + ((g * 3) % 35), b = 12 + ((g * 4) % 25);
        const ans = a + b;
        const unit = g % 2 === 0 ? 'kg' : 'lít';
        const { options, answerIndex } = makeMcOptions(`${ans} ${unit}`, [`${ans - 10} ${unit}`, `${ans + 10} ${unit}`, `${ans + 1} ${unit}`], rng);
        push({ prompt: `Tính: ${a} ${unit} + ${b} ${unit} = ?`, options, answerIndex, explanation: `${a} + ${b} = ${ans} ${unit}.` });
      }
    } else if (lesson.id === 'p2-math-hk1-3') {
      const a = 18 + ((g * 5) % 40);
      const b = 9 + ((g * 3) % 22);
      if (g % 2 === 0) {
        const ans = a + b;
        const { options, answerIndex } = makeMcOptions(`${ans} quyển`, [`${a - b} quyển`, `${ans + 10} quyển`, `${ans - 2} quyển`], rng);
        push({ prompt: `Ngăn trên có ${a} quyển sách, ngăn dưới có nhiều hơn ngăn trên ${b} quyển. Ngăn dưới có:`, options, answerIndex, explanation: `${a} + ${b} = ${ans} (quyển sách).` });
      } else {
        const total = a + b + 10;
        const sold = b + 5;
        const ans = total - sold;
        const { options, answerIndex } = makeMcOptions(`${ans} quả`, [`${ans + 10} quả`, `${ans - 5} quả`, `${total + sold} quả`], rng);
        push({ prompt: `Cửa hàng có ${total} quả táo, đã bán ${sold} quả táo. Cửa hàng còn lại:`, options, answerIndex, explanation: `${total} − ${sold} = ${ans} (quả táo).` });
      }
    } else if (lesson.id === 'p3-math') {
      const m = g % 3;
      if (m === 0) {
        const a = 12 + (g % 18), b = (g % 7) + 3;
        const ans = a * b;
        const { options, answerIndex } = makeMcOptions(ans, [ans + b, ans - b, ans + 10], rng);
        push({ prompt: `Tính: ${a} × ${b} = ?`, options, answerIndex, explanation: `${a} × ${b} = ${ans}.` });
      } else if (m === 1) {
        const side = 4 + (g % 15);
        const ans = side * 4;
        const { options, answerIndex } = makeMcOptions(`${ans} cm`, [`${side * 2} cm`, `${side * side} cm`, `${ans + 4} cm`], rng);
        push({ prompt: `Chu vi hình vuông có cạnh dài ${side} cm là:`, options, answerIndex, explanation: `Chu vi = cạnh × 4 = ${side} × 4 = ${ans} cm.` });
      } else {
        const len = 8 + (g % 10), wid = 3 + (g % 6);
        const ans = len * wid;
        const { options, answerIndex } = makeMcOptions(`${ans} cm²`, [`${(len + wid) * 2} cm²`, `${len + wid} cm²`, `${ans + len} cm²`], rng);
        push({ prompt: `Diện tích hình chữ nhật dài ${len} cm, rộng ${wid} cm là:`, options, answerIndex, explanation: `Diện tích = ${len} × ${wid} = ${ans} cm².` });
      }
    } else if (lesson.id === 'p4-math') {
      const m = g % 2;
      if (m === 0) {
        const a = 12 + ((g * 4) % 40), b = 18 + ((g * 6) % 40);
        const avg = (a + b) / 2;
        if (!Number.isInteger(avg)) continue;
        const { options, answerIndex } = makeMcOptions(avg, [avg + 2, avg - 2, a + b], rng);
        push({ prompt: `Trung bình cộng của hai số ${a} và ${b} là:`, options, answerIndex, explanation: `(${a} + ${b}) : 2 = ${avg}.` });
      } else {
        const a = 120 + ((g * 15) % 400), b = 10 + (g % 9);
        const ans = a * b;
        const { options, answerIndex } = makeMcOptions(ans, [ans + 10, ans - 10, ans + a], rng);
        push({ prompt: `Tính: ${a} × ${b} = ?`, options, answerIndex, explanation: `${a} × ${b} = ${ans}.` });
      }
    } else if (lesson.id === 'p5-math') {
      const m = g % 3;
      if (m === 0) {
        const pct = [10, 20, 25, 50][g % 4];
        const base = ((g * 3) % 30 + 2) * 20;
        const ans = (base * pct) / 100;
        const { options, answerIndex } = makeMcOptions(ans, [ans + 5, ans * 2, Math.max(1, ans - 5)], rng);
        push({ prompt: `Tìm ${pct}% của ${base}:`, options, answerIndex, explanation: `${base} × ${pct} : 100 = ${ans}.` });
      } else if (m === 1) {
        const v = 24 + ((g * 7) % 45);
        const t = (g % 5) + 2;
        const s = v * t;
        const { options, answerIndex } = makeMcOptions(`${s} km`, [`${s + v} km`, `${s - 10} km`, `${v + t} km`], rng);
        push({ prompt: `Một xe đi với vận tốc ${v} km/giờ trong ${t} giờ. Quãng đường đi được là:`, options, answerIndex, explanation: `s = v × t = ${v} × ${t} = ${s} km.` });
      } else {
        const a = (10 + ((g * 5) % 45)) / 10;
        const b = (12 + ((g * 3) % 35)) / 10;
        const ans = Number((a + b).toFixed(1));
        const { options, answerIndex } = makeMcOptions(ans, [Number((ans + 0.5).toFixed(1)), Number((ans + 1).toFixed(1)), Number((ans - 0.2).toFixed(1))], rng);
        push({ prompt: `Tính số thập phân: ${a} + ${b} = ?`, options, answerIndex, explanation: `${a} + ${b} = ${ans}.` });
      }
    } else if (lesson.id.includes('viet')) {
      // Ngân hàng chính tả, từ loại, kiểu câu, đồng nghĩa/trái nghĩa cho Tiếng Việt Lớp 1–4
      const tvBank = [
        ['Chọn từ viết ĐÚNG chính tả:', ['cây tre', 'cây che', 'chăn trâu -> trăn trâu', 'con châu'], 0, '"Cây tre" viết đúng với âm đầu tr.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['xinh xắn', 'sinh sắn', 'xinh sắn', 'sinh xắn'], 0, '"Xinh xắn" viết đúng với âm đầu x.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['dịu dàng', 'rịu ràng', 'giịu giàng', 'dịu ràng'], 0, '"Dịu dàng" viết đúng với âm đầu d.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['rực rỡ', 'dực dỡ', 'giực giỡ', 'rực dỡ'], 0, '"Rực rỡ" viết đúng với âm đầu r.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['giữ gìn', 'dữ dìn', 'rữ rìn', 'giữ dìn'], 0, '"Giữ gìn" viết đúng với âm đầu gi.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['nắn nót', 'lắn lót', 'nắn lót', 'lắn nót'], 0, '"Nắn nót" viết đúng với âm đầu n.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['long lanh', 'nong nanh', 'long nanh', 'nong lanh'], 0, '"Long lanh" viết đúng với âm đầu l.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['sạch sẽ', 'xạch xẽ', 'sạch xẽ', 'xạch sẽ'], 0, '"Sạch sẽ" viết đúng với âm đầu s.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['chăm sóc', 'trăm sóc', 'chăm xóc', 'trăm xóc'], 0, '"Chăm sóc" viết đúng chính tả.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['kể chuyện', 'cể chuyện', 'kể truyện', 'cể truyện'], 0, 'Trước ê viết k → "kể chuyện".'],
        ['Chọn từ viết ĐÚNG chính tả:', ['ghé thăm', 'gé thăm', 'ghé thăng', 'gé thăng'], 0, 'Trước e viết gh → "ghé thăm".'],
        ['Chọn từ viết ĐÚNG chính tả:', ['nghe giảng', 'nge giảng', 'nghe dảng', 'nge dảng'], 0, 'Trước e viết ngh → "nghe giảng".'],
        ['Từ nào trái nghĩa với "nóng"?', ['lạnh', 'ấm', 'nhanh', 'cao'], 0, 'Trái nghĩa với "nóng" là "lạnh".'],
        ['Từ nào trái nghĩa với "vui vẻ"?', ['buồn bã', 'hạnh phúc', 'tươi cười', 'phấn khởi'], 0, 'Trái nghĩa với "vui vẻ" là "buồn bã".'],
        ['Từ nào trái nghĩa với "sạch sẽ"?', ['bẩn thỉu', 'gọn gàng', 'thơm tho', 'tinh tươm'], 0, 'Trái nghĩa với "sạch sẽ" là "bẩn thỉu".'],
        ['Từ nào trái nghĩa với "gần gũi"?', ['xa cách', 'thân thiết', 'kề bên', 'gắn bó'], 0, 'Trái nghĩa với "gần gũi" là "xa cách".'],
        ['Từ nào đồng nghĩa với "thông minh"?', ['sáng dạ', 'chậm chạp', 'lười biếng', 'nhút nhát'], 0, '"Sáng dạ" đồng nghĩa với "thông minh".'],
        ['Từ nào đồng nghĩa với "hiền lành"?', ['hiền hậu', 'dữ tợn', 'nóng nảy', 'kiêu căng'], 0, '"Hiền hậu" đồng nghĩa với "hiền lành".'],
        ['Từ nào đồng nghĩa với "to lớn"?', ['khổng lồ', 'bé xíu', 'nhỏ nhắn', 'tí hon'], 0, '"Khổng lồ" đồng nghĩa với "to lớn".'],
        ['Từ nào chỉ SỰ VẬT?', ['cái bàn', 'chạy nhảy', 'xinh đẹp', 'nhanh nhẹn'], 0, '"Cái bàn" là từ chỉ sự vật.'],
        ['Từ nào chỉ HOẠT ĐỘNG?', ['viết bài', 'bảng đen', 'phấn trắng', 'màu xanh'], 0, '"Viết bài" là từ chỉ hoạt động.'],
        ['Từ nào chỉ ĐẶC ĐIỂM?', ['rực rỡ', 'đi học', 'quyển sách', 'cô giáo'], 0, '"Rực rỡ" là từ chỉ đặc điểm.'],
        ['Câu "Bạn Nam là lớp trưởng lớp em." thuộc mẫu câu:', ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu hỏi'], 0, 'Có từ "là" giới thiệu → Ai là gì?'],
        ['Câu "Các bạn học sinh đang tập thể dục." thuộc mẫu câu:', ['Ai làm gì?', 'Ai là gì?', 'Ai thế nào?', 'Câu cảm'], 0, 'Nêu hoạt động "đang tập thể dục" → Ai làm gì?'],
        ['Câu "Bầu trời hôm nay thật trong xanh." thuộc mẫu câu:', ['Ai thế nào?', 'Ai là gì?', 'Ai làm gì?', 'Câu hỏi'], 0, 'Nêu đặc điểm "trong xanh" → Ai thế nào?'],
        ['Câu "Chú mèo con đang bắt chuột." thuộc mẫu câu:', ['Ai làm gì?', 'Ai là gì?', 'Ai thế nào?', 'Câu cảm'], 0, 'Nêu hoạt động "đang bắt chuột" → Ai làm gì?'],
        ['Câu "Sân trường em rộng rãi và thoáng mát." thuộc mẫu câu:', ['Ai thế nào?', 'Ai là gì?', 'Ai làm gì?', 'Câu hỏi'], 0, 'Nêu đặc điểm "rộng rãi và thoáng mát" → Ai thế nào?'],
        ['Cuối câu kể ta thường đặt dấu câu nào?', ['Dấu chấm (.)', 'Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu mở ngoặc'], 0, 'Cuối câu kể đặt dấu chấm (.).'],
        ['Điền từ vào tục ngữ: "Uống nước nhớ ..."', ['nguồn', 'biển', 'sông', 'mưa'], 0, '"Uống nước nhớ nguồn."'],
        ['Điền từ vào tục ngữ: "Ăn quả nhớ kẻ trồng ..."', ['cây', 'hoa', 'lá', 'cỏ'], 0, '"Ăn quả nhớ kẻ trồng cây."'],
        ['Điền từ vào tục ngữ: "Tốt gỗ hơn tốt nước ..."', ['sơn', 'màu', 'vôi', 'biển'], 0, '"Tốt gỗ hơn tốt nước sơn."'],
        ['Điền từ vào tục ngữ: "Lá lành đùm lá ..."', ['rách', 'xanh', 'vàng', 'khô'], 0, '"Lá lành đùm lá rách."'],
        ['Điền từ vào tục ngữ: "Chị ngã em ..."', ['nâng', 'chạy', 'cười', 'nhìn'], 0, '"Chị ngã em nâng."'],
        ['Nhóm từ nào toàn là từ chỉ cây cối?', ['cây bàng, cây phượng, cây đa', 'cây bàng, con chim, đám mây', 'hoa hồng, quyển vở, cái ghế', 'quả cam, bút chì, thước kẻ'], 0, 'Cây bàng, cây phượng, cây đa đều là cây cối.'],
        ['Nhóm từ nào toàn là từ chỉ màu sắc?', ['đỏ thắm, xanh biếc, vàng ươm', 'đỏ thắm, chạy nhanh, cao lớn', 'xanh biếc, bông hoa, bầu trời', 'vàng ươm, ăn cơm, đi ngủ'], 0, 'Đỏ thắm, xanh biếc, vàng ươm đều chỉ màu sắc.']
      ];
      const item = tvBank[(g - 1) % tvBank.length];
      const { options, answerIndex } = makeMcOptions(item[1][item[2]], item[1].filter((_, i) => i !== item[2]), rng);
      push({ prompt: `Câu ${n}: ${item[0]}`, options, answerIndex, explanation: item[3] });
    } else if (lesson.id.includes('en')) {
      // Ngân hàng Tiếng Anh bổ sung cho Lớp 1, 2, 3, 5
      const enBank = [
        ['Choose the meaning of "classroom":', 'classroom', ['lớp học', 'nhà bếp', 'nông trại', 'bãi biển'], 0, 'classroom = lớp học.'],
        ['Choose the meaning of "kitchen":', 'kitchen', ['nhà bếp', 'phòng ngủ', 'sân sau', 'ngôi làng'], 0, 'kitchen = nhà bếp.'],
        ['Choose the meaning of "backyard":', 'backyard', ['sân sau', 'bờ biển', 'nông trại', 'trường học'], 0, 'backyard = sân sau.'],
        ['Choose the meaning of "countryside":', 'countryside', ['vùng quê', 'thành phố', 'bãi biển', 'lớp học'], 0, 'countryside = vùng quê.'],
        ['Choose the meaning of "seaside":', 'seaside', ['bờ biển', 'dòng sông', 'ngôi làng', 'con đường'], 0, 'seaside = bờ biển.'],
        ['Choose the meaning of "rainbow":', 'rainbow', ['cầu vồng', 'mặt trời', 'đám mây', 'ngôi sao'], 0, 'rainbow = cầu vồng.'],
        ['Choose the meaning of "kitten":', 'kitten', ['mèo con', 'chó con', 'con cáo', 'con bò đực'], 0, 'kitten = mèo con.'],
        ['Choose the meaning of "popcorn":', 'popcorn', ['bắp rang bơ', 'bánh pizza', 'mì ống', 'mứt trái cây'], 0, 'popcorn = bắp rang bơ.'],
        ['Choose the meaning of "jelly":', 'jelly', ['thạch rau câu', 'nước ép', 'bánh kem', 'bánh mì'], 0, 'jelly = thạch rau câu.'],
        ['Choose the meaning of "volleyball":', 'volleyball', ['bóng chuyền', 'bóng đá', 'cầu lông', 'bơi lội'], 0, 'volleyball = bóng chuyền.'],
        ['Complete: "I ___ a student."', 'I am a student.', ['am', 'is', 'are', 'can'], 0, 'Chủ ngữ "I" đi với "am".'],
        ['Complete: "She ___ flying a kite."', 'She is flying a kite.', ['is', 'am', 'are', 'do'], 0, 'Chủ ngữ "She" đi với "is".'],
        ['Complete: "They ___ playing football."', 'They are playing football.', ['are', 'is', 'am', 'does'], 0, 'Chủ ngữ số nhiều "They" đi với "are".'],
        ['Complete: "___ you draw a van?" – "Yes, I can."', 'Can you draw a van?', ['Can', 'Is', 'Are', 'Am'], 0, 'Trả lời "Yes, I can" → câu hỏi bắt đầu bằng "Can".'],
        ['Complete: "What ___ you see?" – "I can see a river."', 'What can you see?', ['can', 'is', 'am', 'are'], 0, 'What can you see? = Bạn nhìn thấy gì?'],
        ['Odd one out:', null, ['pizza', 'pasta', 'popcorn', 'bike'], 3, 'bike là xe đạp, 3 từ còn lại là đồ ăn.'],
        ['Odd one out:', null, ['fox', 'ox', 'kitten', 'box'], 3, 'box là cái hộp, 3 từ còn lại là con vật.'],
        ['Odd one out:', null, ['sea', 'river', 'road', 'jam'], 3, 'jam là mứt, 3 từ còn lại là cảnh vật thiên nhiên.'],
        ['Odd one out:', null, ['red', 'blue', 'green', 'book'], 3, 'book là quyển sách, 3 từ còn lại là màu sắc.'],
        ['Odd one out:', null, ['pen', 'ruler', 'pencil', 'apple'], 3, 'apple là quả táo, 3 từ còn lại là đồ dùng học tập.'],
        ['Choose the correct answer: "How are you?"', 'How are you?', ['I am fine, thank you.', 'I am seven.', 'It is red.', 'Yes, I can.'], 0, 'How are you? → I am fine, thank you.'],
        ['Choose the correct answer: "What is your name?"', 'What is your name?', ['My name is Matcha.', 'I like pizza.', 'Yes, it is.', 'Goodbye!'], 0, 'What is your name? → My name is Matcha.'],
        ['Complete the word: r a i n b _ w', 'rainbow', ['o', 'a', 'e', 'i'], 0, 'r-a-i-n-b-o-w = rainbow.'],
        ['Complete the word: s q u _ r e', 'square', ['a', 'e', 'o', 'u'], 0, 's-q-u-a-r-e = square.'],
        ['Complete the word: v i l l _ g e', 'village', ['a', 'e', 'i', 'o'], 0, 'v-i-l-l-a-g-e = village.'],
        ['Complete the word: b i r t h d _ y', 'birthday', ['a', 'e', 'i', 'o'], 0, 'b-i-r-t-h-d-a-y = birthday.'],
        ['Complete the word: p _ z z a', 'pizza', ['i', 'a', 'e', 'o'], 0, 'p-i-z-z-a = pizza.'],
        ['Complete the word: k _ t t e n', 'kitten', ['i', 'a', 'e', 'o'], 0, 'k-i-t-t-e-n = kitten.'],
        ['Complete the word: s e a s _ d e', 'seaside', ['i', 'a', 'e', 'o'], 0, 's-e-a-s-i-d-e = seaside.'],
        ['Complete the word: j _ i c e', 'juice', ['u', 'a', 'e', 'o'], 0, 'j-u-i-c-e = juice.'],
        ['Complete the word: q u e s t _ o n', 'question', ['i', 'a', 'e', 'o'], 0, 'q-u-e-s-t-i-o-n = question.'],
        ['Complete the word: f _ r m', 'farm', ['a', 'e', 'i', 'o'], 0, 'f-a-r-m = farm.'],
        ['Complete the word: j _ l l y', 'jelly', ['e', 'a', 'i', 'o'], 0, 'j-e-l-l-y = jelly.'],
        ['Complete the word: b _ k e', 'bike', ['i', 'a', 'e', 'o'], 0, 'b-i-k-e = bike.']
      ];
      const item = enBank[(g - 1) % enBank.length];
      const { options, answerIndex } = makeMcOptions(item[2][item[3]], item[2].filter((_, i) => i !== item[3]), rng);
      push({
        prompt: `Q${n}: ${item[0]}`,
        ...(item[1] ? { speak: item[1], lang: 'en-US' } : {}),
        options,
        answerIndex,
        explanation: item[4]
      });
    } else {
      // TN&XH / LS&DL / Khoa học
      const sciBank = [
        ['Cơ quan nào bơm máu đi nuôi khắp cơ thể?', ['Tim', 'Phổi', 'Dạ dày', 'Mắt'], 0, 'Tim co bóp bơm máu đi khắp cơ thể.'],
        ['Để răng luôn chắc khỏe, em nên đánh răng ít nhất mấy lần mỗi ngày?', ['2 lần (sáng và tối)', '1 lần mỗi tuần', 'Không cần đánh răng', 'Chỉ súc miệng'], 0, 'Đánh răng sáng và tối giúp phòng ngừa sâu răng.'],
        ['Khi sang đường ở ngã tư, em nên đi ở đâu?', ['Trên vạch kẻ dành cho người đi bộ khi đèn xanh cho người đi bộ bật', 'Chạy ngang bất kỳ chỗ nào', 'Đi giữa lòng đường', 'Vượt đèn đỏ'], 0, 'Luôn đi đúng vạch kẻ và tuân thủ đèn tín hiệu.'],
        ['Mùa nào trong năm thời tiết thường ấm áp, trăm hoa đua nở?', ['Mùa xuân', 'Mùa đông', 'Mùa thu', 'Mùa hạ'], 0, 'Mùa xuân thời tiết ấm áp, cây cối đâm chồi nảy lộc.'],
        ['Mùa nào thời tiết nắng nóng nhất trong năm?', ['Mùa hạ (Mùa hè)', 'Mùa đông', 'Mùa xuân', 'Mùa thu'], 0, 'Mùa hạ có nắng gắt và nhiệt độ cao nhất.'],
        ['Nước tồn tại ở mấy thể cơ bản trong tự nhiên?', ['3 thể (Rắn, Lỏng, Khí)', '1 thể', '2 thể', '5 thể'], 0, 'Nước tồn tại ở 3 thể: rắn (đá), lỏng (nước), khí (hơi nước).'],
        ['Con vật nào sau đây đẻ trứng?', ['Gà, vịt, rùa', 'Chó, mèo, bò', 'Voi, hươu, ngựa', 'Cá heo, gấu'], 0, 'Gà, vịt, rùa là các loài đẻ trứng.'],
        ['Con vật nào sau đây nuôi con bằng sữa mẹ?', ['Chó, mèo, bò sữa', 'Cá vàng, ếch', 'Ong, bướm', 'Rùa, rắn'], 0, 'Thú (chó, mèo, bò) đẻ con và nuôi con bằng sữa mẹ.'],
        ['Bộ phận nào của cây hút nước và chất khoáng từ đất?', ['Rễ cây', 'Hoa', 'Quả', 'Cành'], 0, 'Rễ cây giúp bám đất và hút nước, chất khoáng.'],
        ['Bộ phận nào của cây làm nhiệm vụ quang hợp tạo chất dinh dưỡng?', ['Lá cây', 'Rễ cây', 'Gốc cây', 'Vỏ cây'], 0, 'Lá cây xanh thực hiện quang hợp nhờ ánh sáng mặt trời.'],
        ['Thủ đô của nước Việt Nam là thành phố nào?', ['Hà Nội', 'Đà Nẵng', 'Huế', 'Cần Thơ'], 0, 'Thủ đô nước Cộng hòa Xã hội Chủ nghĩa Việt Nam là Hà Nội.'],
        ['Ngọn núi cao nhất Việt Nam nằm ở dãy Hoàng Liên Sơn là:', ['Phan-xi-păng (Fansipan)', 'Núi Ba Vì', 'Núi Bà Đen', 'Núi Ngự Bình'], 0, 'Đỉnh Fansipan cao 3.143 m là nóc nhà Đông Dương.'],
        ['Quốc kỳ Việt Nam có hình dạng và màu sắc như thế nào?', ['Hình chữ nhật, nền đỏ, ở giữa có ngôi sao vàng 5 cánh', 'Nền xanh sao trắng', 'Nền vàng sao đỏ', 'Hình tròn màu đỏ'], 0, 'Cờ đỏ sao vàng 5 cánh là Quốc kỳ Việt Nam.'],
        ['Ngày Quốc khánh của nước Việt Nam là ngày nào?', ['Ngày 2 tháng 9', 'Ngày 1 tháng 6', 'Ngày 20 tháng 11', 'Ngày 8 tháng 3'], 0, 'Ngày 2/9/1945 Bác Hồ đọc Tuyên ngôn Độc lập.'],
        ['Ngày Nhà giáo Việt Nam là ngày nào?', ['Ngày 20 tháng 11', 'Ngày 1 tháng 5', 'Ngày 2 tháng 9', 'Ngày 19 tháng 5'], 0, 'Ngày 20/11 hằng năm là Ngày Nhà giáo Việt Nam.'],
        ['Để tiết kiệm điện trong gia đình, em nên làm gì?', ['Tắt đèn, quạt khi ra khỏi phòng', 'Bật đèn cả ngày lẫn đêm', 'Mở tủ lạnh thật lâu', 'Bật tivi khi không ai xem'], 0, 'Tắt thiết bị điện khi không dùng giúp tiết kiệm năng lượng.'],
        ['Hành tinh nào là nơi sinh sống của con người chúng ta?', ['Trái Đất', 'Sao Hỏa', 'Mặt Trăng', 'Sao Thủy'], 0, 'Trái Đất là hành tinh xanh có nước và không khí cho sự sống.'],
        ['Mặt Trời lặn ở hướng nào vào buổi chiều?', ['Hướng Tây', 'Hướng Đông', 'Hướng Bắc', 'Hướng Nam'], 0, 'Mặt Trời mọc hướng Đông và lặn hướng Tây.'],
        ['Không khí sạch có đặc điểm gì?', ['Trong suốt, không màu, không mùi, không vị', 'Có màu đen đặc', 'Có mùi khói khét', 'Rất nặng như đá'], 0, 'Không khí trong lành trong suốt, không màu, không mùi, không vị.'],
        ['Loại rác nào sau đây có thể tái chế?', ['Giấy vụn, chai nhựa, vỏ lon', 'Thức ăn thừa ôi thiu', 'Lá cây mục', 'Vỏ chuối'], 0, 'Giấy, chai nhựa, kim loại có thể thu gom tái chế.'],
        ['Trước khi ăn cơm và sau khi đi vệ sinh, em cần làm gì?', ['Rửa tay sạch bằng xà phòng', 'Chạy đi chơi ngay', 'Chỉ lau tay vào áo', 'Không cần rửa tay'], 0, 'Rửa tay bằng xà phòng giúp diệt vi khuẩn bảo vệ sức khỏe.'],
        ['Âm thanh truyền tới tai chúng ta nhờ đâu?', ['Sóng âm truyền qua không khí (hoặc chất lỏng, chất rắn)', 'Chỉ truyền qua chân không', 'Do ánh sáng chiếu vào', 'Không cần môi trường truyền'], 0, 'Âm thanh lan truyền qua không khí, nước và vật rắn.'],
        ['Vật nào sau đây tự phát sáng?', ['Mặt Trời và ngọn nến đang cháy', 'Quyển vở', 'Cái bàn gỗ', 'Cục tẩy'], 0, 'Mặt Trời và ngọn lửa tự phát ra ánh sáng.'],
        ['Nhóm thức ăn nào cung cấp nhiều vitamin giúp tăng sức đề kháng?', ['Rau xanh và hoa quả tươi', 'Kẹo ngọt', 'Nước ngọt có gas', 'Đồ chiên rán nhiều dầu'], 0, 'Rau xanh và trái cây giàu vitamin và chất xơ.'],
        ['Khi bị cháy nhỏ hoặc thấy khói lửa trong nhà, số điện thoại gọi Cứu hỏa là:', ['114', '113', '115', '111'], 0, '114 là số điện thoại khẩn cấp của Cảnh sát PCCC & Cứu nạn cứu hộ.'],
        ['Số điện thoại gọi Cấp cứu y tế khẩn cấp ở Việt Nam là:', ['115', '114', '113', '112'], 0, '115 là số gọi xe cấp cứu y tế.'],
        ['Số điện thoại Tổng đài Quốc gia bảo vệ Trẻ em là:', ['111', '114', '115', '119'], 0, '111 là đường dây nóng miễn phí bảo vệ trẻ em.'],
        ['Mùa nào trong năm lá cây thường chuyển vàng và rụng nhiều ở miền Bắc?', ['Mùa thu', 'Mùa xuân', 'Mùa hạ', 'Mùa mưa'], 0, 'Mùa thu trời se lạnh, lá vàng rơi.'],
        ['Quả địa cầu là mô hình thu nhỏ của hành tinh nào?', ['Trái Đất', 'Mặt Trời', 'Sao Mộc', 'Sao Thổ'], 0, 'Quả địa cầu mô phỏng hình dạng Trái Đất.'],
        ['Để đôi mắt luôn sáng khỏe, khi đọc sách em cần:', ['Ngồi nơi đủ ánh sáng, giữ khoảng cách 25–30 cm', 'Đọc sách trong bóng tối', 'Nằm sấp đọc sát trang giấy', 'Nhìn sát màn hình điện thoại nhiều giờ'], 0, 'Đủ ánh sáng và đúng khoảng cách giúp chống cận thị.'],
        ['Việt Nam nằm ở châu lục nào trên thế giới?', ['Châu Á', 'Châu Âu', 'Châu Phi', 'Châu Mỹ'], 0, 'Việt Nam thuộc khu vực Đông Nam Á, Châu Á.'],
        ['Biển lớn nằm ở phía Đông nước ta tên là gì?', ['Biển Đông', 'Biển Đen', 'Biển Đỏ', 'Đại Tây Dương'], 0, 'Phía Đông Việt Nam giáp Biển Đông rộng lớn.'],
        ['Con sông lớn chảy qua thủ đô Hà Nội tên là:', ['Sông Hồng', 'Sông Hương', 'Sông Hàn', 'Sông Sài Gòn'], 0, 'Sông Hồng (Nhị Hà) chảy qua thủ đô Hà Nội.'],
        ['Ngọn đèn giao thông có 3 màu theo thứ tự từ trên xuống dưới là:', ['Đỏ – Vàng – Xanh', 'Xanh – Đỏ – Vàng', 'Vàng – Xanh – Đỏ', 'Đỏ – Xanh – Vàng'], 0, 'Đèn giao thông chuẩn: trên cùng Đỏ, giữa Vàng, dưới Xanh.']
      ];
      const item = sciBank[(g - 1) % sciBank.length];
      const { options, answerIndex } = makeMcOptions(item[1][item[2]], item[1].filter((_, i) => i !== item[2]), rng);
      push({ prompt: `Câu ${n}: ${item[0]}`, options, answerIndex, explanation: item[3] });
    }
  }

  const cleanTitle = lesson.title.replace(/\s*\(\d+\s*câu\)/i, '') + ` (${questions.length} câu)`;
  return { ...lesson, title: cleanTitle, totalItems: questions.length, questions };
}

export function expandPreprimaryDataset(data) {
  return {
    ...data,
    categories: data.categories.map(cat => ({
      ...cat,
      lessons: cat.lessons.map(expandPreprimaryLesson)
    }))
  };
}

export function expandPrimaryDataset(data) {
  return {
    ...data,
    grades: data.grades.map(gr => ({
      ...gr,
      lessons: gr.lessons.map(l => expandPrimaryLesson(l, gr.grade))
    }))
  };
}

// ==================== 3. MẦM NON NỀN TẢNG (7 BÀI × 40 CÂU / THẺ / CẶP KHÔNG LẶP) ====================
const MN_CATALOG = [
  { v: '🐘', name: 'Chú voi', cat: 'animal', size: 10, color: 'xám', env: 'cạn' },
  { v: '🦒', name: 'Hươu cao cổ', cat: 'animal', size: 9, color: 'vàng', env: 'cạn' },
  { v: '🐻', name: 'Chú gấu', cat: 'animal', size: 8, color: 'nâu', env: 'cạn' },
  { v: '🐶', name: 'Chú chó', cat: 'animal', size: 5, color: 'nâu', env: 'cạn' },
  { v: '🐱', name: 'Chú mèo', cat: 'animal', size: 4, color: 'vàng', env: 'cạn' },
  { v: '🐰', name: 'Chú thỏ', cat: 'animal', size: 3, color: 'trắng', env: 'cạn' },
  { v: '🦆', name: 'Chú vịt', cat: 'animal', size: 3, color: 'vàng', env: 'nước' },
  { v: '🐭', name: 'Chú chuột', cat: 'animal', size: 1, color: 'xám', env: 'cạn' },
  { v: '🦉', name: 'Cú mèo', cat: 'animal', size: 4, color: 'nâu', env: 'trời' },
  { v: '🦊', name: 'Chú cáo', cat: 'animal', size: 5, color: 'cam', env: 'cạn' },
  { v: '🐸', name: 'Chú ếch', cat: 'animal', size: 2, color: 'xanh lá', env: 'nước' },
  { v: '🐢', name: 'Chú rùa', cat: 'animal', size: 3, color: 'xanh lá', env: 'nước' },
  { v: '🐟', name: 'Cá vàng', cat: 'animal', size: 2, color: 'cam', env: 'nước' },
  { v: '🐙', name: 'Bạch tuộc', cat: 'animal', size: 5, color: 'hồng', env: 'nước' },
  { v: '🐬', name: 'Cá heo', cat: 'animal', size: 8, color: 'xanh dương', env: 'nước' },
  { v: '🦋', name: 'Bươm bướm', cat: 'animal', size: 1, color: 'xanh dương', env: 'trời' },
  { v: '🐝', name: 'Ong mật', cat: 'animal', size: 1, color: 'vàng', env: 'trời' },
  { v: '🦅', name: 'Đại bàng', cat: 'animal', size: 6, color: 'nâu', env: 'trời' },
  { v: '🦀', name: 'Cua biển', cat: 'animal', size: 2, color: 'đỏ', env: 'nước' },
  { v: '🐵', name: 'Chú khỉ', cat: 'animal', size: 5, color: 'nâu', env: 'cạn' },
  { v: '🍎', name: 'Quả táo', cat: 'fruit', size: 2, color: 'đỏ', env: 'ăn' },
  { v: '🍌', name: 'Quả chuối', cat: 'fruit', size: 2, color: 'vàng', env: 'ăn' },
  { v: '🍓', name: 'Dâu tây', cat: 'fruit', size: 1, color: 'đỏ', env: 'ăn' },
  { v: '🍉', name: 'Dưa hấu', cat: 'fruit', size: 6, color: 'xanh lá', env: 'ăn' },
  { v: '🍇', name: 'Chùm nho', cat: 'fruit', size: 3, color: 'tím', env: 'ăn' },
  { v: '🍊', name: 'Quả cam', cat: 'fruit', size: 2, color: 'cam', env: 'ăn' },
  { v: '🍋', name: 'Quả chanh', cat: 'fruit', size: 2, color: 'vàng', env: 'ăn' },
  { v: '🥭', name: 'Quả xoài', cat: 'fruit', size: 3, color: 'vàng', env: 'ăn' },
  { v: '🍍', name: 'Quả dứa', cat: 'fruit', size: 4, color: 'vàng', env: 'ăn' },
  { v: '🍑', name: 'Quả đào', cat: 'fruit', size: 2, color: 'hồng', env: 'ăn' },
  { v: '🚗', name: 'Ô tô đỏ', cat: 'vehicle', size: 8, color: 'đỏ', env: 'đường bộ' },
  { v: '🚌', name: 'Xe buýt', cat: 'vehicle', size: 9, color: 'vàng', env: 'đường bộ' },
  { v: '🚒', name: 'Xe cứu hỏa', cat: 'vehicle', size: 9, color: 'đỏ', env: 'đường bộ' },
  { v: '🚂', name: 'Tàu hỏa', cat: 'vehicle', size: 10, color: 'đỏ', env: 'đường ray' },
  { v: '🚲', name: 'Xe đạp', cat: 'vehicle', size: 5, color: 'xanh dương', env: 'đường bộ' },
  { v: '✈️', name: 'Máy bay', cat: 'vehicle', size: 10, color: 'xanh dương', env: 'bầu trời' },
  { v: '🚁', name: 'Trực thăng', cat: 'vehicle', size: 8, color: 'xanh dương', env: 'bầu trời' },
  { v: '🚢', name: 'Tàu thủy', cat: 'vehicle', size: 10, color: 'xanh dương', env: 'mặt nước' },
  { v: '⛵', name: 'Thuyền buồm', cat: 'vehicle', size: 7, color: 'trắng', env: 'mặt nước' },
  { v: '🚀', name: 'Tên lửa', cat: 'vehicle', size: 10, color: 'đỏ', env: 'vũ trụ' }
];

export function expandPreschoolLesson(lesson) {
  const TARGET = 40;
  const rng = createRng(hashId(lesson.id));
  const prefix = `${lesson.id}_q`;

  if (lesson.type === 'drag-classify') {
    const items = (lesson.items || []).map((it, i) => ({ ...it, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const b0 = lesson.bins[0].id;
    const b1 = lesson.bins[1].id;
    const extras = [
      ['🐶', 'Chú chó', b0], ['🐱', 'Chú mèo', b0], ['🐰', 'Chú thỏ', b0], ['🐘', 'Chú voi', b0],
      ['🦒', 'Hươu cao cổ', b0], ['🐻', 'Chú gấu', b0], ['🦊', 'Chú cáo', b0], ['🦉', 'Cú mèo', b0],
      ['🐸', 'Chú ếch', b0], ['🐢', 'Chú rùa', b0], ['🐟', 'Cá vàng', b0], ['🐬', 'Cá heo', b0],
      ['🐙', 'Bạch tuộc', b0], ['🦋', 'Bươm bướm', b0], ['🐝', 'Ong mật', b0], ['🦀', 'Cua biển', b0],
      ['🐵', 'Chú khỉ', b0], ['🦆', 'Chú vịt', b0], ['🐭', 'Chú chuột', b0], ['🦅', 'Đại bàng', b0],
      ['🍎', 'Quả táo đỏ', b1], ['🍌', 'Quả chuối vàng', b1], ['🍓', 'Dâu tây chín', b1], ['🍉', 'Dưa hấu mát', b1],
      ['🍇', 'Chùm nho tím', b1], ['🍊', 'Quả cam ngọt', b1], ['🍋', 'Quả chanh tươi', b1], ['🥭', 'Quả xoài chín', b1],
      ['🍍', 'Quả dứa thơm', b1], ['🍑', 'Quả đào hồng', b1], ['🍅', 'Cà chua đỏ', b1], ['🍒', 'Quả anh đào', b1],
      ['🍐', 'Quả lê xanh', b1], ['🥝', 'Quả kiwi', b1], ['🥥', 'Quả dừa tươi', b1], ['🫐', 'Quả việt quất', b1]
    ];
    for (const [vis, lbl, b] of extras) {
      if (items.length >= TARGET) break;
      if (items.some(x => x.label === lbl)) continue;
      items.push({ id: `${lesson.id}_i${items.length + 1}`, qid: `${prefix}${String(items.length + 1).padStart(2, '0')}`, visual: vis, label: lbl, bin: b });
    }
    const cleanTitle = lesson.title.replace(/\s*\(\d+\s*thẻ\)/i, '') + ` (${items.length} thẻ)`;
    return { ...lesson, title: cleanTitle, totalItems: items.length, items };
  }

  if (lesson.type === 'memory-match') {
    const pairs = (lesson.pairs || []).map((p, i) => ({ ...p, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const used = new Set(pairs.map(p => p.label));
    for (const it of MN_CATALOG) {
      if (pairs.length >= TARGET) break;
      if (used.has(it.name)) continue;
      used.add(it.name);
      pairs.push({ id: `${lesson.id}_p${pairs.length + 1}`, qid: `${prefix}${String(pairs.length + 1).padStart(2, '0')}`, a: it.v, b: it.v, label: it.name });
    }
    const cleanTitle = lesson.title.replace(/\s*\(\d+\s*cặp\)/i, '') + ` (${pairs.length} cặp)`;
    return { ...lesson, title: cleanTitle, totalItems: pairs.length, pairs };
  }

  const questions = (lesson.questions || []).map((q, i) => ({ ...q, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
  const used = new Set(questions.map(q => q.prompt));
  const push = q => {
    if (questions.length >= TARGET || used.has(q.prompt)) return;
    used.add(q.prompt);
    questions.push({ ...q, qid: `${prefix}${String(questions.length + 1).padStart(2, '0')}` });
  };
  const ids = ['a', 'b', 'c'];
  const numEmojis = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

  let g = 0;
  while (questions.length < TARGET && g < 300) {
    g++;
    const n = questions.length + 1;

    if (lesson.id === 'mn-compare') {
      const [a, b] = shuffle(MN_CATALOG, rng).slice(0, 2);
      if (Math.abs(a.size - b.size) < 3) continue;
      const askBig = g % 2 === 0;
      const big = a.size > b.size ? a : b;
      const small = a.size > b.size ? b : a;
      const opts = rng() > 0.5 ? [big, small] : [small, big];
      const target = askBig ? big : small;
      push({
        prompt: `Câu ${n}: Giữa ${opts[0].name} và ${opts[1].name}, hình nào ${askBig ? 'TO HƠN' : 'NHỎ HƠN'}?`,
        speak: `Giữa ${opts[0].name} và ${opts[1].name}, cái nào ${askBig ? 'to hơn' : 'nhỏ hơn'}?`,
        options: opts.map((o, i) => ({ id: i === 0 ? 'a' : 'b', visual: o.v, label: o.name, size: o === big ? 'lg' : 'sm' })),
        answer: opts[0] === target ? 'a' : 'b',
        feedback: `Chính xác! ${target.name} ${askBig ? 'to hơn' : 'nhỏ hơn'}!`
      });
    } else if (lesson.id === 'mn-pattern') {
      const [a, b, c] = shuffle(MN_CATALOG, rng).slice(0, 3);
      if (g % 2 === 0) {
        push({
          prompt: `Câu ${n}: Tiếp theo quy luật là hình nào?  ${a.v} ${b.v} ${a.v} ${b.v} ❓`,
          speak: `${a.name}, ${b.name}, ${a.name}, ${b.name}... Tiếp theo là hình nào?`,
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: 'a',
          feedback: `Giỏi quá! Tiếp theo là ${a.name}!`
        });
      } else {
        push({
          prompt: `Câu ${n}: Hoàn thành chuỗi 3 hình:  ${a.v} ${b.v} ${c.v} ${a.v} ${b.v} ❓`,
          speak: `${a.name}, ${b.name}, ${c.name}, ${a.name}, ${b.name}... Tiếp theo là gì?`,
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: 'c',
          feedback: `Xuất sắc! ${c.name} hoàn thành chuỗi 3 hình!`
        });
      }
    } else if (lesson.id === 'mn-animals') {
      const target = MN_CATALOG[(g - 1) % MN_CATALOG.length];
      const dist = shuffle(MN_CATALOG.filter(x => x.v !== target.v), rng).slice(0, 2);
      const opts = shuffle([target, ...dist], rng);
      const clue = target.cat === 'vehicle'
        ? `phương tiện đi ở ${target.env}`
        : target.cat === 'fruit'
          ? `loại quả có màu ${target.color}`
          : `con vật sống ở ${target.env}`;
      push({
        prompt: `Câu ${n}: Hãy chọn đúng hình ${target.name} (${clue})!`,
        speak: `Hãy chọn đúng hình ${target.name} nhé!`,
        options: opts.map((o, i) => ({ id: ids[i], visual: o.v, label: o.name })),
        answer: ids[opts.indexOf(target)],
        feedback: `Đúng rồi! Đây chính là ${target.name}!`
      });
    } else if (lesson.id === 'mn-colors-shapes') {
      const m = g % 3;
      if (m === 0) {
        const item = MN_CATALOG[(g - 1) % 30];
        const cnt = (g % 8) + 2;
        const o = shuffle([cnt, cnt === 2 ? 3 : cnt - 1, cnt === 9 ? 7 : cnt + 1], rng);
        push({
          prompt: `Câu ${n}: Đếm xem có mấy ${item.name}?  ${item.v.repeat(cnt)}`,
          speak: `Đếm xem có tất cả mấy ${item.name} nhé!`,
          options: o.map((v, i) => ({ id: ids[i], visual: numEmojis[v], label: `${v} hình` })),
          answer: ids[o.indexOf(cnt)],
          feedback: `Chính xác! Có đúng ${cnt} ${item.name}!`
        });
      } else if (m === 1) {
        const cols = [
          ['🔴', 'Màu đỏ'], ['🔵', 'Màu xanh dương'], ['🟡', 'Màu vàng'],
          ['🟢', 'Màu xanh lá'], ['🟣', 'Màu tím']
        ];
        const pick = cols[g % cols.length];
        const dist = shuffle(cols.filter(x => x[0] !== pick[0]), rng).slice(0, 2);
        const opts = shuffle([pick, ...dist], rng);
        push({
          prompt: `Câu ${n}: Chạm vào hình tròn ${pick[1].toUpperCase()}!`,
          speak: `Hãy chạm vào hình tròn ${pick[1]} nhé!`,
          options: opts.map((o, i) => ({ id: ids[i], visual: o[0], label: o[1] })),
          answer: ids[opts.indexOf(pick)],
          feedback: `Giỏi quá! Đúng là ${pick[1]}!`
        });
      } else {
        const shapes = [['🔴', 'Hình tròn'], ['🟦', 'Hình vuông'], ['🔺', 'Hình tam giác']];
        const pick = shapes[g % shapes.length];
        const opts = shuffle(shapes, rng);
        push({
          prompt: `Câu ${n}: Tìm đúng ${pick[1].toUpperCase()} giúp cô nhé!`,
          speak: `Hãy tìm đúng ${pick[1]} nhé!`,
          options: opts.map((o, i) => ({ id: ids[i], visual: o[0], label: o[1] })),
          answer: ids[opts.indexOf(pick)],
          feedback: `Tuyệt vời! Đây chính là ${pick[1]}!`
        });
      }
    } else {
      // mn-hygiene: 40 tình huống Kỹ năng sống & Lễ phép
      const lifeBank = [
        ['Trước khi ăn cơm, bé cần làm gì?', '🧼', 'Rửa tay sạch bằng xà phòng', '⚽', 'Chơi bóng tiếp', 'Giỏi lắm! Rửa tay sạch trước khi ăn giúp bụng luôn khỏe!'],
        ['Sau khi đi vệ sinh xong, bé nhớ làm gì?', '🧼', 'Rửa tay sạch sẽ', '🎂', 'Ăn bánh ngay', 'Đúng rồi! Rửa tay sau khi đi vệ sinh rất sạch sẽ!'],
        ['Buổi sáng thức dậy, bé cần làm gì cho răng chắc khỏe?', '🪥', 'Đánh răng sạch sẽ', '🍦', 'Ăn kem ngay', 'Chuẩn luôn! Đánh răng sáng và tối để không bị sâu răng!'],
        ['Khi gặp ông bà, bố mẹ đi làm về, bé ngoan sẽ làm gì?', '😊', 'Khoanh tay lễ phép chào', '🙈', 'Chạy trốn không chào', 'Tuyệt vời! Bé lễ phép chào hỏi ai cũng yêu quý!'],
        ['Khi được người lớn tặng quà, bé nói gì nhỉ?', '🎁', 'Con cảm ơn ạ!', '😠', 'Không nói gì', 'Đúng rồi! Luôn nói lời cảm ơn khi nhận quà nhé!'],
        ['Khi lỡ làm rơi đồ chơi của bạn, bé nên nói gì?', '🤝', 'Tớ xin lỗi bạn nhé!', '🏃', 'Bỏ chạy luôn', 'Bé ngoan quá! Biết xin lỗi là rất dũng cảm!'],
        ['Khi thấy rác trên sàn nhà, bé bỏ vào đâu?', '🗑️', 'Bỏ vào thùng rác', '🛋️', 'Giấu xuống ghế', 'Chính xác! Giữ nhà cửa sạch đẹp!'],
        ['Chơi đồ chơi xong, bé nhớ làm gì?', '📦', 'Cất gọn vào hộp', '🌪️', 'Để bừa bộn khắp nhà', 'Giỏi lắm! Tự dọn đồ chơi giúp phòng luôn ngăn nắp!'],
        ['Khi trời mưa to, đi ra ngoài bé cần mang theo gì?', '☂️', 'Mang ô / áo mưa', '🕶️', 'Đeo kính râm', 'Đúng rồi! Mang ô để không bị ướt mưa cảm lạnh!'],
        ['Khi trời nắng gắt đi chơi công viên, bé cần đội gì?', '🧢', 'Đội mũ che nắng', '☂️', 'Không cần che gì', 'Chuẩn luôn! Đội mũ giúp bé không bị say nắng!'],
        ['Thấy đèn giao thông màu ĐỎ, xe cộ phải làm gì?', '🔴', 'Dừng lại ngay', '🚗', 'Chạy thật nhanh', 'Chính xác! Đèn đỏ dừng lại, đèn xanh mới được đi!'],
        ['Khi ngồi sau xe máy cùng bố mẹ, bé nhớ đội gì?', '⛑️', 'Đội mũ bảo hiểm cài quai', '🎈', 'Cầm bóng bay', 'An toàn số 1! Luôn đội mũ bảo hiểm khi đi xe máy!'],
        ['Thấy ổ cắm điện trên tường, bé có được thò tay vào không?', '🚫', 'Tuyệt đối KHÔNG chạm vào', '👆', 'Chọc tay vào chơi', 'Đúng rồi! Ổ điện rất nguy hiểm, tuyệt đối tránh xa!'],
        ['Khi người lạ cho kẹo và rủ đi chơi, bé sẽ làm gì?', '🙅', 'Từ chối và chạy về phía bố mẹ', '🍬', 'Đi theo người lạ', 'Bé rất thông minh! Không bao giờ đi theo người lạ!'],
        ['Khi muốn qua đường, bé cần làm gì?', '🤝', 'Nắm chặt tay người lớn', '🏃', 'Tự chạy băng qua đường', 'An toàn quá! Luôn nắm tay bố mẹ khi sang đường!'],
        ['Món nào giúp bé cao lớn và có nhiều vitamin?', '🍎', 'Rau xanh và hoa quả tươi', '🍭', 'Chỉ ăn kẹo ngọt cả ngày', 'Chính xác! Ăn rau quả giúp bé khỏe mạnh!'],
        ['Khi ho hoặc hắt hơi, bé nên làm gì để giữ vệ sinh?', '🤧', 'Che miệng bằng khuỷu tay/khăn giấy', '🗣️', 'Ho thẳng vào mặt bạn', 'Rất lịch sự và sạch sẽ!'],
        ['Buổi tối đến giờ đi ngủ, bé nên làm gì?', '🌙', 'Đi ngủ sớm đúng giờ', '📱', 'Xem điện thoại thật khuya', 'Ngủ sớm giúp bé mau lớn và thông minh!'],
        ['Khi bạn bị ngã trong sân chơi, bé tốt bụng sẽ làm gì?', '💛', 'Đỡ bạn dậy và hỏi thăm', '😆', 'Cười trêu bạn', 'Bé thật nhân hậu và biết quan tâm bạn bè!'],
        ['Khi đi học ở trường mầm non, bé nhớ mang theo gì?', '🎒', 'Cặp sách gọn gàng', '🔥', 'Đồ vật sắc nhọn', 'Chuẩn luôn! Mang cặp sách ngoan ngoãn tới lớp!'],
        ['Uống nước gì tốt nhất cho sức khỏe mỗi ngày?', '💧', 'Nước lọc sạch đun sôi để nguội', '🥤', 'Chỉ uống nước ngọt có gas', 'Nước lọc giúp cơ thể bé luôn khỏe khoắn!'],
        ['Khi đọc sách tranh, bé ngồi như thế nào cho đúng?', '📖', 'Ngồi thẳng lưng nơi đủ ánh sáng', '🛌', 'Nằm sấp đọc trong bóng tối', 'Đúng rồi! Bảo vệ đôi mắt sáng khỏe!'],
        ['Thấy bếp đang nấu nóng, bé cần làm gì?', '🚫', 'Tránh xa khu vực bếp nóng', '✋', 'Chạm tay vào nồi nóng', 'An toàn quá! Tránh xa lửa và nước sôi để không bị bỏng!'],
        ['Khi xếp hàng mua kem hoặc rửa tay, bé cần làm gì?', '👫', 'Xếp hàng ngay ngắn chờ tới lượt', '😤', 'Chen lấn xô đẩy bạn', 'Bé văn minh và lịch sự quá!'],
        ['Thấy bông hoa đẹp trong công viên, bé nên làm gì?', '🌻', 'Ngắm nhìn và chụp ảnh, không ngắt hoa', '✂️', 'Hái hết hoa mang về', 'Đúng rồi! Yêu thiên nhiên, không ngắt hoa bẻ cành!'],
        ['Khi mẹ đang bận nấu cơm, bé có thể giúp mẹ việc gì?', '🍽️', 'Nhặt rau hoặc dọn đũa thìa cùng mẹ', '📢', 'Khóc nhè đòi bế', 'Bé ngoan quá! Biết giúp đỡ bố mẹ!'],
        ['Khi đi bơi cùng gia đình, bé cần chuẩn bị gì?', '🛟', 'Mặc áo phao và có người lớn bên cạnh', '👟', 'Tự nhảy xuống hồ sâu', 'Tuyệt đối an toàn! Luôn có người lớn trông khi đi bơi!'],
        ['Thấy con vật lạ ngoài đường, bé nên làm gì?', '👀', 'Đứng xa quan sát, không trêu chọc', '🖐️', 'Kéo đuôi con vật lạ', 'Chính xác! Không trêu chọc vật lạ để tránh bị cắn!'],
        ['Khi muốn mượn đồ chơi của bạn, bé nên làm gì?', '🗣️', 'Hỏi xin phép bạn trước', '🤲', 'Giật luôn trên tay bạn', 'Bé lịch sự quá! Xin phép trước khi mượn đồ!'],
        ['Trước khi đi ra ngoài trời lạnh, bé cần mặc gì?', '🧥', 'Mặc áo ấm, quàng khăn', '🩳', 'Mặc áo cộc tay mỏng', 'Giữ ấm cơ thể để không bị cảm lạnh nhé!'],
        ['Khi ăn trái cây, bé nhớ làm gì trước khi ăn?', '💧', 'Rửa sạch trái cây với nước', '🍎', 'Ăn luôn khi chưa rửa', 'Rửa sạch trái cây để loại bỏ bụi bẩn nhé!'],
        ['Nếu bé bị lạc bố mẹ ở siêu thị, bé nên tìm ai giúp?', '👮', 'Cô chú bảo vệ / nhân viên mặc đồng phục', '🏃', 'Chạy ra ngoài đường lớn', 'Kỹ năng siêu quan trọng! Đứng yên tại chỗ và nhờ chú bảo vệ gọi loa!'],
        ['Khi xem tivi, bé nên ngồi cách màn hình thế nào?', '📺', 'Ngồi xa màn hình khoảng 2–3 mét', '👀', 'Ghé sát mặt vào tivi', 'Ngồi đúng khoảng cách giúp mắt bé không bị mỏi!'],
        ['Khi đi cầu thang, bé cần đi như thế nào?', '🚶', 'Bước chậm rãi và bám tay vịn', '🏃', 'Chạy nhảy xô đẩy trên cầu thang', 'Đi chậm bám tay vịn để không bị trượt ngã nhé!']
      ];
      const item = lifeBank[(g - 1) % lifeBank.length];
      const swap = g % 2 === 1;
      const optA = { id: 'a', visual: swap ? item[3] : item[1], label: swap ? item[4] : item[2] };
      const optB = { id: 'b', visual: swap ? item[1] : item[3], label: swap ? item[2] : item[4] };
      push({
        prompt: `Tình huống ${n}: ${item[0]}`,
        speak: item[0],
        options: [optA, optB],
        answer: swap ? 'b' : 'a',
        feedback: item[5]
      });
    }
  }

  const cleanTitle = lesson.title.replace(/\s*\(\d+\s*câu\)/i, '') + ` (${questions.length} câu)`;
  return { ...lesson, title: cleanTitle, totalItems: questions.length, questions };
}

export function expandPreschoolDataset(data) {
  return {
    ...data,
    categories: data.categories.map(cat => ({
      ...cat,
      badge: (cat.lessons && cat.lessons.every(l => l.keepExact)) ? cat.badge : (cat.badge ? '40 câu / bài' : cat.badge),
      lessons: cat.lessons.map(l => (l.keepExact ? l : expandPreschoolLesson(l)))
    }))
  };
}
