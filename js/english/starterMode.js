// Chế độ học nhẹ cho 4 cấp mở rộng: preschool, pre_primary, grade_1, grade_2
// Flashcards + Nghe/Phát âm + Ghép hình cơ bản + Huy hiệu "Khung mở rộng — sẵn sàng nạp thêm Unit"
import { renderMediaHtml, hydrateSprites, speakEnglish } from './mediaRenderer.js';
import { loadTrackProgress, awardTrackStars } from './enStorage.js';
import { sound } from '../audio.js';

export function renderStarterTrack(container, trackMeta, trackData, { onProgressUpdate }) {
  const units = trackData.units || [];
  let selectedUnitIdx = 0;
  let activeActivity = 'flashcards'; // 'flashcards' | 'listen' | 'match'

  function getAllVocab() {
    return units.flatMap(u => u.vocab || []);
  }

  function render() {
    const unit = units[selectedUnitIdx] || units[0];
    const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);

    container.innerHTML = `
      <div class="en-track-header">
        <div class="en-track-title-group">
          <span class="en-expand-badge">✨ Khung mở rộng — sẵn sàng nạp thêm Unit</span>
          <h2 class="en-track-h2">${trackMeta.icon || '📘'} ${trackData.title_vi || trackMeta.title_vi}</h2>
          <p class="en-track-sub">${trackMeta.title_en} • Độ tuổi ${trackMeta.age_range} • Tiến độ riêng: <strong>⭐ ${prog.stars}</strong></p>
        </div>
      </div>

      <div class="en-unit-pills" role="tablist">
        ${units.map((u, idx) => `
          <button class="en-unit-pill ${idx === selectedUnitIdx ? 'active' : ''}" data-idx="${idx}">
            <span>${u.icon || '📘'}</span>
            <span>${u.label}: ${u.title_en}</span>
          </button>
        `).join('')}
      </div>

      <div class="en-mode-tabs">
        <button class="en-mode-tab ${activeActivity === 'flashcards' ? 'active' : ''}" data-mode="flashcards">🃏 Flashcards</button>
        <button class="en-mode-tab ${activeActivity === 'listen' ? 'active' : ''}" data-mode="listen">🔊 Nghe & Phát âm</button>
        <button class="en-mode-tab ${activeActivity === 'match' ? 'active' : ''}" data-mode="match">🧩 Ghép hình cơ bản</button>
      </div>

      <div id="en-starter-stage" class="en-stage-card"></div>
    `;

    container.querySelectorAll('.en-unit-pill').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        selectedUnitIdx = Number(btn.dataset.idx);
        render();
      };
    });

    container.querySelectorAll('.en-mode-tab').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        activeActivity = btn.dataset.mode;
        render();
      };
    });

    const stage = container.querySelector('#en-starter-stage');
    if (!unit || !unit.vocab || unit.vocab.length === 0) {
      stage.innerHTML = `<p class="en-empty">Chưa có từ vựng trong chủ đề này.</p>`;
      return;
    }

    if (activeActivity === 'flashcards') {
      renderFlashcards(stage, unit, trackMeta, onProgressUpdate);
    } else if (activeActivity === 'listen') {
      renderListenPick(stage, unit, getAllVocab(), trackMeta, onProgressUpdate);
    } else {
      renderBasicMatch(stage, unit, trackMeta, onProgressUpdate);
    }
  }

  render();
}

function renderFlashcards(stage, unit, trackMeta, onProgressUpdate) {
  let idx = 0;
  let flipped = false;

  function draw() {
    const item = unit.vocab[idx];
    stage.innerHTML = `
      <div class="en-fc-wrap">
        <div class="en-fc-meta">${unit.label} • Thẻ ${idx + 1}/${unit.vocab.length} (${unit.title_vi})</div>
        <button class="en-flashcard ${flipped ? 'flipped' : ''}" id="en-fc-card" aria-label="Lật thẻ từ vựng">
          <div class="en-fc-visual">${renderMediaHtml(item.media, item.en, 'lg')}</div>
          <div class="en-fc-word">${item.en}</div>
          <div class="en-fc-ipa">${item.ipa || ''}</div>
          ${flipped ? `<div class="en-fc-vi">${item.vi}</div>` : `<div class="en-fc-hint">Chạm vào thẻ để xem nghĩa tiếng Việt</div>`}
        </button>

        <div class="en-fc-controls">
          <button class="btn-secondary en-touch-btn" id="fc-prev">← Trước</button>
          <button class="btn-primary en-touch-btn" id="fc-speak">🔊 Nghe phát âm</button>
          <button class="btn-secondary en-touch-btn" id="fc-slow">🐢 Đọc chậm</button>
          <button class="btn-secondary en-touch-btn" id="fc-next">Tiếp →</button>
        </div>

        ${unit.sample_sentences && unit.sample_sentences.length ? `
          <div class="en-sample-box">
            <div class="en-sample-title">💬 Câu mẫu ngắn:</div>
            <div class="en-sample-list">
              ${unit.sample_sentences.map(s => `
                <button class="en-sentence-chip" data-say="${s.replace(/"/g, '&quot;')}">🔊 ${s}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    hydrateSprites(stage);

    stage.querySelector('#en-fc-card').onclick = () => {
      flipped = !flipped;
      speakEnglish(item.en, 0.88);
      if (flipped) {
        awardTrackStars(trackMeta.storage_key, trackMeta.id, 1, { vocabId: item.id });
        if (onProgressUpdate) onProgressUpdate();
      }
      draw();
    };
    stage.querySelector('#fc-speak').onclick = () => speakEnglish(item.en, 0.9);
    stage.querySelector('#fc-slow').onclick = () => speakEnglish(item.en, 0.65);
    stage.querySelector('#fc-prev').onclick = () => {
      sound.playClick();
      idx = (idx - 1 + unit.vocab.length) % unit.vocab.length;
      flipped = false;
      draw();
    };
    stage.querySelector('#fc-next').onclick = () => {
      sound.playClick();
      idx = (idx + 1) % unit.vocab.length;
      flipped = false;
      draw();
    };
    stage.querySelectorAll('.en-sentence-chip').forEach(btn => {
      btn.onclick = () => speakEnglish(btn.dataset.say, 0.85);
    });
  }

  draw();
}

function renderListenPick(stage, unit, pool, trackMeta, onProgressUpdate) {
  let qIdx = 0;
  let score = 0;
  let answered = false;

  function draw() {
    if (qIdx >= unit.vocab.length) {
      awardTrackStars(trackMeta.storage_key, trackMeta.id, 2, { unitCode: unit.code });
      if (onProgressUpdate) onProgressUpdate();
      stage.innerHTML = `
        <div class="en-done-box">
          <div class="en-done-emoji">🎉🌟</div>
          <h3>Hoàn thành Nghe & Phát âm!</h3>
          <p>Bé trả lời đúng <strong>${score}/${unit.vocab.length}</strong> câu (+2 ⭐ cho cấp ${trackMeta.level})</p>
          <button class="btn-primary en-touch-btn" id="btn-replay">🔄 Chơi lại</button>
        </div>
      `;
      stage.querySelector('#btn-replay').onclick = () => { qIdx = 0; score = 0; draw(); };
      return;
    }

    const target = unit.vocab[qIdx];
    answered = false;
    const distractors = pool.filter(w => w.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 2);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);

    stage.innerHTML = `
      <div class="en-listen-wrap">
        <div class="en-fc-meta">Câu ${qIdx + 1}/${unit.vocab.length} • Nghe và chạm đúng hình</div>
        <div class="en-listen-hero">
          <button class="en-big-speaker" id="btn-play-word">🔊 Nghe từ tiếng Anh</button>
          <button class="btn-secondary en-touch-btn" id="btn-play-slow">🐢 Đọc chậm</button>
        </div>
        <div class="en-opt-grid">
          ${options.map(opt => `
            <button class="en-opt-card" data-id="${opt.id}">
              ${renderMediaHtml(opt.media, opt.en, 'md')}
              <span class="en-opt-vi">${opt.vi}</span>
            </button>
          `).join('')}
        </div>
        <div class="en-inline-fb" id="en-listen-fb"></div>
      </div>
    `;

    hydrateSprites(stage);
    setTimeout(() => speakEnglish(target.en, 0.85), 180);

    stage.querySelector('#btn-play-word').onclick = () => speakEnglish(target.en, 0.88);
    stage.querySelector('#btn-play-slow').onclick = () => speakEnglish(target.en, 0.65);

    const fb = stage.querySelector('#en-listen-fb');
    stage.querySelectorAll('.en-opt-card').forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        if (btn.dataset.id === target.id) {
          answered = true;
          score++;
          btn.classList.add('correct');
          sound.playCorrect();
          fb.innerHTML = `<span class="ok">🎉 Chính xác! <strong>${target.en}</strong> = ${target.vi}</span>
            <button class="btn-primary en-touch-btn" id="btn-next-q">Tiếp theo →</button>`;
          fb.querySelector('#btn-next-q').onclick = () => { qIdx++; draw(); };
        } else {
          btn.classList.add('wrong-shake');
          sound.playWrong();
          fb.innerHTML = `<span class="retry">💡 Chưa đúng rồi, bé nghe lại rồi chọn nhé!</span>`;
          setTimeout(() => btn.classList.remove('wrong-shake'), 450);
        }
      };
    });
  }

  draw();
}

function renderBasicMatch(stage, unit, trackMeta, onProgressUpdate) {
  const items = unit.vocab.slice(0, 4);
  const leftCards = [...items].sort(() => Math.random() - 0.5);
  const rightCards = [...items].sort(() => Math.random() - 0.5);
  let selectedLeft = null;
  const matchedIds = new Set();

  function draw() {
    if (matchedIds.size === items.length) {
      awardTrackStars(trackMeta.storage_key, trackMeta.id, 2, { unitCode: unit.code });
      if (onProgressUpdate) onProgressUpdate();
      stage.innerHTML = `
        <div class="en-done-box">
          <div class="en-done-emoji">🧩🌟</div>
          <h3>Ghép hình hoàn hảo!</h3>
          <p>Bé đã ghép đúng tất cả ${items.length} cặp từ (+2 ⭐)</p>
          <button class="btn-primary en-touch-btn" id="btn-rematch">🔄 Chơi lại</button>
        </div>
      `;
      stage.querySelector('#btn-rematch').onclick = () => renderBasicMatch(stage, unit, trackMeta, onProgressUpdate);
      return;
    }

    stage.innerHTML = `
      <div class="en-fc-meta">Chạm 1 hình bên trái, rồi chạm từ tiếng Anh tương ứng bên phải (${matchedIds.size}/${items.length})</div>
      <div class="en-match-cols">
        <div class="en-match-col">
          ${leftCards.map(item => `
            <button class="en-match-tile ${selectedLeft === item.id ? 'selected' : ''} ${matchedIds.has(item.id) ? 'matched' : ''}" data-side="left" data-id="${item.id}" ${matchedIds.has(item.id) ? 'disabled' : ''}>
              ${renderMediaHtml(item.media, item.en, 'sm')}
            </button>
          `).join('')}
        </div>
        <div class="en-match-col">
          ${rightCards.map(item => `
            <button class="en-match-tile en-match-word ${matchedIds.has(item.id) ? 'matched' : ''}" data-side="right" data-id="${item.id}" ${matchedIds.has(item.id) ? 'disabled' : ''}>
              <strong>${item.en}</strong>
              <small>${item.vi}</small>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    hydrateSprites(stage);

    stage.querySelectorAll('[data-side="left"]').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        selectedLeft = btn.dataset.id;
        draw();
      };
    });

    stage.querySelectorAll('[data-side="right"]').forEach(btn => {
      btn.onclick = () => {
        if (!selectedLeft) return;
        const rightId = btn.dataset.id;
        const item = items.find(i => i.id === rightId);
        if (rightId === selectedLeft) {
          matchedIds.add(rightId);
          selectedLeft = null;
          sound.playCorrect();
          if (item) speakEnglish(item.en, 0.9);
          draw();
        } else {
          sound.playWrong();
          btn.classList.add('wrong-shake');
          setTimeout(() => btn.classList.remove('wrong-shake'), 400);
        }
      };
    });
  }

  draw();
}
