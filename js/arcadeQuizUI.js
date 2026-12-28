// Bộ khung Câu Hỏi Đa Dạng cho tất cả 9 Game Đồ Họa:
// - Hỗ trợ 4 dạng tương tác:
//   1. mcq       : Chọn số 1 / 2 / 3 / 4 (loa mini đọc từng đáp án)
//   2. truefalse : Phản xạ nhanh ✅ ĐÚNG / ❌ SAI
//   3. fillblank : Điền mảnh chữ cái / số còn thiếu vào ô trống
//   4. pairmatch : Ghép đôi siêu tốc 2 cặp Trái–Phải
// - Tách chuẩn giọng Neural Việt & Anh bằng sound.speakSequence(...)

import { sound } from './audio.js';

export const OPT_LABELS = ['1', '2', '3', '4'];
export const OPT_LETTERS = OPT_LABELS;
export const OPT_COLORS = ['#EA580C', '#0284C7', '#16A34A', '#9333EA'];

export function stripEmoji(text) {
  return String(text || '')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ')
    .replace(/[🇬🇧🇻🇳]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isEarlyLearnerTier(tier) {
  return tier === 'preschool' || tier === 'preprimary';
}

function isPureEnglishText(text) {
  const clean = stripEmoji(text);
  return Boolean(clean) && /^[a-zA-Z0-9\s'-]+$/.test(clean);
}

export function buildQuestionSegments(q, { includeOptions = false, optionsOverride = null } = {}) {
  const segs = [];
  if (!q) return segs;

  if (q.subject === 'english' && q.enDir === 'en2vi' && q.enWord) {
    segs.push({ text: 'Từ tiếng Anh', lang: 'vi' });
    segs.push({ text: q.enWord, lang: 'en', rate: 0.84 });
    segs.push({ text: 'có nghĩa là gì?', lang: 'vi' });
  } else {
    segs.push({ text: stripEmoji(q.speak || q.prompt), lang: q.speakLang || 'vi' });
  }

  if (includeOptions && q.qType !== 'truefalse' && q.qType !== 'pairmatch') {
    const opts = optionsOverride || q.options || [];
    opts.slice(0, 4).forEach((opt, idx) => {
      const clean = stripEmoji(opt);
      const numLabel = OPT_LABELS[idx] || String(idx + 1);
      if (q.subject === 'english' && q.enDir === 'vi2en' && isPureEnglishText(clean)) {
        segs.push({ text: `Số ${numLabel}`, lang: 'vi' });
        segs.push({ text: clean, lang: 'en', rate: 0.84 });
      } else {
        segs.push({ text: `Số ${numLabel}: ${clean}`, lang: 'vi' });
      }
    });
  }
  return segs;
}

export function speakQuestionWithOptions(q, { autoReadOptions = false, optionsOverride = null } = {}) {
  if (!q) return;
  const segs = buildQuestionSegments(q, { includeOptions: autoReadOptions, optionsOverride });
  if (typeof sound.speakSequence === 'function') sound.speakSequence(segs);
  else sound.speak(segs.map(s => s.text).join('. '), 'vi-VN', 0.92);
}

export function speakSingleOption(q, optText, idx) {
  const clean = stripEmoji(optText);
  const numLabel = OPT_LABELS[idx] || String(idx + 1);
  if (q && q.subject === 'english' && q.enDir === 'vi2en' && isPureEnglishText(clean)) {
    if (typeof sound.speakSequence === 'function') {
      sound.speakSequence([
        { text: `Số ${numLabel}`, lang: 'vi' },
        { text: clean, lang: 'en', rate: 0.84 }
      ]);
      return;
    }
    sound.speak(clean, 'en-US', 0.86);
    return;
  }
  sound.speak(`Số ${numLabel}: ${clean}`, 'vi-VN', 0.94);
}

export function renderArcadeQuizPanel(containerEl, q, {
  badgeText = '❓ Chọn đáp án đúng',
  tier = 'grade1_2',
  hintText = '',
  onCorrect,
  onWrong,
  autoSpeak = true
} = {}) {
  if (!containerEl || !q) return;
  const isEarly = isEarlyLearnerTier(tier);
  const type = q.qType || 'mcq';
  let locked = false;

  // === DẠNG 1: ✅ ĐÚNG / ❌ SAI ===
  if (type === 'truefalse') {
    const speakTf = () => {
      if (isEarly) sound.speakQuestionAndOptions(q.speak || q.prompt, ['Đúng', 'Sai'], q.speakLang || 'vi-VN');
      else speakQuestionWithOptions(q, { autoReadOptions: false });
    };
    containerEl.innerHTML = `
      <div class="gd-quiz-head">
        <span class="ph-tag-orange">⚡ ĐÚNG HAY SAI • ${badgeText}</span>
        <button type="button" class="btn-secondary gd-audio-chip" data-role="spk-q">🔊 ${isEarly ? 'Nghe câu & đáp án' : 'Nghe câu'}</button>
      </div>
      <h3 class="gd-quiz-title" style="text-align:center; font-size:1.18rem;">${q.prompt}</h3>
      <div class="gd-tf-grid">
        <button type="button" class="gd-tf-btn yes" data-tf="true">✅ 1. ĐÚNG</button>
        <button type="button" class="gd-tf-btn no" data-tf="false">❌ 2. SAI</button>
      </div>
      <div class="arcade-fb" data-role="fb">${hintText}</div>
    `;
    const fbEl = containerEl.querySelector('[data-role="fb"]');
    if (autoSpeak) setTimeout(speakTf, 150);
    containerEl.querySelector('[data-role="spk-q"]').onclick = speakTf;
    containerEl.querySelectorAll('.gd-tf-btn').forEach(btn => {
      btn.onclick = () => {
        if (locked) return;
        if (btn.dataset.tf === q.answer) {
          locked = true;
          btn.classList.add('is-correct');
          if (onCorrect) onCorrect({ fbEl });
        } else {
          btn.classList.add('wobble');
          setTimeout(() => btn.classList.remove('wobble'), 420);
          if (onWrong) onWrong({ fbEl, lock: () => { locked = true; } });
        }
      };
    });
    return;
  }

  // === DẠNG 2: 🧩 GHÉP ĐÔI SIÊU TỐC (2 cặp trái – phải) ===
  if (type === 'pairmatch' && Array.isArray(q.pairs) && q.pairs.length >= 2) {
    const lefts = [...q.pairs].sort(() => Math.random() - 0.5);
    const rights = [...q.pairs].sort(() => Math.random() - 0.5);
    let selLeft = null;
    const matched = new Set();

    const drawPairs = () => {
      containerEl.innerHTML = `
        <div class="gd-quiz-head">
          <span class="ph-tag-orange">🧩 GHÉP ĐÔI • ${badgeText}</span>
          <button type="button" class="btn-secondary gd-audio-chip" data-role="spk-q">🔊 Nghe hướng dẫn</button>
        </div>
        <h3 class="gd-quiz-title" style="text-align:center;">${q.prompt}</h3>
        <div class="gd-pair-grid">
          <div class="gd-pair-col">
            ${lefts.map(p => `<button type="button" class="gd-pair-tile ${selLeft === p.id ? 'selected' : ''} ${matched.has(p.id) ? 'matched' : ''}" data-l="${p.id}" ${matched.has(p.id) ? 'disabled' : ''}>${p.left}</button>`).join('')}
          </div>
          <div class="gd-pair-col">
            ${rights.map(p => `<button type="button" class="gd-pair-tile ${matched.has(p.id) ? 'matched' : ''}" data-r="${p.id}" ${matched.has(p.id) ? 'disabled' : ''}>${p.right}</button>`).join('')}
          </div>
        </div>
        <div class="arcade-fb" data-role="fb">Chạm 1 thẻ bên trái rồi chạm thẻ khớp bên phải (${matched.size}/${q.pairs.length} cặp)!</div>
      `;
      const fbEl = containerEl.querySelector('[data-role="fb"]');
      containerEl.querySelector('[data-role="spk-q"]').onclick = () => speakQuestionWithOptions(q, { autoReadOptions: false });
      containerEl.querySelectorAll('[data-l]').forEach(btn => {
        btn.onclick = () => {
          sound.playClick();
          selLeft = btn.dataset.l;
          if (isEarly) {
            const pair = lefts.find(x => String(x.id) === String(selLeft));
            if (pair) sound.speak(stripEmoji(pair.left), 'vi-VN');
          }
          drawPairs();
        };
      });
      containerEl.querySelectorAll('[data-r]').forEach(btn => {
        btn.onclick = () => {
          if (!selLeft || locked) return;
          if (btn.dataset.r === selLeft) {
            sound.playCorrect();
            matched.add(selLeft);
            selLeft = null;
            if (matched.size >= q.pairs.length) {
              locked = true;
              drawPairs();
              if (onCorrect) onCorrect({ fbEl: containerEl.querySelector('[data-role="fb"]') });
            } else {
              drawPairs();
            }
          } else {
            sound.playWrong();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 420);
            if (fbEl) fbEl.innerHTML = '💛 Chưa khớp rồi — bé thử nối cặp khác nhé!';
          }
        };
      });
    };
    if (autoSpeak) {
      setTimeout(() => {
        if (isEarly) {
          const allLabels = [...lefts.map(p => stripEmoji(p.left)), ...rights.map(p => stripEmoji(p.right))];
          sound.speakQuestionAndOptions(q.speak || q.prompt, allLabels, 'vi-VN');
        } else {
          speakQuestionWithOptions(q, { autoReadOptions: false });
        }
      }, 150);
    }
    drawPairs();
    return;
  }

  // === DẠNG 3: ✏️ ĐIỀN MẢNH CÒN THIẾU (fillblank) & DẠNG 4: 1-2-3-4 (mcq) ===
  const blankHtml = type === 'fillblank' && q.masked
    ? `<div class="gd-blank-box">${q.masked.replace(/_/g, '<span class="gd-blank-slot">?</span>')}</div>`
    : '';

  containerEl.innerHTML = `
    <div class="gd-quiz-head">
      <span class="ph-tag-orange">${type === 'fillblank' ? '✏️ ĐIỀN MẢNH CÒN THIẾU • ' : ''}${badgeText}</span>
      <div class="gd-quiz-audio-btns">
        <button type="button" class="btn-secondary gd-audio-chip" data-role="spk-q">🔊 Nghe câu</button>
        <button type="button" class="btn-secondary gd-audio-chip" data-role="spk-all">🗣️ Đọc 1-2-3-4</button>
      </div>
    </div>
    <h3 class="gd-quiz-title">${q.prompt}</h3>
    ${blankHtml}
    <div class="gd-quiz-opts-v2">
      ${(q.options || []).map((opt, idx) => {
        const label = OPT_LABELS[idx] || String(idx + 1);
        const color = OPT_COLORS[idx % OPT_COLORS.length];
        return `
          <div class="gd-opt-card" role="button" tabindex="0" data-val="${String(opt).replace(/"/g, '&quot;')}" data-idx="${idx}" style="--opt-c:${color};">
            <span class="gd-opt-badge" style="background:${color};">${label}</span>
            <span class="gd-opt-text">${opt}</span>
            <button type="button" class="gd-opt-spk" data-spk-idx="${idx}" title="Nghe đáp án số ${label}" aria-label="Nghe đáp án số ${label}">🔊</button>
          </div>
        `;
      }).join('')}
    </div>
    <div class="arcade-fb" data-role="fb">${hintText}</div>
  `;

  const fbEl = containerEl.querySelector('[data-role="fb"]');

  if (autoSpeak) {
    setTimeout(() => {
      speakQuestionWithOptions(q, { autoReadOptions: isEarly });
    }, 160);
  }

  containerEl.querySelector('[data-role="spk-q"]').onclick = () => speakQuestionWithOptions(q, { autoReadOptions: false });
  containerEl.querySelector('[data-role="spk-all"]').onclick = () => speakQuestionWithOptions(q, { autoReadOptions: true });

  containerEl.querySelectorAll('.gd-opt-spk').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      speakSingleOption(q, q.options[Number(btn.dataset.spkIdx)], Number(btn.dataset.spkIdx));
    };
  });

  containerEl.querySelectorAll('.gd-opt-card').forEach(card => {
    const choose = () => {
      if (locked) return;
      if (card.dataset.val === String(q.answer)) {
        locked = true;
        card.classList.add('is-correct');
        if (onCorrect) onCorrect({ fbEl, card });
      } else {
        card.classList.add('is-wrong', 'wobble');
        setTimeout(() => card.classList.remove('wobble'), 420);
        if (onWrong) onWrong({ fbEl, card, lock: () => { locked = true; } });
      }
    };
    card.onclick = choose;
    card.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        choose();
      }
    };
  });
}
