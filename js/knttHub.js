// Module Học tập Lớp 1 & Lớp 2 theo bộ Kết Nối Tri Thức Với Cuộc Sống (GDPT 2018 - Hà Nội)
// Đọc dữ liệu từ ./data/kntt_grade1_grade2.json, hỗ trợ câu hỏi MCQ & Fill, đồng bộ sao/bài đã xong theo hồ sơ bé

import { sound } from './audio.js';
import {
  loadState,
  recordLessonCompletion,
  getMasteredIds,
  markQuestionMastered,
  recordWrongAttempt,
  resetLessonMastery
} from './storage.js';
import { renderClayVisual } from './clayIcons.js';
import { setScratchpadVisible } from './scratchpad.js';

let knttCache = null;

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
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function shuffle(arr, rng) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
  return c;
}

// Mở rộng mỗi bài KNTT Lớp 1 & Lớp 2 lên đúng 40 câu KHÔNG TRÙNG LẶP (giữ nguyên toàn bộ câu gốc ở đầu)
function expandKnttLessonTo40(lesson) {
  const TARGET = 40;
  const rng = createRng(hashStr(lesson.id));
  const qs = (lesson.questions || []).map((q, i) => ({
    ...q,
    qid: q.qid || `${lesson.id}_q${String(i + 1).padStart(2, '0')}`
  }));
  const used = new Set(qs.map(q => q.prompt));
  const push = q => {
    if (qs.length >= TARGET || used.has(q.prompt)) return;
    used.add(q.prompt);
    qs.push({ ...q, qid: `${lesson.id}_q${String(qs.length + 1).padStart(2, '0')}` });
  };

  let k = 0;
  while (qs.length < TARGET && k < 250) {
    k++;
    const n = qs.length + 1;

    if (lesson.subject === 'Toan' && lesson.grade === 1) {
      if (k % 3 === 0) {
        const a = (k % 5) + 1, b = (Math.floor(k / 3) % (10 - a)) + 1, ans = a + b;
        push({ type: 'fill', prompt: `Câu ${n}: Điền số thích hợp: ${a} + ${b} = _`, answer: String(ans), explanation: `${a} thêm ${b} bằng ${ans}.` });
      } else if (k % 3 === 1) {
        const a = (k % 6) + 4, b = (Math.floor(k / 3) % (a - 1)) + 1, ans = a - b;
        const opts = shuffle([String(ans), String(ans + 1), String(Math.max(0, ans - 1))], rng);
        push({ type: 'mcq', prompt: `Câu ${n}: Tính nhẩm ${a} − ${b} = ?`, options: opts, answer: String(ans), explanation: `${a} bớt ${b} còn ${ans}.` });
      } else {
        const x = (k % 9) + 1, y = x + ((k % 3) + 1);
        const swap = k % 2 === 0;
        const l = swap ? y : x, r = swap ? x : y;
        const ans = l > r ? '>' : '<';
        push({ type: 'mcq', prompt: `Câu ${n}: So sánh hai số: ${l} ... ${r}`, options: ['>', '<', '='], answer: ans, explanation: `${l} ${ans} ${r}.` });
      }
    } else if (lesson.subject === 'Toan' && lesson.grade === 2) {
      if (k % 3 === 0) {
        const a = 24 + ((k * 7) % 45), b = 15 + ((k * 5) % 28), ans = a + b;
        push({ type: 'fill', prompt: `Câu ${n}: Đặt tính rồi tính: ${a} + ${b} = _`, answer: String(ans), explanation: `${a} + ${b} = ${ans}.` });
      } else if (k % 3 === 1) {
        const a = 60 + ((k * 5) % 39), b = 18 + ((k * 7) % 35), ans = a - b;
        const opts = shuffle([String(ans), String(ans + 10), String(ans - 1)], rng);
        push({ type: 'mcq', prompt: `Câu ${n}: Tính hiệu: ${a} − ${b} = ?`, options: opts, answer: String(ans), explanation: `${a} − ${b} = ${ans}.` });
      } else {
        const dm = (k % 8) + 2, cm = (k % 9) + 1, ans = dm * 10 + cm;
        const opts = shuffle([`${ans} cm`, `${dm + cm} cm`, `${ans + 10} cm`], rng);
        push({ type: 'mcq', prompt: `Câu ${n}: Đổi đơn vị ${dm} dm ${cm} cm = ... cm`, options: opts, answer: `${ans} cm`, explanation: `${dm} dm = ${dm * 10} cm → ${ans} cm.` });
      }
    } else if (lesson.subject === 'TiengViet') {
      const tvPool = [
        ['Tiếng nào có dấu sắc?', ['cá', 'cà', 'ba'], 'cá', 'Tiếng "cá" có dấu sắc (/).'],
        ['Tiếng nào có dấu huyền?', ['bà', 'bá', 'bả'], 'bà', 'Tiếng "bà" có dấu huyền (\\).'],
        ['Tiếng nào có dấu hỏi?', ['bỏ', 'bó', 'bọ'], 'bỏ', 'Tiếng "bỏ" có dấu hỏi.'],
        ['Tiếng nào có dấu nặng?', ['bộ', 'bố', 'bồ'], 'bộ', 'Tiếng "bộ" có dấu nặng dưới chữ ô.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['lúa chín', 'núa chín', 'lồi cơm'], 'lúa chín', '"Lúa chín" viết với âm đầu l.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['con kiến', 'kon kiến', 'con ciến'], 'con kiến', 'Trước i viết k → con kiến.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['ghế gỗ', 'gế gỗ', 'ghế ghỗ'], 'ghế gỗ', 'Trước ê viết gh → ghế gỗ.'],
        ['Chọn từ viết ĐÚNG chính tả:', ['nghỉ ngơi', 'ngỉ ngơi', 'nghỉ nghơi'], 'nghỉ ngơi', 'Trước i viết ngh → nghỉ ngơi.'],
        ['Từ nào là từ chỉ SỰ VẬT?', ['quyển vở', 'chạy nhảy', 'xinh đẹp'], 'quyển vở', '"Quyển vở" là đồ vật → sự vật.'],
        ['Từ nào là từ chỉ HOẠT ĐỘNG?', ['đọc sách', 'bông hoa', 'màu xanh'], 'đọc sách', '"Đọc sách" là hoạt động.'],
        ['Từ nào là từ chỉ ĐẶC ĐIỂM?', ['chăm chỉ', 'bác sĩ', 'cái bàn'], 'chăm chỉ', '"Chăm chỉ" chỉ tính nết/đặc điểm.'],
        ['Từ nào trái nghĩa với "cao"?', ['thấp', 'dài', 'rộng'], 'thấp', 'Trái nghĩa với cao là thấp.'],
        ['Từ nào trái nghĩa với "nóng"?', ['lạnh', 'ấm', 'nhanh'], 'lạnh', 'Trái nghĩa với nóng là lạnh.'],
        ['Câu "Em là học sinh lớp 2." thuộc mẫu câu:', ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?'], 'Ai là gì?', 'Có từ "là" giới thiệu → Ai là gì?'],
        ['Câu "Mẹ đang nấu cơm." thuộc mẫu câu:', ['Ai làm gì?', 'Ai là gì?', 'Ai thế nào?'], 'Ai làm gì?', 'Nêu hoạt động "đang nấu cơm" → Ai làm gì?'],
        ['Câu "Bông hoa rất thơm." thuộc mẫu câu:', ['Ai thế nào?', 'Ai là gì?', 'Ai làm gì?'], 'Ai thế nào?', 'Nêu đặc điểm "rất thơm" → Ai thế nào?'],
        ['Cuối câu hỏi ta dùng dấu câu nào?', ['Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu phẩy (,)'], 'Dấu chấm hỏi (?)', 'Cuối câu hỏi luôn đặt dấu chấm hỏi (?).'],
        ['Điền từ vào tục ngữ: "Đi một ngày đàng, học một sàng ..."', ['khôn', 'vui', 'hay'], 'khôn', '"Đi một ngày đàng, học một sàng khôn."'],
        ['Điền r/d/gi đúng: ...a đình', ['gia', 'da', 'ra'], 'gia', 'Viết đúng là "gia đình".'],
        ['Điền ch/tr đúng: con ...âu', ['trâu', 'châu', 'sâu'], 'trâu', 'Viết đúng là "con trâu".']
      ];
      const item = tvPool[(k - 1) % tvPool.length];
      push({ type: 'mcq', prompt: `Câu ${n}: ${item[0]}`, options: shuffle(item[1], rng), answer: item[2], explanation: item[3] });
    } else if (lesson.subject === 'TiengAnh_GlobalSuccess') {
      const enPool = [
        ['Từ "cake" nghĩa tiếng Việt là gì?', ['bánh kem', 'quả bóng', 'xe đạp'], 'bánh kem', 'cake = bánh kem.'],
        ['Từ "gift" nghĩa tiếng Việt là gì?', ['món quà', 'cánh diều', 'mèo con'], 'món quà', 'gift = món quà.'],
        ['Từ "pizza" nghĩa tiếng Việt là gì?', ['bánh pizza', 'mì ống', 'bắp rang'], 'bánh pizza', 'pizza = bánh pizza.'],
        ['Từ "bike" nghĩa tiếng Việt là gì?', ['xe đạp', 'ô tô', 'tàu thủy'], 'xe đạp', 'bike = xe đạp.'],
        ['Từ "kite" nghĩa tiếng Việt là gì?', ['cánh diều', 'quả táo', 'cái cây'], 'cánh diều', 'kite = cánh diều.'],
        ['Từ "kitten" nghĩa tiếng Việt là gì?', ['mèo con', 'chó con', 'con cáo'], 'mèo con', 'kitten = mèo con.'],
        ['Từ "sea" nghĩa tiếng Việt là gì?', ['biển', 'sông', 'đường'], 'biển', 'sea = biển.'],
        ['Từ "rainbow" nghĩa tiếng Việt là gì?', ['cầu vồng', 'mặt trời', 'mặt trăng'], 'cầu vồng', 'rainbow = cầu vồng.'],
        ['Từ "book" nghĩa tiếng Việt là gì?', ['quyển sách', 'bút chì', 'cặp sách'], 'quyển sách', 'book = quyển sách.'],
        ['Từ "ball" nghĩa tiếng Việt là gì?', ['quả bóng', 'cái bàn', 'cái ghế'], 'quả bóng', 'ball = quả bóng.'],
        ['Từ "fox" nghĩa tiếng Việt là gì?', ['con cáo', 'con bò', 'con gà'], 'con cáo', 'fox = con cáo.'],
        ['Từ "box" nghĩa tiếng Việt là gì?', ['cái hộp', 'cánh buồm', 'ngôi làng'], 'cái hộp', 'box = cái hộp.'],
        ['Từ "jam" nghĩa tiếng Việt là gì?', ['mứt trái cây', 'nước ép', 'thạch'], 'mứt trái cây', 'jam = mứt.'],
        ['Từ "juice" nghĩa tiếng Việt là gì?', ['nước ép', 'bánh kem', 'mì ống'], 'nước ép', 'juice = nước ép.'],
        ['Từ "village" nghĩa tiếng Việt là gì?', ['ngôi làng', 'bờ biển', 'nông trại'], 'ngôi làng', 'village = ngôi làng.'],
        ['Odd one out:', ['pizza', 'pasta', 'kite'], 'kite', 'kite là đồ chơi, còn lại là đồ ăn.'],
        ['Complete: "Is she flying a kite? – Yes, she ___."', ['is', 'are', 'am'], 'is', 'Yes, she is.'],
        ['Complete: "Can you draw a van? – Yes, I ___."', ['can', 'is', 'am'], 'can', 'Yes, I can.'],
        ['Complete: "Pass me the jam, ___."', ['please', 'yummy', 'there'], 'please', 'Pass me the jam, please.'],
        ['Complete: "Here you are! – ___"', ['Thank you!', 'Goodbye!', 'Hello!'], 'Thank you!', 'Khi nhận đồ, nói Thank you!']
      ];
      const item = enPool[(k - 1) % enPool.length];
      push({ type: 'mcq', prompt: `Q${n}: ${item[0]}`, options: shuffle(item[1], rng), answer: item[2], explanation: item[3] });
    } else {
      const tnPool = [
        ['Trước khi ăn và sau khi đi vệ sinh em cần làm gì?', ['Rửa tay bằng xà phòng', 'Lau vào áo', 'Không cần rửa'], 'Rửa tay bằng xà phòng', 'Rửa tay xà phòng giúp diệt vi khuẩn.'],
        ['Mặt Trời mọc ở hướng nào vào buổi sáng?', ['Hướng Đông', 'Hướng Tây', 'Hướng Bắc'], 'Hướng Đông', 'Mặt Trời mọc hướng Đông, lặn hướng Tây.'],
        ['Cơ quan nào giúp cơ thể hô hấp (hít thở)?', ['Phổi', 'Dạ dày', 'Xương tay'], 'Phổi', 'Phổi thuộc hệ hô hấp.'],
        ['Khi ngồi xe máy cùng bố mẹ, em cần làm gì?', ['Đội mũ bảo hiểm cài quai', 'Đứng trên yên xe', 'Không cần bám'], 'Đội mũ bảo hiểm cài quai', 'Đội mũ bảo hiểm đảm bảo an toàn giao thông.'],
        ['Khi thấy đèn giao thông màu ĐỎ, người đi đường phải:', ['Dừng lại trước vạch', 'Đi thật nhanh', 'Rẽ trái ngay'], 'Dừng lại trước vạch', 'Đèn đỏ bắt buộc dừng lại.'],
        ['Thủ đô của nước Việt Nam là thành phố nào?', ['Hà Nội', 'Đà Nẵng', 'Huế'], 'Hà Nội', 'Hà Nội là Thủ đô của Việt Nam.'],
        ['Một năm có mấy mùa ở miền Bắc (Hà Nội)?', ['4 mùa (Xuân, Hạ, Thu, Đông)', '2 mùa', '3 mùa'], '4 mùa (Xuân, Hạ, Thu, Đông)', 'Hà Nội có 4 mùa rõ rệt.'],
        ['Cây xanh cần những yếu tố nào để sống?', ['Nước, ánh sáng, không khí, đất', 'Chỉ bóng tối', 'Không cần nước'], 'Nước, ánh sáng, không khí, đất', 'Cây cần đủ nước, ánh sáng, không khí và đất.'],
        ['Việc làm nào giúp bảo vệ môi trường?', ['Bỏ rác đúng nơi quy định', 'Xả rác ra sân', 'Bẻ cành cây'], 'Bỏ rác đúng nơi quy định', 'Giữ môi trường xanh – sạch – đẹp.'],
        ['Số điện thoại gọi Cứu hỏa khẩn cấp là:', ['114', '113', '115'], '114', '114 là số Cảnh sát PCCC.'],
        ['Số điện thoại gọi Cấp cứu y tế là:', ['115', '114', '113'], '115', '115 là số gọi xe cấp cứu.'],
        ['Đánh răng mỗi ngày ít nhất mấy lần để răng chắc khỏe?', ['2 lần (sáng và tối)', '1 lần mỗi tuần', 'Không cần đánh'], '2 lần (sáng và tối)', 'Đánh răng sáng và tối phòng sâu răng.'],
        ['Khi ở nhà một mình, em tuyệt đối KHÔNG được nghịch gì?', ['Ổ điện và bếp gas', 'Gấu bông', 'Sách truyện'], 'Ổ điện và bếp gas', 'Ổ điện và bếp gas rất nguy hiểm.'],
        ['Bộ phận nào của cây hút nước từ đất?', ['Rễ cây', 'Hoa', 'Quả'], 'Rễ cây', 'Rễ cây hút nước và chất khoáng.']
      ];
      const item = tnPool[(k - 1) % tnPool.length];
      push({ type: 'mcq', prompt: `Câu ${n}: ${item[0]}`, options: shuffle(item[1], rng), answer: item[2], explanation: item[3] });
    }
  }

  return { ...lesson, totalItems: qs.length, questions: qs };
}

const SUBJECT_META = {
  all: { label: 'Tất cả môn', icon: '📚', color: '#0EA5E9' },
  TiengViet: { label: 'Tiếng Việt', icon: '📖', color: '#F97316' },
  Toan: { label: 'Toán', icon: '➕', color: '#2563EB' },
  TNXH: { label: 'TN & XH', icon: '🌍', color: '#10B981' },
  TiengAnh_GlobalSuccess: { label: 'Tiếng Anh (Global Success)', icon: '🇬🇧', color: '#8B5CF6' }
};

async function loadKnttData() {
  if (knttCache) return knttCache;
  const res = await fetch('./data/kntt_grade1_grade2.json');
  if (!res.ok) throw new Error('Không thể tải dữ liệu KNTT');
  const raw = await res.json();
  knttCache = {
    ...raw,
    lessons: (raw.lessons || []).map(expandKnttLessonTo40)
  };
  return knttCache;
}

export function mountKnttSection(hostEl, { grade = 1, onOpenEnglishHub, onStarsChange, onPlayLesson }) {
  let activeSubject = 'all';
  let statusFilter = 'all'; // 'all' | 'todo' | 'done'

  async function renderList() {
    hostEl.innerHTML = `<div class="category-block"><p style="font-weight:700; color:#64748B;">⏳ Đang tải chương trình Kết nối tri thức Lớp ${grade}...</p></div>`;
    let data;
    try {
      data = await loadKnttData();
    } catch (e) {
      hostEl.innerHTML = `<div class="category-block"><p style="color:#DC2626; font-weight:700;">⚠️ Chưa tải được dữ liệu KNTT: ${e.message}</p></div>`;
      return;
    }

    const state = loadState();
    const gradeLessons = (data.lessons || []).filter(l => l.grade === grade);
    const isLessonDone = l => {
      const totalQ = (l.questions || []).length;
      return Boolean(state.completedLessons[l.id]) || (totalQ > 0 && getMasteredIds(l.id).size >= totalQ);
    };
    const totalGradeCount = gradeLessons.length;
    const doneGradeCount = gradeLessons.filter(isLessonDone).length;
    const donePct = totalGradeCount ? Math.round((doneGradeCount / totalGradeCount) * 100) : 0;

    const bySubject = activeSubject === 'all'
      ? gradeLessons
      : gradeLessons.filter(l => l.subject === activeSubject);
    const filtered = bySubject.filter(l => {
      const done = isLessonDone(l);
      if (statusFilter === 'done') return done;
      if (statusFilter === 'todo') return !done;
      return true;
    });

    hostEl.innerHTML = `
      <section class="category-block kntt-hub-block">
        <div class="category-head">
          <div class="category-title-wrap">
            <div class="category-icon" style="background:linear-gradient(135deg,#0EA5E9,#2563EB); padding:4px;">${renderClayVisual('📖', 'sm')}</div>
            <div>
              <h2 class="category-title">Bộ Kết Nối Tri Thức – Lớp ${grade} (Chuẩn GDPT 2018 • Hà Nội)</h2>
              <p class="category-desc">Mở rộng theo từng tuần/chủ đề • Tiếng Việt, Toán, TN&amp;XH &amp; Tiếng Anh Global Success</p>
            </div>
          </div>
          <span class="custom-badge">📘 KNTT v${data.meta?.version || '2026.12'}</span>
        </div>

        <div class="hk1-progress-card" style="margin-bottom:12px;">
          <div class="hk1-progress-top">
            <div class="hk1-progress-title">📊 Tiến độ SGK Kết Nối Tri Thức Lớp ${grade}: <strong>${doneGradeCount}/${totalGradeCount} bài</strong> (${donePct}%)</div>
            <div class="hk1-filter-pills">
              <button type="button" class="hk1-filter-pill ${statusFilter === 'all' ? 'active' : ''}" data-kntt-f="all">Tất cả (${totalGradeCount})</button>
              <button type="button" class="hk1-filter-pill ${statusFilter === 'todo' ? 'active' : ''}" data-kntt-f="todo">⏳ Chưa làm (${totalGradeCount - doneGradeCount})</button>
              <button type="button" class="hk1-filter-pill ${statusFilter === 'done' ? 'active' : ''}" data-kntt-f="done">✅ Đã làm (${doneGradeCount})</button>
            </div>
          </div>
          <div class="hk1-progress-bar-track"><div class="hk1-progress-bar-fill" style="width:${donePct}%"></div></div>
        </div>

        <div class="char-filter-bar" style="margin-bottom:14px;">
          ${Object.entries(SUBJECT_META).map(([key, info]) => `
            <button class="char-filter-btn ${activeSubject === key ? 'active' : ''}" data-kntt-sub="${key}">
              <span class="grade-tab-clay">${renderClayVisual(info.icon, 'xs')}</span>
              <span>${info.label}</span>
            </button>
          `).join('')}
        </div>

        ${activeSubject === 'TiengAnh_GlobalSuccess' ? `
          <div style="margin-bottom:14px; padding:12px 16px; background:#EEF2FF; border:2px solid #C7D2FE; border-radius:16px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
            <span style="font-weight:800; color:#3730A3;">🇬🇧 Muốn học thêm Flashcards, Game &amp; Phát âm đầy đủ 7 cấp độ?</span>
            <button class="btn-primary" id="btn-kntt-goto-en">Mở Lộ trình Tiếng Anh liên cấp →</button>
          </div>
        ` : ''}

        <div class="lesson-list">
          ${filtered.map(lesson => {
            const subInfo = SUBJECT_META[lesson.subject] || SUBJECT_META.all;
            const totalQ = (lesson.questions || []).length;
            const masteredQ = getMasteredIds(lesson.id).size;
            const rec = state.completedLessons[lesson.id];
            const isDone = Boolean(rec) || (totalQ > 0 && masteredQ >= totalQ);
            const starsHtml = rec ? '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : '<span style="color:#D1D5DB;">☆☆☆</span>';

            return `
              <button class="lesson-card kntt-lesson-card ${isDone ? 'done hk1-exam-done' : ''}" data-kntt-id="${lesson.id}">
                <div class="lesson-card-head">
                  <span class="lesson-icon">${renderClayVisual(subInfo.icon, 'sm')}</span>
                  ${isDone ? `<span class="hk1-done-badge">✅ Đã xong • ${starsHtml}</span>` : `<span class="hk1-todo-badge">⏳ Chưa xong</span>`}
                </div>
                <div class="wb-char-row">
                  <span class="wb-char-pill" style="background:${subInfo.color}18; color:${subInfo.color};">${subInfo.label}</span>
                  ${lesson.week ? `<span class="wb-hot-pill">Tuần ${lesson.week}</span>` : ''}
                </div>
                <div class="lesson-name">${lesson.title}</div>
                <div style="font-size:0.8rem; color:#64748B; font-weight:700; margin-top:4px;">${lesson.unit}</div>
                <div class="lesson-type-tag">📊 Đã thuộc ${masteredQ}/${totalQ} câu</div>
              </button>
            `;
          }).join('')}
        </div>
      </section>
    `;

    hostEl.querySelectorAll('[data-kntt-sub]').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        activeSubject = btn.dataset.knttSub;
        renderList();
      };
    });

    hostEl.querySelectorAll('[data-kntt-f]').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        statusFilter = btn.dataset.knttF;
        renderList();
      };
    });

    const gotoEnBtn = hostEl.querySelector('#btn-kntt-goto-en');
    if (gotoEnBtn && onOpenEnglishHub) {
      gotoEnBtn.onclick = () => {
        sound.playClick();
        onOpenEnglishHub();
      };
    }

    hostEl.querySelectorAll('.kntt-lesson-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        const picked = gradeLessons.find(l => l.id === btn.dataset.knttId);
        if (picked && onPlayLesson) onPlayLesson(picked);
      };
    });
  }

  renderList();
}

// Trình chạy bài học KNTT (hỗ trợ cả MCQ & Fill + tự động loại dần câu đã làm đúng)
export function renderKnttLessonPlayer(container, lesson, { onBack, onComplete }) {
  setScratchpadVisible(lesson.subject === 'Toan');
  const safeBack = () => { setScratchpadVisible(false); onBack(); };
  const allQuestions = (lesson.questions || []).map((q, idx) => ({
    ...q,
    qid: q.qid || `${lesson.id}_q${String(idx + 1).padStart(2, '0')}`
  }));
  const masteredSet = getMasteredIds(lesson.id);
  const questions = allQuestions.filter(q => !masteredSet.has(q.qid));
  const initialMastered = allQuestions.length - questions.length;

  if (questions.length === 0 && allQuestions.length > 0) {
    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="kntt-back">← Quay lại Lớp ${lesson.grade}</button>
          <div class="progress-wrap"><div class="progress-bar" style="width:100%"></div></div>
          <span class="progress-text">Đã thuộc ${allQuestions.length}/${allQuestions.length}</span>
        </div>
        <div class="question-card" style="text-align:center; padding:32px 20px;">
          <div style="font-size:3.5rem; margin-bottom:8px;">🏆</div>
          <h2 class="prompt-title" style="justify-content:center;">Tuyệt vời! Đã chinh phục trọn bộ ${allQuestions.length}/${allQuestions.length} câu!</h2>
          <div style="display:flex; gap:10px; justify-content:center; margin-top:18px; flex-wrap:wrap;">
            <button class="btn-secondary" id="kntt-done-back">← Chọn bài khác</button>
            <button class="btn-primary" id="kntt-reset">🔄 Học lại từ đầu</button>
          </div>
        </div>
      </div>
    `;
    container.querySelector('#kntt-back').onclick = () => { sound.playClick(); safeBack(); };
    container.querySelector('#kntt-done-back').onclick = () => { sound.playClick(); safeBack(); };
    container.querySelector('#kntt-reset').onclick = () => {
      sound.playClick();
      resetLessonMastery(lesson.id);
      renderKnttLessonPlayer(container, lesson, { onBack, onComplete });
    };
    return;
  }

  let idx = 0;
  let correctCount = 0;
  let answered = false;

  function draw() {
    const q = questions[idx];
    answered = false;
    const doneSoFar = initialMastered + idx;
    const progress = Math.round((doneSoFar / allQuestions.length) * 100);
    const subInfo = SUBJECT_META[lesson.subject] || SUBJECT_META.all;
    const isEn = lesson.subject === 'TiengAnh_GlobalSuccess';

    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="kntt-back">← Quay lại Lớp ${lesson.grade}</button>
          <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
          <span class="progress-text">Đã thuộc ${doneSoFar}/${allQuestions.length}</span>
        </div>

        <div class="question-card quiz-card">
          <div class="quiz-subject-badge">${subInfo.icon} KNTT Lớp ${lesson.grade} • ${subInfo.label} • ${lesson.unit}</div>
          <h3 style="font-size:1rem; color:#475569; margin-bottom:8px;">${lesson.title}</h3>

          ${idx === 0 && lesson.vocabulary_or_concepts?.length ? `
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
              ${lesson.vocabulary_or_concepts.map(v => `<span style="background:#EFF6FF; color:#1D4ED8; padding:4px 10px; border-radius:999px; font-size:0.82rem; font-weight:800;">🔑 ${v}</span>`).join('')}
            </div>
          ` : ''}

          <div class="prompt-row">
            <button class="btn-speak" id="kntt-speak" title="Nghe đọc câu hỏi">🔊</button>
            <h2 class="prompt-title">${q.prompt}</h2>
          </div>

          ${q.type === 'fill' ? `
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin:16px 0;">
              <input type="text" id="kntt-fill-input" class="form-input" placeholder="Nhập đáp án của bé..." style="flex:1; min-width:200px; font-size:1.15rem; font-weight:800;" autocomplete="off" />
              <button class="btn-primary" id="kntt-fill-submit" style="min-height:48px; padding:0 22px;">Kiểm tra ✓</button>
            </div>
          ` : `
            <div class="quiz-options">
              ${(q.options || []).map((opt, i) => `
                <button class="quiz-opt-btn" data-val="${opt.replace(/"/g, '&quot;')}">
                  <span class="opt-letter">${['A', 'B', 'C', 'D'][i] || i + 1}</span>
                  <span class="opt-text">${opt}</span>
                </button>
              `).join('')}
            </div>
          `}

          <div class="feedback-banner hidden" id="kntt-fb"></div>
        </div>
      </div>
    `;

    container.querySelector('#kntt-back').onclick = () => { sound.playClick(); onBack(); };
    container.querySelector('#kntt-speak').onclick = () => sound.speak(q.prompt, isEn ? 'vi-VN' : 'vi-VN');

    const fb = container.querySelector('#kntt-fb');

    function finishQuestion(isCorrect) {
      answered = true;
      if (isCorrect) {
        correctCount++;
        sound.playCorrect();
        markQuestionMastered(lesson.id, q.qid);
      } else {
        sound.playWrong();
        recordWrongAttempt(lesson.id, q.qid);
      }
      fb.className = `feedback-banner ${isCorrect ? 'success' : 'info'}`;
      fb.innerHTML = `
        <div class="fb-text">
          <strong>${isCorrect ? '🎉 Chính xác!' : `📘 Đáp án đúng: "${q.answer}" —`}</strong> ${q.explanation || ''}
        </div>
        <button class="btn-primary" id="kntt-next">${idx + 1 < questions.length ? 'Câu tiếp theo →' : 'Hoàn thành bài học 🌟'}</button>
      `;
      fb.querySelector('#kntt-next').onclick = () => {
        sound.playClick();
        if (idx + 1 < questions.length) {
          idx++;
          draw();
        } else {
          const ratio = correctCount / questions.length;
          const stars = ratio >= 0.85 ? 3 : ratio >= 0.5 ? 2 : 1;
          recordLessonCompletion(lesson.id, stars, 'primary');
          if (onComplete) onComplete(stars);
        }
      };
    }

    if (q.type === 'fill') {
      const inp = container.querySelector('#kntt-fill-input');
      const submitBtn = container.querySelector('#kntt-fill-submit');
      const checkFill = () => {
        if (answered) return;
        const val = inp.value.trim().toLowerCase();
        if (!val) return;
        const expected = String(q.answer).trim().toLowerCase();
        const ok = val === expected;
        inp.disabled = true;
        submitBtn.disabled = true;
        finishQuestion(ok);
      };
      submitBtn.onclick = checkFill;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') checkFill(); });
      setTimeout(() => inp.focus(), 100);
    } else {
      container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          const chosen = btn.dataset.val;
          const ok = chosen === String(q.answer);
          if (ok) {
            btn.classList.add('correct');
          } else {
            btn.classList.add('wrong');
            container.querySelectorAll('.quiz-opt-btn').forEach(b => {
              if (b.dataset.val === String(q.answer)) b.classList.add('correct');
            });
          }
          finishQuestion(ok);
        };
      });
    }
  }

  draw();
}
