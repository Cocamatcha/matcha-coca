// 2 Cơ chế trò chơi tư duy nâng cao cho cả Mầm non (Coca 4t), Tiền tiểu học & Tiểu học (Matcha 7t)
// 1. Cân Thăng Bằng 3D (Suy luận số lượng & biểu thức)
// 2. Sắp Xếp Thứ Tự Logic (Chạm theo đúng trình tự 4 bước: kích thước, thời gian, quy luật, số học)

import { sound } from './audio.js';
import { renderClayVisual } from './clayIcons.js';
import { awardBonusRewards } from './storage.js';

const PRESCHOOL_BALANCE = [
  { prompt: 'Đặt thêm mấy quả táo để hai đĩa cân THĂNG BẰNG?', leftLabel: '4 quả táo', leftVis: '🍎🍎🍎🍎', rightBase: '🍎🍎', rightBaseCount: 2, need: 2, unit: 'quả táo', itemEmoji: '🍎', options: [1, 2, 3] },
  { prompt: 'Đặt thêm mấy quả chuối để hai đĩa cân THĂNG BẰNG?', leftLabel: '5 quả chuối', leftVis: '🍌🍌🍌🍌🍌', rightBase: '🍌🍌', rightBaseCount: 2, need: 3, unit: 'quả chuối', itemEmoji: '🍌', options: [2, 3, 4] },
  { prompt: 'Đặt thêm mấy ngôi sao để hai đĩa cân THĂNG BẰNG?', leftLabel: '6 ngôi sao', leftVis: '⭐⭐⭐⭐⭐⭐', rightBase: '⭐⭐⭐⭐', rightBaseCount: 4, need: 2, unit: 'ngôi sao', itemEmoji: '⭐', options: [1, 2, 3] },
  { prompt: 'Đặt thêm mấy quả dâu để hai đĩa cân THĂNG BẰNG?', leftLabel: '5 quả dâu', leftVis: '🍓🍓🍓🍓🍓', rightBase: '🍓', rightBaseCount: 1, need: 4, unit: 'quả dâu', itemEmoji: '🍓', options: [2, 3, 4] },
  { prompt: 'Đặt thêm mấy quả cam để hai đĩa cân THĂNG BẰNG?', leftLabel: '3 quả cam', leftVis: '🍊🍊🍊', rightBase: '🍊', rightBaseCount: 1, need: 2, unit: 'quả cam', itemEmoji: '🍊', options: [1, 2, 3] }
];

const PRIMARY_BALANCE = [
  { prompt: 'Tìm số thích hợp đặt lên đĩa phải để cân THĂNG BẰNG:', leftExpr: '15 + 7', leftVal: 22, rightExpr: '10 + ?', need: 12, options: [10, 12, 14] },
  { prompt: 'Tìm số thích hợp đặt lên đĩa phải để cân THĂNG BẰNG:', leftExpr: '40 − 12', leftVal: 28, rightExpr: '20 + ?', need: 8, options: [6, 8, 12] },
  { prompt: 'Tìm số thích hợp đặt lên đĩa phải để cân THĂNG BẰNG:', leftExpr: '25 + 15', leftVal: 40, rightExpr: '50 − ?', need: 10, options: [5, 10, 15] },
  { prompt: 'Tìm số thích hợp đặt lên đĩa phải để cân THĂNG BẰNG:', leftExpr: '18 + 9', leftVal: 27, rightExpr: '17 + ?', need: 10, options: [9, 10, 11] },
  { prompt: 'Tìm số thích hợp đặt lên đĩa phải để cân THĂNG BẰNG:', leftExpr: '62 − 22', leftVal: 40, rightExpr: '26 + ?', need: 14, options: [12, 14, 16] }
];

const PRESCHOOL_SEQUENCES = [
  {
    prompt: 'Chạm lần lượt 4 con vật từ NHỎ NHẤT → TO NHẤT:',
    speak: 'Hãy chạm lần lượt bốn con vật từ nhỏ nhất đến to nhất nhé!',
    steps: [
      { id: '1', visual: '🐭', label: 'Chuột nhỏ' },
      { id: '2', visual: '🐱', label: 'Mèo con' },
      { id: '3', visual: '🐻', label: 'Gấu nâu' },
      { id: '4', visual: '🐘', label: 'Voi khổng lồ' }
    ]
  },
  {
    prompt: 'Xếp đúng trình tự buổi sáng của bé (1 → 4):',
    speak: 'Chạm đúng thứ tự bốn việc bé làm vào buổi sáng nhé!',
    steps: [
      { id: '1', visual: '☀️', label: 'Thức dậy' },
      { id: '2', visual: '🪥', label: 'Đánh răng' },
      { id: '3', visual: '🍎', label: 'Ăn sáng' },
      { id: '4', visual: '🎒', label: 'Đi học' }
    ]
  },
  {
    prompt: 'Xếp đúng thứ tự số lượng từ ÍT NHẤT → NHIỀU NHẤT:',
    speak: 'Chạm lần lượt từ ít quả táo nhất đến nhiều quả táo nhất!',
    steps: [
      { id: '1', visual: '🍎', label: '1 quả' },
      { id: '2', visual: '🍎🍎', label: '2 quả' },
      { id: '3', visual: '🍎🍎🍎', label: '3 quả' },
      { id: '4', visual: '🍎🍎🍎🍎', label: '4 quả' }
    ]
  },
  {
    prompt: 'Xếp đúng thứ tự lớn lên của cây xanh (1 → 4):',
    speak: 'Chạm đúng trình tự hạt giống lớn lên thành cây hoa nhé!',
    steps: [
      { id: '1', visual: '🥚', label: 'Hạt giống' },
      { id: '2', visual: '🌱', label: 'Mầm nhỏ' },
      { id: '3', visual: '🌳', label: 'Cây xanh' },
      { id: '4', visual: '🌻', label: 'Nở hoa' }
    ]
  }
];

const PRIMARY_SEQUENCES = [
  {
    prompt: 'Chạm các số theo thứ tự TĂNG DẦN (từ bé đến lớn):',
    speak: 'Chạm lần lượt bốn số từ bé đến lớn!',
    steps: [
      { id: '1', visual: '19', label: '19' },
      { id: '2', visual: '34', label: '34' },
      { id: '3', visual: '57', label: '57' },
      { id: '4', visual: '82', label: '82' }
    ]
  },
  {
    prompt: 'Chạm các độ dài theo thứ tự NGẮN → DÀI:',
    speak: 'Đổi cùng đơn vị rồi chạm từ ngắn nhất đến dài nhất!',
    steps: [
      { id: '1', visual: '📏', label: '8 cm' },
      { id: '2', visual: '📏', label: '2 dm (20 cm)' },
      { id: '3', visual: '📏', label: '45 cm' },
      { id: '4', visual: '📏', label: '1 m (100 cm)' }
    ]
  },
  {
    prompt: 'Chạm các mốc thời gian theo thứ tự SỚM → MUỘN trong ngày:',
    speak: 'Chạm theo thứ tự từ sáng sớm đến tối muộn!',
    steps: [
      { id: '1', visual: '☀️', label: '7 giờ sáng' },
      { id: '2', visual: '⏰', label: '11 giờ trưa' },
      { id: '3', visual: '⛅', label: '16 giờ (4g chiều)' },
      { id: '4', visual: '🌙', label: '21 giờ (9g tối)' }
    ]
  },
  {
    prompt: 'Chạm các phép tính có kết quả TĂNG DẦN:',
    speak: 'Tính nhẩm rồi chạm theo thứ tự kết quả từ bé đến lớn!',
    steps: [
      { id: '1', visual: '🧮', label: '20 − 8 (=12)' },
      { id: '2', visual: '🧮', label: '15 + 10 (=25)' },
      { id: '3', visual: '🧮', label: '50 − 12 (=38)' },
      { id: '4', visual: '🧮', label: '36 + 24 (=60)' }
    ]
  }
];

export function renderBalanceThinkingGame(container, levelId, { onBack, onReward }) {
  const isPrimary = levelId === 'primary';
  const rounds = isPrimary ? PRIMARY_BALANCE : PRESCHOOL_BALANCE;
  let idx = 0;
  let solved = false;
  let score = 0;

  function draw() {
    if (idx >= rounds.length) {
      sound.playVictory();
      awardBonusRewards({ coins: 15, energy: 5, stars: 2 });
      if (onReward) onReward();
      container.innerHTML = `
        <div class="lesson-shell">
          <div class="question-card" style="text-align:center; padding:32px 20px;">
            <div style="font-size:3.5rem;">⚖️🏆</div>
            <h2 class="prompt-title" style="justify-content:center; margin-top:8px;">Siêu Tư Duy Cân Thăng Bằng!</h2>
            <p style="font-weight:800; color:#0F766E; margin:10px 0 18px;">Đúng ${score}/${rounds.length} màn • Thưởng <strong>+15 🪙 Xu</strong> &amp; <strong>+5 ⚡ Năng lượng</strong>!</p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button class="btn-secondary" id="bal-back">← Quay lại</button>
              <button class="btn-primary" id="bal-redo">🔄 Chơi lại</button>
            </div>
          </div>
        </div>
      `;
      container.querySelector('#bal-back').onclick = () => { sound.playClick(); onBack(); };
      container.querySelector('#bal-redo').onclick = () => { sound.playClick(); idx = 0; score = 0; solved = false; draw(); };
      return;
    }

    const r = rounds[idx];
    solved = false;
    container.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="btn-icon-back" id="bal-back">← Quay lại</button>
          <span class="progress-text">⚖️ Cân Thăng Bằng • Màn ${idx + 1}/${rounds.length}</span>
        </div>
        <div class="question-card">
          <div class="prompt-row">
            <button class="btn-speak" id="bal-spk">🔊</button>
            <h2 class="prompt-title">${r.prompt}</h2>
          </div>

          <div class="balance-stage" id="balance-stage">
            <div class="balance-beam tilted-left" id="balance-beam">
              <div class="balance-pan pan-left">
                ${isPrimary
                  ? `<div class="bal-math-pill">${r.leftExpr}</div>`
                  : `<div class="bal-emoji-pile">${renderClayVisual(r.leftVis, 'sm')}</div><div class="bal-pan-cap">${r.leftLabel}</div>`}
              </div>
              <div class="balance-pan pan-right">
                ${isPrimary
                  ? `<div class="bal-math-pill" id="bal-right-disp">${r.rightExpr}</div>`
                  : `<div class="bal-emoji-pile" id="bal-right-disp">${renderClayVisual(r.rightBase, 'sm')} <span class="bal-plus-q">+ ?</span></div><div class="bal-pan-cap">Cần thêm ?</div>`}
              </div>
            </div>
            <div class="balance-pivot"></div>
          </div>

          <div class="choice-grid cols-3">
            ${r.options.map((val, oi) => `
              <div class="choice-card bal-opt-btn" role="button" tabindex="0" data-val="${val}">
                <span class="choice-num-badge">${oi + 1}</span>
                ${!isPrimary ? `<button type="button" class="opt-mini-spk bal-opt-spk" data-val="${val}" data-idx="${oi}" title="Nghe đáp án">🔊</button>` : ''}
                <span class="choice-visual">${isPrimary ? `<span class="clay-num-badge" style="width:60px;height:60px;font-size:1.5rem;">${val}</span>` : renderClayVisual(r.itemEmoji.repeat(val), 'sm')}</span>
                <span class="choice-label">${isPrimary ? `Số ${val}` : `+ ${val} ${r.unit}`}</span>
              </div>
            `).join('')}
          </div>
          <div class="feedback-banner hidden" id="bal-fb"></div>
        </div>
      </div>
    `;

    const speakBal = () => {
      if (!isPrimary) {
        const optTexts = r.options.map(v => `Thêm ${v} ${r.unit}`);
        sound.speakQuestionAndOptions(r.prompt, optTexts, 'vi-VN');
      } else {
        sound.speak(r.prompt, 'vi-VN');
      }
    };
    speakBal();
    container.querySelector('#bal-back').onclick = () => { sound.stopSpeech(); sound.playClick(); onBack(); };
    container.querySelector('#bal-spk').onclick = speakBal;
    container.querySelectorAll('.bal-opt-spk').forEach(spk => {
      spk.onclick = e => {
        e.stopPropagation();
        sound.speak(`Số ${Number(spk.dataset.idx) + 1}: Thêm ${spk.dataset.val} ${r.unit}`, 'vi-VN');
      };
    });

    const beam = container.querySelector('#balance-beam');
    const fb = container.querySelector('#bal-fb');

    container.querySelectorAll('.bal-opt-btn').forEach(btn => {
      btn.onclick = () => {
        if (solved) return;
        const val = Number(btn.dataset.val);
        if (val === r.need) {
          solved = true;
          score++;
          btn.classList.add('correct');
          beam.classList.remove('tilted-left');
          beam.classList.add('balanced');
          awardBonusRewards({ coins: 4, energy: 2 });
          if (onReward) onReward();
          sound.playCorrect();
          fb.className = 'feedback-banner success';
          fb.innerHTML = `<span>🎉 Chuẩn xác! Hai đĩa cân đã thăng bằng hoàn hảo (+4 🪙 Xu, +2 ⚡)!</span><button class="btn-primary" id="bal-next">Màn tiếp →</button>`;
          fb.querySelector('#bal-next').onclick = () => { idx++; draw(); };
        } else {
          btn.classList.add('wrong');
          sound.playWrong();
          fb.className = 'feedback-banner error';
          fb.textContent = val < r.need ? '⚖️ Vẫn còn nhẹ hơn đĩa trái, thử chọn số lớn hơn nhé!' : '⚖️ Nặng hơn đĩa trái rồi, thử chọn số nhỏ hơn nhé!';
        }
      };
    });
  }
  draw();
}

export function renderSequenceThinkingGame(container, levelId, { onBack, onReward }) {
  const isPrimary = levelId === 'primary';
  const rounds = isPrimary ? PRIMARY_SEQUENCES : PRESCHOOL_SEQUENCES;
  let idx = 0;

  function draw() {
    if (idx >= rounds.length) {
      sound.playVictory();
      awardBonusRewards({ coins: 15, energy: 5, stars: 2 });
      if (onReward) onReward();
      container.innerHTML = `
        <div class="lesson-shell">
          <div class="question-card" style="text-align:center; padding:32px 20px;">
            <div style="font-size:3.5rem;">🧩🏆</div>
            <h2 class="prompt-title" style="justify-content:center; margin-top:8px;">Bậc Thầy Sắp Xếp Logic!</h2>
            <p style="font-weight:800; color:#0F766E; margin:10px 0 18px;">Hoàn thành trọn bộ ${rounds.length} thử thách • Thưởng <strong>+15 🪙 Xu</strong> &amp; <strong>+5 ⚡ Năng lượng</strong>!</p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button class="btn-secondary" id="seq-back">← Quay lại</button>
              <button class="btn-primary" id="seq-redo">🔄 Chơi lại</button>
            </div>
          </div>
        </div>
      `;
      container.querySelector('#seq-back').onclick = () => { sound.playClick(); onBack(); };
      container.querySelector('#seq-redo').onclick = () => { sound.playClick(); idx = 0; draw(); };
      return;
    }

    const r = rounds[idx];
    const scrambled = [...r.steps].sort(() => Math.random() - 0.5);
    let picked = [];

    function renderBoard() {
      container.innerHTML = `
        <div class="lesson-shell">
          <div class="lesson-topbar">
            <button class="btn-icon-back" id="seq-back">← Quay lại</button>
            <span class="progress-text">🧩 Sắp Xếp Logic • Màn ${idx + 1}/${rounds.length}</span>
          </div>
          <div class="question-card">
            <div class="prompt-row">
              <button class="btn-speak" id="seq-spk">🔊</button>
              <h2 class="prompt-title">${r.prompt}</h2>
            </div>

            <div class="seq-slots-row">
              ${[0, 1, 2, 3].map(slotIdx => {
                const it = picked[slotIdx];
                return `
                  <div class="seq-slot ${it ? 'filled' : ''}">
                    <span class="seq-num">${slotIdx + 1}</span>
                    ${it ? `<span class="seq-slot-vis">${renderClayVisual(it.visual, 'sm')}</span><small>${it.label}</small>` : `<small style="color:#94A3B8;">Chạm bước ${slotIdx + 1}</small>`}
                  </div>
                `;
              }).join('')}
            </div>

            <div class="choice-grid cols-4" style="margin-top:16px;">
              ${scrambled.map(st => {
                const used = picked.some(p => p.id === st.id);
                return `
                  <button class="choice-card seq-pick-btn ${used ? 'correct' : ''}" data-id="${st.id}" ${used ? 'disabled style="opacity:0.45;"' : ''}>
                    <span class="choice-visual">${renderClayVisual(st.visual, 'sm')}</span>
                    <span class="choice-label">${st.label}</span>
                  </button>
                `;
              }).join('')}
            </div>
            <div class="feedback-banner hidden" id="seq-fb"></div>
          </div>
        </div>
      `;

      container.querySelector('#seq-back').onclick = () => { sound.stopSpeech(); sound.playClick(); onBack(); };
      container.querySelector('#seq-spk').onclick = () => {
        if (!isPrimary) sound.speakQuestionAndOptions(r.speak || r.prompt, scrambled.map(s => s.label), 'vi-VN');
        else sound.speak(r.speak || r.prompt, 'vi-VN');
      };
      const fb = container.querySelector('#seq-fb');

      container.querySelectorAll('.seq-pick-btn').forEach(btn => {
        btn.onclick = () => {
          const expected = r.steps[picked.length];
          if (btn.dataset.id === expected.id) {
            picked.push(expected);
            sound.playCorrect();
            if (picked.length === r.steps.length) {
              awardBonusRewards({ coins: 4, energy: 2 });
              if (onReward) onReward();
              renderBoard();
              const fb2 = container.querySelector('#seq-fb');
              fb2.className = 'feedback-banner success';
              fb2.innerHTML = `<span>🌟 Xuất sắc! Bé xếp chuẩn cả 4 bước (+4 🪙 Xu, +2 ⚡)!</span><button class="btn-primary" id="seq-next">Màn tiếp →</button>`;
              fb2.querySelector('#seq-next').onclick = () => { idx++; draw(); };
            } else {
              renderBoard();
            }
          } else {
            sound.playWrong();
            btn.classList.add('wrong');
            fb.className = 'feedback-banner error';
            fb.textContent = `🤔 Chưa phải bước ${picked.length + 1} đâu! Bé nhìn kỹ lại xem cái nào đứng ở vị trí số ${picked.length + 1} nhé!`;
          }
        };
      });
    }

    if (!isPrimary) sound.speakQuestionAndOptions(r.speak || r.prompt, scrambled.map(s => s.label), 'vi-VN');
    else sound.speak(r.speak || r.prompt, 'vi-VN');
    renderBoard();
  }
  draw();
}
