// Module độc lập: Phòng Luyện Thi & Lịch Thi (Violympic Toán • Trạng Nguyên TV • IOE Tiếng Anh)
// Đếm giờ • Chọn nhanh câu • Chấm thang 10 • Tự động đưa câu sai vào Kho câu sai • Thẻ Lịch thi đếm ngược
import { ARENA_META, ARENA_BANKS } from './arenaData.js';
import {
  loadCompState,
  recordArenaAttempt,
  removeFromWrongBank,
  loadSchedule,
  addScheduleItem,
  deleteScheduleItem,
  getDaysRemaining
} from './arenaStorage.js';
import { sound } from '../audio.js';
import { setScratchpadVisible } from '../scratchpad.js';
import { clayBadge } from '../clayIcons.js';

export function renderExamArena(container, { onBack } = {}) {
  let activeCompId = 'violympic';
  let activeGrade = 2; // Mặc định Lớp 2 (sắp thi HK1), hỗ trợ chuyển Lớp 1–3
  let showAddSchedule = false;
  let timerId = null;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function renderHub() {
    stopTimer();
    const comp = ARENA_META.find(c => c.id === activeCompId) || ARENA_META[0];
    const compState = loadCompState(comp.id);
    const schedule = loadSchedule();

    container.innerHTML = `
      <div class="arena-root">
        <div class="view-header">
          <button class="btn-icon-back" id="arena-back">← Về Matcha - Coca</button>
          <span class="en-iso-pill">🔒 Điểm &amp; Kho câu sai cô lập riêng</span>
        </div>

        <section class="arena-hero">
          <div class="arena-kicker">🏆 PHÒNG LUYỆN THI TIỂU HỌC • CHUẨN GDPT 2018</div>
          <h1>Mô phỏng Violympic • Trạng Nguyên TV • IOE</h1>
          <p>Đếm giờ thực tế • Bảng chọn nhanh câu • Chấm thang điểm 10 • Tự động lưu câu sai để ôn lại</p>
        </section>

        <!-- THẺ LỊCH THI ĐẾM NGƯỢC -->
        <section class="arena-card">
          <div class="arena-card-head">
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="clay-icon clay-sm clay-extra clay-pos-1-1" aria-hidden="true"></span>
              <h2>Lịch thi đếm ngược</h2>
            </div>
            <button class="btn-secondary" id="btn-toggle-sch">${showAddSchedule ? '✕ Đóng' : '+ Thêm lịch thi'}</button>
          </div>

          ${showAddSchedule ? `
            <div class="sch-add-form">
              <input type="text" id="sch-title" class="form-input" placeholder="VD: Thi Violympic Vòng Huyện..." />
              <input type="date" id="sch-date" class="form-input" style="max-width:190px;" />
              <button class="btn-primary" id="btn-save-sch">Lưu lịch</button>
            </div>
          ` : ''}

          <div class="sch-grid">
            ${schedule.map(item => {
              const days = getDaysRemaining(item.date);
              const badgeText = days > 0 ? `Còn ${days} ngày` : days === 0 ? 'Hôm nay thi!' : `Đã qua ${Math.abs(days)} ngày`;
              const urgency = days >= 0 && days <= 7 ? 'urgent' : days < 0 ? 'past' : '';
              const schIconType = item.comp === 'violympic' ? 'violympic'
                : item.comp === 'trangnguyen' ? 'trangnguyen'
                : item.comp === 'ioe' ? 'ioe'
                : item.comp === 'HK1' ? 'hk1'
                : 'calendar';
              return `
                <div class="sch-card ${urgency}">
                  <div class="sch-top">
                    ${clayBadge(schIconType, 'xs')}
                    <span class="sch-days">${badgeText}</span>
                    <button class="sch-del" data-id="${item.id}" title="Xóa lịch này">✕</button>
                  </div>
                  <div class="sch-title">${item.title}</div>
                  <div class="sch-date">Ngày thi: ${item.date.split('-').reverse().join('/')}</div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- CHỌN 3 KỲ THI -->
        <div class="arena-comp-grid">
          ${ARENA_META.map(c => {
            const st = loadCompState(c.id);
            const compClay = {
              violympic: 'clay-extra clay-pos-2-0',
              trangnguyen: 'clay-extra clay-pos-0-1',
              ioe: 'clay-main clay-pos-0-1'
            }[c.id] || 'clay-main clay-pos-1-1';
            return `
              <button class="arena-comp-btn ${c.id === activeCompId ? 'active' : ''}" data-comp="${c.id}" style="--comp-color:${c.color}">
                <div class="ac-top">
                  <span class="clay-icon clay-md ${compClay}" aria-hidden="true"></span>
                  <span class="ac-best">${st.bestScore10 !== null ? `Cao nhất: ${st.bestScore10.toFixed(1)}/10` : 'Chưa thi'}</span>
                </div>
                <strong>${c.name}</strong>
                <small>${c.subtitle}</small>
                <div class="ac-wrong-pill">📕 Kho câu sai: ${st.wrongBank.length} câu</div>
              </button>
            `;
          }).join('')}
        </div>

        <!-- BẢNG ĐIỀU KHIỂN KỲ THI ĐANG CHỌN -->
        <section class="arena-card" style="border-color:${comp.color};">
          <div class="arena-card-head">
            <div style="display:flex; align-items:center; gap:12px;">
              ${clayBadge(comp.id, 'sm')}
              <div>
                <h2>${comp.name}</h2>
                <p style="color:#4B5563; font-weight:700; font-size:0.92rem;">Chọn khối lớp rồi bấm Bắt đầu thi thử (10 câu • ${comp.durationMin} phút • Thang điểm 10)</p>
              </div>
            </div>
          </div>

          <div class="arena-grade-row">
            ${[1, 2, 3].map(g => `
              <button class="grade-tab ${activeGrade === g ? 'active' : ''}" data-grade="${g}">Lớp ${g}</button>
            `).join('')}
          </div>

          <div class="arena-actions">
            <button class="btn-primary en-touch-btn" id="btn-start-exam" style="background:${comp.color};">
              ▶️ Bắt đầu thi thử ${comp.shortName} Lớp ${activeGrade} (${comp.durationMin} phút)
            </button>
            <button class="btn-secondary en-touch-btn" id="btn-open-wrong">
              📕 Ôn Kho câu sai (${compState.wrongBank.length} câu)
            </button>
          </div>

          ${compState.attempts.length ? `
            <div class="arena-history">
              <h4>📊 Lịch sử thi gần nhất (${comp.shortName}):</h4>
              <div class="arena-hist-list">
                ${compState.attempts.slice(0, 4).map(a => `
                  <span class="hist-chip">Lớp ${a.grade}: <strong>${a.score10.toFixed(1)}/10</strong> (${a.correct}/${a.total} câu)</span>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </section>
      </div>
    `;

    container.querySelector('#arena-back').onclick = () => { stopTimer(); sound.playClick(); if (onBack) onBack(); };
    container.querySelector('#btn-toggle-sch').onclick = () => { sound.playClick(); showAddSchedule = !showAddSchedule; renderHub(); };

    const saveSchBtn = container.querySelector('#btn-save-sch');
    if (saveSchBtn) {
      saveSchBtn.onclick = () => {
        const title = container.querySelector('#sch-title').value.trim();
        const date = container.querySelector('#sch-date').value;
        if (!title || !date) { alert('Vui lòng nhập tên kỳ thi và chọn ngày thi!'); return; }
        addScheduleItem(title, date);
        sound.playCorrect();
        showAddSchedule = false;
        renderHub();
      };
    }

    container.querySelectorAll('.sch-del').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        deleteScheduleItem(btn.dataset.id);
        renderHub();
      };
    });

    container.querySelectorAll('.arena-comp-btn').forEach(btn => {
      btn.onclick = () => { sound.playClick(); activeCompId = btn.dataset.comp; renderHub(); };
    });

    container.querySelectorAll('.arena-grade-row .grade-tab').forEach(btn => {
      btn.onclick = () => { sound.playClick(); activeGrade = Number(btn.dataset.grade); renderHub(); };
    });

    container.querySelector('#btn-start-exam').onclick = () => {
      sound.playClick();
      const bank = (ARENA_BANKS[comp.id] && ARENA_BANKS[comp.id][activeGrade]) || [];
      startExamSession(comp, activeGrade, bank);
    };

    container.querySelector('#btn-open-wrong').onclick = () => {
      sound.playClick();
      renderWrongBankView(comp);
    };
  }

  // ===================== PHÒNG THI THỬ (ĐẾM GIỜ + CHỌN NHANH CÂU + THANG 10) =====================
  function startExamSession(comp, grade, questions) {
    stopTimer();
    setScratchpadVisible(comp.id === 'violympic');
    const totalSec = (comp.durationMin || 20) * 60;
    let secLeft = totalSec;
    let currentIdx = 0;
    const answers = {}; // { qIdx: optIdx }
    const labels = ['A', 'B', 'C', 'D'];

    function fmt(s) {
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function submitExam() {
      stopTimer();
      setScratchpadVisible(false);
      let correct = 0;
      const wrongQuestions = [];
      questions.forEach((q, idx) => {
        if (answers[idx] === q.answerIndex) correct++;
        else wrongQuestions.push(q);
      });

      const score10 = Math.round(((correct / questions.length) * 10) * 10) / 10;
      const rank = score10 >= 9 ? 'Xuất sắc 🏆' : score10 >= 8 ? 'Giỏi 🌟' : score10 >= 6.5 ? 'Khá 👍' : 'Cần ôn thêm 📘';

      recordArenaAttempt(comp.id, {
        grade,
        score10,
        correct,
        total: questions.length,
        durationSec: totalSec - secLeft,
        wrongQuestions
      });
      sound.playVictory();

      container.innerHTML = `
        <div class="arena-root">
          <div class="arena-result-card">
            <div style="font-size:3rem;">${score10 >= 8 ? '🏆🌟' : '📘✨'}</div>
            <h2>Kết quả ${comp.name} – Lớp ${grade}</h2>
            <div class="arena-score-10">${score10.toFixed(1)} <span>/ 10 điểm</span></div>
            <p class="arena-rank">Xếp loại: <strong>${rank}</strong> • Đúng <strong>${correct}/${questions.length}</strong> câu</p>
            ${wrongQuestions.length > 0
              ? `<div class="arena-wrong-alert">📌 Đã tự động lưu <strong>${wrongQuestions.length} câu làm sai</strong> vào <strong>Kho câu sai</strong> của ${comp.shortName} để bé ôn lại!</div>`
              : `<div class="arena-perfect-alert">🎉 Hoàn hảo! Không có câu sai nào!</div>`
            }
            <div class="arena-actions" style="justify-content:center; margin-top:16px;">
              <button class="btn-primary en-touch-btn" id="res-hub">← Về Phòng luyện thi</button>
              ${wrongQuestions.length > 0 ? `<button class="btn-secondary en-touch-btn" id="res-wrong">📕 Ôn ngay ${wrongQuestions.length} câu sai</button>` : ''}
            </div>
          </div>

          <div class="arena-card" style="margin-top:18px;">
            <h3 style="margin-bottom:12px;">📝 Chi tiết đáp án &amp; giải thích:</h3>
            <div class="hk1-q-list">
              ${questions.map((q, idx) => {
                const chosen = answers[idx];
                const isOk = chosen === q.answerIndex;
                return `
                  <div class="hk1-q-card" style="border-color:${isOk ? '#86EFAC' : '#FCA5A5'};">
                    <div class="hk1-q-prompt">
                      <strong>Câu ${idx + 1} (${isOk ? '✅ Đúng' : '❌ Sai'}):</strong> ${q.prompt}
                    </div>
                    <p style="font-size:0.92rem; font-weight:700; margin-bottom:4px;">
                      Bạn chọn: <strong>${chosen !== undefined ? `${labels[chosen]}. ${q.options[chosen]}` : 'Chưa trả lời'}</strong>
                      • Đáp án đúng: <strong style="color:#15803D;">${labels[q.answerIndex]}. ${q.options[q.answerIndex]}</strong>
                    </p>
                    <div class="hk1-exp">💡 ${q.explanation}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;

      container.querySelector('#res-hub').onclick = () => { sound.playClick(); renderHub(); };
      const rw = container.querySelector('#res-wrong');
      if (rw) rw.onclick = () => { sound.playClick(); renderWrongBankView(comp); };
    }

    function drawQuestion() {
      const q = questions[currentIdx];
      const answeredCount = Object.keys(answers).length;

      container.innerHTML = `
        <div class="arena-root">
          <div class="arena-exam-topbar">
            <button class="btn-icon-back" id="ex-quit">✕ Thoát</button>
            <div class="arena-exam-title">${comp.icon} ${comp.shortName} Lớp ${grade}</div>
            <div class="hk1-timer-pill" id="arena-timer">⏱️ ${fmt(secLeft)}</div>
          </div>

          <!-- BẢNG CHỌN NHANH CÂU -->
          <div class="arena-nav-strip">
            <span class="arena-nav-lbl">Chọn nhanh câu (${answeredCount}/${questions.length}):</span>
            <div class="arena-q-nums">
              ${questions.map((_, i) => {
                const isCur = i === currentIdx;
                const isAns = answers[i] !== undefined;
                return `<button class="q-num-btn ${isCur ? 'current' : ''} ${isAns ? 'answered' : ''}" data-i="${i}">${i + 1}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="question-card">
            <div class="prompt-row">
              ${q.speak ? `<button class="btn-speak" id="q-speak" title="Nghe phát âm">🔊</button>` : ''}
              <h2 class="prompt-title">Câu ${currentIdx + 1}: ${q.prompt}</h2>
            </div>

            <div class="quiz-options">
              ${q.options.map((op, oi) => `
                <button class="quiz-opt-btn ${answers[currentIdx] === oi ? 'arena-chosen' : ''}" data-oi="${oi}">
                  <span class="opt-letter">${labels[oi]}</span>
                  <span class="opt-text">${op}</span>
                </button>
              `).join('')}
            </div>

            <div class="arena-exam-footer">
              <button class="btn-secondary en-touch-btn" id="q-prev" ${currentIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
              ${currentIdx < questions.length - 1
                ? `<button class="btn-primary en-touch-btn" id="q-next">Câu tiếp theo →</button>`
                : `<button class="btn-primary en-touch-btn" id="q-submit" style="background:#16A34A;">✅ Nộp bài &amp; Chấm thang 10</button>`
              }
              <button class="btn-secondary en-touch-btn" id="q-submit-now">Nộp sớm</button>
            </div>
          </div>
        </div>
      `;

      container.querySelector('#ex-quit').onclick = () => {
        if (confirm('Bạn có chắc muốn thoát bài thi đang làm không?')) {
          stopTimer();
          renderHub();
        }
      };

      const spk = container.querySelector('#q-speak');
      if (spk) {
        spk.onclick = () => sound.speak(q.speak, q.lang || 'en-US');
      }

      container.querySelectorAll('.q-num-btn').forEach(btn => {
        btn.onclick = () => { sound.playClick(); currentIdx = Number(btn.dataset.i); drawQuestion(); };
      });

      container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.onclick = () => {
          sound.playClick();
          answers[currentIdx] = Number(btn.dataset.oi);
          drawQuestion();
        };
      });

      const prevBtn = container.querySelector('#q-prev');
      if (prevBtn) prevBtn.onclick = () => { if (currentIdx > 0) { currentIdx--; drawQuestion(); } };
      const nextBtn = container.querySelector('#q-next');
      if (nextBtn) nextBtn.onclick = () => { if (currentIdx < questions.length - 1) { currentIdx++; drawQuestion(); } };

      const sub1 = container.querySelector('#q-submit');
      if (sub1) sub1.onclick = submitExam;
      const sub2 = container.querySelector('#q-submit-now');
      if (sub2) sub2.onclick = () => {
        if (confirm(`Bé đã trả lời ${answeredCount}/${questions.length} câu. Nộp bài ngay nhé?`)) submitExam();
      };
    }

    drawQuestion();
    timerId = setInterval(() => {
      if (secLeft > 0) {
        secLeft--;
        const tEl = container.querySelector('#arena-timer');
        if (tEl) tEl.textContent = `⏱️ ${fmt(secLeft)}`;
      } else {
        submitExam();
      }
    }, 1000);
  }

  // ===================== KHO CÂU SAI (TỰ GỠ KHI LÀM ĐÚNG LẠI) =====================
  function renderWrongBankView(comp) {
    stopTimer();
    const st = loadCompState(comp.id);
    const list = st.wrongBank;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="arena-root">
          <div class="view-header">
            <button class="btn-icon-back" id="wb-back">← Về Phòng luyện thi</button>
          </div>
          <div class="arena-result-card">
            <div style="font-size:3rem;">🎉✨</div>
            <h2>Kho câu sai ${comp.name} đang trống!</h2>
            <p>Tuyệt vời! Bé chưa có câu sai nào cần ôn lại.</p>
            <button class="btn-primary en-touch-btn" id="wb-go" style="margin-top:14px;">Quay lại thi thử</button>
          </div>
        </div>
      `;
      container.querySelector('#wb-back').onclick = renderHub;
      container.querySelector('#wb-go').onclick = renderHub;
      return;
    }

    let idx = 0;
    const labels = ['A', 'B', 'C', 'D'];

    function drawWrongItem() {
      const curState = loadCompState(comp.id);
      if (curState.wrongBank.length === 0) {
        renderWrongBankView(comp);
        return;
      }
      if (idx >= curState.wrongBank.length) idx = 0;
      const q = curState.wrongBank[idx];

      container.innerHTML = `
        <div class="arena-root">
          <div class="view-header">
            <button class="btn-icon-back" id="wb-back">← Về Phòng luyện thi</button>
            <span class="en-iso-pill">📕 Kho câu sai ${comp.shortName}: còn ${curState.wrongBank.length} câu</span>
          </div>

          <div class="question-card">
            <div class="quiz-subject-badge">Lớp ${q.grade || 2} • Làm đúng để gỡ khỏi Kho câu sai</div>
            <div class="prompt-row">
              ${q.speak ? `<button class="btn-speak" id="wb-spk">🔊</button>` : ''}
              <h2 class="prompt-title">${q.prompt}</h2>
            </div>

            <div class="quiz-options">
              ${q.options.map((op, oi) => `
                <button class="quiz-opt-btn" data-oi="${oi}">
                  <span class="opt-letter">${labels[oi]}</span>
                  <span class="opt-text">${op}</span>
                </button>
              `).join('')}
            </div>
            <div class="feedback-banner hidden" id="wb-fb"></div>
          </div>
        </div>
      `;

      container.querySelector('#wb-back').onclick = () => { sound.playClick(); renderHub(); };
      const spk = container.querySelector('#wb-spk');
      if (spk) spk.onclick = () => sound.speak(q.speak, q.lang || 'en-US');

      const fb = container.querySelector('#wb-fb');
      container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.onclick = () => {
          const oi = Number(btn.dataset.oi);
          if (oi === q.answerIndex) {
            btn.classList.add('correct');
            sound.playCorrect();
            removeFromWrongBank(comp.id, q.id);
            fb.className = 'feedback-banner success';
            fb.innerHTML = `<div class="fb-text">🎉 Đã chinh phục! Câu này đã được gỡ khỏi Kho câu sai. (${q.explanation})</div>
              <button class="btn-primary" id="wb-next">Câu sai tiếp theo →</button>`;
            fb.querySelector('#wb-next').onclick = () => drawWrongItem();
          } else {
            btn.classList.add('wrong');
            sound.playWrong();
            fb.className = 'feedback-banner retry';
            fb.innerHTML = `<div class="fb-text">💡 Chưa đúng rồi! Gợi ý: ${q.explanation}</div>`;
          }
        };
      });
    }

    drawWrongItem();
  }

  renderHub();
}
