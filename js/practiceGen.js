// Bộ sinh đề Luyện tập vô hạn (10 câu mới hoàn toàn mỗi lần bấm)
// Phù hợp từng độ tuổi: Mầm non, Tiền tiểu học, Tiểu học Lớp 1 -> Lớp 5

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeNumericOptions(correctVal, minVal = 0) {
  const set = new Set([correctVal]);
  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard++;
    const delta = randInt(-6, 6);
    if (delta === 0) continue;
    const cand = correctVal + delta;
    if (cand >= minVal) set.add(cand);
  }
  const arr = [...set].sort(() => Math.random() - 0.5);
  return {
    options: arr.map(String),
    answerIndex: arr.indexOf(correctVal)
  };
}

export function generatePreschoolPractice() {
  const icons = [
    { emoji: '🍎', name: 'quả táo' },
    { emoji: '⭐', name: 'ngôi sao' },
    { emoji: '🎈', name: 'quả bóng bay' },
    { emoji: '🍓', name: 'quả dâu tây' },
    { emoji: '🌸', name: 'bông hoa' },
    { emoji: '🐶', name: 'chú chó' },
    { emoji: '🦋', name: 'chú bướm' }
  ];
  const questions = [];

  for (let i = 0; i < 10; i++) {
    const pick = icons[randInt(0, icons.length - 1)];
    if (i % 2 === 0) {
      // Đếm số lượng 2..9
      const count = randInt(2, 9);
      const wrong1 = count === 2 ? 3 : count - 1;
      const wrong2 = count === 9 ? 7 : count + 1;
      const opts = [count, wrong1, wrong2].sort(() => Math.random() - 0.5);
      const ids = ['a', 'b', 'c'];
      const ansIdx = opts.indexOf(count);
      questions.push({
        prompt: `Đếm xem có mấy ${pick.name}?  ${pick.emoji.repeat(count)}`,
        speak: `Bé hãy đếm xem có tất cả mấy ${pick.name} nhé!`,
        options: opts.map((n, idx) => ({ id: ids[idx], visual: `${n}`, label: `${n} ${pick.name}` })),
        answer: ids[ansIdx],
        feedback: `Giỏi lắm! Đếm được đúng ${count} ${pick.name}!`
      });
    } else {
      // So sánh nhiều hơn
      const n1 = randInt(1, 5);
      let n2 = randInt(1, 6);
      if (n2 === n1) n2 = n1 + 2;
      const more = Math.max(n1, n2);
      questions.push({
        prompt: `Bên nào có NHIỀU ${pick.name} hơn?`,
        speak: `Bé hãy chọn bên có nhiều ${pick.name} hơn nhé!`,
        options: [
          { id: 'a', visual: pick.emoji.repeat(n1), label: `${n1} ${pick.name}` },
          { id: 'b', visual: pick.emoji.repeat(n2), label: `${n2} ${pick.name}` }
        ],
        answer: n1 > n2 ? 'a' : 'b',
        feedback: `Chính xác! ${more} ${pick.name} nhiều hơn!`
      });
    }
  }

  return {
    id: 'gen-preschool-' + Date.now(),
    title: '⚡ Luyện Tập Đếm & So Sánh Vô Hạn (10 câu mới)',
    icon: '⚡',
    type: 'image-choice',
    stars: 3,
    questions
  };
}

export function generatePrePrimaryPractice() {
  const questions = [];
  const ids = ['a', 'b', 'c'];

  for (let i = 0; i < 10; i++) {
    const mode = i % 3;
    if (mode === 0) {
      const a = randInt(1, 9);
      const b = randInt(1, 10 - a);
      const ans = a + b;
      const opts = [ans, ans + 1, Math.max(1, ans - 1)].sort(() => Math.random() - 0.5);
      questions.push({
        prompt: `Tính nhanh:  ${a} + ${b} = ?`,
        speak: `${a} cộng ${b} bằng mấy bé nhỉ?`,
        options: opts.map((v, idx) => ({ id: ids[idx], visual: String(v), label: `Bằng ${v}` })),
        answer: ids[opts.indexOf(ans)],
        feedback: `Đúng rồi! ${a} + ${b} = ${ans}.`
      });
    } else if (mode === 1) {
      const a = randInt(4, 10);
      const b = randInt(1, a - 1);
      const ans = a - b;
      const opts = [ans, ans + 1, ans + 2].sort(() => Math.random() - 0.5);
      questions.push({
        prompt: `Tính nhanh:  ${a} − ${b} = ?`,
        speak: `${a} trừ ${b} bằng mấy?`,
        options: opts.map((v, idx) => ({ id: ids[idx], visual: String(v), label: `Bằng ${v}` })),
        answer: ids[opts.indexOf(ans)],
        feedback: `Chuẩn luôn! ${a} − ${b} = ${ans}.`
      });
    } else {
      const a = randInt(2, 19);
      const b = randInt(2, 19);
      const sign = a > b ? '>' : a < b ? '<' : '=';
      questions.push({
        prompt: `So sánh hai số:  ${a}  ❓  ${b}`,
        speak: `Số ${a} lớn hơn, nhỏ hơn hay bằng số ${b}?`,
        options: [
          { id: 'a', visual: '>', label: 'Lớn hơn (>)' },
          { id: 'b', visual: '<', label: 'Nhỏ hơn (<)' },
          { id: 'c', visual: '=', label: 'Bằng nhau (=)' }
        ],
        answer: sign === '>' ? 'a' : sign === '<' ? 'b' : 'c',
        feedback: `Chính xác! ${a} ${sign} ${b}.`
      });
    }
  }

  return {
    id: 'gen-preprimary-' + Date.now(),
    title: '⚡ Luyện Toán Vào Lớp 1 Vô Hạn (10 câu mới)',
    icon: '⚡',
    type: 'image-choice',
    stars: 3,
    questions
  };
}

export function generatePrimaryMathPractice(grade) {
  const questions = [];

  for (let i = 0; i < 10; i++) {
    let prompt = '';
    let ans = 0;
    let explanation = '';

    if (grade === 1) {
      if (i % 2 === 0) {
        const a = randInt(5, 30);
        const b = randInt(2, 19);
        ans = a + b;
        prompt = `Tính: ${a} + ${b} = ?`;
        explanation = `${a} + ${b} = ${ans}.`;
      } else {
        const a = randInt(15, 45);
        const b = randInt(3, 14);
        ans = a - b;
        prompt = `Tính: ${a} − ${b} = ?`;
        explanation = `${a} − ${b} = ${ans}.`;
      }
    } else if (grade === 2) {
      if (i % 3 === 0) {
        const a = randInt(2, 5);
        const b = randInt(2, 9);
        ans = a * b;
        prompt = `Tính nhanh (Bảng nhân ${a}): ${a} × ${b} = ?`;
        explanation = `${a} × ${b} = ${ans}.`;
      } else if (i % 3 === 1) {
        const a = randInt(25, 65);
        const b = randInt(15, 34);
        ans = a + b;
        prompt = `Tính cộng có nhớ: ${a} + ${b} = ?`;
        explanation = `${a} + ${b} = ${ans}.`;
      } else {
        const a = randInt(50, 95);
        const b = randInt(16, 45);
        ans = a - b;
        prompt = `Tính trừ có nhớ: ${a} − ${b} = ?`;
        explanation = `${a} − ${b} = ${ans}.`;
      }
    } else if (grade === 3) {
      if (i % 3 === 0) {
        const a = randInt(6, 9);
        const b = randInt(3, 9);
        ans = a * b;
        prompt = `Tính: ${a} × ${b} = ?`;
        explanation = `${a} × ${b} = ${ans}.`;
      } else if (i % 3 === 1) {
        const a = randInt(10, 40);
        const b = randInt(2, 7);
        const c = randInt(3, 8);
        ans = a + b * c;
        prompt = `Tính giá trị biểu thức: ${a} + ${b} × ${c} = ?`;
        explanation = `Nhân trước, cộng sau: ${b} × ${c} = ${b * c}; sau đó ${a} + ${b * c} = ${ans}.`;
      } else {
        const side = randInt(4, 15);
        ans = side * 4;
        prompt = `Chu vi hình vuông có cạnh dài ${side} cm là bao nhiêu cm?`;
        explanation = `Chu vi hình vuông = cạnh × 4 = ${side} × 4 = ${ans} cm.`;
      }
    } else if (grade === 4) {
      if (i % 2 === 0) {
        const avg = randInt(12, 35);
        const d = randInt(2, 8);
        const n1 = avg - d;
        const n2 = avg;
        const n3 = avg + d;
        ans = avg;
        prompt = `Tìm trung bình cộng của 3 số: ${n1}, ${n2} và ${n3}.`;
        explanation = `(${n1} + ${n2} + ${n3}) : 3 = ${n1 + n2 + n3} : 3 = ${ans}.`;
      } else {
        const a = randInt(12, 35);
        const b = randInt(3, 9);
        ans = a * b;
        prompt = `Tính: ${a} × ${b} = ?`;
        explanation = `${a} × ${b} = ${ans}.`;
      }
    } else {
      // Lớp 5
      if (i % 2 === 0) {
        const pct = [10, 20, 25, 50][randInt(0, 3)];
        const base = randInt(2, 12) * 20;
        ans = (base * pct) / 100;
        prompt = `Tìm ${pct}% của ${base}:`;
        explanation = `${base} × ${pct} : 100 = ${ans}.`;
      } else {
        const v = randInt(3, 8) * 10;
        const t = randInt(2, 5);
        ans = v * t;
        prompt = `Một xe đi với vận tốc ${v} km/giờ trong ${t} giờ. Quãng đường đi được là bao nhiêu km?`;
        explanation = `Quãng đường S = v × t = ${v} × ${t} = ${ans} km.`;
      }
    }

    const { options, answerIndex } = makeNumericOptions(ans, 0);
    questions.push({ prompt, options, answerIndex, explanation });
  }

  return {
    id: `gen-p${grade}-` + Date.now(),
    title: `⚡ Luyện Toán Lớp ${grade} Vô Hạn (10 câu mới)`,
    subject: `Toán Lớp ${grade} • Đề tự sinh`,
    icon: '⚡',
    type: 'quiz',
    stars: 3,
    questions
  };
}
