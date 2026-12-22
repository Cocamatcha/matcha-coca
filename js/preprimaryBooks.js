// Chương trình Tiền tiểu học chuẩn 3 bộ sách GDPT 2018:
// 1. Cánh diều | 2. Kết nối tri thức với cuộc sống | 3. Chân trời sáng tạo
// Bao gồm: Bảng Đánh Vần 6 thanh điệu tương tác + Bảng Học Chữ Số 0–20 & Sơ đồ Tách-Gộp + 40 câu luyện tập

import { sound } from './audio.js';
import { renderClayVisual } from './clayIcons.js';

const BOOK_KEY = 'matcha_coca_tth_book_v1';

export const TEXTBOOKS = [
  {
    id: 'canh-dieu',
    name: 'Cánh diều',
    shortDesc: 'Thứ tự âm: a, c, o, ô, e, b, ơ, d, đ, i, l, h, u, ư, m, n... • Toán tách gộp trực quan',
    consonants: ['b', 'c', 'd', 'đ', 'l', 'h', 'm', 'n', 'g', 't', 'v', 'r', 's', 'x', 'k', 'ch', 'th', 'tr', 'nh', 'ph', 'kh', 'ng'],
    mathFocus: 'Đếm 0–10, so sánh nhiều hơn / ít hơn, tách gộp số và cộng trừ trong phạm vi 10 theo SGK Cánh Diều.'
  },
  {
    id: 'ket-noi',
    name: 'Kết nối tri thức với cuộc sống',
    shortDesc: 'Thứ tự âm: a, b, c, e, ê, o, ô, ơ, d, đ, i, k, h, l, m, n... • Toán gắn tình huống đời sống',
    consonants: ['b', 'c', 'd', 'đ', 'h', 'l', 'm', 'n', 't', 'v', 'g', 'k', 'r', 's', 'x', 'ch', 'kh', 'nh', 'ph', 'th', 'tr', 'ng'],
    mathFocus: 'Nhận biết số 0–10, hình phẳng – hình khối, tách gộp số và phép cộng trừ phạm vi 10 chuẩn KNTT.'
  },
  {
    id: 'chan-troi',
    name: 'Chân trời sáng tạo',
    shortDesc: 'Thứ tự âm: a, b, c, o, ô, v, e, ê, d, đ, i, k, l, h, ch, kh... • Sơ đồ tách-gộp số trực quan',
    consonants: ['b', 'c', 'v', 'd', 'đ', 'l', 'h', 'ch', 'kh', 'm', 'n', 'g', 'k', 's', 'x', 't', 'th', 'nh', 'r', 'tr', 'ph', 'ng'],
    mathFocus: 'Định hướng vị trí, đếm số 1–10, sơ đồ Tách – Gộp số (Gồm / Gộp) và tính nhẩm nhanh chuẩn CTST.'
  }
];

const CONSONANT_READ = {
  b: 'bờ', c: 'cờ', d: 'dờ', đ: 'đờ', g: 'gờ', h: 'hờ', k: 'ca', l: 'lờ',
  m: 'mờ', n: 'nờ', p: 'pờ', r: 'rờ', s: 'sờ', t: 'tờ', v: 'vờ', x: 'xờ',
  ch: 'chờ', kh: 'khờ', ng: 'ngờ', nh: 'nhờ', ph: 'phờ', th: 'thờ', tr: 'trờ'
};

// 9 nguyên âm đơn cơ bản và 6 thanh điệu chuẩn Tiếng Việt: [ngang, huyền, sắc, hỏi, ngã, nặng]
const VOWEL_TONES = {
  a: ['a', 'à', 'á', 'ả', 'ã', 'ạ'],
  o: ['o', 'ò', 'ó', 'ỏ', 'õ', 'ọ'],
  ô: ['ô', 'ồ', 'ố', 'ổ', 'ỗ', 'ộ'],
  ơ: ['ơ', 'ờ', 'ớ', 'ở', 'ỡ', 'ợ'],
  e: ['e', 'è', 'é', 'ẻ', 'ẽ', 'ẹ'],
  ê: ['ê', 'ề', 'ế', 'ể', 'ễ', 'ệ'],
  i: ['i', 'ì', 'í', 'ỉ', 'ĩ', 'ị'],
  u: ['u', 'ù', 'ú', 'ủ', 'ũ', 'ụ'],
  ư: ['ư', 'ừ', 'ứ', 'ử', 'ữ', 'ự']
};

const TONE_NAMES = ['thanh ngang', 'dấu huyền', 'dấu sắc', 'dấu hỏi', 'dấu ngã', 'dấu nặng'];
const TONE_LABELS = ['Ngang', 'Huyền (`)', 'Sắc (´)', 'Hỏi (̉)', 'Ngã (~)', 'Nặng (.)'];
const TONE_COLORS = ['#9D4EDD', '#6D28D9', '#2563EB', '#15803D', '#65A30D', '#C2410C'];

// Quy tắc chính tả ghép âm đầu với nguyên âm
function getValidVowelsFor(consonant) {
  if (consonant === 'k') return ['e', 'ê', 'i'];
  if (consonant === 'c' || consonant === 'g' || consonant === 'ng') {
    return ['a', 'o', 'ô', 'ơ', 'u', 'ư'];
  }
  return ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'];
}

export function getSelectedBookId() {
  try {
    const saved = localStorage.getItem(BOOK_KEY);
    if (TEXTBOOKS.some(b => b.id === saved)) return saved;
  } catch (e) {}
  return 'canh-dieu';
}

export function setSelectedBookId(id) {
  try {
    localStorage.setItem(BOOK_KEY, id);
  } catch (e) {}
}

// Sinh bài luyện Đánh vần 40 câu không lặp theo đúng bộ sách đang chọn
export function buildPhonics40Lesson(book) {
  const questions = [];
  const used = new Set();
  const cons = book.consonants;
  let step = 0;

  while (questions.length < 40 && step < 400) {
    const c = cons[step % cons.length];
    const vowels = getValidVowelsFor(c);
    const v = vowels[Math.floor(step / cons.length) % vowels.length];
    const toneIdx = (step * 3 + Math.floor(step / 5)) % 6;
    const targetWord = c + VOWEL_TONES[v][toneIdx];
    step++;
    if (used.has(targetWord)) continue;
    used.add(targetWord);

    // Tạo 2 đáp án nhiễu cùng âm đầu hoặc khác thanh điệu để bé phân biệt tinh tế
    const d1Tone = (toneIdx + 1) % 6;
    const d2Tone = (toneIdx + 3) % 6;
    const d1 = c + VOWEL_TONES[v][d1Tone];
    const d2 = c + VOWEL_TONES[v][d2Tone];

    const optsRaw = [
      { word: targetWord, isAns: true },
      { word: d1, isAns: false },
      { word: d2, isAns: false }
    ];
    // Deterministic shuffle
    const rot = questions.length % 3;
    const opts = [optsRaw[rot], optsRaw[(rot + 1) % 3], optsRaw[(rot + 2) % 3]];
    const ids = ['a', 'b', 'c'];
    const ansIdx = opts.findIndex(o => o.isAns);
    const spellGuide = toneIdx === 0
      ? `${CONSONANT_READ[c] || c} - ${v} - ${targetWord}`
      : `${CONSONANT_READ[c] || c} - ${v} - ${c + v} - ${TONE_NAMES[toneIdx]} - ${targetWord}`;

    questions.push({
      qid: `tth_phonics_${book.id}_q${String(questions.length + 1).padStart(2, '0')}`,
      prompt: `Câu ${questions.length + 1} (${book.name}): Nghe đánh vần và chọn đúng tiếng "${spellGuide}"`,
      speak: `Nghe và chọn đúng tiếng: ${targetWord}. Đánh vần là: ${spellGuide}`,
      options: opts.map((o, i) => ({ id: ids[i], visual: o.word, label: `Tiếng "${o.word}"` })),
      answer: ids[ansIdx],
      feedback: `Giỏi quá! ${spellGuide} đọc là "${targetWord}"!`
    });
  }

  return {
    id: `tth-phonics-${book.id}`,
    title: `Luyện Đánh Vần Chuẩn ${book.name} (40 câu)`,
    icon: '🔤',
    type: 'image-choice',
    stars: 3,
    questions
  };
}

// Sinh bài luyện Chữ số 0–20 & Tách gộp số 40 câu không lặp theo đúng bộ sách
export function buildNumber40Lesson(book) {
  const numWords = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];
  const visuals = ['🍎', '⭐', '🍓', '🍌', '🐶', '🐱', '🚗', '🎈', '🧁', '🌻'];
  const questions = [];
  const ids = ['a', 'b', 'c'];

  for (let i = 0; i < 40; i++) {
    const mode = i % 3;
    if (mode === 0) {
      // Đếm số lượng hình 1..10
      const n = (i % 10) + 1;
      const em = visuals[i % visuals.length];
      const w1 = n === 10 ? 8 : n + 1;
      const w2 = n === 1 ? 3 : n - 1;
      const arr = [n, w1, w2];
      const rot = i % 3;
      const opts = [arr[rot], arr[(rot + 1) % 3], arr[(rot + 2) % 3]];
      questions.push({
        qid: `tth_num_${book.id}_q${String(i + 1).padStart(2, '0')}`,
        prompt: `Câu ${i + 1} (${book.name}): Đếm xem có mấy hình?  ${em.repeat(n)}`,
        speak: `Đếm xem có tất cả mấy hình nhé!`,
        options: opts.map((val, k) => ({ id: ids[k], visual: String(val), label: `Số ${val} (${numWords[val]})` })),
        answer: ids[opts.indexOf(n)],
        feedback: `Chính xác! Có đúng ${n} hình (số ${numWords[n]})!`
      });
    } else if (mode === 1) {
      // Sơ đồ Tách – Gộp số (trọng tâm Cánh Diều / KNTT / CTST)
      const total = (i % 7) + 4; // 4..10
      const part1 = (i % (total - 1)) + 1;
      const part2 = total - part1;
      const w1 = part2 + 1;
      const w2 = part2 > 1 ? part2 - 1 : part2 + 2;
      const arr = [part2, w1, w2];
      const rot = i % 3;
      const opts = [arr[rot], arr[(rot + 1) % 3], arr[(rot + 2) % 3]];
      questions.push({
        qid: `tth_num_${book.id}_q${String(i + 1).padStart(2, '0')}`,
        prompt: `Câu ${i + 1} (Tách – Gộp ${book.name}): Số ${total} gồm ${part1} và mấy?`,
        speak: `Số ${total} tách thành ${part1} và số mấy?`,
        options: opts.map((val, k) => ({ id: ids[k], visual: String(val), label: `Số ${val}` })),
        answer: ids[opts.indexOf(part2)],
        feedback: `Chuẩn luôn! Gộp ${part1} và ${part2} được ${total}!`
      });
    } else {
      // Nhận diện mặt chữ số 0..20
      const n = (i % 21);
      const w1 = n === 20 ? 18 : n + 1;
      const w2 = n === 0 ? 2 : n - 1;
      const arr = [n, w1, w2];
      const rot = i % 3;
      const opts = [arr[rot], arr[(rot + 1) % 3], arr[(rot + 2) % 3]];
      questions.push({
        qid: `tth_num_${book.id}_q${String(i + 1).padStart(2, '0')}`,
        prompt: `Câu ${i + 1} (${book.name}): Chọn đúng chữ số "${numWords[n].toUpperCase()}"!`,
        speak: `Hãy chọn đúng số ${numWords[n]} nhé!`,
        options: opts.map((val, k) => ({ id: ids[k], visual: String(val), label: `Số ${val}` })),
        answer: ids[opts.indexOf(n)],
        feedback: `Đúng rồi! Đây chính là số ${n} (${numWords[n]})!`
      });
    }
  }

  return {
    id: `tth-numbers-${book.id}`,
    title: `Luyện Chữ Số & Tách Gộp ${book.name} (40 câu)`,
    icon: '🔢',
    type: 'image-choice',
    stars: 3,
    questions
  };
}

// Render khung chọn 3 bộ sách + Bảng Đánh Vần 6 thanh điệu + Bảng Học Chữ Số 0–20
export function mountPreprimaryBookHub(hostEl, { onOpenLesson }) {
  let activeBookId = getSelectedBookId();
  let activeTab = 'phonics'; // 'phonics' | 'numbers'
  let activeConsonant = 'b';
  let activeNumber = 5;
  let lastSpelled = null;

  function draw() {
    const book = TEXTBOOKS.find(b => b.id === activeBookId) || TEXTBOOKS[0];
    if (!book.consonants.includes(activeConsonant)) {
      activeConsonant = book.consonants[0];
    }
    const validVowels = getValidVowelsFor(activeConsonant);

    const numWords = ['Không', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười một', 'Mười hai', 'Mười ba', 'Mười bốn', 'Mười lăm', 'Mười sáu', 'Mười bảy', 'Mười tám', 'Mười chín', 'Hai mươi'];
    const splitPairs = [];
    for (let a = 1; a <= Math.floor(activeNumber / 2); a++) {
      splitPairs.push([a, activeNumber - a]);
    }

    hostEl.innerHTML = `
      <section class="category-block tth-books-hub">
        <div class="tth-book-selector-card">
          <h2 style="font-size:1.25rem; font-weight:900; margin-bottom:12px;">📚 Chọn chương trình học Tiền tiểu học (chuẩn 3 bộ sách)</h2>
          <div class="tth-book-pills">
            ${TEXTBOOKS.map(b => `
              <button class="tth-book-pill ${b.id === activeBookId ? 'active' : ''}" data-book="${b.id}">
                ${b.name}
              </button>
            `).join('')}
          </div>
          <p class="tth-book-desc">✨ <strong>${book.name}:</strong> ${book.shortDesc}</p>
        </div>

        <div class="tth-mode-switch">
          <button class="tth-mode-btn ${activeTab === 'phonics' ? 'active' : ''}" data-tab="phonics">
            🔤 Bảng Đánh Vần 6 Thanh Điệu (${book.name})
          </button>
          <button class="tth-mode-btn ${activeTab === 'numbers' ? 'active' : ''}" data-tab="numbers">
            🔢 Học Chữ Số 0–20 &amp; Tách Gộp Số
          </button>
        </div>

        ${activeTab === 'phonics' ? `
          <div class="phonics-stage">
            <div class="phonics-top-bar">
              <div>
                <h3 style="font-weight:900; font-size:1.1rem;">Chọn âm đầu theo thứ tự sách ${book.name}:</h3>
                <p style="font-size:0.86rem; color:#64748B; font-weight:700;">Chạm vào bất kỳ ô tiếng nào bên dưới để nghe đánh vần từng bước!</p>
              </div>
              <button class="btn-primary" id="btn-play-phonics-40">🎮 Luyện Đánh Vần (40 câu) →</button>
            </div>

            <div class="consonant-bar">
              ${book.consonants.map(c => `
                <button class="cons-btn ${c === activeConsonant ? 'active' : ''}" data-cons="${c}">${c}</button>
              `).join('')}
            </div>

            <div class="spell-readout" id="spell-readout">
              ${lastSpelled
                ? `🔊 <strong>${lastSpelled.word}</strong> &nbsp;=&nbsp; ${lastSpelled.guide}`
                : `👆 Chạm vào ô tiếng bất kỳ trong bảng <strong>${activeConsonant} / ${activeConsonant.toUpperCase()}</strong> để nghe đọc đánh vần!`}
            </div>

            <div class="phonics-board-scroll">
              <div class="phonics-board">
                <div class="phonics-lead-col">
                  <button class="phonics-big-circle" id="btn-say-cons" title="Nghe đọc âm đầu">
                    <span>${activeConsonant}</span>
                  </button>
                  <div class="phonics-upper-badge">${activeConsonant.toUpperCase()}</div>
                  <div style="font-size:0.8rem; color:#64748B; font-weight:800; margin-top:4px;">Đọc: "${CONSONANT_READ[activeConsonant] || activeConsonant}"</div>
                </div>

                <div class="phonics-matrix">
                  <div class="phonics-header-row">
                    <span>Âm</span>
                    <span>Ghép</span>
                    ${TONE_LABELS.map((lbl, idx) => `<span style="color:${TONE_COLORS[idx]}">${lbl}</span>`).join('')}
                  </div>
                  ${validVowels.map(v => {
                    const base = activeConsonant + v;
                    return `
                      <div class="phonics-row">
                        <button class="ph-vowel-btn" data-say-v="${v}">${v}</button>
                        <button class="ph-base-btn" data-say-syllable="${base}" data-v="${v}" data-t="0">${base}</button>
                        ${VOWEL_TONES[v].map((vTone, tIdx) => {
                          const syl = activeConsonant + vTone;
                          return `<button class="ph-tone-cell" style="--tone-bg:${TONE_COLORS[tIdx]}" data-say-syllable="${syl}" data-v="${v}" data-t="${tIdx}">${syl}</button>`;
                        }).join('')}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        ` : `
          <div class="numbers-stage">
            <div class="phonics-top-bar">
              <div>
                <h3 style="font-weight:900; font-size:1.1rem;">Bảng Học Chữ Số 0–20 &amp; Tách Gộp (${book.name})</h3>
                <p style="font-size:0.86rem; color:#64748B; font-weight:700;">${book.mathFocus}</p>
              </div>
              <button class="btn-primary" id="btn-play-num-40">🎮 Luyện Chữ Số &amp; Tách Gộp (40 câu) →</button>
            </div>

            <div class="num-selector-bar">
              ${Array.from({ length: 21 }, (_, n) => `
                <button class="num-pick-btn ${n === activeNumber ? 'active' : ''}" data-num="${n}">${n}</button>
              `).join('')}
            </div>

            <div class="num-detail-grid">
              <div class="num-hero-box">
                <div class="num-big-digit">${activeNumber}</div>
                <div class="num-big-word">Số ${numWords[activeNumber]}</div>
                <button class="btn-secondary" id="btn-say-num" style="margin-top:10px;">🔊 Nghe đọc số ${activeNumber}</button>
              </div>

              <div class="num-visual-box">
                <div style="font-weight:900; margin-bottom:8px; color:#0F172A;">Đếm hình trực quan (${activeNumber} hình):</div>
                <div class="num-dots-wrap">
                  ${activeNumber === 0
                    ? '<span style="color:#94A3B8; font-weight:800;">0 nghĩa là không có hình nào!</span>'
                    : Array.from({ length: activeNumber }, () => renderClayVisual('🍎', 'sm')).join('')}
                </div>
                ${splitPairs.length > 0 ? `
                  <div style="font-weight:900; margin:14px 0 8px; color:#0F172A;">Sơ đồ Tách – Gộp số ${activeNumber}:</div>
                  <div class="split-chips">
                    ${splitPairs.map(([a, b]) => `
                      <button class="split-chip-btn" data-say-split="${activeNumber} gồm ${a} và ${b}. Gộp ${a} và ${b} được ${activeNumber}.">
                        <strong>${activeNumber}</strong> = ${a} + ${b}
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        `}
      </section>
    `;

    // Events: Chọn 3 bộ sách
    hostEl.querySelectorAll('.tth-book-pill').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        activeBookId = btn.dataset.book;
        setSelectedBookId(activeBookId);
        lastSpelled = null;
        draw();
      };
    });

    // Events: Chuyển tab Đánh vần / Chữ số
    hostEl.querySelectorAll('.tth-mode-btn').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        activeTab = btn.dataset.tab;
        draw();
      };
    });

    // Events: Bảng Đánh Vần
    hostEl.querySelectorAll('.cons-btn').forEach(btn => {
      btn.onclick = () => {
        activeConsonant = btn.dataset.cons;
        lastSpelled = null;
        sound.speak(CONSONANT_READ[activeConsonant] || activeConsonant, 'vi-VN');
        draw();
      };
    });

    const sayConsBtn = hostEl.querySelector('#btn-say-cons');
    if (sayConsBtn) {
      sayConsBtn.onclick = () => sound.speak(`Chữ ${CONSONANT_READ[activeConsonant] || activeConsonant}`, 'vi-VN');
    }

    hostEl.querySelectorAll('.ph-vowel-btn').forEach(btn => {
      btn.onclick = () => sound.speak(btn.dataset.sayV, 'vi-VN');
    });

    hostEl.querySelectorAll('[data-say-syllable]').forEach(btn => {
      btn.onclick = () => {
        const syl = btn.dataset.saySyllable;
        const v = btn.dataset.v;
        const t = Number(btn.dataset.t);
        const cRead = CONSONANT_READ[activeConsonant] || activeConsonant;
        const base = activeConsonant + v;
        const guide = t === 0
          ? `${cRead} + ${v} → ${syl}`
          : `${cRead} + ${v} = ${base}, thêm ${TONE_NAMES[t]} → ${syl}`;
        lastSpelled = { word: syl, guide };
        const readout = hostEl.querySelector('#spell-readout');
        if (readout) readout.innerHTML = `🔊 <strong>${syl}</strong> &nbsp;=&nbsp; ${guide}`;
        const speakTxt = t === 0
          ? `${cRead}, ${v}, ${syl}`
          : `${cRead}, ${v}, ${base}, ${TONE_NAMES[t]}, ${syl}`;
        sound.speak(speakTxt, 'vi-VN', 0.92, { keepOriginalBe: true });
      };
    });

    const playPhonicsBtn = hostEl.querySelector('#btn-play-phonics-40');
    if (playPhonicsBtn) {
      playPhonicsBtn.onclick = () => {
        sound.playClick();
        if (onOpenLesson) onOpenLesson(buildPhonics40Lesson(book));
      };
    }

    // Events: Bảng Chữ Số
    hostEl.querySelectorAll('.num-pick-btn').forEach(btn => {
      btn.onclick = () => {
        activeNumber = Number(btn.dataset.num);
        sound.speak(`Số ${numWords[activeNumber]}`, 'vi-VN');
        draw();
      };
    });

    const sayNumBtn = hostEl.querySelector('#btn-say-num');
    if (sayNumBtn) {
      sayNumBtn.onclick = () => sound.speak(`Số ${numWords[activeNumber]}`, 'vi-VN');
    }

    hostEl.querySelectorAll('.split-chip-btn').forEach(btn => {
      btn.onclick = () => sound.speak(btn.dataset.saySplit, 'vi-VN');
    });

    const playNumBtn = hostEl.querySelector('#btn-play-num-40');
    if (playNumBtn) {
      playNumBtn.onclick = () => {
        sound.playClick();
        if (onOpenLesson) onOpenLesson(buildNumber40Lesson(book));
      };
    }
  }

  draw();
}
