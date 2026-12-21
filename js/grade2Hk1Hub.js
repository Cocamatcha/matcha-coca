// Trung tâm Ôn thi Cuối Học Kì 1 – Lớp 2 (Toán • Tiếng Việt • Tiếng Anh)
import { grade2Hk1Data } from './data/grade2Hk1.js';
import { sound } from './audio.js';
import { recordLessonCompletion } from './storage.js';
import { renderClayVisual } from './clayIcons.js';

export function renderGrade2Hk1Hub(container, { onBack, onStarsChange }) {
  let activeSubject = 'math'; // 'math' | 'viet' | 'english'
  let timerInterval = null;

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderMain() {
    clearTimer();
    container.innerHTML = `
      <div class="hk1-root">
        <div class="view-header">
          <button class="btn-icon-back" id="hk1-back">← Quay lại Lớp 2</button>
          <span class="hk1-year-pill">📅 Năm học ${grade2Hk1Data.meta.schoolYear}</span>
        </div>

        <section class="hk1-banner">
          <div>
            <div class="hk1-kicker">🎯 BỘ ĐỀ ÔN THI CHÍNH THỨC • LỚP 2</div>
            <h1>${grade2Hk1Data.meta.title}</h1>
            <p>📅 <strong>Lịch thi của bé:</strong> 🇬🇧 Tiếng Anh <strong>28/12/2026</strong> • 🧮 Toán &amp; 📖 Tiếng Việt <strong>06/01/2027</strong></p>
            <p style="margin-top:4px; opacity:0.92;">Tổng hợp chuẩn kiến thức 3 môn chính: <strong>6 Đề Toán</strong> • <strong>6 Đề Tiếng Việt</strong> • <strong>Đề cương Tiếng Anh (Unit 1–8)</strong></p>
          </div>
        </section>

        <div class="hk1-subject-tabs">
          <button class="hk1-tab ${activeSubject === 'math' ? 'active' : ''}" data-sub="math">🧮 Toán (6 Đề)</button>
          <button class="hk1-tab ${activeSubject === 'viet' ? 'active' : ''}" data-sub="viet">📖 Tiếng Việt (6 Đề)</button>
          <button class="hk1-tab ${activeSubject === 'english' ? 'active' : ''}" data-sub="english">🇬🇧 Tiếng Anh (Đề cương U1–8)</button>
        </div>

        <div id="hk1-body"></div>
      </div>
    `;

    container.querySelector('#hk1-back').onclick = () => {
      clearTimer();
      sound.playClick();
      if (onBack) onBack();
    };

    container.querySelectorAll('.hk1-tab').forEach(btn => {
      btn.onclick = () => {
        clearTimer();
        sound.playClick();
        activeSubject = btn.dataset.sub;
        renderMain();
      };
    });

    const body = container.querySelector('#hk1-body');
    if (activeSubject === 'math') renderMathList(body);
    else if (activeSubject === 'viet') renderVietList(body);
    else renderEnglishOutline(body);
  }

  // ===================== 1. MÔN TOÁN =====================
  function renderMathList(body) {
    body.innerHTML = `
      <div class="lesson-list">
        ${grade2Hk1Data.mathExams.map((ex, i) => `
          <button class="lesson-card hk1-exam-card" data-idx="${i}">
            <div class="lesson-card-head">
              <span class="lesson-icon">${renderClayVisual('🧮', 'sm')}</span>
              <span class="hk1-time-badge">⏱️ ${ex.durationMin} phút</span>
            </div>
            <div class="lesson-name">${ex.title}</div>
            <div class="lesson-type-tag">${ex.mcQuestions.length} câu Trắc nghiệm + ${ex.writtenTasks.length} bài Tự luận</div>
          </button>
        `).join('')}
      </div>
    `;
    body.querySelectorAll('.hk1-exam-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        renderMathExam(body, grade2Hk1Data.mathExams[Number(btn.dataset.idx)]);
      };
    });
  }

  function renderMathExam(body, exam) {
    clearTimer();
    let secondsLeft = (exam.durationMin || 40) * 60;
    const mcSelected = {};
    let submitted = false;

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function draw() {
      const labels = ['A', 'B', 'C', 'D'];
      body.innerHTML = `
        <div class="hk1-paper">
          <div class="hk1-paper-head">
            <button class="btn-icon-back" id="m-back-list">← Danh sách đề Toán</button>
            <div class="hk1-timer-pill" id="m-timer">⏱️ ${formatTime(secondsLeft)}</div>
          </div>

          <h2 class="hk1-paper-title">${exam.title}</h2>

          <h3 class="hk1-part-title">PHẦN I. TRẮC NGHIỆM (${exam.mcQuestions.length} câu)</h3>
          <div class="hk1-q-list">
            ${exam.mcQuestions.map((q, qi) => `
              <div class="hk1-q-card">
                <div class="hk1-q-prompt"><strong>Câu ${qi + 1}.</strong> ${q.prompt}</div>
                <div class="hk1-opt-grid">
                  ${q.options.map((op, oi) => {
                    let cls = 'hk1-opt-btn';
                    if (mcSelected[qi] === oi) cls += ' chosen';
                    if (submitted) {
                      if (oi === q.answerIndex) cls += ' right';
                      else if (mcSelected[qi] === oi) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}" ${submitted ? 'disabled' : ''}><strong>${labels[oi]}.</strong> ${op}</button>`;
                  }).join('')}
                </div>
                ${submitted ? `<div class="hk1-exp">💡 <strong>Giải thích:</strong> ${q.explanation}</div>` : ''}
              </div>
            `).join('')}
          </div>

          <h3 class="hk1-part-title" style="margin-top:24px;">PHẦN II. TỰ LUẬN (${exam.writtenTasks.length} bài)</h3>
          <div class="hk1-q-list">
            ${exam.writtenTasks.map((t, ti) => `
              <div class="hk1-q-card">
                <div class="hk1-q-prompt"><strong>Bài ${ti + 1}.</strong> ${t.label}</div>
                <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-top:8px;">
                  <input type="text" class="form-input hk1-written-in" data-ti="${ti}" placeholder="Nhập đáp số..." style="max-width:190px;" />
                  ${t.unit ? `<span style="font-weight:800;">${t.unit}</span>` : ''}
                  <span class="hk1-w-status" id="w-st-${ti}"></span>
                </div>
                ${t.solution ? `
                  <details class="parent-tip-box" style="margin-top:10px;">
                    <summary>📘 Xem bài giải mẫu</summary>
                    <p style="white-space:pre-line;">${t.solution}</p>
                  </details>
                ` : ''}
              </div>
            `).join('')}
          </div>

          <div class="hk1-submit-bar">
            ${!submitted
              ? `<button class="btn-primary en-touch-btn" id="btn-submit-math">✅ Nộp bài & Chấm điểm ngay</button>`
              : `<div id="math-score-box" class="hk1-score-banner"></div>
                 <button class="btn-secondary en-touch-btn" id="btn-redo-math">🔄 Làm lại đề này</button>`
            }
          </div>
        </div>
      `;

      body.querySelector('#m-back-list').onclick = () => { clearTimer(); sound.playClick(); renderMathList(body); };

      body.querySelectorAll('.hk1-opt-btn').forEach(btn => {
        btn.onclick = () => {
          sound.playClick();
          mcSelected[Number(btn.dataset.qi)] = Number(btn.dataset.oi);
          draw();
        };
      });

      const subBtn = body.querySelector('#btn-submit-math');
      if (subBtn) {
        subBtn.onclick = () => {
          clearTimer();
          const writtenInputs = {};
          body.querySelectorAll('.hk1-written-in').forEach(inp => {
            writtenInputs[Number(inp.dataset.ti)] = inp.value.trim();
          });
          submitted = true;
          draw();

          let mcRight = 0;
          exam.mcQuestions.forEach((q, qi) => { if (mcSelected[qi] === q.answerIndex) mcRight++; });

          let wRight = 0;
          exam.writtenTasks.forEach((t, ti) => {
            const inp = body.querySelector(`.hk1-written-in[data-ti="${ti}"]`);
            const st = body.querySelector(`#w-st-${ti}`);
            const userVal = (writtenInputs[ti] || '').replace(/\s+/g, '');
            if (inp) { inp.value = writtenInputs[ti] || ''; inp.disabled = true; }
            if (userVal === t.answer) {
              wRight++;
              if (st) st.innerHTML = `<span style="color:#15803D; font-weight:900;">✅ Đúng (${t.answer})</span>`;
            } else {
              if (st) st.innerHTML = `<span style="color:#C62828; font-weight:900;">❌ Đáp án đúng: ${t.answer}</span>`;
            }
          });

          const total = exam.mcQuestions.length + exam.writtenTasks.length;
          const got = mcRight + wRight;
          const stars = got >= total - 2 ? 3 : got >= Math.ceil(total / 2) ? 2 : 1;
          recordLessonCompletion(exam.id, stars, 'primary');
          if (onStarsChange) onStarsChange();
          sound.playVictory();

          const scoreBox = body.querySelector('#math-score-box');
          if (scoreBox) {
            scoreBox.innerHTML = `🎉 Kết quả: <strong>${got}/${total}</strong> (Trắc nghiệm ${mcRight}/${exam.mcQuestions.length} • Tự luận ${wRight}/${exam.writtenTasks.length}) — Nhận ${'⭐'.repeat(stars)}`;
          }
        };
      }

      const redoBtn = body.querySelector('#btn-redo-math');
      if (redoBtn) redoBtn.onclick = () => { sound.playClick(); renderMathExam(body, exam); };
    }

    draw();
    timerInterval = setInterval(() => {
      if (secondsLeft > 0) {
        secondsLeft--;
        const tEl = body.querySelector('#m-timer');
        if (tEl) tEl.textContent = `⏱️ ${formatTime(secondsLeft)}`;
      } else {
        clearTimer();
      }
    }, 1000);
  }

  // ===================== 2. MÔN TIẾNG VIỆT =====================
  function renderVietList(body) {
    body.innerHTML = `
      <div class="lesson-list">
        ${grade2Hk1Data.vietnameseExams.map((ex, i) => `
          <button class="lesson-card hk1-exam-card" data-idx="${i}">
            <div class="lesson-card-head">
              <span class="lesson-icon">${renderClayVisual('📖', 'sm')}</span>
              <span class="hk1-time-badge">⏱️ 40 phút</span>
            </div>
            <div class="lesson-name">${ex.title}</div>
            <div class="lesson-type-tag">Đọc hiểu • Chính tả • Tập làm văn 3–4 câu</div>
          </button>
        `).join('')}
      </div>
      <div class="batch2-notice" style="margin-top:16px;">
        <span>ℹ️</span>
        <div>${grade2Hk1Data.meta.noteTv12}</div>
      </div>
    `;
    body.querySelectorAll('.hk1-exam-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        renderVietExam(body, grade2Hk1Data.vietnameseExams[Number(btn.dataset.idx)]);
      };
    });
  }

  function renderVietExam(body, exam) {
    const selected = {};
    const spellSel = {};
    let checked = false;

    function draw() {
      const labels = ['A', 'B', 'C'];
      body.innerHTML = `
        <div class="hk1-paper">
          <div class="hk1-paper-head">
            <button class="btn-icon-back" id="v-back-list">← Danh sách đề Tiếng Việt</button>
            <button class="btn-secondary" id="v-read-aloud">🔊 Đọc bài văn</button>
          </div>
          <h2 class="hk1-paper-title">${exam.title}</h2>

          <div class="hk1-passage-box">
            <p>${exam.passage}</p>
            <div class="hk1-passage-author">— ${exam.author}</div>
          </div>

          <h3 class="hk1-part-title">I. ĐỌC HIỂU (${exam.questions.length} câu)</h3>
          <div class="hk1-q-list">
            ${exam.questions.map((q, qi) => `
              <div class="hk1-q-card">
                <div class="hk1-q-prompt"><strong>Câu ${qi + 1}.</strong> ${q.prompt}</div>
                <div class="hk1-opt-grid cols-1">
                  ${q.options.map((op, oi) => {
                    let cls = 'hk1-opt-btn';
                    if (selected[qi] === oi) cls += ' chosen';
                    if (checked) {
                      if (oi === q.answerIndex) cls += ' right';
                      else if (selected[qi] === oi) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}" ${checked ? 'disabled' : ''}><strong>${labels[oi]}.</strong> ${op}</button>`;
                  }).join('')}
                </div>
                ${checked ? `<div class="hk1-exp">💡 ${q.explanation}</div>` : ''}
              </div>
            `).join('')}
          </div>

          <h3 class="hk1-part-title" style="margin-top:22px;">II. BÀI TẬP CHÍNH TẢ</h3>
          <div class="hk1-q-card">
            <div class="hk1-q-prompt">${exam.spelling.rule}</div>
            <div class="hk1-spell-grid">
              ${exam.spelling.items.map((it, si) => `
                <div class="hk1-spell-item">
                  <div class="hk1-spell-word">${it.prompt}</div>
                  <div class="hk1-spell-opts">
                    ${it.options.map(op => {
                      let cls = 'btn-secondary hk1-sp-btn';
                      if (spellSel[si] === op) cls += ' chosen';
                      if (checked) {
                        if (op === it.answer) cls += ' right';
                        else if (spellSel[si] === op) cls += ' wrong';
                      }
                      return `<button class="${cls}" data-si="${si}" data-val="${op}" ${checked ? 'disabled' : ''}>${op}</button>`;
                    }).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <h3 class="hk1-part-title" style="margin-top:22px;">III. LUYỆN VIẾT & TẬP LÀM VĂN</h3>
          <div class="hk1-q-card">
            <p style="margin-bottom:8px;"><strong>1. ${exam.writing.dictation}</strong></p>
            <p style="margin-bottom:8px;"><strong>2. ${exam.writing.topic}</strong></p>
            <ul style="margin-left:20px; margin-bottom:10px; color:#4B5563; font-weight:700;">
              ${exam.writing.hints.map(h => `<li>${h}</li>`).join('')}
            </ul>
            <textarea class="form-textarea" rows="4" placeholder="Bé có thể gõ thử đoạn văn 3–4 câu của mình vào đây..."></textarea>
            <details class="parent-tip-box" style="margin-top:10px;">
              <summary>✨ Xem đoạn văn mẫu tham khảo</summary>
              <p>${exam.writing.sample}</p>
            </details>
          </div>

          <div class="hk1-submit-bar">
            ${!checked
              ? `<button class="btn-primary en-touch-btn" id="btn-check-viet">✅ Kiểm tra Đọc hiểu & Chính tả</button>`
              : `<div id="viet-score-box" class="hk1-score-banner"></div>
                 <button class="btn-secondary en-touch-btn" id="btn-redo-viet">🔄 Làm lại đề này</button>`
            }
          </div>
        </div>
      `;

      body.querySelector('#v-back-list').onclick = () => { sound.playClick(); renderVietList(body); };
      body.querySelector('#v-read-aloud').onclick = () => sound.speak(exam.passage, 'vi-VN');

      body.querySelectorAll('.hk1-opt-btn').forEach(btn => {
        btn.onclick = () => { sound.playClick(); selected[Number(btn.dataset.qi)] = Number(btn.dataset.oi); draw(); };
      });
      body.querySelectorAll('.hk1-sp-btn').forEach(btn => {
        btn.onclick = () => { sound.playClick(); spellSel[Number(btn.dataset.si)] = btn.dataset.val; draw(); };
      });

      const checkBtn = body.querySelector('#btn-check-viet');
      if (checkBtn) {
        checkBtn.onclick = () => {
          checked = true;
          draw();
          let ok1 = 0;
          exam.questions.forEach((q, qi) => { if (selected[qi] === q.answerIndex) ok1++; });
          let ok2 = 0;
          exam.spelling.items.forEach((it, si) => { if (spellSel[si] === it.answer) ok2++; });
          const total = exam.questions.length + exam.spelling.items.length;
          const got = ok1 + ok2;
          const stars = got >= total - 1 ? 3 : got >= Math.ceil(total / 2) ? 2 : 1;
          recordLessonCompletion(exam.id, stars, 'primary');
          if (onStarsChange) onStarsChange();
          sound.playVictory();
          const box = body.querySelector('#viet-score-box');
          if (box) box.innerHTML = `🎉 Đạt <strong>${got}/${total}</strong> (Đọc hiểu ${ok1}/${exam.questions.length} • Chính tả ${ok2}/${exam.spelling.items.length}) — ${'⭐'.repeat(stars)}`;
        };
      }
      const redoBtn = body.querySelector('#btn-redo-viet');
      if (redoBtn) redoBtn.onclick = () => renderVietExam(body, exam);
    }

    draw();
  }

  // ===================== 3. MÔN TIẾNG ANH (ĐỀ CƯƠNG UNIT 1–8) =====================
  function renderEnglishOutline(body) {
    const en = grade2Hk1Data.englishOutline;
    let subMode = 'vocab'; // vocab | odd | best | missing | reorder

    function draw() {
      body.innerHTML = `
        <div class="hk1-paper">
          <h2 class="hk1-paper-title">🇬🇧 ${en.title}</h2>
          <div class="en-mode-tabs" style="margin-bottom:16px;">
            <button class="en-mode-tab ${subMode === 'vocab' ? 'active' : ''}" data-m="vocab">📚 Từ vựng & Mẫu câu (U1–8)</button>
            <button class="en-mode-tab ${subMode === 'odd' ? 'active' : ''}" data-m="odd">🔍 Odd One Out (10 câu)</button>
            <button class="en-mode-tab ${subMode === 'best' ? 'active' : ''}" data-m="best">✅ Trắc nghiệm (7 câu)</button>
            <button class="en-mode-tab ${subMode === 'missing' ? 'active' : ''}" data-m="missing">🔤 Điền chữ cái (10 từ)</button>
            <button class="en-mode-tab ${subMode === 'reorder' ? 'active' : ''}" data-m="reorder">📝 Xếp từ thành câu (8 câu)</button>
          </div>
          <div id="en2-hk1-stage"></div>
        </div>
      `;

      body.querySelectorAll('.en-mode-tab').forEach(b => {
        b.onclick = () => { sound.playClick(); subMode = b.dataset.m; draw(); };
      });

      const stage = body.querySelector('#en2-hk1-stage');
      if (subMode === 'vocab') renderEnVocab(stage, en.units);
      else if (subMode === 'odd') renderEnQuiz(stage, en.oddOneOut, 'en2-hk1-odd', 'Task 1: Odd One Out');
      else if (subMode === 'best') renderEnQuiz(stage, en.bestAnswer, 'en2-hk1-best', 'Task 2: Choose the best answer');
      else if (subMode === 'missing') renderEnMissing(stage, en.missingLetters);
      else renderEnReorder(stage, en.reorderSentences);
    }

    draw();
  }

  function renderEnVocab(stage, units) {
    stage.innerHTML = units.map(u => `
      <div class="hk1-q-card" style="margin-bottom:14px;">
        <h3 style="font-weight:900; color:#1E3A8A; margin-bottom:10px;">${u.title}</h3>
        <div class="g3-vocab-grid" style="margin-bottom:10px;">
          ${u.vocab.map(v => `
            <button class="g3-vocab-card" data-say="${v.en}">
              <div style="display:flex; justify-content:center; align-items:center; min-height:64px;">${renderClayVisual(v.icon, 'md')}</div>
              <div class="g3-v-en">${v.en}</div>
              <div class="g3-v-vi">${v.vi}</div>
              <span class="g3-v-spk">🔊 Nghe</span>
            </button>
          `).join('')}
        </div>
        <div class="en-sample-list">
          ${u.structures.map(s => `<button class="en-sentence-chip" data-say="${s.replace(/"/g, '&quot;')}">🔊 ${s}</button>`).join('')}
        </div>
      </div>
    `).join('');

    stage.querySelectorAll('[data-say]').forEach(btn => {
      btn.onclick = () => sound.speak(btn.dataset.say.split('→')[0].trim(), 'en-US');
    });
  }

  function renderEnQuiz(stage, questions, id, title) {
    let idx = 0;
    let score = 0;
    let answered = false;
    const labels = ['A', 'B', 'C', 'D'];

    function draw() {
      if (idx >= questions.length) {
        recordLessonCompletion(id, score >= questions.length - 1 ? 3 : 2, 'primary');
        if (onStarsChange) onStarsChange();
        sound.playVictory();
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">🏆🌟</div>
            <h3>Hoàn thành ${title}: ${score}/${questions.length}</h3>
            <button class="btn-primary en-touch-btn" id="enq-redo">🔄 Làm lại</button>
          </div>
        `;
        stage.querySelector('#enq-redo').onclick = () => renderEnQuiz(stage, questions, id, title);
        return;
      }

      const q = questions[idx];
      answered = false;
      stage.innerHTML = `
        <div class="en-fc-meta">${title} • Câu ${idx + 1}/${questions.length}</div>
        <div class="hk1-q-card">
          <div class="hk1-q-prompt" style="font-size:1.2rem;">${q.prompt}</div>
          <div class="hk1-opt-grid" style="margin-top:12px;">
            ${q.options.map((op, oi) => `<button class="hk1-opt-btn" data-oi="${oi}"><strong>${labels[oi]}.</strong> ${op}</button>`).join('')}
          </div>
          <div class="en-inline-fb" id="enq-fb"></div>
        </div>
      `;

      const fb = stage.querySelector('#enq-fb');
      stage.querySelectorAll('.hk1-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const oi = Number(btn.dataset.oi);
          if (oi === q.answerIndex) {
            score++;
            btn.classList.add('right');
            sound.playCorrect();
          } else {
            btn.classList.add('wrong');
            const right = stage.querySelector(`.hk1-opt-btn[data-oi="${q.answerIndex}"]`);
            if (right) right.classList.add('right');
            sound.playWrong();
          }
          fb.innerHTML = `<span>💡 ${q.explanation}</span><button class="btn-primary en-touch-btn" id="enq-next">Tiếp →</button>`;
          fb.querySelector('#enq-next').onclick = () => { idx++; draw(); };
        };
      });
    }
    draw();
  }

  function renderEnMissing(stage, list) {
    let idx = 0;
    function draw() {
      if (idx >= list.length) {
        recordLessonCompletion('en2-hk1-missing', 3, 'primary');
        if (onStarsChange) onStarsChange();
        sound.playVictory();
        stage.innerHTML = `<div class="en-done-box"><div class="en-done-emoji">🔤🌟</div><h3>Xuất sắc! Hoàn thành 10/10 từ điền chữ cái!</h3><button class="btn-primary en-touch-btn" id="m-redo">🔄 Chơi lại</button></div>`;
        stage.querySelector('#m-redo').onclick = () => renderEnMissing(stage, list);
        return;
      }
      const item = list[idx];
      const opts = [item.answer, ...'aeiouptk'.split('').filter(c => c !== item.answer).slice(0, 3)].sort(() => Math.random() - 0.5);
      stage.innerHTML = `
        <div class="en-fc-wrap">
          <div class="en-fc-meta">Complete the missing letter • Từ ${idx + 1}/${list.length}</div>
          <div style="font-size:3.5rem;">${item.icon}</div>
          <div class="en-fc-vi">${item.vi}</div>
          <div class="missing-word">${item.masked}</div>
          <div class="en-fc-controls">
            ${opts.map(ch => `<button class="btn-secondary en-letter-btn" data-ch="${ch}">${ch}</button>`).join('')}
          </div>
        </div>
      `;
      stage.querySelectorAll('.en-letter-btn').forEach(btn => {
        btn.onclick = () => {
          if (btn.dataset.ch === item.answer) {
            sound.playCorrect();
            sound.speak(item.full, 'en-US');
            idx++;
            setTimeout(draw, 450);
          } else {
            sound.playWrong();
            btn.classList.add('wrong-shake');
          }
        };
      });
    }
    draw();
  }

  function renderEnReorder(stage, list) {
    let idx = 0;
    function draw() {
      if (idx >= list.length) {
        recordLessonCompletion('en2-hk1-reorder', 3, 'primary');
        if (onStarsChange) onStarsChange();
        sound.playVictory();
        stage.innerHTML = `<div class="en-done-box"><div class="en-done-emoji">📝🏆</div><h3>Tuyệt vời! Bé đã sắp xếp chuẩn cả 8 câu đề cương!</h3><button class="btn-primary en-touch-btn" id="r-redo">🔄 Làm lại</button></div>`;
        stage.querySelector('#r-redo').onclick = () => renderEnReorder(stage, list);
        return;
      }
      const item = list[idx];
      let pool = item.words.map((t, i) => ({ id: i, text: t }));
      let built = [];

      function renderInner() {
        const joined = built.map(b => b.text).join(' ');
        const isOk = built.length === item.words.length && joined === item.answer;
        stage.innerHTML = `
          <div class="en-fc-wrap">
            <div class="en-fc-meta">Reorder the words • Câu ${idx + 1}/${list.length}</div>
            <div class="sb-dropzone">${built.length ? built.map(b => `<span class="sb-chip">${b.text}</span>`).join('') : '<span class="sb-placeholder">Chạm từng mảnh từ theo đúng thứ tự...</span>'}</div>
            <div class="sb-pool">${pool.map(w => `<button class="btn-secondary sb-word-btn" data-id="${w.id}">${w.text}</button>`).join('')}</div>
            <div class="en-fc-controls" style="margin-top:14px;">
              <button class="btn-secondary en-touch-btn" id="r-reset">🔄 Xếp lại</button>
              ${isOk ? `<button class="btn-primary en-touch-btn" id="r-next">🎉 Đúng rồi! Câu tiếp →</button>` : ''}
            </div>
          </div>
        `;
        stage.querySelector('#r-reset').onclick = () => { built = []; pool = item.words.map((t, i) => ({ id: i, text: t })); renderInner(); };
        stage.querySelectorAll('.sb-word-btn').forEach(btn => {
          btn.onclick = () => {
            sound.playClick();
            const id = Number(btn.dataset.id);
            const found = pool.find(x => x.id === id);
            if (!found) return;
            built.push(found);
            pool = pool.filter(x => x.id !== id);
            if (built.length === item.words.length && built.map(b => b.text).join(' ') === item.answer) {
              sound.playCorrect();
              sound.speak(item.answer.replace(/\s+\./g, '.').replace(/\s+\?/g, '?'), 'en-US');
            }
            renderInner();
          };
        });
        const nextBtn = stage.querySelector('#r-next');
        if (nextBtn) nextBtn.onclick = () => { idx++; draw(); };
      }
      renderInner();
    }
    draw();
  }

  renderMain();
}
