// Chế độ đầy đủ cho Lớp 3: Alice English · Grade 3 (alice3.progress.v1)
// 11 bài (Starter + Unit 1–10), 12 game, 8 dạng luyện tập, kiểm tra 20 câu, 8 Story time, Shadowing
import { renderMediaHtml, hydrateSprites, speakEnglish, speakEnglishSlow, stopSpeaking } from './mediaRenderer.js';
import { loadTrackProgress, awardTrackStars, toggleFavoriteVocab, toggleMasteredVocab } from './enStorage.js';
import { renderPhonicsTab } from './phonicsMode.js';
import { renderMicStudio } from './micStudio.js';
import { renderStudyPlan30Tab } from './studyPlan30.js';
import { sound } from '../audio.js';
import { renderClayVisual } from '../clayIcons.js';

const PRACTICE_MODES = [
  { id: 'p1', icon: '🃏', name: '1. Flashcards 2 mặt', desc: 'Lật thẻ nghe chuẩn IPA & nghĩa Việt' },
  { id: 'p2', icon: '🔊', name: '2. Nghe & Chọn tranh', desc: 'Nghe phát âm và chạm đúng hình ảnh' },
  { id: 'p3', icon: '🖼️', name: '3. Nhìn tranh chọn từ', desc: 'Nhận diện mặt chữ từ hình ảnh' },
  { id: 'p4', icon: '🇻🇳', name: '4. Đọc từ chọn nghĩa Việt', desc: 'Củng cố nghĩa tiếng Việt chính xác' },
  { id: 'p5', icon: '🔤', name: '5. Điền chữ cái còn thiếu', desc: 'Rèn trí nhớ chính tả từng chữ cái' },
  { id: 'p6', icon: '📝', name: '6. Sắp xếp từ thành câu', desc: 'Ghép các mảnh từ thành câu mẫu đúng' },
  { id: 'p7', icon: '✍️', name: '7. Nghe & Gõ chính tả', desc: 'Nghe tiếng Anh và gõ lại đúng từ' },
  { id: 'p8', icon: '🗣️', name: '8. Luyện nói câu mẫu', desc: 'Nghe và đọc to theo mẫu câu Unit' }
];

const GAMES_12 = [
  { id: 'g1', icon: '⚡', name: '1. Phản xạ Siêu Tốc', mode: 'pic2word', unitFilter: null },
  { id: 'g2', icon: '🎧', name: '2. Thợ Săn Âm Thanh', mode: 'listen', unitFilter: null },
  { id: 'g3', icon: '🃏', name: '3. Lật Thẻ Song Ngữ', mode: 'memory', unitFilter: null },
  { id: 'g4', icon: '✅', name: '4. Đúng Hay Sai (T/F)', mode: 'truefalse', unitFilter: null },
  { id: 'g5', icon: '🔤', name: '5. Giải Mã Chữ Cái', mode: 'missing', unitFilter: null },
  { id: 'g6', icon: '🧩', name: '6. Ghép Cặp Thần Tốc', mode: 'match', unitFilter: null },
  { id: 'g7', icon: '🚀', name: '7. Đường Đua Starter & Chào Hỏi', mode: 'listen', unitFilter: [0, 1, 2] },
  { id: 'g8', icon: '👀', name: '8. Khám Phá Bạn Bè & Cơ Thể', mode: 'pic2word', unitFilter: [3, 4] },
  { id: 'g9', icon: '🎨', name: '9. Sở Thích & Trường Học', mode: 'truefalse', unitFilter: [5, 6] },
  { id: 'g10', icon: '🎒', name: '10. Đồ Dùng & Hiệu Lệnh Lớp', mode: 'missing', unitFilter: [7, 8] },
  { id: 'g11', icon: '🌈', name: '11. Sắc Màu & Giờ Ra Chơi', mode: 'match', unitFilter: [9, 10] },
  { id: 'g12', icon: '🏆', name: '12. Đấu Trường Tổng Hợp Alice', mode: 'scramble', unitFilter: null }
];

export function renderGrade3Track(container, trackMeta, data, { onProgressUpdate }) {
  const units = data.units || [];
  const allVocab = units.flatMap(u => (u.vocab || []).map(v => ({ ...v, unitLabel: u.label, unitNum: u.unit })));
  const allSentences = units.flatMap(u => (u.sample_sentences || []).map(s => ({ text: s, unitLabel: u.label })));
  // Tự động tạo Story time cho các cấp chưa có sẵn mảng stories để cả 5 cấp đều có đầy đủ 6 chế độ
  const stories = (data.stories && data.stories.length > 0)
    ? data.stories
    : units.map((u, i) => ({
        id: `${trackMeta.id}_st_${i + 1}`,
        title: `Story ${i + 1}: ${u.title_en} (${u.title_vi})`,
        unit: u.label,
        lines: (u.sample_sentences && u.sample_sentences.length ? u.sample_sentences : [`Let's learn ${u.title_en}!`]).map((s, si) => ({
          speaker: si % 2 === 0 ? 'Matcha' : 'Coca',
          en: s,
          vi: `Mẫu câu ${u.label}: ${u.title_vi}`
        })),
        quiz: (u.vocab && u.vocab[0]) ? {
          q: `Từ "${u.vocab[0].en}" trong ${u.label} có nghĩa là gì?`,
          options: [
            u.vocab[0].vi,
            (u.vocab[1] && u.vocab[1].vi) || 'cái bàn',
            (u.vocab[2] && u.vocab[2].vi) || 'quyển sách'
          ],
          answer: 0
        } : null
      }));

  const isPreschool = ['preschool', 'pre_primary'].includes(trackMeta.id);
  let activeTab = 'units'; // units | phonics | practice | games | exam | stories | shadowing
  let activeUnitIdx = 0;
  let vocabFilter = 'all'; // all | unmastered | favorite

  function renderShell() {
    stopSpeaking();
    const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);
    const modeLabel = isPreschool
      ? `👶 Chế độ Mầm non – Tiền tiểu học • Nghe • Nhìn • Phonics • Mic Studio`
      : `🌟 Đầy đủ 7 chế độ • ${units.length} Bài • Phonics • 12 Game • Mic Studio`;

    container.innerHTML = `
      <div class="en-track-header g3-header">
        <div class="en-track-title-group">
          <span class="en-full-badge">${modeLabel}</span>
          <h2 class="en-track-h2">🌟 ${(data.meta && data.meta.app_name) || data.title_vi || trackMeta.level}</h2>
          <p class="en-track-sub">${(data.meta && data.meta.curriculum) || trackMeta.title_vi || trackMeta.level} • Kho riêng: <strong>⭐ ${prog.stars}</strong> • Đã thuộc <strong>${prog.masteredVocabIds.length}/${allVocab.length}</strong> từ • Đã xong <strong>${prog.completedUnitCodes.length}/${units.length}</strong> bài ${prog.bestExamScore !== null ? `• Thi tốt nhất: <strong>${prog.bestExamScore}/20</strong>` : ''}</p>
        </div>
      </div>

      <div class="pastel-tile-bar en-g3-tabs" role="tablist">
        <button class="pastel-tile pt-mint ${activeTab === 'units' ? 'active' : ''}" data-tab="units">
          <span class="clay-icon clay-tabs clay-pos-0-0" aria-hidden="true"></span>
          <span>Học từ</span>
        </button>
        <button class="pastel-tile pt-sky ${activeTab === 'phonics' ? 'active' : ''}" data-tab="phonics">
          <span class="clay-icon clay-tabs clay-pos-1-1" aria-hidden="true"></span>
          <span>Phonics</span>
        </button>
        <button class="pastel-tile pt-yellow ${activeTab === 'games' ? 'active' : ''}" data-tab="games">
          <span class="clay-icon clay-tabs clay-pos-1-0" aria-hidden="true"></span>
          <span>Trò chơi</span>
        </button>
        <button class="pastel-tile pt-lavender ${activeTab === 'practice' ? 'active' : ''}" data-tab="practice">
          <span class="clay-icon clay-tabs clay-pos-2-0" aria-hidden="true"></span>
          <span>Luyện tập</span>
        </button>
        <button class="pastel-tile pt-pink ${activeTab === 'exam' ? 'active' : ''}" data-tab="exam">
          <span class="clay-icon clay-tabs clay-pos-0-1" aria-hidden="true"></span>
          <span>Kiểm tra</span>
        </button>
        <button class="pastel-tile pt-sky ${activeTab === 'stories' ? 'active' : ''}" data-tab="stories">
          <span class="clay-icon clay-tabs clay-pos-1-1" aria-hidden="true"></span>
          <span>Story time</span>
        </button>
        <button class="pastel-tile pt-peach ${activeTab === 'shadowing' ? 'active' : ''}" data-tab="shadowing">
          <span class="clay-icon clay-tabs clay-pos-2-1" aria-hidden="true"></span>
          <span>Luyện nói</span>
        </button>
        <button class="pastel-tile pt-mint ${activeTab === 'plan30' ? 'active' : ''}" data-tab="plan30">
          <span class="clay-icon clay-tabs clay-pos-0-0" aria-hidden="true"></span>
          <span>30 ngày</span>
        </button>
      </div>

      <div id="g3-stage" class="en-stage-card"></div>
    `;

    container.querySelectorAll('.en-g3-tabs .pastel-tile').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        activeTab = btn.dataset.tab;
        renderShell();
      };
    });

    const stage = container.querySelector('#g3-stage');
    if (activeTab === 'units') renderUnitsTab(stage);
    else if (activeTab === 'phonics') renderPhonicsTab(stage, trackMeta, { addStars });
    else if (activeTab === 'practice') renderPracticeTab(stage);
    else if (activeTab === 'games') renderGamesTab(stage);
    else if (activeTab === 'exam') renderExam20(stage);
    else if (activeTab === 'stories') renderStoriesTab(stage);
    else if (activeTab === 'shadowing') renderMicStudio(stage, trackMeta, { allVocab, allSentences, addStars });
    else if (activeTab === 'plan30') {
      renderStudyPlan30Tab(stage, trackMeta, {
        units,
        addStars,
        onJumpTab: (tabName, unitIdx) => {
          if (typeof unitIdx === 'number' && units[unitIdx]) activeUnitIdx = unitIdx;
          activeTab = tabName || 'units';
          renderShell();
        }
      });
    }
  }

  function addStars(n, meta = {}) {
    awardTrackStars(trackMeta.storage_key, trackMeta.id, n, meta);
    if (onProgressUpdate) onProgressUpdate();
  }

  // ===== TAB 1: BÀI HỌC & TỪ VỰNG (Có lọc từ chưa thuộc, nghe chậm 0.75x & mẹo Ba Mẹ dạy con) =====
  function renderUnitsTab(stage) {
    const unit = units[activeUnitIdx] || units[0];
    const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);
    const rawVocab = unit.vocab || [];
    const filteredVocab = rawVocab.filter(v => {
      if (vocabFilter === 'unmastered') return !prog.masteredVocabIds.includes(v.id);
      if (vocabFilter === 'favorite') return prog.favoriteVocabIds.includes(v.id);
      return true;
    });
    const parentCoachTip = isPreschool
      ? `Ba mẹ bấm 🐢 Nghe chậm 0.75x, chỉ tay vào hình rồi hỏi bé đọc theo. Sau đó sang mục "Phonics" hoặc "Trò chơi" để bé nhớ tự nhiên nhé!`
      : `Ba mẹ cho bé nghe mẫu 2 lần, đánh dấu ❤️ các từ bé hay quên để ôn lại bằng bộ lọc "Chỉ từ chưa thuộc", rồi sang "Luyện nói" thu âm giọng bé!`;

    stage.innerHTML = `
      <div class="en-unit-pills">
        ${units.map((u, idx) => `
          <button class="en-unit-pill ${idx === activeUnitIdx ? 'active' : ''} ${prog.completedUnitCodes.includes(u.code) ? 'done' : ''}" data-u="${idx}">
            <span>${renderClayVisual(u.icon, 'xs')}</span>
            <span>${u.label}</span>
          </button>
        `).join('')}
      </div>

      <div class="g3-unit-banner">
        <div>
          <h3>${renderClayVisual(unit.icon, 'xs')} <span>${unit.label}: ${unit.title_en}</span></h3>
          <p>${unit.title_vi}</p>
        </div>
        <button class="btn-primary en-touch-btn" id="btn-mark-unit">✅ Hoàn thành ${unit.label} (+2 ⭐)</button>
      </div>

      <div class="ph-parent-tip" style="margin-bottom:12px;">
        💡 <strong>Mẹo cho Ba Mẹ dạy con tại nhà:</strong> ${parentCoachTip}
      </div>

      <div class="en-filter-bar">
        <button class="en-filter-pill ${vocabFilter === 'all' ? 'active' : ''}" data-vf="all">📚 Tất cả (${rawVocab.length})</button>
        <button class="en-filter-pill ${vocabFilter === 'unmastered' ? 'active' : ''}" data-vf="unmastered">🎯 Chưa thuộc (${rawVocab.filter(v => !prog.masteredVocabIds.includes(v.id)).length})</button>
        <button class="en-filter-pill ${vocabFilter === 'favorite' ? 'active' : ''}" data-vf="favorite">❤️ Từ khó (${rawVocab.filter(v => prog.favoriteVocabIds.includes(v.id)).length})</button>
      </div>

      ${filteredVocab.length === 0 ? `
        <div class="en-done-box" style="padding:20px;">
          <p style="margin:0; font-weight:800; color:#0F766E;">🎉 Tuyệt vời! Không còn từ nào trong mục lọc này.</p>
        </div>
      ` : `
        <div class="g3-vocab-grid">
          ${filteredVocab.map(v => {
            const isMastered = prog.masteredVocabIds.includes(v.id);
            const isFav = prog.favoriteVocabIds.includes(v.id);
            return `
              <div class="g3-vocab-card ${isMastered ? 'mastered' : ''}" data-say="${v.en}">
                <div class="v-card-tools">
                  <button type="button" class="v-mini-btn ${isFav ? 'active-fav' : ''}" data-fav="${v.id}" title="Đánh dấu từ khó">${isFav ? '❤️' : '🤍'}</button>
                  <button type="button" class="v-mini-btn ${isMastered ? 'active-ok' : ''}" data-master="${v.id}" title="Đánh dấu bé đã thuộc">${isMastered ? '✅' : '⭕'}</button>
                </div>
                ${renderMediaHtml(v.media, v.en, 'md')}
                <div class="g3-v-en">${v.en}</div>
                ${v.ipa ? `<div class="g3-v-ipa">${v.ipa}</div>` : ''}
                ${v.read ? `<div class="g3-v-read">Đọc: ${v.read}</div>` : ''}
                <div class="g3-v-vi">${v.vi}</div>
                <div class="v-audio-row">
                  <button type="button" class="v-spk-btn" data-say="${v.en}">🔊 Nghe</button>
                  <button type="button" class="v-spk-btn slow" data-say-slow="${v.en}">🐢 0.75x</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}

      <div class="en-sample-box">
        <div class="en-sample-title">💬 Mẫu câu trọng tâm (${unit.label}):</div>
        <div class="en-sample-list">
          ${(unit.sample_sentences || []).map(s => `
            <button class="en-sentence-chip" data-say="${s.replace(/"/g, '&quot;')}">🔊 ${s}</button>
          `).join('')}
        </div>
      </div>
    `;

    hydrateSprites(stage);

    stage.querySelectorAll('.en-unit-pill').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        activeUnitIdx = Number(btn.dataset.u);
        renderUnitsTab(stage);
      };
    });
    stage.querySelectorAll('.en-filter-pill').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        vocabFilter = btn.dataset.vf;
        renderUnitsTab(stage);
      };
    });
    stage.querySelectorAll('.g3-vocab-card').forEach(card => {
      card.onclick = e => {
        if (e.target.closest('button')) return;
        speakEnglish(card.dataset.say, 0.88);
      };
    });
    stage.querySelectorAll('.v-spk-btn[data-say]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); speakEnglish(btn.dataset.say, 0.88); };
    });
    stage.querySelectorAll('.v-spk-btn[data-say-slow]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); speakEnglishSlow(btn.dataset.saySlow); };
    });
    stage.querySelectorAll('[data-fav]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        sound.playClick();
        toggleFavoriteVocab(trackMeta.storage_key, trackMeta.id, btn.dataset.fav);
        renderUnitsTab(stage);
      };
    });
    stage.querySelectorAll('[data-master]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        sound.playCorrect();
        toggleMasteredVocab(trackMeta.storage_key, trackMeta.id, btn.dataset.master);
        renderUnitsTab(stage);
      };
    });
    stage.querySelectorAll('.en-sentence-chip').forEach(btn => {
      btn.onclick = () => speakEnglish(btn.dataset.say, 0.86);
    });
    stage.querySelector('#btn-mark-unit').onclick = () => {
      sound.playVictory();
      addStars(2, { unitCode: unit.code });
      renderShell();
    };
  }

  // ===== TAB 2: 8 DẠNG LUYỆN TẬP (Phân hóa thông minh Mầm non vs Tiểu học) =====
  function renderPracticeTab(stage) {
    const advancedForKids = ['p5', 'p6', 'p7'];
    const orderedModes = isPreschool
      ? [...PRACTICE_MODES.filter(m => !advancedForKids.includes(m.id)), ...PRACTICE_MODES.filter(m => advancedForKids.includes(m.id))]
      : PRACTICE_MODES;

    stage.innerHTML = `
      <div class="en-fc-meta">
        ${isPreschool
          ? `👶 Gợi ý cho ${trackMeta.level}: Ưu tiên 5 mục <strong>Nghe – Nhìn – Nói</strong> ở đầu (3 mục viết/chính tả dành cho bé muốn thử sức nâng cao):`
          : `Chọn 1 trong 8 dạng luyện tập Tiếng Anh (${trackMeta.level}):`}
      </div>
      <div class="g3-hub-grid">
        ${orderedModes.map(m => {
          const isAdv = isPreschool && advancedForKids.includes(m.id);
          return `
            <button class="g3-hub-card ${isAdv ? 'adv-soft' : ''}" data-pid="${m.id}">
              <span class="g3-hub-icon">${renderClayVisual(m.icon, 'sm')}</span>
              <strong>${m.name}</strong>
              <small>${m.desc}</small>
              ${isAdv ? `<span class="en-adv-tag">⭐ Nâng cao (Tiểu học)</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;

    stage.querySelectorAll('.g3-hub-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        const pid = btn.dataset.pid;
        if (pid === 'p1') runFlashcardDeck(stage, allVocab, () => renderPracticeTab(stage));
        else if (pid === 'p2') runQuizRound(stage, allVocab, 'listen', 'Nghe & Chọn tranh', () => renderPracticeTab(stage));
        else if (pid === 'p3') runQuizRound(stage, allVocab, 'pic2word', 'Nhìn tranh chọn từ', () => renderPracticeTab(stage));
        else if (pid === 'p4') runQuizRound(stage, allVocab, 'en2vi', 'Đọc từ chọn nghĩa Việt', () => renderPracticeTab(stage));
        else if (pid === 'p5') runMissingLetter(stage, allVocab, () => renderPracticeTab(stage));
        else if (pid === 'p6') runSentenceBuilder(stage, allSentences, () => renderPracticeTab(stage));
        else if (pid === 'p7') runDictation(stage, allVocab, () => renderPracticeTab(stage));
        else if (pid === 'p8') renderMicStudio(stage, trackMeta, { allVocab, allSentences, addStars });
      };
    });
  }

  // ===== TAB 3: 12 TRÒ CHƠI =====
  function renderGamesTab(stage) {
    const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);
    stage.innerHTML = `
      <div class="en-fc-meta">12 Trò chơi Tiếng Anh ${trackMeta.level} (Đã chinh phục: ${prog.completedGames.length}/12)</div>
      <div class="g3-hub-grid">
        ${GAMES_12.map(g => {
          const done = prog.completedGames.includes(g.id);
          return `
            <button class="g3-hub-card ${done ? 'done' : ''}" data-gid="${g.id}">
              <span class="g3-hub-icon">${renderClayVisual(g.icon, 'sm')}</span>
              <strong>${g.name}</strong>
              <small>${done ? '✅ Đã hoàn thành' : '▶️ Bấm để chơi ngay'}</small>
            </button>
          `;
        }).join('')}
      </div>
    `;

    stage.querySelectorAll('.g3-hub-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        const g = GAMES_12.find(x => x.id === btn.dataset.gid);
        if (!g) return;
        const filteredPool = g.unitFilter
          ? allVocab.filter(v => g.unitFilter.includes(v.unitNum))
          : allVocab;
        const pool = filteredPool.length >= 4 ? filteredPool : allVocab;
        const back = () => renderGamesTab(stage);
        const onWin = () => addStars(2, { gameId: g.id });

        if (g.mode === 'listen') runQuizRound(stage, pool, 'listen', g.name, back, onWin);
        else if (g.mode === 'pic2word') runQuizRound(stage, pool, 'pic2word', g.name, back, onWin);
        else if (g.mode === 'truefalse') runTrueFalseGame(stage, pool, g.name, back, onWin);
        else if (g.mode === 'missing') runMissingLetter(stage, pool, back, onWin);
        else if (g.mode === 'memory') runMemoryGame(stage, pool, g.name, back, onWin);
        else if (g.mode === 'match') runMatchGame(stage, pool, g.name, back, onWin);
        else runSentenceBuilder(stage, allSentences, back, onWin);
      };
    });
  }

  // ===== TAB 4: KIỂM TRA 20 CÂU =====
  function renderExam20(stage) {
    const questions = buildExam20(allVocab);
    let idx = 0;
    let score = 0;
    let answered = false;
    const wrongList = [];

    function draw() {
      if (idx >= questions.length) {
        addStars(score >= 16 ? 5 : score >= 10 ? 3 : 1, { examScore: score });
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">${score >= 16 ? '🏆🌟' : '📘✨'}</div>
            <h3>Kết quả Kiểm tra 20 câu: ${score}/20</h3>
            <p>${score >= 16 ? 'Xuất sắc! Alice rất tự hào về bạn!' : 'Cố gắng rất tốt! Xem lại các câu cần ôn bên dưới nhé.'}</p>
            ${wrongList.length ? `
              <div class="exam-review">
                <strong>Câu cần ôn lại (${wrongList.length}):</strong>
                ${wrongList.map(w => `<div class="exam-review-row">• <strong>${w.word.en}</strong> (${w.word.vi})</div>`).join('')}
              </div>
            ` : ''}
            <button class="btn-primary en-touch-btn" id="btn-retry-exam">🔄 Làm bài kiểm tra mới</button>
          </div>
        `;
        stage.querySelector('#btn-retry-exam').onclick = () => renderExam20(stage);
        return;
      }

      const q = questions[idx];
      answered = false;
      const pct = Math.round((idx / questions.length) * 100);

      stage.innerHTML = `
        <div class="lesson-topbar">
          <span class="progress-text" style="text-align:left;">Câu ${idx + 1}/20</span>
          <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
          <span class="progress-text">Điểm: ${score}</span>
        </div>

        <div class="exam-q-box">
          <div class="en-fc-meta">${q.typeLabel}</div>
          ${q.type === 'listen'
            ? `<button class="en-big-speaker" id="exam-spk">🔊 Nghe từ tiếng Anh</button>`
            : q.type === 'pic2word'
              ? `<div class="exam-media-center">${renderMediaHtml(q.target.media, q.target.en, 'lg')}</div>`
              : `<h3 class="exam-word-prompt">${q.target.en} <small>${q.target.ipa || ''}</small></h3>`
          }

          <div class="quiz-options" style="margin-top:16px;">
            ${q.options.map((opt, i) => `
              <button class="quiz-opt-btn" data-id="${opt.id}">
                <span class="opt-letter">${['A', 'B', 'C', 'D'][i]}</span>
                <span class="opt-text">${q.type === 'en2vi' ? opt.vi : opt.en}</span>
              </button>
            `).join('')}
          </div>
          <div class="en-inline-fb" id="exam-fb"></div>
        </div>
      `;

      hydrateSprites(stage);
      if (q.type === 'listen') {
        setTimeout(() => speakEnglish(q.target.en, 0.88), 160);
        stage.querySelector('#exam-spk').onclick = () => speakEnglish(q.target.en, 0.88);
      }

      const fb = stage.querySelector('#exam-fb');
      stage.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const ok = btn.dataset.id === q.target.id;
          if (ok) {
            score++;
            btn.classList.add('correct');
            sound.playCorrect();
          } else {
            wrongList.push({ word: q.target });
            btn.classList.add('wrong');
            const right = stage.querySelector(`.quiz-opt-btn[data-id="${q.target.id}"]`);
            if (right) right.classList.add('correct');
            sound.playWrong();
          }
          fb.innerHTML = `<button class="btn-primary en-touch-btn" id="exam-next">${idx + 1 < 20 ? 'Câu tiếp theo →' : 'Xem điểm 20 câu 🏆'}</button>`;
          fb.querySelector('#exam-next').onclick = () => { idx++; draw(); };
        };
      });
    }

    draw();
  }

  // ===== TAB 5: 8 STORY TIME (Hỗ trợ đầy đủ dialogue + hint + quiz có evidence highlight) =====
  function renderStoriesTab(stage) {
    let selectedStoryIdx = 0;
    let highlightedLine = -1;
    let quizAnswers = {};

    function draw() {
      const st = stories[selectedStoryIdx] || stories[0];
      const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);
      const storyTitle = st.title || st.title_en || `Story ${selectedStoryIdx + 1}`;
      const speakers = st.speakers || ['Ben', 'Mai'];

      stage.innerHTML = `
        <div class="en-unit-pills">
          ${stories.map((s, idx) => `
            <button class="en-unit-pill ${idx === selectedStoryIdx ? 'active' : ''} ${prog.completedStories.includes(s.id) ? 'done' : ''}" data-s="${idx}">
              <span>📖</span>
              <span>Story ${idx + 1}</span>
            </button>
          `).join('')}
        </div>

        <div class="g3-unit-banner">
          <div>
            <h3>📖 Story ${selectedStoryIdx + 1}: ${storyTitle}</h3>
            <p>${st.hint ? `💡 ${st.hint}` : (st.title_vi || `Unit ${st.unit || ''}`)}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn-primary en-touch-btn" id="btn-read-story">🔊 Đọc cả truyện</button>
          </div>
        </div>

        <div class="story-lines">
          ${(st.lines || []).map((line, i) => {
            const isObj = typeof line === 'object' && line !== null;
            const speaker = isObj ? line.speaker : speakers[i % speakers.length];
            const enText = isObj ? line.en : String(line);
            const viText = isObj ? line.vi : '';
            return `
              <div class="story-bubble ${highlightedLine === i ? 'evidence-glow' : ''}" data-line="${i}">
                <div class="story-speaker">${speaker}</div>
                <div class="story-en">${enText}</div>
                ${viText ? `<div class="story-vi">${viText}</div>` : ''}
                <button class="story-play-btn" data-say="${enText.replace(/"/g, '&quot;')}">🔊 Nghe câu này</button>
              </div>
            `;
          }).join('')}
        </div>

        ${st.quiz && st.quiz.length ? `
          <div class="story-quiz-box">
            <h4 style="margin-bottom:10px; font-weight:900;">❓ Mini Quiz đọc hiểu (${st.quiz.length} câu):</h4>
            ${st.quiz.map((qz, qi) => {
              const opts = qi % 2 === 0 ? [qz.answer, qz.distractor] : [qz.distractor, qz.answer];
              const chosen = quizAnswers[`${st.id}_${qi}`];
              return `
                <div class="story-quiz-item">
                  <div class="story-quiz-q">${qi + 1}. ${qz.prompt}</div>
                  <div class="story-quiz-opts">
                    ${opts.map(op => {
                      let cls = 'btn-secondary story-q-btn';
                      if (chosen === op) cls += op === qz.answer ? ' q-right' : ' q-wrong';
                      return `<button class="${cls}" data-qi="${qi}" data-val="${op.replace(/"/g, '&quot;')}" data-ans="${qz.answer.replace(/"/g, '&quot;')}" data-ev="${qz.evidence_line_index}">${op}</button>`;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        <div style="margin-top:16px; text-align:right;">
          <button class="btn-primary en-touch-btn" id="btn-done-story">✅ Hoàn thành Story ${selectedStoryIdx + 1} (+2 ⭐)</button>
        </div>
      `;

      stage.querySelectorAll('.en-unit-pill').forEach(btn => {
        btn.onclick = () => {
          sound.playClick();
          selectedStoryIdx = Number(btn.dataset.s);
          highlightedLine = -1;
          draw();
        };
      });
      stage.querySelectorAll('.story-play-btn').forEach(btn => {
        btn.onclick = () => speakEnglish(btn.dataset.say, 0.85);
      });
      stage.querySelector('#btn-read-story').onclick = () => {
        const full = (st.lines || []).map(l => (typeof l === 'object' ? l.en : l)).join('. ');
        speakEnglish(full, 0.84);
      };
      stage.querySelectorAll('.story-q-btn').forEach(btn => {
        btn.onclick = () => {
          const qi = Number(btn.dataset.qi);
          const val = btn.dataset.val;
          const ans = btn.dataset.ans;
          const ev = Number(btn.dataset.ev);
          quizAnswers[`${st.id}_${qi}`] = val;
          highlightedLine = ev;
          if (val === ans) sound.playCorrect();
          else sound.playWrong();
          draw();
        };
      });
      stage.querySelector('#btn-done-story').onclick = () => {
        sound.playVictory();
        addStars(2, { storyId: st.id });
        renderShell();
      };
    }

    draw();
  }

  // ===== TAB 6: SHADOWING =====
  function renderShadowingTab(stage) {
    let sIdx = 0;

    function draw() {
      const item = allSentences[sIdx] || { text: "Hello, I'm Alice.", unitLabel: 'Unit 1' };
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

      stage.innerHTML = `
        <div class="en-fc-wrap">
          <div class="en-fc-meta">🎤 Luyện Shadowing (${item.unitLabel}) • Câu ${sIdx + 1}/${allSentences.length}</div>
          <div class="shadowing-card">
            <div class="shadowing-sentence">"${item.text}"</div>
            <div class="en-fc-controls">
              <button class="btn-secondary en-touch-btn" id="sh-slow">🐢 Nghe chậm (0.7x)</button>
              <button class="btn-primary en-touch-btn" id="sh-norm">🔊 Nghe chuẩn (0.95x)</button>
              <button class="btn-primary en-touch-btn" id="sh-mic" style="background:linear-gradient(135deg,#26A69A,#00897B);">🎤 Nhại theo ngay</button>
            </div>
            <div class="shadowing-result" id="sh-res">Bấm nghe câu mẫu, sau đó bấm <strong>Nhại theo ngay</strong> và đọc to rõ ràng nhé!</div>
          </div>
          <div class="en-fc-controls" style="margin-top:14px;">
            <button class="btn-secondary en-touch-btn" id="sh-prev">← Câu trước</button>
            <button class="btn-secondary en-touch-btn" id="sh-next">Câu tiếp →</button>
          </div>
        </div>
      `;

      const resEl = stage.querySelector('#sh-res');
      stage.querySelector('#sh-slow').onclick = () => speakEnglish(item.text, 0.7);
      stage.querySelector('#sh-norm').onclick = () => speakEnglish(item.text, 0.95);
      stage.querySelector('#sh-prev').onclick = () => { sound.playClick(); sIdx = (sIdx - 1 + allSentences.length) % allSentences.length; draw(); };
      stage.querySelector('#sh-next').onclick = () => { sound.playClick(); sIdx = (sIdx + 1) % allSentences.length; draw(); };

      stage.querySelector('#sh-mic').onclick = () => {
        if (SpeechRec) {
          try {
            const rec = new SpeechRec();
            rec.lang = 'en-US';
            rec.interimResults = false;
            resEl.innerHTML = '🎙️ Đang lắng nghe bé đọc... hãy nói to rõ nhé!';
            rec.onresult = e => {
              const spoken = e.results[0][0].transcript || '';
              const norm = s => s.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').trim().split(/\s+/).filter(Boolean);
              const targetWords = norm(item.text);
              const spokenSet = new Set(norm(spoken));
              let matched = 0;
              const diffHtml = targetWords.map(w => {
                const ok = spokenSet.has(w) || spokenSet.has(w.replace(/'/g, ''));
                if (ok) matched++;
                return `<span style="display:inline-block; padding:2px 7px; margin:2px; border-radius:8px; font-weight:800; background:${ok ? '#DCFCE7' : '#FEF3C7'}; color:${ok ? '#15803D' : '#B45309'};">${w}</span>`;
              }).join(' ');
              const pct = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 100;
              const reward = pct >= 75 ? 2 : 1;
              sound.playCorrect();
              addStars(reward);
              resEl.innerHTML = `
                <div style="margin-bottom:6px;">
                  <strong>${pct >= 75 ? '🌟 Phát âm siêu chuẩn!' : '👍 Cố gắng rất tốt!'}</strong>
                  Độ chính xác: <strong style="color:${pct >= 75 ? '#15803D' : '#D97706'}; font-size:1.08rem;">${pct}%</strong> (+${reward} ⭐)
                </div>
                <div style="font-size:0.88rem; color:#475569; margin-bottom:6px;">Bé đọc: <em>"${spoken}"</em></div>
                <div>${diffHtml}</div>
              `;
            };
            rec.onerror = () => {
              resEl.innerHTML = '💡 Không thu được mic — bé cứ đọc to câu mẫu 2 lần rồi bấm sang câu tiếp nhé!';
            };
            rec.start();
          } catch (e) {
            resEl.innerHTML = '💡 Bé hãy đọc to câu mẫu theo nhịp vừa nghe nhé!';
          }
        } else {
          sound.playCorrect();
          addStars(1);
          resEl.innerHTML = '🌟 Trình duyệt không bật mic tự động — bé hãy đọc to câu trên 2 lần để luyện phản xạ (+1 ⭐)!';
        }
      };
    }

    draw();
  }

  // ===== SHARED MINI-GAME RUNNERS FOR PRACTICE & 12 GAMES =====
  function runFlashcardDeck(stage, fullDeck, onBack) {
    let i = 0;
    let flip = false;
    let onlyUnmastered = false;

    function draw() {
      const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);
      const deck = onlyUnmastered
        ? fullDeck.filter(w => !prog.masteredVocabIds.includes(w.id))
        : fullDeck;

      if (!deck.length) {
        stage.innerHTML = `
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <div class="en-done-box" style="margin-top:14px;">
            <div class="en-done-emoji">🏆✨</div>
            <h3>Bé đã thuộc hết toàn bộ thẻ từ vựng rồi!</h3>
            <button class="btn-primary en-touch-btn" id="fc-show-all">Xem lại tất cả thẻ</button>
          </div>
        `;
        stage.querySelector('#sub-back').onclick = onBack;
        stage.querySelector('#fc-show-all').onclick = () => { onlyUnmastered = false; i = 0; draw(); };
        return;
      }

      if (i >= deck.length) i = 0;
      const w = deck[i];
      const isMastered = prog.masteredVocabIds.includes(w.id);
      const isFav = prog.favoriteVocabIds.includes(w.id);

      stage.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <button class="en-filter-pill ${onlyUnmastered ? 'active' : ''}" id="fc-toggle-unmastered">
            🎯 ${onlyUnmastered ? 'Đang lọc: Chỉ thẻ chưa thuộc' : 'Chỉ học thẻ chưa thuộc'}
          </button>
        </div>
        <div class="en-fc-wrap" style="margin-top:12px;">
          <div class="en-fc-meta">Thẻ ${i + 1}/${deck.length} ${isMastered ? '• ✅ Đã thuộc' : ''}</div>
          <button class="en-flashcard ${flip ? 'flipped' : ''}" id="sub-fc">
            ${renderMediaHtml(w.media, w.en, 'lg')}
            <div class="en-fc-word">${w.en}</div>
            <div class="en-fc-ipa">${w.ipa || ''}</div>
            ${w.read ? `<div class="en-fc-read">Đọc: ${w.read}</div>` : ''}
            ${flip ? `<div class="en-fc-vi">${w.vi}</div>` : `<div class="en-fc-hint">Chạm để lật nghĩa</div>`}
          </button>
          <div class="en-fc-controls">
            <button class="btn-secondary en-touch-btn" id="sub-prev">← Trước</button>
            <button class="btn-primary en-touch-btn" id="sub-spk">🔊 Nghe</button>
            <button class="btn-secondary en-touch-btn" id="sub-slow">🐢 0.75x</button>
            <button class="btn-secondary en-touch-btn" id="sub-next">Tiếp →</button>
          </div>
          <div class="en-fc-controls" style="margin-top:10px;">
            <button class="btn-secondary" id="fc-fav" style="padding:8px 14px; font-size:0.86rem;">${isFav ? '❤️ Đã lưu từ khó' : '🤍 Đánh dấu từ khó'}</button>
            <button class="btn-secondary" id="fc-master" style="padding:8px 14px; font-size:0.86rem;">${isMastered ? '✅ Bé đã thuộc' : '⭕ Đánh dấu đã thuộc'}</button>
          </div>
        </div>
      `;
      hydrateSprites(stage);
      stage.querySelector('#sub-back').onclick = onBack;
      stage.querySelector('#fc-toggle-unmastered').onclick = () => { sound.playClick(); onlyUnmastered = !onlyUnmastered; i = 0; flip = false; draw(); };
      stage.querySelector('#sub-fc').onclick = () => { flip = !flip; speakEnglish(w.en, 0.9); draw(); };
      stage.querySelector('#sub-spk').onclick = () => speakEnglish(w.en, 0.9);
      stage.querySelector('#sub-slow').onclick = () => speakEnglishSlow(w.en);
      stage.querySelector('#sub-prev').onclick = () => { i = (i - 1 + deck.length) % deck.length; flip = false; draw(); };
      stage.querySelector('#sub-next').onclick = () => { i = (i + 1) % deck.length; flip = false; draw(); };
      stage.querySelector('#fc-fav').onclick = () => { sound.playClick(); toggleFavoriteVocab(trackMeta.storage_key, trackMeta.id, w.id); draw(); };
      stage.querySelector('#fc-master').onclick = () => { sound.playCorrect(); toggleMasteredVocab(trackMeta.storage_key, trackMeta.id, w.id); draw(); };
    }
    draw();
  }

  function runQuizRound(stage, pool, mode, title, onBack, onWin) {
    const items = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
    let idx = 0;
    let score = 0;
    let answered = false;

    function draw() {
      if (idx >= items.length) {
        if (onWin) onWin();
        else addStars(2);
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">🎉🏆</div>
            <h3>Hoàn thành ${title}!</h3>
            <p>Đạt <strong>${score}/${items.length}</strong> câu đúng (+2 ⭐)</p>
            <button class="btn-primary en-touch-btn" id="sub-done">← Quay lại danh sách</button>
          </div>
        `;
        stage.querySelector('#sub-done').onclick = onBack;
        return;
      }

      const target = items[idx];
      answered = false;
      const dist = allVocab.filter(v => v.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [target, ...dist].sort(() => Math.random() - 0.5);

      stage.innerHTML = `
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <span class="progress-text">${title} • ${idx + 1}/${items.length}</span>
        </div>
        <div class="exam-q-box">
          ${mode === 'listen'
            ? `<button class="en-big-speaker" id="q-spk">🔊 Nghe từ tiếng Anh</button>`
            : mode === 'pic2word'
              ? `<div class="exam-media-center">${renderMediaHtml(target.media, target.en, 'lg')}</div>`
              : `<h3 class="exam-word-prompt">${target.en}</h3>`
          }
          <div class="en-opt-grid" style="margin-top:16px;">
            ${opts.map(o => `
              <button class="en-opt-card" data-id="${o.id}">
                ${mode === 'listen' ? renderMediaHtml(o.media, o.en, 'sm') : ''}
                <strong>${mode === 'en2vi' ? o.vi : o.en}</strong>
              </button>
            `).join('')}
          </div>
          <div class="en-inline-fb" id="q-fb"></div>
        </div>
      `;

      hydrateSprites(stage);
      stage.querySelector('#sub-back').onclick = onBack;
      if (mode === 'listen') {
        setTimeout(() => speakEnglish(target.en, 0.88), 160);
        stage.querySelector('#q-spk').onclick = () => speakEnglish(target.en, 0.88);
      }

      const fb = stage.querySelector('#q-fb');
      stage.querySelectorAll('.en-opt-card').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          if (btn.dataset.id === target.id) {
            score++;
            btn.classList.add('correct');
            sound.playCorrect();
          } else {
            btn.classList.add('wrong-shake');
            sound.playWrong();
          }
          fb.innerHTML = `<span><strong>${target.en}</strong> = ${target.vi}</span>
            <button class="btn-primary en-touch-btn" id="q-next">Tiếp →</button>`;
          fb.querySelector('#q-next').onclick = () => { idx++; draw(); };
        };
      });
    }
    draw();
  }

  function runMissingLetter(stage, pool, onBack, onWin) {
    const items = [...pool].filter(w => w.en.length >= 3 && !w.en.includes(' ')).sort(() => Math.random() - 0.5).slice(0, 5);
    let idx = 0;

    function draw() {
      if (idx >= items.length) {
        if (onWin) onWin();
        else addStars(2);
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">🔤🌟</div>
            <h3>Tuyệt vời! Bé giải mã chữ cái rất giỏi!</h3>
            <button class="btn-primary en-touch-btn" id="ml-back">← Quay lại</button>
          </div>
        `;
        stage.querySelector('#ml-back').onclick = onBack;
        return;
      }
      const w = items[idx];
      const pos = Math.min(1, w.en.length - 1);
      const missingChar = w.en[pos];
      const masked = w.en.slice(0, pos) + '_' + w.en.slice(pos + 1);
      const alpha = 'aeiourstlnmdcbpg'.split('').filter(c => c !== missingChar).sort(() => Math.random() - 0.5).slice(0, 3);
      const choices = [missingChar, ...alpha].sort(() => Math.random() - 0.5);

      stage.innerHTML = `
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <span class="progress-text">Điền chữ cái ${idx + 1}/${items.length}</span>
        </div>
        <div class="en-fc-wrap">
          ${renderMediaHtml(w.media, w.en, 'md')}
          <div class="en-fc-vi" style="margin:8px 0;">${w.vi}</div>
          <div class="missing-word">${masked}</div>
          <div class="en-fc-controls">
            ${choices.map(ch => `<button class="btn-secondary en-letter-btn" data-ch="${ch}">${ch}</button>`).join('')}
          </div>
        </div>
      `;
      hydrateSprites(stage);
      stage.querySelector('#sub-back').onclick = onBack;
      stage.querySelectorAll('.en-letter-btn').forEach(btn => {
        btn.onclick = () => {
          if (btn.dataset.ch === missingChar) {
            sound.playCorrect();
            speakEnglish(w.en, 0.9);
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

  function runSentenceBuilder(stage, list, onBack, onWin) {
    const items = [...list].sort(() => Math.random() - 0.5).slice(0, 4);
    let idx = 0;

    function draw() {
      if (idx >= items.length) {
        if (onWin) onWin();
        else addStars(2);
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">📝🏆</div>
            <h3>Bé sắp xếp câu siêu chuẩn!</h3>
            <button class="btn-primary en-touch-btn" id="sb-back">← Quay lại</button>
          </div>
        `;
        stage.querySelector('#sb-back').onclick = onBack;
        return;
      }

      const raw = items[idx].text.split('—')[0].trim();
      const words = raw.split(/\s+/);
      let poolWords = words.map((t, i) => ({ id: i, text: t })).sort(() => Math.random() - 0.5);
      let built = [];

      function renderInner() {
        const joined = built.map(b => b.text).join(' ');
        const isCorrect = built.length === words.length && joined === raw;

        stage.innerHTML = `
          <div class="lesson-topbar">
            <button class="btn-icon-back" id="sub-back">← Quay lại</button>
            <span class="progress-text">Ghép câu ${idx + 1}/${items.length}</span>
          </div>
          <div class="en-fc-wrap">
            <button class="btn-secondary en-touch-btn" id="sb-hear">🔊 Nghe câu mẫu</button>
            <div class="sb-dropzone">${built.length ? built.map(b => `<span class="sb-chip">${b.text}</span>`).join('') : '<span class="sb-placeholder">Chạm từng từ bên dưới theo đúng thứ tự...</span>'}</div>
            <div class="sb-pool">
              ${poolWords.map(w => `<button class="btn-secondary sb-word-btn" data-id="${w.id}">${w.text}</button>`).join('')}
            </div>
            <div class="en-fc-controls" style="margin-top:14px;">
              <button class="btn-secondary en-touch-btn" id="sb-reset">🔄 Xếp lại</button>
              ${isCorrect ? `<button class="btn-primary en-touch-btn" id="sb-next">🎉 Chính xác! Tiếp →</button>` : ''}
            </div>
          </div>
        `;

        stage.querySelector('#sub-back').onclick = onBack;
        stage.querySelector('#sb-hear').onclick = () => speakEnglish(raw, 0.85);
        stage.querySelector('#sb-reset').onclick = () => {
          built = [];
          poolWords = words.map((t, i) => ({ id: i, text: t })).sort(() => Math.random() - 0.5);
          renderInner();
        };
        stage.querySelectorAll('.sb-word-btn').forEach(btn => {
          btn.onclick = () => {
            sound.playClick();
            const id = Number(btn.dataset.id);
            const found = poolWords.find(x => x.id === id);
            if (!found) return;
            built.push(found);
            poolWords = poolWords.filter(x => x.id !== id);
            if (built.length === words.length && built.map(b => b.text).join(' ') === raw) {
              sound.playCorrect();
              speakEnglish(raw, 0.9);
            }
            renderInner();
          };
        });
        const nextBtn = stage.querySelector('#sb-next');
        if (nextBtn) nextBtn.onclick = () => { idx++; draw(); };
      }
      renderInner();
    }
    draw();
  }

  function runDictation(stage, pool, onBack) {
    const items = [...pool].filter(w => !w.en.includes(' ')).sort(() => Math.random() - 0.5).slice(0, 5);
    let idx = 0;

    function draw() {
      if (idx >= items.length) {
        addStars(2);
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">✍️🌟</div>
            <h3>Hoàn thành Nghe & Gõ chính tả!</h3>
            <button class="btn-primary en-touch-btn" id="dc-back">← Quay lại</button>
          </div>
        `;
        stage.querySelector('#dc-back').onclick = onBack;
        return;
      }
      const w = items[idx];
      stage.innerHTML = `
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <span class="progress-text">Chính tả ${idx + 1}/${items.length}</span>
        </div>
        <div class="en-fc-wrap">
          ${renderMediaHtml(w.media, w.en, 'md')}
          <div class="en-fc-vi" style="margin:8px 0;">${w.vi}</div>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <button class="btn-secondary en-touch-btn" id="dc-spk">🔊 Nghe từ</button>
            <button class="btn-secondary en-touch-btn" id="dc-slow">🐢 Nghe chậm 0.75x</button>
          </div>
          <input type="text" id="dc-input" class="form-input" placeholder="Gõ từ tiếng Anh..." style="max-width:280px; text-align:center; margin:14px auto; font-size:1.15rem;" />
          <div id="dc-fb" style="min-height:24px; font-weight:800; margin-bottom:10px;"></div>
          <button class="btn-primary en-touch-btn" id="dc-check">Kiểm tra</button>
        </div>
      `;
      hydrateSprites(stage);
      setTimeout(() => speakEnglish(w.en, 0.85), 160);
      stage.querySelector('#sub-back').onclick = onBack;
      stage.querySelector('#dc-spk').onclick = () => speakEnglish(w.en, 0.85);
      stage.querySelector('#dc-slow').onclick = () => speakEnglishSlow(w.en);
      const inputEl = stage.querySelector('#dc-input');
      const doCheck = () => {
        const clean = s => String(s || '').trim().toLowerCase().replace(/[.,!?;:]+$/g, '').replace(/\s+/g, ' ');
        const val = clean(inputEl.value);
        const fb = stage.querySelector('#dc-fb');
        if (val === clean(w.en)) {
          sound.playCorrect();
          fb.style.color = '#2E7D32';
          fb.textContent = '🎉 Đúng chính tả rồi!';
          idx++;
          setTimeout(draw, 500);
        } else {
          sound.playWrong();
          fb.style.color = '#B45309';
          fb.textContent = `💛 Gần đúng rồi! Gợi ý: bắt đầu bằng chữ "${w.en[0]}" (${w.en.length} chữ cái)`;
        }
      };
      stage.querySelector('#dc-check').onclick = doCheck;
      inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') doCheck(); });
    }
    draw();
  }

  function runTrueFalseGame(stage, pool, title, onBack, onWin) {
    const items = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
    let idx = 0;
    let score = 0;

    function draw() {
      if (idx >= items.length) {
        if (onWin) onWin();
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">✅🏆</div>
            <h3>Hoàn thành ${title}: ${score}/${items.length}</h3>
            <button class="btn-primary en-touch-btn" id="tf-back">← Quay lại</button>
          </div>
        `;
        stage.querySelector('#tf-back').onclick = onBack;
        return;
      }
      const w = items[idx];
      const isTruth = Math.random() > 0.5;
      const shownVi = isTruth ? w.vi : (allVocab.find(x => x.id !== w.id)?.vi || w.vi);

      stage.innerHTML = `
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <span class="progress-text">${title} • ${idx + 1}/${items.length}</span>
        </div>
        <div class="en-fc-wrap">
          ${renderMediaHtml(w.media, w.en, 'md')}
          <h3 class="exam-word-prompt" style="margin:12px 0;">${w.en} = "${shownVi}"</h3>
          <div class="en-fc-controls">
            <button class="btn-primary en-touch-btn" id="tf-yes" style="background:#43A047;">✅ ĐÚNG</button>
            <button class="btn-danger en-touch-btn" id="tf-no">❌ SAI</button>
          </div>
        </div>
      `;
      hydrateSprites(stage);
      stage.querySelector('#sub-back').onclick = onBack;
      const answer = choice => {
        if (choice === isTruth) { score++; sound.playCorrect(); }
        else sound.playWrong();
        idx++;
        draw();
      };
      stage.querySelector('#tf-yes').onclick = () => answer(true);
      stage.querySelector('#tf-no').onclick = () => answer(false);
    }
    draw();
  }

  function runMemoryGame(stage, pool, title, onBack, onWin) {
    const pick = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);
    const deck = [];
    pick.forEach(w => {
      deck.push({ uid: w.id + '-a', pairId: w.id, text: w.en, flipped: false, matched: false });
      deck.push({ uid: w.id + '-b', pairId: w.id, text: w.vi, flipped: false, matched: false });
    });
    deck.sort(() => Math.random() - 0.5);
    let open = [];
    let lock = false;

    function draw() {
      if (deck.every(c => c.matched)) {
        if (onWin) onWin();
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">🃏🌟</div>
            <h3>Xuất sắc! Hoàn thành ${title}!</h3>
            <button class="btn-primary en-touch-btn" id="mm-back">← Quay lại</button>
          </div>
        `;
        stage.querySelector('#mm-back').onclick = onBack;
        return;
      }
      stage.innerHTML = `
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <span class="progress-text">${title}</span>
        </div>
        <div class="memory-grid">
          ${deck.map((c, i) => `
            <button class="memory-card en-mem-card ${c.flipped || c.matched ? 'flipped' : ''} ${c.matched ? 'matched' : ''}" data-i="${i}">
              <span class="card-back">❓</span>
              <span class="card-front">${c.text}</span>
            </button>
          `).join('')}
        </div>
      `;
      stage.querySelector('#sub-back').onclick = onBack;
      stage.querySelectorAll('.memory-card').forEach(btn => {
        btn.onclick = () => {
          if (lock) return;
          const card = deck[Number(btn.dataset.i)];
          if (card.flipped || card.matched) return;
          card.flipped = true;
          open.push(card);
          draw();
          if (open.length === 2) {
            lock = true;
            if (open[0].pairId === open[1].pairId) {
              sound.playCorrect();
              open[0].matched = true;
              open[1].matched = true;
              open = [];
              lock = false;
              draw();
            } else {
              sound.playWrong();
              setTimeout(() => {
                open[0].flipped = false;
                open[1].flipped = false;
                open = [];
                lock = false;
                draw();
              }, 700);
            }
          }
        };
      });
    }
    draw();
  }

  function runMatchGame(stage, pool, title, onBack, onWin) {
    const items = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);
    const left = [...items].sort(() => Math.random() - 0.5);
    const right = [...items].sort(() => Math.random() - 0.5);
    let sel = null;
    const matched = new Set();

    function draw() {
      if (matched.size === items.length) {
        if (onWin) onWin();
        stage.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">🧩🏆</div>
            <h3>Hoàn thành ${title}!</h3>
            <button class="btn-primary en-touch-btn" id="mg-back">← Quay lại</button>
          </div>
        `;
        stage.querySelector('#mg-back').onclick = onBack;
        return;
      }
      stage.innerHTML = `
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="sub-back">← Quay lại</button>
          <span class="progress-text">${title} (${matched.size}/${items.length})</span>
        </div>
        <div class="en-match-cols">
          <div class="en-match-col">
            ${left.map(it => `<button class="en-match-tile ${sel === it.id ? 'selected' : ''} ${matched.has(it.id) ? 'matched' : ''}" data-l="${it.id}" ${matched.has(it.id) ? 'disabled' : ''}>${renderMediaHtml(it.media, it.en, 'sm')}</button>`).join('')}
          </div>
          <div class="en-match-col">
            ${right.map(it => `<button class="en-match-tile en-match-word ${matched.has(it.id) ? 'matched' : ''}" data-r="${it.id}" ${matched.has(it.id) ? 'disabled' : ''}><strong>${it.en}</strong></button>`).join('')}
          </div>
        </div>
      `;
      hydrateSprites(stage);
      stage.querySelector('#sub-back').onclick = onBack;
      stage.querySelectorAll('[data-l]').forEach(b => { b.onclick = () => { sel = b.dataset.l; draw(); }; });
      stage.querySelectorAll('[data-r]').forEach(b => {
        b.onclick = () => {
          if (!sel) return;
          if (b.dataset.r === sel) {
            matched.add(sel);
            sel = null;
            sound.playCorrect();
            draw();
          } else {
            sound.playWrong();
          }
        };
      });
    }
    draw();
  }

  renderShell();
}

function buildExam20(allVocab) {
  const types = [
    { type: 'pic2word', label: 'Nhìn hình chọn từ tiếng Anh' },
    { type: 'listen', label: 'Nghe phát âm và chọn từ đúng' },
    { type: 'en2vi', label: 'Chọn nghĩa tiếng Việt đúng' }
  ];
  const shuffled = [...allVocab].sort(() => Math.random() - 0.5);
  const questions = [];
  for (let i = 0; i < 20; i++) {
    const target = shuffled[i % shuffled.length];
    const t = types[i % types.length];
    const dist = allVocab.filter(v => v.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
    questions.push({
      type: t.type,
      typeLabel: t.label,
      target,
      options: [target, ...dist].sort(() => Math.random() - 0.5)
    });
  }
  return questions;
}
