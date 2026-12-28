// Bộ máy 8 trò chơi tương tác cho các độ tuổi (bao gồm Mê cung, Thám tử bóng đen, Kính lúp & Lưu lịch sử loại dần câu đã thuộc)
import { sound } from './audio.js';
import { renderClayVisual } from './clayIcons.js';
import { renderSpatialSceneHtml } from './spatialScenes.js';
import {
  getMasteredIds,
  markQuestionMastered,
  recordWrongAttempt,
  resetLessonMastery
} from './storage.js';

// Lọc bỏ các câu/màn/thẻ đã làm đúng để bé học tiếp ngay từ câu chưa làm
function getUnmasteredList(lessonId, list) {
  const mastered = new Set(lessonId ? getMasteredIds(lessonId) : []);
  const withIds = list.map((item, idx) => ({
    ...item,
    qid: item.qid || `${lessonId || 'tmp'}_q${idx + 1}`
  }));
  const remaining = withIds.filter(item => !mastered.has(item.qid));
  return {
    all: withIds,
    remaining,
    masteredCount: withIds.length - remaining.length,
    totalCount: withIds.length
  };
}

// Màn hình khi bé đã thuộc 100% (40/40) câu của tập này
function renderAllMasteredScreen(container, lesson, totalCount, { onReset, onBack }) {
  container.innerHTML = `
    <div class="lesson-shell">
      <div class="lesson-topbar">
        <button class="btn-icon-back" id="btn-back">← Quay lại</button>
        <div class="progress-wrap"><div class="progress-bar" style="width:100%"></div></div>
        <span class="progress-text">Đã thuộc ${totalCount}/${totalCount}</span>
      </div>
      <div class="question-card" style="text-align:center; padding:34px 22px;">
        <div style="font-size:4rem; margin-bottom:10px;">🏆</div>
        <h2 class="prompt-title" style="justify-content:center; margin-bottom:8px;">Siêu đỉnh! Bé đã chinh phục toàn bộ ${totalCount}/${totalCount} thử thách!</h2>
        <p style="color:#4B5563; font-weight:700; margin-bottom:22px;">
          Tất cả các câu trong <strong>${lesson.title}</strong> đều đã được lưu vào lịch sử hoàn thành.
        </p>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          <button class="btn-secondary" id="btn-mastered-back">← Chọn tập khác</button>
          <button class="btn-primary" id="btn-mastered-reset">🔄 Học lại từ đầu (xóa tiến độ tập này)</button>
        </div>
      </div>
    </div>
  `;
  container.querySelector('#btn-back').onclick = () => { sound.playClick(); onBack(); };
  container.querySelector('#btn-mastered-back').onclick = () => { sound.playClick(); onBack(); };
  container.querySelector('#btn-mastered-reset').onclick = () => {
    sound.playClick();
    if (lesson.id) resetLessonMastery(lesson.id);
    onReset();
  };
}

export function renderLessonEngine(container, lesson, { autoRead = true, levelId = '', readOptions = false, onComplete, onBack }) {
  const isEarly = Boolean(readOptions || levelId === 'preschool' || levelId === 'preprimary');
  const opts = { autoRead: autoRead || isEarly, readOptions: isEarly, onComplete, onBack };
  switch (lesson.type) {
    case 'image-choice':
      return renderImageChoice(container, lesson, opts);
    case 'drag-classify':
      return renderDragClassify(container, lesson, opts);
    case 'memory-match':
      return renderMemoryMatch(container, lesson, opts);
    case 'tracing-canvas':
      return renderTracingCanvas(container, lesson, opts);
    case 'shadow-match':
      return renderShadowMatch(container, lesson, opts);
    case 'spot-hidden':
      return renderSpotHidden(container, lesson, opts);
    case 'maze-grid':
      return renderMazeGrid(container, lesson, opts);
    case 'quiz':
    default:
      return renderQuiz(container, lesson, opts);
  }
}

function renderParentTipHtml(tip) {
  if (!tip) return '';
  return `
    <details class="parent-tip-box">
      <summary>💡 Mẹo cho ba mẹ đồng hành</summary>
      <p>${tip}</p>
    </details>
  `;
}

// 1. Trò chơi Chạm chọn hình ảnh (Mầm non & Tiền tiểu học — tự động loại dần câu đã làm đúng)
function renderImageChoice(container, lesson, { autoRead, readOptions = true, onComplete, onBack }) {
  const { remaining, masteredCount: initialMastered, totalCount } = getUnmasteredList(lesson.id, lesson.questions || []);
  if (remaining.length === 0 && totalCount > 0) {
    return renderAllMasteredScreen(container, lesson, totalCount, {
      onReset: () => renderImageChoice(container, lesson, { autoRead, readOptions, onComplete, onBack }),
      onBack
    });
  }

  let index = 0;
  let mistakes = 0;
  let answered = false;

  function draw() {
    const q = remaining[index];
    answered = false;
    const doneSoFar = initialMastered + index;
    const progress = Math.round((doneSoFar / totalCount) * 100);

    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="btn-back">← Quay lại</button>
          <div class="progress-wrap">
            <div class="progress-bar" style="width:${progress}%"></div>
          </div>
          <span class="progress-text">Đã thuộc ${doneSoFar}/${totalCount}</span>
        </div>

        <div class="question-card">
          ${lesson.character ? `<div class="character-chip">${lesson.characterImg ? `<img src="${lesson.characterImg}" alt="${lesson.character}" class="mentor-mini-img" />` : (lesson.characterIcon || '🧸')} ${lesson.character} đồng hành • Còn ${remaining.length - index} câu mới</div>` : ''}
          <div class="prompt-row">
            <button class="btn-speak" id="btn-speak" title="Nghe đọc câu hỏi">🔊</button>
            <h2 class="prompt-title">${q.prompt}</h2>
            <button type="button" class="btn-secondary btn-read-opts" id="btn-speak-all" title="Đọc câu hỏi và tất cả đáp án">🗣️ Đọc đáp án</button>
          </div>

          ${q.scene ? renderSpatialSceneHtml(q.scene) : ''}

          <div class="choice-grid cols-${q.options.length <= 2 ? 2 : q.options.length}">
            ${q.options.map((opt, oi) => `
              <div class="choice-card ${opt.size === 'lg' ? 'visual-lg' : opt.size === 'sm' ? 'visual-sm' : ''}" role="button" tabindex="0" data-id="${opt.id}" data-idx="${oi}">
                <span class="choice-num-badge">${oi + 1}</span>
                <button type="button" class="opt-mini-spk" data-spk-idx="${oi}" title="Nghe đáp án số ${oi + 1}" aria-label="Nghe đáp án số ${oi + 1}">🔊</button>
                <span class="choice-visual">${renderClayVisual(opt.visual, opt.size || '')}</span>
                <span class="choice-label">${opt.label}</span>
              </div>
            `).join('')}
          </div>

          <div class="feedback-banner hidden" id="feedback-box"></div>
          ${renderParentTipHtml(q.parentTip || lesson.parentTip)}
        </div>
      </div>
    `;

    const speakText = q.speak || q.prompt;
    const lang = q.lang || 'vi-VN';
    if (autoRead) {
      setTimeout(() => {
        if (readOptions) sound.speakQuestionAndOptions(speakText, q.options, lang);
        else sound.speak(speakText, lang);
      }, 180);
    }

    container.querySelector('#btn-back').onclick = () => { sound.stopSpeech(); sound.playClick(); onBack(); };
    container.querySelector('#btn-speak').onclick = () => sound.speak(speakText, lang);
    const spkAllBtn = container.querySelector('#btn-speak-all');
    if (spkAllBtn) spkAllBtn.onclick = () => sound.speakQuestionAndOptions(speakText, q.options, lang);

    container.querySelectorAll('.opt-mini-spk').forEach(spk => {
      spk.onclick = e => {
        e.stopPropagation();
        const oi = Number(spk.dataset.spkIdx);
        const opt = q.options[oi];
        if (!opt) return;
        const txt = opt.speak || opt.label || '';
        sound.speak(`Số ${oi + 1}: ${txt}`, lang);
      };
    });

    const fb = container.querySelector('#feedback-box');
    container.querySelectorAll('.choice-card').forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        const chosen = btn.dataset.id;
        if (chosen === q.answer) {
          answered = true;
          btn.classList.add('correct');
          sound.playCorrect();
          if (lesson.id) markQuestionMastered(lesson.id, q.qid);
          if (autoRead && q.feedback) sound.speak(q.feedback, 'vi-VN');
          fb.className = 'feedback-banner success';
          fb.innerHTML = `
            <div class="fb-text">🎉 ${q.feedback || 'Giỏi quá! Bé trả lời đúng rồi!'}</div>
            <button class="btn-primary" id="btn-next">${index + 1 < remaining.length ? 'Câu tiếp theo →' : 'Hoàn thành bài học 🌟'}</button>
          `;
          fb.querySelector('#btn-next').onclick = () => {
            sound.playClick();
            if (index + 1 < remaining.length) {
              index++;
              draw();
            } else {
              const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
              onComplete(stars);
            }
          };
        } else {
          mistakes++;
          if (lesson.id) recordWrongAttempt(lesson.id, q.qid);
          btn.classList.add('wrong-shake');
          sound.playWrong();
          fb.className = 'feedback-banner retry';
          fb.innerHTML = `<div class="fb-text">💡 Suýt đúng rồi! Bé thử chọn lại nhé!</div>`;
          setTimeout(() => btn.classList.remove('wrong-shake'), 500);
        }
      };
    });
  }

  draw();
}

// 2. Trò chơi Kéo-thả hoặc Chạm phân loại vào giỏ (chơi từng lượt 8 thẻ, lưu ngay mỗi thẻ làm đúng)
function renderDragClassify(container, lesson, { autoRead, onComplete, onBack }) {
  const { remaining: allRemaining, masteredCount: initialMastered, totalCount } = getUnmasteredList(lesson.id, lesson.items || []);
  if (allRemaining.length === 0 && totalCount > 0) {
    return renderAllMasteredScreen(container, lesson, totalCount, {
      onReset: () => renderDragClassify(container, lesson, { autoRead, onComplete, onBack }),
      onBack
    });
  }

  const BATCH_SIZE = 8;
  let queue = [...allRemaining];
  let batch = queue.splice(0, BATCH_SIZE);
  let placed = {};
  lesson.bins.forEach(b => (placed[b.id] = []));
  let selectedItemId = null;
  let mistakes = 0;
  let sessionDone = 0;

  if (autoRead && lesson.speak) setTimeout(() => sound.speak(lesson.speak, 'vi-VN'), 200);

  function loadNextBatch() {
    batch = queue.splice(0, BATCH_SIZE);
    lesson.bins.forEach(b => (placed[b.id] = []));
    selectedItemId = null;
    draw();
  }

  function handlePlace(itemId, binId) {
    const item = batch.find(i => i.id === itemId);
    if (!item) return;
    if (item.bin === binId) {
      sound.playCorrect();
      if (lesson.id) markQuestionMastered(lesson.id, item.qid);
      placed[binId].push(item);
      batch = batch.filter(i => i.id !== itemId);
      sessionDone++;
      selectedItemId = null;
      draw();
      if (batch.length === 0 && queue.length === 0) {
        setTimeout(() => {
          const stars = mistakes <= 2 ? 3 : mistakes <= 5 ? 2 : 1;
          onComplete(stars);
        }, 550);
      }
    } else {
      mistakes++;
      if (lesson.id) recordWrongAttempt(lesson.id, item.qid);
      sound.playWrong();
      const fb = container.querySelector('#classify-hint');
      if (fb) {
        fb.textContent = `💡 "${item.label}" không thuộc giỏ này đâu, bé thử giỏ kia nhé!`;
        fb.classList.add('retry-flash');
        setTimeout(() => fb.classList.remove('retry-flash'), 600);
      }
    }
  }

  function draw() {
    const doneCount = initialMastered + sessionDone;
    const progress = Math.round((doneCount / totalCount) * 100);

    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="btn-back">← Quay lại</button>
          <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
          <span class="progress-text">Đã thuộc ${doneCount}/${totalCount}</span>
        </div>

        <div class="question-card">
          ${lesson.character ? `<div class="character-chip">${lesson.characterImg ? `<img src="${lesson.characterImg}" alt="${lesson.character}" class="mentor-mini-img" />` : (lesson.characterIcon || '🧸')} ${lesson.character} đồng hành • Lượt này còn ${batch.length} thẻ (Tổng còn ${batch.length + queue.length})</div>` : ''}
          <div class="prompt-row">
            <button class="btn-speak" id="btn-speak">🔊</button>
            <h2 class="prompt-title">${lesson.instruction}</h2>
          </div>
          <p class="helper-tip" id="classify-hint">Mẹo: Bé có thể <strong>kéo thả</strong> hình vào giỏ, hoặc <strong>chạm vào hình rồi chạm vào giỏ</strong> nhé!</p>

          <div class="drag-pool">
            ${batch.length === 0
              ? (queue.length > 0
                ? `<div class="pool-done">🎉 Xong lượt này! Còn ${queue.length} thẻ mới đang chờ bé! <button class="btn-primary" id="btn-next-batch" style="margin-left:10px;">Chơi tiếp ${Math.min(BATCH_SIZE, queue.length)} thẻ mới →</button></div>`
                : '<div class="pool-done">🎉 Tuyệt vời! Bé đã phân loại xong hết toàn bộ thẻ rồi!</div>')
              : batch.map(item => `
              <div class="drag-item ${selectedItemId === item.id ? 'selected' : ''}" draggable="true" data-id="${item.id}">
                <span class="drag-visual">${renderClayVisual(item.visual, 'sm')}</span>
                <span class="drag-label">${item.label}</span>
              </div>
            `).join('')}
          </div>

          <div class="bins-grid">
            ${lesson.bins.map(bin => `
              <div class="drop-bin" data-bin="${bin.id}" style="--bin-color:${bin.color}">
                <div class="bin-header">
                  <span class="bin-icon">${bin.icon}</span>
                  <span class="bin-title">${bin.label}</span>
                </div>
                <div class="bin-items">
                  ${placed[bin.id].map(p => `<span class="bin-chip">${p.visual} ${p.label}</span>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          ${renderParentTipHtml(lesson.parentTip)}
        </div>
      </div>
    `;

    container.querySelector('#btn-back').onclick = () => { sound.playClick(); onBack(); };
    container.querySelector('#btn-speak').onclick = () => sound.speak(lesson.speak || lesson.instruction, 'vi-VN');
    const nextBatchBtn = container.querySelector('#btn-next-batch');
    if (nextBatchBtn) nextBatchBtn.onclick = () => { sound.playClick(); loadNextBatch(); };

    container.querySelectorAll('.drag-item').forEach(el => {
      el.onclick = () => {
        sound.playClick();
        selectedItemId = selectedItemId === el.dataset.id ? null : el.dataset.id;
        draw();
      };
      el.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', el.dataset.id);
        selectedItemId = el.dataset.id;
      });
    });

    container.querySelectorAll('.drop-bin').forEach(binEl => {
      binEl.onclick = () => { if (selectedItemId) handlePlace(selectedItemId, binEl.dataset.bin); };
      binEl.addEventListener('dragover', e => { e.preventDefault(); binEl.classList.add('drag-over'); });
      binEl.addEventListener('dragleave', () => binEl.classList.remove('drag-over'));
      binEl.addEventListener('drop', e => {
        e.preventDefault();
        binEl.classList.remove('drag-over');
        const id = e.dataTransfer.getData('text/plain') || selectedItemId;
        if (id) handlePlace(id, binEl.dataset.bin);
      });
    });
  }

  draw();
}

// 3. Trò chơi Lật thẻ trí nhớ / Ghép cặp (chơi từng bàn 5 cặp = 10 thẻ, lưu ngay mỗi cặp ghép đúng)
function renderMemoryMatch(container, lesson, { autoRead, onComplete, onBack }) {
  const { remaining: allRemaining, masteredCount: initialMastered, totalCount } = getUnmasteredList(lesson.id, lesson.pairs || []);
  if (allRemaining.length === 0 && totalCount > 0) {
    return renderAllMasteredScreen(container, lesson, totalCount, {
      onReset: () => renderMemoryMatch(container, lesson, { autoRead, onComplete, onBack }),
      onBack
    });
  }

  const BATCH_PAIRS = 5;
  let queue = [...allRemaining];
  let deck = [];
  let openCards = [];
  let lock = false;
  let moves = 0;
  let sessionMatched = 0;

  function buildBatchDeck() {
    const batch = queue.splice(0, BATCH_PAIRS);
    deck = [];
    batch.forEach(p => {
      deck.push({ uid: p.id + '-a', pairId: p.id, qid: p.qid, content: p.a, label: p.label, matched: false, flipped: false });
      deck.push({ uid: p.id + '-b', pairId: p.id, qid: p.qid, content: p.b, label: p.label, matched: false, flipped: false });
    });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    openCards = [];
    lock = false;
  }

  buildBatchDeck();
  if (autoRead && lesson.speak) setTimeout(() => sound.speak(lesson.speak, 'vi-VN'), 200);

  function draw() {
    const totalDone = initialMastered + sessionMatched;
    const progress = Math.round((totalDone / totalCount) * 100);
    const batchDone = deck.every(c => c.matched);

    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="btn-back">← Quay lại</button>
          <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
          <span class="progress-text">Đã thuộc ${totalDone}/${totalCount} cặp</span>
        </div>

        <div class="question-card">
          ${lesson.character ? `<div class="character-chip">${lesson.characterImg ? `<img src="${lesson.characterImg}" alt="${lesson.character}" class="mentor-mini-img" />` : (lesson.characterIcon || '🧸')} ${lesson.character} đồng hành • Còn ${totalCount - totalDone} cặp mới</div>` : ''}
          <div class="prompt-row">
            <button class="btn-speak" id="btn-speak">🔊</button>
            <h2 class="prompt-title">${lesson.instruction}</h2>
          </div>

          <div class="memory-grid">
            ${deck.map((card, idx) => `
              <button class="memory-card ${card.flipped || card.matched ? 'flipped' : ''} ${card.matched ? 'matched' : ''}" data-idx="${idx}">
                <span class="card-back">❓</span>
                <span class="card-front">${card.content}</span>
              </button>
            `).join('')}
          </div>

          ${batchDone && queue.length > 0 ? `
            <div class="feedback-banner success" style="margin-top:14px;">
              <div class="fb-text">🎉 Tuyệt vời! Bé đã ghép xong bàn này! Còn ${queue.length} cặp mới!</div>
              <button class="btn-primary" id="btn-next-mem-batch">Chơi tiếp ${Math.min(BATCH_PAIRS, queue.length)} cặp mới →</button>
            </div>
          ` : ''}
          ${renderParentTipHtml(lesson.parentTip)}
        </div>
      </div>
    `;

    container.querySelector('#btn-back').onclick = () => { sound.playClick(); onBack(); };
    container.querySelector('#btn-speak').onclick = () => sound.speak(lesson.speak || lesson.instruction, 'vi-VN');
    const nextMemBtn = container.querySelector('#btn-next-mem-batch');
    if (nextMemBtn) {
      nextMemBtn.onclick = () => {
        sound.playClick();
        buildBatchDeck();
        draw();
      };
    }

    container.querySelectorAll('.memory-card').forEach(btn => {
      btn.onclick = () => {
        if (lock) return;
        const idx = Number(btn.dataset.idx);
        const card = deck[idx];
        if (card.flipped || card.matched) return;

        sound.playClick();
        card.flipped = true;
        openCards.push(card);
        draw();

        if (openCards.length === 2) {
          moves++;
          lock = true;
          const [c1, c2] = openCards;
          if (c1.pairId === c2.pairId) {
            sound.playCorrect();
            c1.matched = true;
            c2.matched = true;
            sessionMatched++;
            if (lesson.id) markQuestionMastered(lesson.id, c1.qid);
            openCards = [];
            lock = false;
            draw();
            if (deck.every(c => c.matched) && queue.length === 0) {
              setTimeout(() => {
                onComplete(3);
              }, 500);
            }
          } else {
            setTimeout(() => {
              c1.flipped = false;
              c2.flipped = false;
              openCards = [];
              lock = false;
              draw();
            }, 750);
          }
        }
      };
    });
  }

  draw();
}

// 4. Bảng Tập Tô Chữ Cái & Số (Tiền tiểu học - HTML5 Canvas)
function renderTracingCanvas(container, lesson, { autoRead, onComplete, onBack }) {
  let charIdx = 0;
  let brushColor = '#FF5722';
  const colors = ['#FF5722', '#2196F3', '#4CAF50', '#9C27B0', '#FF9800'];
  const practiced = new Set();

  if (autoRead && lesson.speak) setTimeout(() => sound.speak(lesson.speak, 'vi-VN'), 200);

  function draw() {
    const item = lesson.characters[charIdx];
    const progress = Math.round((practiced.size / lesson.characters.length) * 100);

    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="btn-back">← Quay lại</button>
          <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
          <span class="progress-text">${charIdx + 1}/${lesson.characters.length}</span>
        </div>

        <div class="question-card tracing-card">
          <div class="prompt-row">
            <button class="btn-speak" id="btn-speak">🔊</button>
            <h2 class="prompt-title">${item.emoji} ${item.hint}</h2>
          </div>

          <div class="tracing-stage">
            <canvas id="trace-canvas" width="320" height="320"></canvas>
          </div>

          <div class="tracing-tools">
            <div class="color-picker">
              ${colors.map(c => `<button class="color-dot ${c === brushColor ? 'active' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
            </div>
            <div class="tracing-actions">
              <button class="btn-secondary" id="btn-clear">🧹 Xóa tô lại</button>
              <button class="btn-primary" id="btn-next-char">
                ${charIdx + 1 < lesson.characters.length ? 'Chữ tiếp theo →' : 'Hoàn thành tập tô 🌟'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#trace-canvas');
    const ctx = canvas.getContext('2d');

    function drawGuide() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#E0F2F1';
      ctx.lineWidth = 1;
      for (let y = 40; y < canvas.height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
      ctx.save();
      ctx.font = 'bold 210px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(38, 166, 154, 0.14)';
      ctx.fillText(item.char, canvas.width / 2, canvas.height / 2 + 12);
      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = 'rgba(38, 166, 154, 0.55)';
      ctx.lineWidth = 3;
      ctx.strokeText(item.char, canvas.width / 2, canvas.height / 2 + 12);
      ctx.restore();
    }

    drawGuide();

    let drawing = false;
    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    function start(e) {
      e.preventDefault();
      drawing = true;
      practiced.add(charIdx);
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }

    function move(e) {
      if (!drawing) return;
      e.preventDefault();
      const pos = getPos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }

    function end() { drawing = false; }

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
    canvas.addEventListener('touchstart', start, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    canvas.addEventListener('touchend', end);

    container.querySelector('#btn-back').onclick = () => { sound.playClick(); onBack(); };
    container.querySelector('#btn-speak').onclick = () => sound.speak(item.hint, 'vi-VN');
    container.querySelector('#btn-clear').onclick = () => { sound.playClick(); drawGuide(); };

    container.querySelectorAll('.color-dot').forEach(dot => {
      dot.onclick = () => {
        sound.playClick();
        brushColor = dot.dataset.color;
        container.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
      };
    });

    container.querySelector('#btn-next-char').onclick = () => {
      sound.playCorrect();
      practiced.add(charIdx);
      if (charIdx + 1 < lesson.characters.length) {
        charIdx++;
        draw();
      } else {
        onComplete(3);
      }
    };
  }

  draw();
}

// 5. Trò chơi Thám Tử Bóng Đen (Tập 2 & Tập 11 — tự động loại dần màn đã làm đúng)
function renderShadowMatch(container, lesson, { autoRead, readOptions = true, onComplete, onBack }) {
  const { remaining, masteredCount: initialMastered, totalCount } = getUnmasteredList(lesson.id, lesson.rounds || []);
  if (remaining.length === 0 && totalCount > 0) {
    return renderAllMasteredScreen(container, lesson, totalCount, {
      onReset: () => renderShadowMatch(container, lesson, { autoRead, readOptions, onComplete, onBack }),
      onBack
    });
  }

  let index = 0;
  let mistakes = 0;
  let answered = false;

  function draw() {
    const r = remaining[index];
    answered = false;
    const doneSoFar = initialMastered + index;
    const progress = Math.round((doneSoFar / totalCount) * 100);

    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="btn-back">← Quay lại</button>
          <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
          <span class="progress-text">Đã thuộc ${doneSoFar}/${totalCount}</span>
        </div>

        <div class="question-card">
          ${lesson.character ? `<div class="character-chip">${lesson.characterImg ? `<img src="${lesson.characterImg}" alt="${lesson.character}" class="mentor-mini-img" />` : (lesson.characterIcon || '🕵️')} ${lesson.character} • Còn ${remaining.length - index} màn mới</div>` : ''}
          <div class="prompt-row">
            <button class="btn-speak" id="btn-speak">🔊</button>
            <h2 class="prompt-title">${r.prompt}</h2>
            <button type="button" class="btn-secondary btn-read-opts" id="btn-speak-all">🗣️ Đọc đáp án</button>
          </div>

          <div class="shadow-target-stage">
            <div class="shadow-target-emoji">${renderClayVisual(r.targetVisual, 'lg')}</div>
            <div class="shadow-target-name">${r.targetLabel}</div>
          </div>

          <div class="choice-grid cols-3">
            ${r.options.map((opt, oi) => `
              <div class="choice-card shadow-card" role="button" tabindex="0" data-id="${opt.id}" data-idx="${oi}">
                <span class="choice-num-badge">${oi + 1}</span>
                <button type="button" class="opt-mini-spk" data-spk-idx="${oi}" title="Nghe đáp án số ${oi + 1}">🔊</button>
                <span class="choice-visual shadow-silhouette-wrap">
                  <span class="shadow-glyph-mask" aria-hidden="true">${opt.visual}</span>
                  <span class="shadow-clay-reveal">${renderClayVisual(opt.visual, 'md')}</span>
                </span>
                <span class="choice-label">${opt.label}</span>
              </div>
            `).join('')}
          </div>

          <div class="feedback-banner hidden" id="shadow-fb"></div>
          ${renderParentTipHtml(lesson.parentTip)}
        </div>
      </div>
    `;

    if (autoRead) {
      setTimeout(() => {
        if (readOptions) sound.speakQuestionAndOptions(r.speak || r.prompt, r.options, 'vi-VN');
        else sound.speak(r.speak || r.prompt, 'vi-VN');
      }, 180);
    }
    container.querySelector('#btn-back').onclick = () => { sound.stopSpeech(); sound.playClick(); onBack(); };
    container.querySelector('#btn-speak').onclick = () => sound.speak(r.speak || r.prompt, 'vi-VN');
    const spkAll = container.querySelector('#btn-speak-all');
    if (spkAll) spkAll.onclick = () => sound.speakQuestionAndOptions(r.speak || r.prompt, r.options, 'vi-VN');
    container.querySelectorAll('.opt-mini-spk').forEach(spk => {
      spk.onclick = e => {
        e.stopPropagation();
        const oi = Number(spk.dataset.spkIdx);
        const opt = r.options[oi];
        if (opt) sound.speak(`Số ${oi + 1}: ${opt.label}`, 'vi-VN');
      };
    });

    const fb = container.querySelector('#shadow-fb');
    container.querySelectorAll('.shadow-card').forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        if (btn.dataset.id === r.answer) {
          answered = true;
          btn.classList.add('correct', 'revealed');
          sound.playCorrect();
          if (lesson.id) markQuestionMastered(lesson.id, r.qid);
          if (autoRead && r.feedback) sound.speak(r.feedback, 'vi-VN');
          fb.className = 'feedback-banner success';
          fb.innerHTML = `
            <div class="fb-text">🔦 ${r.feedback}</div>
            <button class="btn-primary" id="btn-next">${index + 1 < remaining.length ? 'Màn tiếp theo →' : 'Hoàn thành thám tử 🌟'}</button>
          `;
          fb.querySelector('#btn-next').onclick = () => {
            sound.playClick();
            if (index + 1 < remaining.length) {
              index++;
              draw();
            } else {
              onComplete(mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1);
            }
          };
        } else {
          mistakes++;
          if (lesson.id) recordWrongAttempt(lesson.id, r.qid);
          btn.classList.add('wrong-shake');
          sound.playWrong();
          fb.className = 'feedback-banner retry';
          fb.innerHTML = `<div class="fb-text">🔦 Chưa khớp bóng rồi! Bé soi kỹ đường viền nhé!</div>`;
          setTimeout(() => btn.classList.remove('wrong-shake'), 500);
        }
      };
    });
  }

  draw();
}

// 6. Trò chơi Kính Lúp Quan Sát (Tập 1 & Tập 9 — tự động loại dần vòng đã làm đúng)
function renderSpotHidden(container, lesson, { autoRead, onComplete, onBack }) {
  const { remaining, masteredCount: initialMastered, totalCount } = getUnmasteredList(lesson.id, lesson.rounds || []);
  if (remaining.length === 0 && totalCount > 0) {
    return renderAllMasteredScreen(container, lesson, totalCount, {
      onReset: () => renderSpotHidden(container, lesson, { autoRead, onComplete, onBack }),
      onBack
    });
  }

  let roundIdx = 0;
  let mistakes = 0;

  function startRound() {
    const r = remaining[roundIdx];
    const foundIndices = new Set();

    function draw() {
      const doneSoFar = initialMastered + roundIdx;
      const progress = Math.round((doneSoFar / totalCount) * 100);
      const isRoundDone = foundIndices.size >= r.targetCount;

      container.innerHTML = `
        <div class="lesson-shell">
          <div class="lesson-topbar">
            <button class="btn-icon-back" id="btn-back">← Quay lại</button>
            <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
            <span class="progress-text">Đã thuộc ${doneSoFar}/${totalCount}</span>
          </div>

          <div class="question-card">
            ${lesson.character ? `<div class="character-chip">${lesson.characterImg ? `<img src="${lesson.characterImg}" alt="${lesson.character}" class="mentor-mini-img" />` : (lesson.characterIcon || '🔍')} ${lesson.character} • Tìm: ${foundIndices.size}/${r.targetCount} • Còn ${remaining.length - roundIdx} vòng</div>` : ''}
            <div class="prompt-row">
              <button class="btn-speak" id="btn-speak">🔊</button>
              <h2 class="prompt-title">${r.prompt}</h2>
            </div>

            <div class="spot-grid">
              ${r.grid.map((cell, idx) => `
                <button class="spot-cell ${foundIndices.has(idx) ? 'found' : ''}" data-idx="${idx}">
                  <span>${cell}</span>
                </button>
              `).join('')}
            </div>

            ${isRoundDone ? `
              <div class="feedback-banner success">
                <div class="fb-text">🎉 Tuyệt vời! Mắt bé tinh như kính lúp vậy!</div>
                <button class="btn-primary" id="btn-next-round">
                  ${roundIdx + 1 < remaining.length ? 'Vòng tiếp theo →' : 'Hoàn thành nhiệm vụ 🌟'}
                </button>
              </div>
            ` : `<div class="feedback-banner hidden" id="spot-fb"></div>`}
            ${renderParentTipHtml(lesson.parentTip)}
          </div>
        </div>
      `;

      container.querySelector('#btn-back').onclick = () => { sound.playClick(); onBack(); };
      container.querySelector('#btn-speak').onclick = () => sound.speak(r.speak || r.prompt, 'vi-VN');

      const nextBtn = container.querySelector('#btn-next-round');
      if (nextBtn) {
        nextBtn.onclick = () => {
          sound.playClick();
          if (roundIdx + 1 < remaining.length) {
            roundIdx++;
            startRound();
          } else {
            onComplete(mistakes <= 2 ? 3 : mistakes <= 4 ? 2 : 1);
          }
        };
      }

      container.querySelectorAll('.spot-cell').forEach(cellBtn => {
        cellBtn.onclick = () => {
          if (isRoundDone) return;
          const idx = Number(cellBtn.dataset.idx);
          if (foundIndices.has(idx)) return;
          if (r.grid[idx] === r.targetVisual) {
            foundIndices.add(idx);
            sound.playCorrect();
            if (foundIndices.size >= r.targetCount && lesson.id) {
              markQuestionMastered(lesson.id, r.qid);
            }
            draw();
          } else {
            mistakes++;
            if (lesson.id) recordWrongAttempt(lesson.id, r.qid);
            sound.playWrong();
            cellBtn.classList.add('wrong-shake');
            const fb = container.querySelector('#spot-fb');
            if (fb) {
              fb.className = 'feedback-banner retry';
              fb.innerHTML = `<div class="fb-text">🔍 Không phải hình này rồi, bé quan sát kỹ thêm nhé!</div>`;
            }
            setTimeout(() => cellBtn.classList.remove('wrong-shake'), 450);
          }
        };
      });
    }

    if (autoRead) setTimeout(() => sound.speak(r.speak || r.prompt, 'vi-VN'), 180);
    draw();
  }

  startRound();
}

// 7. Trò chơi Mê Cung Cầu Vồng & Robot (Tập 10 & Tập 19 — tự động loại dần mê cung đã vượt qua)
function renderMazeGrid(container, lesson, { autoRead, onComplete, onBack }) {
  const { remaining, masteredCount: initialMastered, totalCount } = getUnmasteredList(lesson.id, lesson.levels || []);
  if (remaining.length === 0 && totalCount > 0) {
    return renderAllMasteredScreen(container, lesson, totalCount, {
      onReset: () => renderMazeGrid(container, lesson, { autoRead, onComplete, onBack }),
      onBack
    });
  }

  let lvlIdx = 0;
  let keyHandler = null;

  function cleanupKeys() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function startLevel() {
    cleanupKeys();
    const lvl = remaining[lvlIdx];
    const rows = lvl.map.length;
    const cols = lvl.map[0].length;

    let playerPos = { r: 0, c: 0 };
    const totalItems = [];
    const collected = new Set();
    const trail = new Set();
    let solved = false;
    let statusMsg = '';

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (lvl.map[r][c] === 'S') playerPos = { r, c };
        if (lvl.map[r][c] === 'I') totalItems.push(`${r},${c}`);
      }
    }
    trail.add(`${playerPos.r},${playerPos.c}`);

    function tryMove(dr, dc) {
      if (solved) return;
      const nr = playerPos.r + dr;
      const nc = playerPos.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) {
        sound.playWrong();
        return;
      }
      const cell = lvl.map[nr][nc];
      if (cell === '1') {
        sound.playWrong();
        statusMsg = `⚠️ Ôi có vật cản ${lvl.wallIcon}! Bé hãy chọn lối đi khác nhé!`;
        draw();
        return;
      }
      if (cell === 'G' && collected.size < totalItems.length) {
        sound.playWrong();
        statusMsg = `🔑 Bé nhớ nhặt đủ ${totalItems.length} ${lvl.itemLabel || 'vật phẩm'} trước khi về đích nhé!`;
        draw();
        return;
      }

      playerPos = { r: nr, c: nc };
      trail.add(`${nr},${nc}`);
      statusMsg = '';

      if (cell === 'I' && !collected.has(`${nr},${nc}`)) {
        collected.add(`${nr},${nc}`);
        sound.playCorrect();
        statusMsg = `✨ Tuyệt vời! Bé đã nhặt được ${collected.size}/${totalItems.length} ${lvl.itemLabel || 'vật phẩm'}!`;
      } else {
        sound.playClick();
      }

      if (cell === 'G') {
        solved = true;
        if (lesson.id) markQuestionMastered(lesson.id, lvl.qid);
        sound.playVictory();
        statusMsg = '🎉 Chúc mừng! Bé đã vượt qua mê cung thật tài tình!';
        if (autoRead) sound.speak('Chúc mừng bé đã tìm đúng đường đến đích rồi!', 'vi-VN');
      }
      draw();
    }

    keyHandler = e => {
      if (e.key === 'ArrowUp') { e.preventDefault(); tryMove(-1, 0); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); tryMove(1, 0); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); tryMove(0, -1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); tryMove(0, 1); }
    };
    window.addEventListener('keydown', keyHandler);

    function draw() {
      const doneSoFar = initialMastered + lvlIdx;
      const progress = Math.round((doneSoFar / totalCount) * 100);
      container.innerHTML = `
        <div class="lesson-shell">
          <div class="lesson-topbar">
            <button class="btn-icon-back" id="btn-back">← Quay lại</button>
            <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
            <span class="progress-text">Đã qua ${doneSoFar}/${totalCount} màn</span>
          </div>

          <div class="question-card maze-card">
            <div class="character-chip">${lesson.characterImg ? `<img src="${lesson.characterImg}" alt="${lesson.character}" class="mentor-mini-img" />` : (lesson.characterIcon || '☁️')} ${lesson.character || 'Shelly'} • ${lvl.pageRef}: ${lvl.title}</div>
            <div class="prompt-row">
              <button class="btn-speak" id="btn-speak">🔊</button>
              <h2 class="prompt-title">${lvl.task}</h2>
            </div>

            ${totalItems.length > 0 ? `
              <div class="maze-collect-bar">
                Đã thu thập: <strong>${collected.size}/${totalItems.length}</strong> ${lvl.itemIcon}
              </div>
            ` : ''}

            <div class="maze-layout">
              <div class="maze-board" style="grid-template-columns: repeat(${cols}, 1fr);">
                ${lvl.map.map((row, r) => row.map((cell, c) => {
                  const isPlayer = playerPos.r === r && playerPos.c === c;
                  const key = `${r},${c}`;
                  const isCollected = collected.has(key);
                  const isAdj = Math.abs(playerPos.r - r) + Math.abs(playerPos.c - c) === 1;
                  let content = '';
                  let cls = 'maze-cell';
                  if (cell === '1') {
                    cls += ' wall';
                    content = lvl.wallIcon;
                  } else {
                    cls += ' path';
                    if (trail.has(key)) cls += ' visited';
                    if (isAdj && !solved) cls += ' movable';
                    if (cell === 'G') { cls += ' goal'; content = lvl.goal; }
                    else if (cell === 'I' && !isCollected) content = lvl.itemIcon;
                  }
                  if (isPlayer) {
                    cls += ' player-here';
                    content = lvl.player;
                  }
                  return `<button class="${cls}" data-r="${r}" data-c="${c}">${content}</button>`;
                }).join('')).join('')}
              </div>

              <div class="maze-controls">
                <p class="maze-ctrl-hint">Chạm ô bên cạnh nhân vật hoặc dùng nút mũi tên:</p>
                <div class="dpad">
                  <div></div>
                  <button class="dpad-btn" id="mv-up">⬆️</button>
                  <div></div>
                  <button class="dpad-btn" id="mv-left">⬅️</button>
                  <button class="dpad-btn" id="mv-down">⬇️</button>
                  <button class="dpad-btn" id="mv-right">➡️</button>
                </div>
                <button class="btn-secondary" id="btn-retry-maze" style="margin-top:10px;">🔄 Đi lại màn này</button>
              </div>
            </div>

            ${statusMsg ? `
              <div class="feedback-banner ${solved ? 'success' : 'retry'}">
                <div class="fb-text">${statusMsg}</div>
                ${solved ? `
                  <button class="btn-primary" id="btn-next-maze">
                    ${lvlIdx + 1 < remaining.length ? 'Mê cung tiếp theo →' : `Nhận Chứng nhận ${lesson.character || 'hoàn thành'} 🏆`}
                  </button>
                ` : ''}
              </div>
            ` : ''}

            ${renderParentTipHtml(lvl.parentTip)}
          </div>
        </div>
      `;

      container.querySelector('#btn-back').onclick = () => { cleanupKeys(); sound.playClick(); onBack(); };
      container.querySelector('#btn-speak').onclick = () => sound.speak(lvl.speak || lvl.task, 'vi-VN');
      container.querySelector('#mv-up').onclick = () => tryMove(-1, 0);
      container.querySelector('#mv-down').onclick = () => tryMove(1, 0);
      container.querySelector('#mv-left').onclick = () => tryMove(0, -1);
      container.querySelector('#mv-right').onclick = () => tryMove(0, 1);
      container.querySelector('#btn-retry-maze').onclick = () => { sound.playClick(); startLevel(); };

      container.querySelectorAll('.maze-cell.movable').forEach(cellBtn => {
        cellBtn.onclick = () => {
          const r = Number(cellBtn.dataset.r);
          const c = Number(cellBtn.dataset.c);
          tryMove(r - playerPos.r, c - playerPos.c);
        };
      });

      const nextBtn = container.querySelector('#btn-next-maze');
      if (nextBtn) {
        nextBtn.onclick = () => {
          sound.playClick();
          if (lvlIdx + 1 < remaining.length) {
            lvlIdx++;
            startLevel();
          } else {
            cleanupKeys();
            onComplete(3);
          }
        };
      }
    }

    if (autoRead) setTimeout(() => sound.speak(lvl.speak || lvl.task, 'vi-VN'), 180);
    draw();
  }

  startLevel();
}

// 8. Trò chơi Trắc nghiệm (có giải thích chi tiết + đọc câu hỏi & đáp án cho Mầm non / Tiền tiểu học)
function renderQuiz(container, lesson, { autoRead, readOptions = false, onComplete, onBack }) {
  const { remaining, masteredCount: initialMastered, totalCount } = getUnmasteredList(lesson.id, lesson.questions || []);
  if (remaining.length === 0 && totalCount > 0) {
    return renderAllMasteredScreen(container, lesson, totalCount, {
      onReset: () => renderQuiz(container, lesson, { autoRead, readOptions, onComplete, onBack }),
      onBack
    });
  }

  let index = 0;
  let correctCount = 0;
  let answered = false;

  function draw() {
    const q = remaining[index];
    answered = false;
    const doneSoFar = initialMastered + index;
    const progress = Math.round((doneSoFar / totalCount) * 100);
    const labels = readOptions ? ['1', '2', '3', '4'] : ['A', 'B', 'C', 'D'];
    const speakText = q.speak || q.prompt;
    const lang = q.lang || 'vi-VN';

    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="btn-back">← Quay lại</button>
          <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
          <span class="progress-text">Đã thuộc ${doneSoFar}/${totalCount}</span>
        </div>

        <div class="question-card quiz-card">
          <div class="quiz-subject-badge">${lesson.subject || 'Kiến thức'} • Còn ${remaining.length - index} câu mới</div>
          <div class="prompt-row">
            <button class="btn-speak" id="btn-speak" title="Nghe đọc câu hỏi">🔊</button>
            <h2 class="prompt-title">${q.prompt}</h2>
            ${readOptions ? `<button type="button" class="btn-secondary btn-read-opts" id="btn-speak-all">🗣️ Đọc đáp án</button>` : ''}
          </div>

          <div class="quiz-options">
            ${q.options.map((opt, idx) => `
              <div class="quiz-opt-btn" role="button" tabindex="0" data-idx="${idx}">
                <span class="opt-letter">${labels[idx] || idx + 1}</span>
                <span class="opt-text">${opt}</span>
                ${readOptions ? `<button type="button" class="opt-mini-spk quiz-opt-spk" data-spk-idx="${idx}" title="Nghe đáp án ${labels[idx] || idx + 1}">🔊</button>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="feedback-banner hidden" id="quiz-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector('#btn-back').onclick = () => { sound.stopSpeech(); sound.playClick(); onBack(); };
    const speakBtn = container.querySelector('#btn-speak');
    if (speakBtn) {
      speakBtn.onclick = () => sound.speak(speakText, lang);
    }
    const spkAllBtn = container.querySelector('#btn-speak-all');
    if (spkAllBtn) spkAllBtn.onclick = () => sound.speakQuestionAndOptions(speakText, q.options, lang);

    if (autoRead) {
      setTimeout(() => {
        if (readOptions) sound.speakQuestionAndOptions(speakText, q.options, lang);
        else if (q.speak) sound.speak(q.speak, lang);
      }, 200);
    }

    container.querySelectorAll('.quiz-opt-spk').forEach(spk => {
      spk.onclick = e => {
        e.stopPropagation();
        const oi = Number(spk.dataset.spkIdx);
        sound.speak(`Số ${oi + 1}: ${q.options[oi]}`, lang);
      };
    });

    const fb = container.querySelector('#quiz-feedback');
    container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.idx);
        const isCorrect = chosen === q.answerIndex;

        if (isCorrect) {
          correctCount++;
          btn.classList.add('correct');
          sound.playCorrect();
          if (lesson.id) markQuestionMastered(lesson.id, q.qid);
        } else {
          if (lesson.id) recordWrongAttempt(lesson.id, q.qid);
          btn.classList.add('wrong');
          const rightBtn = container.querySelector(`.quiz-opt-btn[data-idx="${q.answerIndex}"]`);
          if (rightBtn) rightBtn.classList.add('correct');
          sound.playWrong();
        }

        fb.className = `feedback-banner ${isCorrect ? 'success' : 'info'}`;
        fb.innerHTML = `
          <div class="fb-text">
            <strong>${isCorrect ? '🎉 Chính xác!' : '📘 Gợi ý lời giải:'}</strong> ${q.explanation}
          </div>
          <button class="btn-primary" id="btn-next">
            ${index + 1 < remaining.length ? 'Câu tiếp theo →' : 'Xem kết quả 🌟'}
          </button>
        `;

        fb.querySelector('#btn-next').onclick = () => {
          sound.playClick();
          if (index + 1 < remaining.length) {
            index++;
            draw();
          } else {
            const ratio = correctCount / remaining.length;
            const stars = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : 1;
            onComplete(stars);
          }
        };
      };
    });
  }

  draw();
}
