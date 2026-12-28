// Trung tâm Ôn thi Cuối Học Kì 1 – Lớp 2 (Toán • Tiếng Việt • Tiếng Anh)
import { grade2Hk1Data } from './data/grade2Hk1.js';
import { extraMathExams7To15 } from './data/grade2MathExamsExtra.js';
import { tiktokMathExams16To19, tiktokVietExams7To9 } from './data/grade2TiktokExams.js';
import { mathKnttExamsPart1 } from './data/grade2MathKnttPart1.js';
import { mathKnttExamsPart2 } from './data/grade2MathKnttPart2.js';
import { vietExams2026_1To20 } from './data/grade2VietExams2026.js';
import { sound } from './audio.js';
import {
  recordLessonCompletion,
  saveExamSubmission,
  getExamSubmission,
  getAllExamHistory,
  getActiveProfileId,
  loadState
} from './storage.js';
import { pushToCloudNow } from './cloudSync.js';
import { renderClayVisual } from './clayIcons.js';
import { renderMathDiagram } from './mathDiagrams.js';
import { setScratchpadVisible } from './scratchpad.js';
import { isMapMode, toggleViewMode, renderViewModeToggleBtn } from './viewMode.js';

let remedialCache = null;
async function loadRemedialData() {
  if (remedialCache) return remedialCache;
  const res = await fetch('./data/math_grade2_remedial.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  remedialCache = await res.json();
  return remedialCache;
}

function getRemedialStorageKey() {
  return `matcha_coca_math_remedial_${getActiveProfileId()}_v1`;
}
function loadRemedialProgress() {
  try {
    const raw = localStorage.getItem(getRemedialStorageKey());
    if (raw) {
      const p = JSON.parse(raw);
      return {
        correctIds: Array.isArray(p.correctIds) ? p.correctIds : [],
        attempts: Number(p.attempts || 0),
        lastAt: p.lastAt || null
      };
    }
  } catch (e) {}
  return { correctIds: [], attempts: 0, lastAt: null };
}
function saveRemedialProgress(prog) {
  try {
    localStorage.setItem(getRemedialStorageKey(), JSON.stringify(prog));
  } catch (e) {}
}

function inferExamDiagram(prompt) {
  const p = String(prompt || '').toLowerCase();
  if (p.includes('5 cm, 4 cm và 6 cm')) {
    return { kind: 'polyline', points: ['A', 'B', 'C', 'D'], labels: ['5 cm', '4 cm', '6 cm'] };
  }
  if (p.includes('8 giờ 30 phút')) {
    return { kind: 'clock', hour: 8, minute: 30, period: '8 giờ 30 phút' };
  }
  if (p.includes('21 giờ')) {
    return { kind: 'clock', hour: 9, minute: 0, period: '21 giờ (Buổi tối)' };
  }
  if (p.includes('90 cm') && p.includes('35 cm')) {
    return { kind: 'rope-cut', total: '90 cm', cut: '35 cm', remain: '? cm' };
  }
  return null;
}

export function renderGrade2Hk1Hub(container, { onBack, onStarsChange }) {
  let activeSubject = 'math'; // 'math' | 'viet' | 'english' | 'remedial'
  let mathFilter = 'all'; // 'all' | 'todo' | 'done'
  let vietFilter = 'all'; // 'all' | 'todo' | 'done'
  let timerInterval = null;

  const allMathExams = [...grade2Hk1Data.mathExams, ...extraMathExams7To15, ...tiktokMathExams16To19, ...mathKnttExamsPart1, ...mathKnttExamsPart2];
  const allVietExams = [...grade2Hk1Data.vietnameseExams, ...tiktokVietExams7To9, ...vietExams2026_1To20];

  function formatShortDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mi = String(d.getMinutes()).padStart(2, '0');
      return `${hh}:${mi} ${dd}/${mm}`;
    } catch (e) {
      return '';
    }
  }

  function getExamRecord(examId) {
    const st = loadState();
    const hist = st.examHistory && st.examHistory[examId];
    if (hist) return hist;
    const comp = st.completedLessons && st.completedLessons[examId];
    if (comp) {
      return {
        examId,
        stars: comp.stars || 1,
        score10: null,
        submittedAt: comp.date || null,
        legacyOnly: true
      };
    }
    return null;
  }

  function countDone(examList) {
    const st = loadState();
    const hist = st.examHistory || {};
    const comp = st.completedLessons || {};
    return examList.filter(ex => Boolean(hist[ex.id] || comp[ex.id])).length;
  }

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderMain() {
    clearTimer();
    setScratchpadVisible(true);
    const mathDone = countDone(allMathExams);
    const vietDone = countDone(allVietExams);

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
            <p style="margin-top:4px; opacity:0.95;">📊 Tiến độ hiện tại: <strong>Toán ${mathDone}/${allMathExams.length} đề</strong> • <strong>Tiếng Việt ${vietDone}/${allVietExams.length} đề</strong> • <strong>Đề cương Tiếng Anh (Full Part A–B–C)</strong> • <strong>Bù lỗ hổng Toán (30 câu)</strong></p>
          </div>
        </section>

        <div class="hk1-subject-tabs">
          <button class="hk1-tab ${activeSubject === 'math' ? 'active' : ''}" data-sub="math">🧮 Toán (${mathDone}/${allMathExams.length})</button>
          <button class="hk1-tab ${activeSubject === 'viet' ? 'active' : ''}" data-sub="viet">📖 Tiếng Việt (${vietDone}/${allVietExams.length})</button>
          <button class="hk1-tab ${activeSubject === 'english' ? 'active' : ''}" data-sub="english">🇬🇧 Tiếng Anh (Đề cương U1–8)</button>
          <button class="hk1-tab ${activeSubject === 'remedial' ? 'active' : ''}" data-sub="remedial">🩺 Bù lỗ hổng Toán <span class="remedial-tab-badge">30 câu</span></button>
        </div>

        <div id="hk1-body"></div>
      </div>
    `;

    container.querySelector('#hk1-back').onclick = () => {
      clearTimer();
      setScratchpadVisible(false);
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
    else if (activeSubject === 'remedial') renderMathRemedial(body);
    else renderEnglishOutline(body);
  }

  // ===================== 1. MÔN TOÁN (TRỌN BỘ 55 ĐỀ CHUẨN GIẤY THI) =====================

  function parseVerticalCalc(label) {
    const m = String(label || '').match(/(\d+)\s*([+\-−])\s*(\d+)/);
    if (!m) return null;
    return { a: m[1], op: m[2] === '-' ? '−' : m[2], b: m[3] };
  }

  function parseCompareSides(task) {
    if (task.left && task.right) return { left: task.left, right: task.right };
    const cleaned = String(task.label || '').replace(/^[^:]+:\s*/, '');
    const parts = cleaned.split(/…|\.{3,}/);
    if (parts.length >= 2) {
      return { left: parts[0].trim(), right: parts[1].trim() };
    }
    return { left: cleaned, right: '' };
  }

  function renderMathList(body) {
    const mapMode = isMapMode();
    const total = allMathExams.length;
    const enriched = allMathExams.map((ex, i) => ({ ex, i, rec: getExamRecord(ex.id) }));
    const doneCount = enriched.filter(x => Boolean(x.rec)).length;
    const todoCount = total - doneCount;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const visible = enriched.filter(x => {
      if (mathFilter === 'done') return Boolean(x.rec);
      if (mathFilter === 'todo') return !x.rec;
      return true;
    });

    body.innerHTML = `
      <div class="hk1-progress-card">
        <div class="hk1-progress-top">
          <div>
            <div class="hk1-progress-title">📊 Tiến độ ôn tập Toán Lớp 2: <strong>${doneCount}/${total} đề</strong> (${pct}%)</div>
            <div class="hk1-progress-sub">${doneCount > 0 ? 'Bấm vào đề có dấu ✅ để xem lại điểm và bài làm đã chấm của bé.' : 'Bé hãy chọn Đề 1 để bắt đầu làm bài và lưu lịch sử điểm nhé!'}</div>
          </div>
          ${renderViewModeToggleBtn('btn-hk1-math-view')}
        </div>
        <div class="hk1-progress-bar-track"><div class="hk1-progress-bar-fill" style="width:${pct}%"></div></div>
        <div class="hk1-filter-pills">
          <button type="button" class="hk1-filter-pill ${mathFilter === 'all' ? 'active' : ''}" data-mf="all">Tất cả (${total})</button>
          <button type="button" class="hk1-filter-pill ${mathFilter === 'todo' ? 'active' : ''}" data-mf="todo">⏳ Chưa làm (${todoCount})</button>
          <button type="button" class="hk1-filter-pill ${mathFilter === 'done' ? 'active' : ''}" data-mf="done">✅ Đã làm (${doneCount})</button>
        </div>
      </div>
      ${visible.length === 0 ? `
        <div class="hk1-empty-filter">
          ${mathFilter === 'done' ? '📝 Bé chưa hoàn thành đề Toán nào. Hãy chuyển sang "⏳ Chưa làm" để bắt đầu nhé!' : '🏆 Tuyệt vời! Bé đã hoàn thành tất cả các đề Toán!'}
        </div>
      ` : mapMode ? `
        <div class="adventure-map">
          ${visible.map(({ ex, i, rec }, vi) => {
            const posPattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
            const posCls = posPattern[vi % posPattern.length];
            const scoreBadge = rec
              ? (rec.score10 !== null && rec.score10 !== undefined ? `✅ ${rec.score10}/10đ` : `✅ ${'⭐'.repeat(rec.stars || 1)}`)
              : `⏳ Chưa làm • ⏱️ ${ex.durationMin}p`;
            return `
              <div class="adv-row ${posCls}">
                <button type="button" class="adv-node lesson-card hk1-exam-card ${rec ? 'hk1-exam-done' : ''}" data-idx="${i}">
                  <span class="adv-step-num ${rec ? 'hk1-done-badge' : ''}">Đề ${i + 1} • ${scoreBadge}</span>
                  <span class="lesson-icon">${renderClayVisual('🧮', 'sm')}</span>
                  <div class="adv-node-info">
                    <div class="adv-node-title">${ex.title}</div>
                    <div class="adv-node-sub">${rec ? `Đã chấm${rec.submittedAt ? ` lúc ${formatShortDate(rec.submittedAt)}` : ''} • Bấm xem lại bài` : `${ex.mcQuestions.length} câu Trắc nghiệm + ${ex.writtenTasks.length} bài Tự luận`}</div>
                  </div>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="lesson-list">
          ${visible.map(({ ex, i, rec }) => `
            <button class="lesson-card hk1-exam-card ${rec ? 'hk1-exam-done' : ''}" data-idx="${i}">
              <div class="lesson-card-head">
                <span class="lesson-icon">${renderClayVisual('🧮', 'sm')}</span>
                ${rec
                  ? `<span class="hk1-done-badge">✅ ${rec.score10 !== null && rec.score10 !== undefined ? `${rec.score10}/10 điểm` : `${'⭐'.repeat(rec.stars || 1)}`}</span>`
                  : `<span class="hk1-todo-badge">⏳ Chưa làm • ${ex.durationMin}p</span>`}
              </div>
              <div class="lesson-name">${ex.title}</div>
              <div class="lesson-type-tag">
                ${rec
                  ? `📋 Đã làm${rec.attempts ? ` (${rec.attempts} lần)` : ''}${rec.submittedAt ? ` • ${formatShortDate(rec.submittedAt)}` : ''} • Bấm xem lại bài`
                  : `${ex.mcQuestions.length} câu Trắc nghiệm + ${ex.writtenTasks.length} bài Tự luận`}
              </div>
            </button>
          `).join('')}
        </div>
      `}
    `;
    const mvBtn = body.querySelector('#btn-hk1-math-view');
    if (mvBtn) mvBtn.onclick = () => { sound.playClick(); toggleViewMode(); renderMathList(body); };
    body.querySelectorAll('[data-mf]').forEach(btn => {
      btn.onclick = () => { sound.playClick(); mathFilter = btn.dataset.mf; renderMathList(body); };
    });
    body.querySelectorAll('.hk1-exam-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        renderMathExam(body, allMathExams[Number(btn.dataset.idx)], Number(btn.dataset.idx) + 1, { reviewSaved: true });
      };
    });
  }

  function renderMathExam(body, exam, examNum = 1, { reviewSaved = true } = {}) {
    clearTimer();
    const savedRec = reviewSaved ? getExamSubmission(exam.id) : null;
    let secondsLeft = (exam.durationMin || 40) * 60;
    const mcSelected = savedRec && savedRec.answers && savedRec.answers.mcSelected ? { ...savedRec.answers.mcSelected } : {};
    const writtenValues = savedRec && savedRec.answers && savedRec.answers.writtenValues ? { ...savedRec.answers.writtenValues } : {};
    let submitted = Boolean(savedRec);
    let finalScore10 = savedRec ? savedRec.score10 : null;
    let teacherComment = savedRec ? (savedRec.teacherComment || '') : '';
    let savedAtText = savedRec ? formatShortDate(savedRec.submittedAt) : '';
    let attemptsCount = savedRec ? (savedRec.attempts || 1) : 0;
    const profileName = (loadState().profile && loadState().profile.name) || 'Bé Matcha';

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function captureInputs() {
      body.querySelectorAll('.hk1-written-in').forEach(inp => {
        writtenValues[Number(inp.dataset.ti)] = inp.value;
      });
    }

    function draw() {
      const labels = ['A', 'B', 'C', 'D'];
      const calcTasks = exam.writtenTasks.map((t, ti) => ({ ...t, ti })).filter(t => t.type === 'calc');
      const compareTasks = exam.writtenTasks.map((t, ti) => ({ ...t, ti })).filter(t => t.type === 'compare');
      const wordTasks = exam.writtenTasks.map((t, ti) => ({ ...t, ti })).filter(t => t.type !== 'calc' && t.type !== 'compare');
      let sectionNo = 1;

      body.innerHTML = `
        <div class="hk1-paper real-exam-sheet">
          <div class="hk1-paper-head">
            <button class="btn-icon-back" id="m-back-list">← Danh sách ${allMathExams.length} đề Toán</button>
            <div class="hk1-timer-pill" id="m-timer">${submitted ? `✅ Đã chấm • ${finalScore10}/10` : `⏱️ ${formatTime(secondsLeft)}`}</div>
          </div>

          ${submitted && savedAtText ? `
            <div class="hk1-review-banner">
              <span>📋 <strong>Đang xem lại bài làm đã lưu</strong> (${savedAtText}${attemptsCount > 1 ? ` • Lần làm thứ ${attemptsCount}` : ''})</span>
              <button type="button" class="btn-secondary" id="btn-redo-math-top" style="padding:6px 12px; font-size:0.84rem;">🔄 Làm lại đề mới</button>
            </div>
          ` : ''}

          <div class="exam-sheet-masthead">
            <div class="esm-col">
              <div class="esm-school">PHÒNG GD &amp; ĐT HÀ NỘI</div>
              <div class="esm-school">TRƯỜNG TIỂU HỌC MATCHA – COCA</div>
              <div class="esm-de-badge">ĐỀ SỐ ${examNum}</div>
            </div>
            <div class="esm-col esm-right">
              <div class="esm-title">ĐỀ KIỂM TRA CUỐI HỌC KÌ I</div>
              <div class="esm-sub">NĂM HỌC: 2026 – 2027</div>
              <div class="esm-sub"><strong>Môn: Toán – Khối 2</strong> (Thời gian: ${exam.durationMin || 40} phút)</div>
            </div>
          </div>

          <div class="exam-student-row">
            <span>Họ và tên: <strong>${profileName}</strong></span>
            <span>Lớp: <strong>2</strong></span>
          </div>

          <div class="exam-grade-box">
            <div class="egb-score">
              <div class="egb-label">ĐIỂM</div>
              <div class="egb-val">${finalScore10 !== null ? `${finalScore10}/10` : '...... / 10'}</div>
            </div>
            <div class="egb-note">
              <div class="egb-label">NHẬN XÉT CỦA GIÁO VIÊN</div>
              <div class="egb-comment">${teacherComment || 'Bé hãy làm cẩn thận, dùng Bảng nháp ở góc trái dưới để đặt tính rồi khoanh tròn đáp án đúng nhé!'}</div>
            </div>
          </div>

          <h3 class="hk1-part-title">PHẦN I. TRẮC NGHIỆM <small style="font-weight:700; opacity:0.85;">(Khoanh vào chữ cái đặt trước câu trả lời đúng)</small></h3>
          <div class="hk1-q-list">
            ${exam.mcQuestions.map((q, qi) => `
              <div class="hk1-q-card exam-q-paper">
                <div class="hk1-q-prompt"><strong>Câu ${qi + 1}.</strong> ${q.prompt}</div>
                ${renderMathDiagram(q.diagram || inferExamDiagram(q.prompt))}
                <div class="hk1-opt-grid">
                  ${q.options.map((op, oi) => {
                    let cls = 'hk1-opt-btn exam-circle-opt';
                    if (mcSelected[qi] === oi) cls += ' chosen';
                    if (submitted) {
                      if (oi === q.answerIndex) cls += ' right';
                      else if (mcSelected[qi] === oi) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}" ${submitted ? 'disabled' : ''}><span class="exam-circle-letter">${labels[oi]}</span> <span>${op}</span></button>`;
                  }).join('')}
                </div>
                ${submitted ? `<div class="hk1-exp">💡 <strong>Giải thích:</strong> ${q.explanation}</div>` : ''}
              </div>
            `).join('')}
          </div>

          <h3 class="hk1-part-title" style="margin-top:24px;">PHẦN II. TỰ LUẬN</h3>

          ${calcTasks.length ? `
            <div class="hk1-q-card exam-q-paper">
              <div class="hk1-q-prompt"><strong>Bài ${sectionNo++}. Đặt tính rồi tính:</strong></div>
              <div class="vert-calc-grid">
                ${calcTasks.map(t => {
                  const p = parseVerticalCalc(t.label);
                  const val = writtenValues[t.ti] || '';
                  const isOk = submitted && val.replace(/\s+/g, '') === t.answer;
                  return `
                    <div class="vert-calc-box ${submitted ? (isOk ? 'vc-right' : 'vc-wrong') : ''}">
                      ${p ? `
                        <div class="vc-expr-top">${p.a}</div>
                        <div class="vc-expr-bot"><span class="vc-op">${p.op}</span><span>${p.b}</span></div>
                        <div class="vc-line"></div>
                      ` : `<div style="font-weight:800; margin-bottom:6px;">${t.label}</div>`}
                      <input type="text" inputmode="numeric" class="hk1-written-in vc-input" data-ti="${t.ti}" value="${val.replace(/"/g, '&quot;')}" placeholder="?" ${submitted ? 'disabled' : ''} />
                      ${submitted ? `<div class="vc-fb">${isOk ? '✅ Đúng' : `❌ Đáp án: ${t.answer}`}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          ${compareTasks.length ? `
            <div class="hk1-q-card exam-q-paper">
              <div class="hk1-q-prompt"><strong>Bài ${sectionNo++}. Điền dấu &gt; , &lt; , = thích hợp vào chỗ chấm:</strong></div>
              <div class="compare-exam-grid">
                ${compareTasks.map(t => {
                  const sides = parseCompareSides(t);
                  const chosen = writtenValues[t.ti] || '';
                  const isOk = submitted && chosen === t.answer;
                  return `
                    <div class="compare-exam-row ${submitted ? (isOk ? 'vc-right' : 'vc-wrong') : ''}">
                      <span class="cmp-side">${sides.left}</span>
                      <div class="cmp-btn-group">
                        ${['>', '<', '='].map(sym => `
                          <button type="button" class="cmp-sign-btn ${chosen === sym ? 'active' : ''}" data-ti="${t.ti}" data-sym="${sym}" ${submitted ? 'disabled' : ''}>${sym}</button>
                        `).join('')}
                      </div>
                      <span class="cmp-side">${sides.right}</span>
                      ${submitted ? `<div class="cmp-fb">${isOk ? '✅ Đúng' : `❌ Đúng: ${t.answer}`}${t.explanation ? ` <small>(${t.explanation})</small>` : ''}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          ${wordTasks.map(t => {
            const val = writtenValues[t.ti] || '';
            const isOk = submitted && val.replace(/\s+/g, '') === t.answer;
            return `
              <div class="hk1-q-card exam-q-paper word-problem-sheet">
                <div class="hk1-q-prompt"><strong>Bài ${sectionNo++}.</strong> ${t.label}</div>
                ${t.diagram ? renderMathDiagram(t.diagram) : ''}
                <div class="wp-notebook-box">
                  <div class="wp-heading">Bài giải</div>
                  <div class="wp-answer-line">
                    <span>Đáp số:</span>
                    <input type="text" inputmode="numeric" class="form-input hk1-written-in" data-ti="${t.ti}" value="${val.replace(/"/g, '&quot;')}" placeholder="Nhập số..." style="max-width:140px; text-align:center; font-weight:900;" ${submitted ? 'disabled' : ''} />
                    ${t.unit ? `<span style="font-weight:900; color:#1E293B;">${t.unit}</span>` : ''}
                    ${submitted ? `<span style="font-weight:900; color:${isOk ? '#15803D' : '#DC2626'};">${isOk ? '✅ Chính xác!' : `❌ Đáp số đúng: ${t.answer} ${t.unit || ''}`}</span>` : ''}
                  </div>
                </div>
                ${t.solution ? `
                  <details class="parent-tip-box" style="margin-top:10px;" ${submitted ? 'open' : ''}>
                    <summary>📘 Xem bài giải trình bày chuẩn trên lớp</summary>
                    <p style="white-space:pre-line;">${t.solution}</p>
                  </details>
                ` : ''}
              </div>
            `;
          }).join('')}

          <div class="hk1-submit-bar">
            ${!submitted
              ? `<button class="btn-primary en-touch-btn" id="btn-submit-math">✅ Nộp bài &amp; Chấm điểm thang 10</button>`
              : `<div id="math-score-box" class="hk1-score-banner">🎉 Đạt <strong>${finalScore10}/10 điểm</strong> • ${teacherComment}</div>
                 <button class="btn-secondary en-touch-btn" id="btn-redo-math">🔄 Làm lại đề này</button>`
            }
          </div>
        </div>
      `;

      body.querySelector('#m-back-list').onclick = () => { clearTimer(); sound.playClick(); renderMain(); };
      const topRedo = body.querySelector('#btn-redo-math-top');
      if (topRedo) topRedo.onclick = () => { sound.playClick(); renderMathExam(body, exam, examNum, { reviewSaved: false }); };

      body.querySelectorAll('.hk1-opt-btn').forEach(btn => {
        btn.onclick = () => {
          captureInputs();
          sound.playClick();
          mcSelected[Number(btn.dataset.qi)] = Number(btn.dataset.oi);
          draw();
        };
      });

      body.querySelectorAll('.cmp-sign-btn').forEach(btn => {
        btn.onclick = () => {
          captureInputs();
          sound.playClick();
          writtenValues[Number(btn.dataset.ti)] = btn.dataset.sym;
          draw();
        };
      });

      const subBtn = body.querySelector('#btn-submit-math');
      if (subBtn) {
        subBtn.onclick = () => {
          captureInputs();
          clearTimer();

          let mcRight = 0;
          exam.mcQuestions.forEach((q, qi) => { if (mcSelected[qi] === q.answerIndex) mcRight++; });

          let wRight = 0;
          exam.writtenTasks.forEach((t, ti) => {
            const userVal = String(writtenValues[ti] || '').replace(/\s+/g, '');
            if (userVal === t.answer) wRight++;
          });

          const total = exam.mcQuestions.length + exam.writtenTasks.length;
          const got = mcRight + wRight;
          finalScore10 = Math.round((got / total) * 100) / 10;
          teacherComment = finalScore10 >= 9
            ? 'Hoàn thành xuất sắc! Bé làm bài rất chắc chắn và cẩn thận.'
            : finalScore10 >= 7
              ? 'Hoàn thành tốt! Bé xem lại các câu sai bên dưới để đạt điểm 10 nhé.'
              : 'Cần ôn thêm các dạng tính nhẩm & lời văn ở tab Bù lỗ hổng Toán nhé!';

          const stars = finalScore10 >= 8.5 ? 3 : finalScore10 >= 5 ? 2 : 1;
          const savedEntry = saveExamSubmission(exam.id, {
            subject: 'math',
            title: exam.title,
            score10: finalScore10,
            got,
            total,
            stars,
            teacherComment,
            answers: { mcSelected: { ...mcSelected }, writtenValues: { ...writtenValues } }
          });
          savedAtText = savedEntry ? formatShortDate(savedEntry.submittedAt) : formatShortDate(new Date().toISOString());
          attemptsCount = savedEntry ? savedEntry.attempts : 1;
          recordLessonCompletion(exam.id, stars, 'primary');
          pushToCloudNow();
          if (onStarsChange) onStarsChange();
          sound.playVictory();
          submitted = true;
          // Cập nhật số đề đã làm trên tab Toán ngay lập tức
          const mathTabBtn = container.querySelector('.hk1-tab[data-sub="math"]');
          if (mathTabBtn) mathTabBtn.textContent = `🧮 Toán (${countDone(allMathExams)}/${allMathExams.length})`;
          draw();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
      }

      const redoBtn = body.querySelector('#btn-redo-math');
      if (redoBtn) redoBtn.onclick = () => { sound.playClick(); renderMathExam(body, exam, examNum, { reviewSaved: false }); };
    }

    draw();
    if (!submitted) {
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
  }

  // ===================== 2. MÔN TIẾNG VIỆT =====================
  function renderVietList(body) {
    const mapMode = isMapMode();
    const total = allVietExams.length;
    const enriched = allVietExams.map((ex, i) => ({ ex, i, rec: getExamRecord(ex.id) }));
    const doneCount = enriched.filter(x => Boolean(x.rec)).length;
    const todoCount = total - doneCount;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const visible = enriched.filter(x => {
      if (vietFilter === 'done') return Boolean(x.rec);
      if (vietFilter === 'todo') return !x.rec;
      return true;
    });

    body.innerHTML = `
      <div class="hk1-progress-card">
        <div class="hk1-progress-top">
          <div>
            <div class="hk1-progress-title">📊 Tiến độ ôn tập Tiếng Việt Lớp 2: <strong>${doneCount}/${total} đề</strong> (${pct}%)</div>
            <div class="hk1-progress-sub">${doneCount > 0 ? 'Bấm vào đề có dấu ✅ để xem lại điểm, bài đọc hiểu, chính tả và đoạn văn bé đã viết.' : 'Bé hãy chọn một đề Tiếng Việt để bắt đầu ôn tập và lưu lịch sử điểm nhé!'}</div>
          </div>
          ${renderViewModeToggleBtn('btn-hk1-viet-view')}
        </div>
        <div class="hk1-progress-bar-track"><div class="hk1-progress-bar-fill" style="width:${pct}%"></div></div>
        <div class="hk1-filter-pills">
          <button type="button" class="hk1-filter-pill ${vietFilter === 'all' ? 'active' : ''}" data-vf="all">Tất cả (${total})</button>
          <button type="button" class="hk1-filter-pill ${vietFilter === 'todo' ? 'active' : ''}" data-vf="todo">⏳ Chưa làm (${todoCount})</button>
          <button type="button" class="hk1-filter-pill ${vietFilter === 'done' ? 'active' : ''}" data-vf="done">✅ Đã làm (${doneCount})</button>
        </div>
      </div>
      ${visible.length === 0 ? `
        <div class="hk1-empty-filter">
          ${vietFilter === 'done' ? '📝 Bé chưa hoàn thành đề Tiếng Việt nào. Hãy chọn "⏳ Chưa làm" để bắt đầu nhé!' : '🏆 Xuất sắc! Bé đã hoàn thành tất cả các đề Tiếng Việt!'}
        </div>
      ` : mapMode ? `
        <div class="adventure-map">
          ${visible.map(({ ex, i, rec }, vi) => {
            const posPattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
            const posCls = posPattern[vi % posPattern.length];
            const badge = rec
              ? (rec.score10 !== null && rec.score10 !== undefined ? `✅ ${rec.score10}/10đ` : `✅ ${'⭐'.repeat(rec.stars || 1)}`)
              : '⏳ Chưa làm • ⏱️ 40p';
            return `
              <div class="adv-row ${posCls}">
                <button type="button" class="adv-node lesson-card hk1-exam-card ${rec ? 'hk1-exam-done' : ''}" data-idx="${i}">
                  <span class="adv-step-num ${rec ? 'hk1-done-badge' : ''}">Đề ${i + 1} • ${badge}</span>
                  <span class="lesson-icon">${renderClayVisual('📖', 'sm')}</span>
                  <div class="adv-node-info">
                    <div class="adv-node-title">${ex.title}</div>
                    <div class="adv-node-sub">${rec ? `Đã chấm${rec.submittedAt ? ` lúc ${formatShortDate(rec.submittedAt)}` : ''} • Bấm xem lại bài` : 'Đọc hiểu • Chính tả • Tập làm văn 3–4 câu'}</div>
                  </div>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="lesson-list">
          ${visible.map(({ ex, i, rec }) => `
            <button class="lesson-card hk1-exam-card ${rec ? 'hk1-exam-done' : ''}" data-idx="${i}">
              <div class="lesson-card-head">
                <span class="lesson-icon">${renderClayVisual('📖', 'sm')}</span>
                ${rec
                  ? `<span class="hk1-done-badge">✅ ${rec.score10 !== null && rec.score10 !== undefined ? `${rec.score10}/10 điểm` : `${'⭐'.repeat(rec.stars || 1)}`}</span>`
                  : `<span class="hk1-todo-badge">⏳ Chưa làm • 40p</span>`}
              </div>
              <div class="lesson-name">${ex.title}</div>
              <div class="lesson-type-tag">
                ${rec
                  ? `📋 Đã làm${rec.attempts ? ` (${rec.attempts} lần)` : ''}${rec.submittedAt ? ` • ${formatShortDate(rec.submittedAt)}` : ''} • Bấm xem lại bài`
                  : 'Đọc hiểu • Chính tả • Tập làm văn 3–4 câu'}
              </div>
            </button>
          `).join('')}
        </div>
      `}
      <div class="batch2-notice" style="margin-top:16px;">
        <span>ℹ️</span>
        <div>${grade2Hk1Data.meta.noteTv12}</div>
      </div>
    `;
    const vvBtn = body.querySelector('#btn-hk1-viet-view');
    if (vvBtn) vvBtn.onclick = () => { sound.playClick(); toggleViewMode(); renderVietList(body); };
    body.querySelectorAll('[data-vf]').forEach(btn => {
      btn.onclick = () => { sound.playClick(); vietFilter = btn.dataset.vf; renderVietList(body); };
    });
    body.querySelectorAll('.hk1-exam-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        renderVietExam(body, allVietExams[Number(btn.dataset.idx)], { reviewSaved: true });
      };
    });
  }

  function renderVietExam(body, exam, { reviewSaved = true } = {}) {
    const savedRec = reviewSaved ? getExamSubmission(exam.id) : null;
    const selected = savedRec && savedRec.answers && savedRec.answers.selected ? { ...savedRec.answers.selected } : {};
    const spellSel = savedRec && savedRec.answers && savedRec.answers.spellSel ? { ...savedRec.answers.spellSel } : {};
    let essayText = (savedRec && savedRec.answers && savedRec.answers.essayText) || '';
    let checked = Boolean(savedRec);
    let savedScoreSummary = savedRec
      ? `🎉 Đạt <strong>${savedRec.got}/${savedRec.total}</strong> (${savedRec.score10}/10 điểm) — ${'⭐'.repeat(savedRec.stars || 1)}`
      : '';
    let savedAtText = savedRec ? formatShortDate(savedRec.submittedAt) : '';
    let attemptsCount = savedRec ? (savedRec.attempts || 1) : 0;

    function captureEssay() {
      const ta = body.querySelector('#v-essay-input');
      if (ta) essayText = ta.value;
    }

    function draw() {
      const labels = ['A', 'B', 'C', 'D'];
      body.innerHTML = `
        <div class="hk1-paper">
          <div class="hk1-paper-head">
            <button class="btn-icon-back" id="v-back-list">← Danh sách ${allVietExams.length} đề Tiếng Việt</button>
            <button class="btn-secondary" id="v-read-aloud">🔊 Đọc bài văn</button>
          </div>
          ${checked && savedAtText ? `
            <div class="hk1-review-banner">
              <span>📋 <strong>Đang xem lại bài làm đã lưu</strong> (${savedAtText}${attemptsCount > 1 ? ` • Lần làm thứ ${attemptsCount}` : ''})</span>
              <button type="button" class="btn-secondary" id="btn-redo-viet-top" style="padding:6px 12px; font-size:0.84rem;">🔄 Làm lại đề mới</button>
            </div>
          ` : ''}
          <h2 class="hk1-paper-title">${exam.title}</h2>

          <div class="hk1-passage-box">
            <p style="white-space: pre-line;">${exam.passage}</p>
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
            <textarea id="v-essay-input" class="form-textarea" rows="4" placeholder="Bé có thể gõ thử đoạn văn 3–4 câu của mình vào đây..." ${checked ? 'readonly' : ''}>${essayText.replace(/</g, '&lt;')}</textarea>
            <details class="parent-tip-box" style="margin-top:10px;">
              <summary>✨ Xem đoạn văn mẫu tham khảo</summary>
              <p>${exam.writing.sample}</p>
            </details>
          </div>

          <div class="hk1-submit-bar">
            ${!checked
              ? `<button class="btn-primary en-touch-btn" id="btn-check-viet">✅ Kiểm tra &amp; Lưu bài làm</button>`
              : `<div id="viet-score-box" class="hk1-score-banner">${savedScoreSummary}</div>
                 <button class="btn-secondary en-touch-btn" id="btn-redo-viet">🔄 Làm lại đề này</button>`
            }
          </div>
        </div>
      `;

      body.querySelector('#v-back-list').onclick = () => { sound.playClick(); renderMain(); };
      body.querySelector('#v-read-aloud').onclick = () => sound.speak(exam.passage, 'vi-VN');
      const topRedo = body.querySelector('#btn-redo-viet-top');
      if (topRedo) topRedo.onclick = () => { sound.playClick(); renderVietExam(body, exam, { reviewSaved: false }); };

      body.querySelectorAll('.hk1-opt-btn').forEach(btn => {
        btn.onclick = () => { captureEssay(); sound.playClick(); selected[Number(btn.dataset.qi)] = Number(btn.dataset.oi); draw(); };
      });
      body.querySelectorAll('.hk1-sp-btn').forEach(btn => {
        btn.onclick = () => { captureEssay(); sound.playClick(); spellSel[Number(btn.dataset.si)] = btn.dataset.val; draw(); };
      });

      const checkBtn = body.querySelector('#btn-check-viet');
      if (checkBtn) {
        checkBtn.onclick = () => {
          captureEssay();
          let ok1 = 0;
          exam.questions.forEach((q, qi) => { if (selected[qi] === q.answerIndex) ok1++; });
          let ok2 = 0;
          exam.spelling.items.forEach((it, si) => { if (spellSel[si] === it.answer) ok2++; });
          const total = exam.questions.length + exam.spelling.items.length;
          const got = ok1 + ok2;
          const score10 = total ? Math.round((got / total) * 100) / 10 : 10;
          const stars = got >= total - 1 ? 3 : got >= Math.ceil(total / 2) ? 2 : 1;
          savedScoreSummary = `🎉 Đạt <strong>${got}/${total}</strong> (${score10}/10 điểm • Đọc hiểu ${ok1}/${exam.questions.length} • Chính tả ${ok2}/${exam.spelling.items.length}) — ${'⭐'.repeat(stars)}`;

          const savedEntry = saveExamSubmission(exam.id, {
            subject: 'viet',
            title: exam.title,
            score10,
            got,
            total,
            stars,
            answers: { selected: { ...selected }, spellSel: { ...spellSel }, essayText }
          });
          savedAtText = savedEntry ? formatShortDate(savedEntry.submittedAt) : formatShortDate(new Date().toISOString());
          attemptsCount = savedEntry ? savedEntry.attempts : 1;
          recordLessonCompletion(exam.id, stars, 'primary');
          pushToCloudNow();
          if (onStarsChange) onStarsChange();
          sound.playVictory();
          checked = true;
          const vietTabBtn = container.querySelector('.hk1-tab[data-sub="viet"]');
          if (vietTabBtn) vietTabBtn.textContent = `📖 Tiếng Việt (${countDone(allVietExams)}/${allVietExams.length})`;
          draw();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
      }
      const redoBtn = body.querySelector('#btn-redo-viet');
      if (redoBtn) redoBtn.onclick = () => renderVietExam(body, exam, { reviewSaved: false });
    }

    draw();
  }

  // ===================== 3. MÔN TIẾNG ANH (ĐỀ CƯƠNG UNIT 1–8) =====================
  const EN_OUTLINE_PARTS = [
    { key: 'listening', id: 'en2-hk1-listen', label: '🎧 Part A: Listening (8 câu)' },
    { key: 'odd', id: 'en2-hk1-odd', label: '🔍 B1: Odd One Out (10 câu)' },
    { key: 'look', id: 'en2-hk1-look', label: '👀 B2: Look & Choose (5 câu)' },
    { key: 'match', id: 'en2-hk1-match', label: '🔗 B3–5: Read & Match (13 câu)' },
    { key: 'best', id: 'en2-hk1-best', label: '✅ B6: Trắc nghiệm (7 câu)' },
    { key: 'write', id: 'en2-hk1-write', label: '✍️ C1: Look & Write (8 câu)' },
    { key: 'missing', id: 'en2-hk1-missing', label: '🔤 C2: Điền chữ cái (10 từ)' },
    { key: 'reorder', id: 'en2-hk1-reorder', label: '📝 C3: Xếp câu (8 câu)' }
  ];

  function renderEnglishOutline(body) {
    const en = grade2Hk1Data.englishOutline;
    let subMode = 'vocab'; // vocab | listening | odd | look | match | best | write | missing | reorder

    function draw() {
      const comp = loadState().completedLessons || {};
      const enDone = EN_OUTLINE_PARTS.filter(p => Boolean(comp[p.id])).length;
      const enPct = Math.round((enDone / EN_OUTLINE_PARTS.length) * 100);

      body.innerHTML = `
        <div class="hk1-paper">
          <h2 class="hk1-paper-title">🇬🇧 ${en.title}</h2>
          <div class="hk1-progress-card" style="margin-bottom:14px;">
            <div class="hk1-progress-top">
              <div class="hk1-progress-title">📊 Tiến độ Đề cương Tiếng Anh Lớp 2: <strong>${enDone}/${EN_OUTLINE_PARTS.length} phần bài tập</strong> (${enPct}%)</div>
              <span class="hk1-done-badge">${enDone === EN_OUTLINE_PARTS.length ? '🏆 Hoàn thành 100%' : `Còn ${EN_OUTLINE_PARTS.length - enDone} phần chưa làm`}</span>
            </div>
            <div class="hk1-progress-bar-track"><div class="hk1-progress-bar-fill" style="width:${enPct}%"></div></div>
          </div>
          <div class="en-mode-tabs" style="margin-bottom:16px;">
            <button class="en-mode-tab ${subMode === 'vocab' ? 'active' : ''}" data-m="vocab">📚 Từ vựng &amp; Mẫu câu (U1–8)</button>
            ${EN_OUTLINE_PARTS.map(p => {
              const done = Boolean(comp[p.id]);
              return `<button class="en-mode-tab ${subMode === p.key ? 'active' : ''} ${done ? 'hk1-exam-done' : ''}" data-m="${p.key}">${done ? '✅ ' : ''}${p.label}</button>`;
            }).join('')}
          </div>
          <div id="en2-hk1-stage"></div>
        </div>
      `;

      body.querySelectorAll('.en-mode-tab').forEach(b => {
        b.onclick = () => { sound.playClick(); subMode = b.dataset.m; draw(); };
      });

      const stage = body.querySelector('#en2-hk1-stage');
      if (subMode === 'vocab') renderEnVocab(stage, en.units);
      else if (subMode === 'listening') renderEnVisualQuiz(stage, en.listening || [], 'en2-hk1-listen', 'Part A: Listening (Nghe & Chọn)', true);
      else if (subMode === 'odd') renderEnQuiz(stage, en.oddOneOut, 'en2-hk1-odd', 'Part B – Task 1: Odd One Out');
      else if (subMode === 'look') renderEnLookChoose(stage, en.lookAndChoose || []);
      else if (subMode === 'match') renderEnVisualQuiz(stage, en.readAndMatch || [], 'en2-hk1-match', 'Part B – Task 3, 4 & 5: Read & Match / Tick', false);
      else if (subMode === 'best') renderEnQuiz(stage, en.bestAnswer, 'en2-hk1-best', 'Part B – Task 6: Choose the best answer');
      else if (subMode === 'write') renderEnLookWrite(stage, en.lookAndWrite || []);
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
              ${v.ipa ? `<div class="g3-v-ipa">${v.ipa}</div>` : ''}
              ${v.read ? `<div class="g3-v-read">Đọc: ${v.read}</div>` : ''}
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

  function renderEnVisualQuiz(stage, questions, id, title, isListening) {
    let idx = 0;
    let score = 0;
    let answered = false;

    function draw() {
      if (idx >= questions.length) {
        recordLessonCompletion(id, score >= questions.length - 1 ? 3 : 2, 'primary');
        if (onStarsChange) onStarsChange();
        sound.playVictory();
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">🏆🌟</div>
            <h3>Hoàn thành ${title}: ${score}/${questions.length}</h3>
            <button class="btn-primary en-touch-btn" id="env-redo">🔄 Làm lại</button>
          </div>
        `;
        stage.querySelector('#env-redo').onclick = () => renderEnVisualQuiz(stage, questions, id, title, isListening);
        return;
      }

      const q = questions[idx];
      answered = false;
      stage.innerHTML = `
        <div class="en-fc-meta">${title} • Câu ${idx + 1}/${questions.length}</div>
        <div class="hk1-q-card">
          <div class="hk1-q-prompt" style="font-size:1.15rem;">${q.prompt}</div>
          ${isListening ? `<div style="margin:12px 0;"><button class="btn-primary en-touch-btn" id="env-spk">🔊 Nghe phát âm Tiếng Anh</button></div>` : ''}
          <div class="choice-grid cols-${q.options.length}" style="margin-top:12px;">
            ${q.options.map((op, oi) => `
              <button class="choice-card env-opt-btn" data-oi="${oi}">
                <span class="choice-visual">${renderClayVisual(op.icon, 'md')}</span>
                <span class="choice-label">${op.label}</span>
              </button>
            `).join('')}
          </div>
          <div class="en-inline-fb" id="env-fb"></div>
        </div>
      `;

      if (isListening && q.speak) {
        setTimeout(() => sound.speak(q.speak, 'en-US', 0.85), 200);
        const spk = stage.querySelector('#env-spk');
        if (spk) spk.onclick = () => sound.speak(q.speak, 'en-US', 0.85);
      }

      const fb = stage.querySelector('#env-fb');
      stage.querySelectorAll('.env-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const oi = Number(btn.dataset.oi);
          if (oi === q.answerIndex) {
            score++;
            btn.classList.add('correct');
            sound.playCorrect();
          } else {
            btn.classList.add('wrong');
            const right = stage.querySelector(`.env-opt-btn[data-oi="${q.answerIndex}"]`);
            if (right) right.classList.add('correct');
            sound.playWrong();
          }
          fb.innerHTML = `<span>💡 ${q.explanation}</span><button class="btn-primary en-touch-btn" id="env-next">Tiếp →</button>`;
          fb.querySelector('#env-next').onclick = () => { idx++; draw(); };
        };
      });
    }
    draw();
  }

  function renderEnLookChoose(stage, questions) {
    let idx = 0;
    let score = 0;
    let answered = false;
    const labels = ['A', 'B', 'C', 'D'];

    function draw() {
      if (idx >= questions.length) {
        recordLessonCompletion('en2-hk1-look', score >= questions.length - 1 ? 3 : 2, 'primary');
        if (onStarsChange) onStarsChange();
        sound.playVictory();
        stage.innerHTML = `<div class="en-done-box"><div class="en-done-emoji">👀🏆</div><h3>Hoàn thành Look &amp; Choose: ${score}/${questions.length}</h3><button class="btn-primary en-touch-btn" id="lc-redo">🔄 Làm lại</button></div>`;
        stage.querySelector('#lc-redo').onclick = () => renderEnLookChoose(stage, questions);
        return;
      }
      const q = questions[idx];
      answered = false;
      stage.innerHTML = `
        <div class="en-fc-meta">Part B – Task 2: Look and choose • Câu ${idx + 1}/${questions.length}</div>
        <div class="hk1-q-card" style="text-align:center;">
          <div class="hk1-q-prompt" style="font-size:1.15rem;">${q.prompt}</div>
          <div style="display:flex; justify-content:center; margin:14px 0;">${renderClayVisual(q.icon, 'lg')}</div>
          <div class="hk1-opt-grid">
            ${q.options.map((op, oi) => `<button class="hk1-opt-btn" data-oi="${oi}"><strong>${labels[oi]}.</strong> ${op}</button>`).join('')}
          </div>
          <div class="en-inline-fb" id="lc-fb"></div>
        </div>
      `;
      const fb = stage.querySelector('#lc-fb');
      stage.querySelectorAll('.hk1-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const oi = Number(btn.dataset.oi);
          if (oi === q.answerIndex) {
            score++;
            btn.classList.add('right');
            sound.playCorrect();
            sound.speak(q.options[q.answerIndex], 'en-US');
          } else {
            btn.classList.add('wrong');
            const right = stage.querySelector(`.hk1-opt-btn[data-oi="${q.answerIndex}"]`);
            if (right) right.classList.add('right');
            sound.playWrong();
          }
          fb.innerHTML = `<span>💡 ${q.explanation}</span><button class="btn-primary en-touch-btn" id="lc-next">Tiếp →</button>`;
          fb.querySelector('#lc-next').onclick = () => { idx++; draw(); };
        };
      });
    }
    draw();
  }

  function renderEnLookWrite(stage, questions) {
    let idx = 0;
    let score = 0;
    let answered = false;

    function draw() {
      if (idx >= questions.length) {
        recordLessonCompletion('en2-hk1-write', score >= questions.length - 1 ? 3 : 2, 'primary');
        if (onStarsChange) onStarsChange();
        sound.playVictory();
        stage.innerHTML = `<div class="en-done-box"><div class="en-done-emoji">✍️🏆</div><h3>Hoàn thành Part C – Look &amp; Write: ${score}/${questions.length}</h3><button class="btn-primary en-touch-btn" id="lw-redo">🔄 Làm lại</button></div>`;
        stage.querySelector('#lw-redo').onclick = () => renderEnLookWrite(stage, questions);
        return;
      }
      const q = questions[idx];
      answered = false;
      stage.innerHTML = `
        <div class="en-fc-meta">Part C – Task 1: Look and write • Câu ${idx + 1}/${questions.length}</div>
        <div class="hk1-q-card" style="text-align:center;">
          <div style="display:flex; justify-content:center; margin:10px 0;">${renderClayVisual(q.icon, 'lg')}</div>
          <div class="hk1-q-prompt" style="font-size:1.2rem; margin-bottom:6px;">${q.prompt}</div>
          <div style="font-size:0.88rem; color:#64748B; font-weight:700; margin-bottom:12px;">💡 Gợi ý: ${q.hint}</div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <input type="text" id="lw-input" class="form-input" style="max-width:220px; text-align:center; font-size:1.1rem; font-weight:800;" placeholder="Gõ từ tiếng Anh..." autocomplete="off" />
            <button class="btn-primary en-touch-btn" id="lw-check">Kiểm tra</button>
          </div>
          <div class="en-inline-fb" id="lw-fb" style="margin-top:12px;"></div>
        </div>
      `;
      const inp = stage.querySelector('#lw-input');
      const fb = stage.querySelector('#lw-fb');
      const doCheck = () => {
        if (answered) return;
        const val = (inp.value || '').trim().toLowerCase();
        if (!val) return;
        answered = true;
        if (val === q.answer.toLowerCase()) {
          score++;
          sound.playCorrect();
          sound.speak(q.explanation, 'en-US');
          fb.innerHTML = `<span style="color:#15803D; font-weight:800;">✅ Chính xác! ${q.explanation}</span><button class="btn-primary en-touch-btn" id="lw-next">Tiếp →</button>`;
        } else {
          sound.playWrong();
          fb.innerHTML = `<span style="color:#DC2626; font-weight:800;">❌ Đáp án đúng là: <strong>${q.answer}</strong> (${q.explanation})</span><button class="btn-primary en-touch-btn" id="lw-next">Tiếp →</button>`;
        }
        fb.querySelector('#lw-next').onclick = () => { idx++; draw(); };
      };
      stage.querySelector('#lw-check').onclick = doCheck;
      inp.onkeydown = e => { if (e.key === 'Enter') doCheck(); };
    }
    draw();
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
          <div style="display:flex; justify-content:center; align-items:center; min-height:84px;">${renderClayVisual(item.icon, 'lg')}</div>
          ${item.ipa ? `<div class="g3-v-ipa">${item.ipa}</div>` : ''}
          ${item.read ? `<div class="g3-v-read">Đọc: ${item.read}</div>` : ''}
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

  // ===================== 4. TAB "BÙ LỖ HỔNG TOÁN" (30 CÂU • ĐỀ 8, ĐỀ 12, TUẦN 15) =====================
  async function renderMathRemedial(body) {
    body.innerHTML = `<div class="hk1-paper"><p style="font-weight:700; color:#64748B;">⏳ Đang nạp 30 câu Bù lỗ hổng Toán...</p></div>`;
    let data;
    try {
      data = await loadRemedialData();
    } catch (err) {
      body.innerHTML = `<div class="hk1-paper"><p style="color:#DC2626; font-weight:800;">⚠️ Không tải được data/math_grade2_remedial.json (${err.message})</p></div>`;
      return;
    }

    const groups = data.groups || [];
    let selectedGroupId = 'all';
    let qIdx = 0;
    let showHint = false;
    let answered = false;

    function getPool() {
      if (selectedGroupId === 'all') {
        return groups.flatMap(g => (g.questions || []).map(q => ({ ...q, groupTitle: g.title, groupTip: g.tip })));
      }
      const g = groups.find(x => x.id === selectedGroupId) || groups[0];
      return (g.questions || []).map(q => ({ ...q, groupTitle: g.title, groupTip: g.tip }));
    }

    function drawRemedial() {
      const prog = loadRemedialProgress();
      const pool = getPool();
      const totalAll = groups.reduce((s, g) => s + (g.questions || []).length, 0);
      if (qIdx >= pool.length) qIdx = 0;
      const q = pool[qIdx];
      answered = false;
      showHint = false;

      const lastDateStr = prog.lastAt
        ? new Date(prog.lastAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })
        : 'Chưa làm';

      body.innerHTML = `
        <div class="hk1-paper">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <div>
              <h2 class="hk1-paper-title" style="margin:0;">🩺 Bù Lỗ Hổng Toán Lớp 2 (Đề 8 • Đề 12 • Tuần 15)</h2>
              <p style="font-size:0.86rem; color:#64748B; font-weight:700; margin-top:4px;">
                Đã làm đúng: <strong style="color:#059669;">${prog.correctIds.length}/${totalAll}</strong> câu • Lần gần nhất: <strong>${lastDateStr}</strong> • Mở nút <strong>Bảng nháp</strong> góc trái dưới để đặt tính!
              </p>
            </div>
            <button class="btn-secondary" id="rem-reset" style="padding:7px 12px; font-size:0.82rem;">🔄 Làm lại tiến độ</button>
          </div>

          <div class="char-filter-bar" style="margin-bottom:16px;">
            <button class="char-filter-btn ${selectedGroupId === 'all' ? 'active' : ''}" data-gid="all">Tất cả (${totalAll})</button>
            ${groups.map((g, gi) => `
              <button class="char-filter-btn ${selectedGroupId === g.id ? 'active' : ''}" data-gid="${g.id}">
                Dạng ${gi + 1} (${(g.questions || []).length})
              </button>
            `).join('')}
          </div>

          <div class="hk1-q-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <span class="wb-char-pill" style="background:#EFF6FF; color:#1D4ED8;">${q.groupTitle}</span>
              <span style="font-weight:900; color:#475569; font-size:0.88rem;">
                Câu ${qIdx + 1}/${pool.length} ${prog.correctIds.includes(q.id) ? '✅ Đã đúng' : ''}
              </span>
            </div>

            <div class="prompt-row" style="margin-bottom:10px;">
              <button class="btn-speak" id="rem-speak" title="Nghe đọc câu hỏi">🔊</button>
              <div class="hk1-q-prompt" style="margin:0; font-size:1.12rem;">${q.prompt}</div>
            </div>

            ${renderMathDiagram(q.diagram)}

            <div style="margin:10px 0 14px;">
              <button class="btn-secondary" id="rem-hint-btn" style="padding:7px 14px; font-size:0.88rem;">💡 Xem Gợi ý làm bài</button>
              <div id="rem-hint-box" class="hidden" style="margin-top:8px; padding:10px 14px; background:#FFFBEB; border:2px solid #FDE68A; border-radius:14px; color:#92400E; font-weight:700; font-size:0.9rem;">
                💡 <strong>Mẹo nhanh:</strong> ${q.groupTip}
              </div>
            </div>

            ${q.type === 'fill' ? `
              <div style="display:flex; gap:10px; flex-wrap:wrap; margin:12px 0;">
                <input type="text" id="rem-fill-in" class="form-input" placeholder="Nhập kết quả..." style="flex:1; min-width:180px; font-size:1.15rem; font-weight:800;" autocomplete="off" />
                <button class="btn-primary en-touch-btn" id="rem-fill-check">Kiểm tra ✓</button>
              </div>
            ` : `
              <div class="hk1-opt-grid">
                ${(q.options || []).map((opt, oi) => `
                  <button class="hk1-opt-btn rem-opt-btn" style="min-height:52px; font-size:1.02rem;" data-val="${String(opt).replace(/"/g, '&quot;')}">
                    <strong>${['A', 'B', 'C', 'D'][oi] || oi + 1}.</strong> ${opt}
                  </button>
                `).join('')}
              </div>
            `}

            <div class="feedback-banner hidden" id="rem-fb" style="margin-top:14px;"></div>

            <div style="display:flex; justify-content:space-between; gap:10px; margin-top:16px;">
              <button class="btn-secondary" id="rem-prev" ${qIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
              <button class="btn-primary" id="rem-next">${qIdx + 1 < pool.length ? 'Câu tiếp theo →' : 'Quay về câu 1 ↻'}</button>
            </div>
          </div>
        </div>
      `;

      body.querySelectorAll('[data-gid]').forEach(btn => {
        btn.onclick = () => {
          sound.playClick();
          selectedGroupId = btn.dataset.gid;
          qIdx = 0;
          drawRemedial();
        };
      });

      body.querySelector('#rem-reset').onclick = () => {
        if (confirm('Đặt lại tiến độ Bù lỗ hổng Toán của bé hiện tại?')) {
          saveRemedialProgress({ correctIds: [], attempts: 0, lastAt: null });
          qIdx = 0;
          drawRemedial();
        }
      };

      body.querySelector('#rem-speak').onclick = () => sound.speak(q.prompt, 'vi-VN');
      body.querySelector('#rem-hint-btn').onclick = () => {
        sound.playClick();
        showHint = !showHint;
        body.querySelector('#rem-hint-box').classList.toggle('hidden', !showHint);
      };

      const fb = body.querySelector('#rem-fb');
      function markResult(isRight) {
        answered = true;
        const p = loadRemedialProgress();
        p.attempts = (p.attempts || 0) + 1;
        p.lastAt = new Date().toISOString();
        if (isRight) {
          sound.playCorrect();
          if (!p.correctIds.includes(q.id)) p.correctIds.push(q.id);
          if (p.correctIds.length >= totalAll) {
            recordLessonCompletion('g2-math-remedial', 3, 'primary');
            if (onStarsChange) onStarsChange();
          }
        } else {
          sound.playWrong();
        }
        saveRemedialProgress(p);

        fb.className = `feedback-banner ${isRight ? 'success' : 'info'}`;
        fb.innerHTML = `
          <div class="fb-text">
            <strong>${isRight ? '🎉 Chính xác!' : `📘 Đáp án đúng: "${q.answer}" —`}</strong> ${q.explanation}
          </div>
        `;
      }

      if (q.type === 'fill') {
        const inp = body.querySelector('#rem-fill-in');
        const checkBtn = body.querySelector('#rem-fill-check');
        const doCheck = () => {
          if (answered) return;
          const val = inp.value.trim().toLowerCase();
          if (!val) return;
          const ok = val === String(q.answer).trim().toLowerCase();
          inp.disabled = true;
          checkBtn.disabled = true;
          markResult(ok);
        };
        checkBtn.onclick = doCheck;
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') doCheck(); });
      } else {
        body.querySelectorAll('.rem-opt-btn').forEach(btn => {
          btn.onclick = () => {
            if (answered) return;
            const chosen = btn.dataset.val;
            const ok = chosen === String(q.answer);
            if (ok) btn.classList.add('right');
            else {
              btn.classList.add('wrong');
              body.querySelectorAll('.rem-opt-btn').forEach(b => {
                if (b.dataset.val === String(q.answer)) b.classList.add('right');
              });
            }
            markResult(ok);
          };
        });
      }

      body.querySelector('#rem-prev').onclick = () => {
        if (qIdx > 0) { sound.playClick(); qIdx--; drawRemedial(); }
      };
      body.querySelector('#rem-next').onclick = () => {
        sound.playClick();
        qIdx = (qIdx + 1) % pool.length;
        drawRemedial();
      };
    }

    drawRemedial();
  }

  renderMain();
}
