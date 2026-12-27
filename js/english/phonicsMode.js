// Phòng Phonics & Ghép Vần 3D (Dành cho Mầm non & Tiểu học • Ba Mẹ ở nhà dễ dàng dạy con)
// Gồm 3 khu vực:
// 1. 26 Âm chữ cái A–Z (Tên chữ, Âm Phonics, Mẹo Ba Mẹ dạy con, Từ minh họa 3D)
// 2. Tàu hỏa Ghép vần CVC (24 từ nền tảng: c-a-t -> cat, d-o-g -> dog, s-u-n -> sun...)
// 3. Thử thách Nghe & Ghép âm (bé nghe từ và chọn toa tàu chữ cái còn thiếu)

import { speakEnglish, speakEnglishSlow, stopSpeaking } from './mediaRenderer.js';
import { loadTrackProgress } from './enStorage.js';
import { renderClayVisual } from '../clayIcons.js';
import { sound } from '../audio.js';

export const PHONICS_AZ = [
  { ch: 'A', name: 'ây', ipa: '/æ/', soundHint: 'e-a ngắn', word: 'apple', vi: 'quả táo', emoji: '🍎', tip: 'Mở miệng hơi rộng như chuẩn bị đọc "a" nhưng bật ra "e" thật ngắn.' },
  { ch: 'B', name: 'bi', ipa: '/b/', soundHint: 'bờ nhẹ', word: 'ball', vi: 'quả bóng', emoji: '⚽', tip: 'Mím 2 môi lại rồi bật nhẹ hơi ra "b" (không đọc kéo dài "bờ").' },
  { ch: 'C', name: 'xi', ipa: '/k/', soundHint: 'cờ bật hơi', word: 'cat', vi: 'con mèo', emoji: '🐱', tip: 'Bật hơi nhẹ từ cuống họng như tiếng "kh" nhẹ: c-c-cat.' },
  { ch: 'D', name: 'đi', ipa: '/d/', soundHint: 'đờ nhẹ', word: 'dog', vi: 'con chó', emoji: '🐶', tip: 'Chạm đầu lưỡi lên lợi trên rồi bật ra nhẹ nhàng: d-d-dog.' },
  { ch: 'E', name: 'i', ipa: '/e/', soundHint: 'e ngắn', word: 'egg', vi: 'quả trứng', emoji: '🥚', tip: 'Đọc gần giống chữ "e" tiếng Việt nhưng thật ngắn và dứt khoát.' },
  { ch: 'F', name: 'ép', ipa: '/f/', soundHint: 'phờ gió', word: 'fish', vi: 'con cá', emoji: '🐟', tip: 'Răng trên chạm nhẹ môi dưới rồi thổi gió ra "ffff" (như xì hơi nhẹ).' },
  { ch: 'G', name: 'gi', ipa: '/ɡ/', soundHint: 'gờ nhẹ', word: 'goat', vi: 'con dê', emoji: '🐐', tip: 'Đọc nhẹ như "g" trong tiếng Việt nhưng ngắt thật gọn ở cổ họng.' },
  { ch: 'H', name: 'ếch', ipa: '/h/', soundHint: 'hờ thở hơi', word: 'hat', vi: 'cái mũ', emoji: '🎩', tip: 'Cho bé hà hơi ấm vào lòng bàn tay: h-h-hat, rất dễ bắt chước!' },
  { ch: 'I', name: 'ai', ipa: '/ɪ/', soundHint: 'i ngắn', word: 'igloo', vi: 'lều tuyết', emoji: '❄️', tip: 'Đọc chữ "i" thật nhanh và ngắn, môi thả lỏng tự nhiên.' },
  { ch: 'J', name: 'giây', ipa: '/dʒ/', soundHint: 'chờ rung', word: 'jam', vi: 'mứt ngọt', emoji: '🍓', tip: 'Chu nhẹ môi như khi đọc "ch" nhưng cổ họng rung nhẹ: j-j-jam.' },
  { ch: 'K', name: 'kây', ipa: '/k/', soundHint: 'cờ bật hơi', word: 'kite', vi: 'cái diều', emoji: '🪁', tip: 'Giống âm C, bật hơi gọn từ cuống họng: k-k-kite.' },
  { ch: 'L', name: 'eo', ipa: '/l/', soundHint: 'lờ cong lưỡi', word: 'lion', vi: 'sư tử', emoji: '🦁', tip: 'Đặt đầu lưỡi chạm ngay sau răng cửa trên: l-l-lion.' },
  { ch: 'M', name: 'em', ipa: '/m/', soundHint: 'mmm (ngậm môi)', word: 'milk', vi: 'sữa tươi', emoji: '🥛', tip: 'Mím 2 môi lại và ngân "mmmm" như khi thấy món ăn ngon!' },
  { ch: 'N', name: 'en', ipa: '/n/', soundHint: 'nnn (mũi)', word: 'nest', vi: 'tổ chim', emoji: '🐦', tip: 'Đầu lưỡi chạm lợi trên, hơi đi ra đường mũi: n-n-nest.' },
  { ch: 'O', name: 'âu', ipa: '/ɒ/', soundHint: 'o ngắn', word: 'octopus', vi: 'bạch tuộc', emoji: '🐙', tip: 'Mở miệng tròn chữ O và bật âm "o" thật gọn.' },
  { ch: 'P', name: 'pi', ipa: '/p/', soundHint: 'pờ bật gió', word: 'pig', vi: 'con heo', emoji: '🐷', tip: 'Đặt tờ giấy trước miệng, bật âm P sao cho tờ giấy bay nhẹ!' },
  { ch: 'Q', name: 'kiu', ipa: '/kw/', soundHint: 'quờ nhanh', word: 'queen', vi: 'nữ hoàng', emoji: '👑', tip: 'Ghép âm /k/ và chu môi /w/ thật nhanh: kw-kw-queen.' },
  { ch: 'R', name: 'a', ipa: '/r/', soundHint: 'rờ cuộn lưỡi', word: 'rabbit', vi: 'con thỏ', emoji: '🐰', tip: 'Chu nhẹ môi, cuộn đầu lưỡi vào trong (không chạm vòm miệng).' },
  { ch: 'S', name: 'ét', ipa: '/s/', soundHint: 'xì gió (rắn)', word: 'sun', vi: 'mặt trời', emoji: '☀️', tip: 'Cười mỉm và xì gió như bạn rắn con: ssss-sun!' },
  { ch: 'T', name: 'ti', ipa: '/t/', soundHint: 'tờ bật gió', word: 'tiger', vi: 'con hổ', emoji: '🐯', tip: 'Chạm đầu lưỡi sau răng trên và bật gió "t-t-tiger" (như tiếng đồng hồ tích tắc).' },
  { ch: 'U', name: 'iu', ipa: '/ʌ/', soundHint: 'ă ngắn', word: 'umbrella', vi: 'cái ô', emoji: '☂️', tip: 'Đọc thật ngắn giống chữ "ă" trong tiếng Việt: ă-ă-umbrella.' },
  { ch: 'V', name: 'vi', ipa: '/v/', soundHint: 'vờ rung môi', word: 'van', vi: 'xe tải nhỏ', emoji: '🚐', tip: 'Răng trên chạm môi dưới giống F, nhưng làm rung cổ họng: vvv-van.' },
  { ch: 'W', name: 'đắp-liu', ipa: '/w/', soundHint: 'uờ chu môi', word: 'water', vi: 'nước uống', emoji: '💧', tip: 'Chu tròn môi nhỏ như thổi nến rồi mở nhanh: w-w-water.' },
  { ch: 'X', name: 'ếch-xì', ipa: '/ks/', soundHint: 'k-s nhanh', word: 'box', vi: 'cái hộp', emoji: '🎁', tip: 'Âm X thường đứng cuối từ, đọc ghép nhanh /k/ + /s/: bo-ks.' },
  { ch: 'Y', name: 'oai', ipa: '/j/', soundHint: 'dờ nhẹ', word: 'yellow', vi: 'màu vàng', emoji: '💛', tip: 'Đọc gần như "d" (miền Nam) rất nhẹ và mềm: y-y-yellow.' },
  { ch: 'Z', name: 'di', ipa: '/z/', soundHint: 'dờ ong kêu', word: 'zebra', vi: 'ngựa vằn', emoji: '🦓', tip: 'Cười mỉm và ngân "zzzz" như tiếng chú ong đang bay!' }
];

export const CVC_WORDS = [
  { id: 'cvc_cat', parts: ['c', 'a', 't'], word: 'cat', ipa: '/kæt/', vi: 'con mèo', emoji: '🐱', family: '-at', tip: 'Đọc từng toa chậm rồi kéo liền: c - a - t → cat!' },
  { id: 'cvc_hat', parts: ['h', 'a', 't'], word: 'hat', ipa: '/hæt/', vi: 'cái mũ', emoji: '🎩', family: '-at', tip: 'Giữ vần "-at" giống "cat", chỉ đổi toa đầu thành "h"!' },
  { id: 'cvc_bat', parts: ['b', 'a', 't'], word: 'bat', ipa: '/bæt/', vi: 'con dơi', emoji: '🦇', family: '-at', tip: 'Bật môi "b" + vần "at" → bat.' },
  { id: 'cvc_fan', parts: ['f', 'a', 'n'], word: 'fan', ipa: '/fæn/', vi: 'cái quạt', emoji: '🌬️', family: '-an', tip: 'Thổi gió "f" + "a" + "n" → fan.' },
  { id: 'cvc_van', parts: ['v', 'a', 'n'], word: 'van', ipa: '/væn/', vi: 'xe tải nhỏ', emoji: '🚐', family: '-an', tip: 'Rung môi "v" + vần "an" → van.' },
  { id: 'cvc_man', parts: ['m', 'a', 'n'], word: 'man', ipa: '/mæn/', vi: 'chú / người đàn ông', emoji: '👨', family: '-an', tip: 'Mím môi "m" + vần "an" → man.' },
  { id: 'cvc_pig', parts: ['p', 'i', 'g'], word: 'pig', ipa: '/pɪɡ/', vi: 'con heo', emoji: '🐷', family: '-ig', tip: 'Bật gió "p" + "i" ngắn + "g" → pig.' },
  { id: 'cvc_big', parts: ['b', 'i', 'g'], word: 'big', ipa: '/bɪɡ/', vi: 'to lớn', emoji: '🐘', family: '-ig', tip: 'Giang rộng 2 tay khi đọc "big" để bé nhớ nghĩa ngay!' },
  { id: 'cvc_dig', parts: ['d', 'i', 'g'], word: 'dig', ipa: '/dɪɡ/', vi: 'đào đất', emoji: '⛏️', family: '-ig', tip: 'Đổi toa đầu của "pig" thành "d" → dig.' },
  { id: 'cvc_dog', parts: ['d', 'o', 'g'], word: 'dog', ipa: '/dɒɡ/', vi: 'con chó', emoji: '🐶', family: '-og', tip: 'Chạm lưỡi "d" + "o" tròn miệng + "g" → dog.' },
  { id: 'cvc_log', parts: ['l', 'o', 'g'], word: 'log', ipa: '/lɒɡ/', vi: 'khúc gỗ', emoji: '🪵', family: '-og', tip: 'Cong lưỡi "l" + vần "og" → log.' },
  { id: 'cvc_fog', parts: ['f', 'o', 'g'], word: 'fog', ipa: '/fɒɡ/', vi: 'sương mù', emoji: '☁️', family: '-og', tip: 'Thổi gió "f" + vần "og" → fog.' },
  { id: 'cvc_sun', parts: ['s', 'u', 'n'], word: 'sun', ipa: '/sʌn/', vi: 'mặt trời', emoji: '☀️', family: '-un', tip: 'Xì gió "s" + "ă" ngắn + "n" → sun.' },
  { id: 'cvc_run', parts: ['r', 'u', 'n'], word: 'run', ipa: '/rʌn/', vi: 'chạy', emoji: '🏃', family: '-un', tip: 'Cho bé chạy tại chỗ rồi đọc to "run!" để nhớ sâu.' },
  { id: 'cvc_bun', parts: ['b', 'u', 'n'], word: 'bun', ipa: '/bʌn/', vi: 'bánh bao / bánh tròn', emoji: '🥯', family: '-un', tip: 'Cùng họ vần "-un" với "sun" và "run"!' },
  { id: 'cvc_pen', parts: ['p', 'e', 'n'], word: 'pen', ipa: '/pen/', vi: 'cây bút mực', emoji: '🖊️', family: '-en', tip: 'Bật hơi "p" + "e" + "n" → pen.' },
  { id: 'cvc_hen', parts: ['h', 'e', 'n'], word: 'hen', ipa: '/hen/', vi: 'gà mái', emoji: '🐔', family: '-en', tip: 'Hà hơi "h" + vần "en" → hen.' },
  { id: 'cvc_ten', parts: ['t', 'e', 'n'], word: 'ten', ipa: '/ten/', vi: 'số 10', emoji: '🔟', family: '-en', tip: 'Giơ 10 ngón tay lên khi ghép t - e - n → ten!' },
  { id: 'cvc_bed', parts: ['b', 'e', 'd'], word: 'bed', ipa: '/bed/', vi: 'cái giường', emoji: '🛏️', family: '-ed', tip: 'Bật môi "b" + "e" + "d" nhẹ cuối từ → bed.' },
  { id: 'cvc_red', parts: ['r', 'e', 'd'], word: 'red', ipa: '/red/', vi: 'màu đỏ', emoji: '🔴', family: '-ed', tip: 'Chu môi cuộn lưỡi "r" + "ed" → red.' },
  { id: 'cvc_hop', parts: ['h', 'o', 'p'], word: 'hop', ipa: '/hɒp/', vi: 'nhảy lò cò', emoji: '🐰', family: '-op', tip: 'Cho bé nhảy lò cò 1 bước mỗi lần đọc "hop"!' },
  { id: 'cvc_top', parts: ['t', 'o', 'p'], word: 'top', ipa: '/tɒp/', vi: 'con quay / đỉnh', emoji: '🪀', family: '-op', tip: 'Bật hơi "t" + "o" + "p" → top.' },
  { id: 'cvc_bug', parts: ['b', 'u', 'g'], word: 'bug', ipa: '/bʌɡ/', vi: 'con bọ', emoji: '🐞', family: '-ug', tip: 'Chữ "u" trong CVC đọc ngắn như "ă": b - ă - g → bug.' },
  { id: 'cvc_cup', parts: ['c', 'u', 'p'], word: 'cup', ipa: '/kʌp/', vi: 'cái cốc', emoji: '☕', family: '-up', tip: 'Bật "c" + "ă" + "p" gọn ở cuối → cup.' }
];

export function renderPhonicsTab(stage, trackMeta, { addStars }) {
  const isPreschool = ['preschool', 'pre_primary'].includes(trackMeta.id);
  let subMode = isPreschool ? 'az' : 'cvc'; // az | cvc | quiz
  let selectedLetterIdx = 0;
  let cvcIdx = 0;
  let blended = false;
  let activeWagon = -1;

  function draw() {
    stopSpeaking();
    const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);

    stage.innerHTML = `
      <div class="ph-header-card">
        <div>
          <span class="en-full-badge">🔤 PHONICS &amp; GHÉP VẦN CHUẨN QUỐC TẾ</span>
          <h3 style="margin:6px 0 4px; font-weight:900;">Học âm chuẩn &amp; Tự đánh vần Tiếng Anh</h3>
          <p style="margin:0; font-size:0.9rem; color:#475569; font-weight:700;">
            💡 Ba mẹ không cần giỏi tiếng Anh vẫn dạy con được nhờ nút nghe chậm <strong>0.75x</strong> và mẹo khẩu hình cực dễ hiểu!
          </p>
        </div>
      </div>

      <div class="ph-subtabs">
        <button class="ph-subtab ${subMode === 'az' ? 'active' : ''}" data-m="az">🔠 26 Âm chữ cái A–Z</button>
        <button class="ph-subtab ${subMode === 'cvc' ? 'active' : ''}" data-m="cvc">🚂 Tàu hỏa Ghép vần CVC (24 từ)</button>
        <button class="ph-subtab ${subMode === 'quiz' ? 'active' : ''}" data-m="quiz">🎯 Thử thách Nghe &amp; Ghép âm</button>
      </div>

      <div id="ph-body"></div>
    `;

    stage.querySelectorAll('.ph-subtab').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        subMode = btn.dataset.m;
        blended = false;
        activeWagon = -1;
        draw();
      };
    });

    const body = stage.querySelector('#ph-body');
    if (subMode === 'az') renderAzMode(body, prog);
    else if (subMode === 'cvc') renderCvcTrainMode(body, prog);
    else renderPhonicsQuizMode(body);
  }

  // ===== 1. 26 ÂM CHỮ CÁI A–Z =====
  function renderAzMode(body, prog) {
    const item = PHONICS_AZ[selectedLetterIdx] || PHONICS_AZ[0];
    const doneCount = PHONICS_AZ.filter(x => prog.completedPhonicsIds.includes(`az_${x.ch}`)).length;

    body.innerHTML = `
      <div class="ph-az-spotlight">
        <div class="ph-az-big-badge">${item.ch}${item.ch.toLowerCase()}</div>
        <div class="ph-az-info">
          <div class="ph-az-tags">
            <span class="ph-tag-blue">Tên chữ: <strong>${item.name}</strong></span>
            <span class="ph-tag-orange">Âm Phonics: <strong>${item.ipa}</strong> (${item.soundHint})</span>
          </div>
          <div class="ph-az-example">
            <span class="ph-az-visual">${renderClayVisual(item.emoji, 'sm')}</span>
            <div>
              <strong style="font-size:1.3rem; color:#0F172A;">${item.word}</strong>
              <span style="color:#64748B; font-weight:800; margin-left:6px;">(${item.vi})</span>
            </div>
          </div>
          <div class="ph-parent-tip">💡 <strong>Mẹo cho Ba Mẹ:</strong> ${item.tip}</div>
          <div class="ph-az-actions">
            <button class="btn-primary en-touch-btn" id="ph-az-say">🔊 Nghe "${item.ch} — ${item.word}"</button>
            <button class="btn-secondary en-touch-btn" id="ph-az-slow">🐢 Nghe chậm 0.75x</button>
            <button class="btn-secondary en-touch-btn" id="ph-az-done">
              ${prog.completedPhonicsIds.includes(`az_${item.ch}`) ? '✅ Bé đã thuộc âm này' : '⭐ Đánh dấu bé đã thuộc (+1 ⭐)'}
            </button>
          </div>
        </div>
      </div>

      <div style="font-size:0.86rem; font-weight:800; color:#475569; margin:12px 0 8px;">
        Chạm vào từng chữ cái để nghe phát âm (Đã thuộc: <strong>${doneCount}/26</strong> chữ):
      </div>
      <div class="ph-az-grid">
        ${PHONICS_AZ.map((l, idx) => {
          const isDone = prog.completedPhonicsIds.includes(`az_${l.ch}`);
          return `
            <button class="ph-az-tile ${idx === selectedLetterIdx ? 'active' : ''} ${isDone ? 'done' : ''}" data-i="${idx}">
              <span class="ph-tile-letter">${l.ch}${l.ch.toLowerCase()}</span>
              <span class="ph-tile-ipa">${l.ipa}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    body.querySelector('#ph-az-say').onclick = () => speakEnglish(`${item.ch}. ${item.word}`, 0.85);
    body.querySelector('#ph-az-slow').onclick = () => speakEnglishSlow(`${item.word}`);
    body.querySelector('#ph-az-done').onclick = () => {
      sound.playCorrect();
      addStars(1, { phonicsId: `az_${item.ch}` });
      draw();
    };
    body.querySelectorAll('.ph-az-tile').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        selectedLetterIdx = Number(btn.dataset.i);
        const picked = PHONICS_AZ[selectedLetterIdx];
        speakEnglish(`${picked.ch}. ${picked.word}`, 0.85);
        draw();
      };
    });
  }

  // ===== 2. TÀU HỎA GHÉP VẦN CVC =====
  function renderCvcTrainMode(body, prog) {
    const item = CVC_WORDS[cvcIdx] || CVC_WORDS[0];
    const isDone = prog.completedPhonicsIds.includes(item.id);

    body.innerHTML = `
      <div class="ph-cvc-stage">
        <div class="ph-cvc-top">
          <span class="ph-tag-orange">Họ vần: <strong>${item.family}</strong> • Từ ${cvcIdx + 1}/${CVC_WORDS.length}</span>
          <span style="font-weight:800; color:#0F766E; font-size:0.86rem;">
            ${isDone ? '✅ Đã ghép thuộc' : 'Chạm từng toa rồi ghép thành từ nhé!'}
          </span>
        </div>

        <div class="ph-cvc-visual-row">
          <span class="ph-cvc-pic">${renderClayVisual(item.emoji, 'md')}</span>
          <div>
            <div class="ph-cvc-meaning">${item.vi}</div>
            <div class="ph-cvc-ipa">${item.ipa}</div>
          </div>
        </div>

        <div class="ph-train-track ${blended ? 'blended' : ''}">
          <div class="ph-train-engine">🚂</div>
          ${item.parts.map((p, wi) => `
            <button type="button" class="ph-wagon w-${wi} ${activeWagon === wi ? 'glow' : ''}" data-w="${wi}">
              <span class="ph-wagon-letter">${p}</span>
              <span class="ph-wagon-sub">Toa ${wi + 1}</span>
            </button>
          `).join('')}
        </div>

        ${blended ? `
          <div class="ph-blended-result">
            ✨ ${item.parts.join(' + ')} = <strong>${item.word.toUpperCase()}</strong> (${item.vi})!
          </div>
        ` : ''}

        <div class="ph-parent-tip">💡 <strong>Mẹo Ba Mẹ dạy con ghép vần:</strong> ${item.tip}</div>

        <div class="ph-az-actions" style="justify-content:center; margin-top:12px;">
          <button class="btn-secondary en-touch-btn" id="cvc-prev">← Từ trước</button>
          <button class="btn-primary en-touch-btn" id="cvc-blend">🚂 Ghép vần &amp; Đọc to!</button>
          <button class="btn-secondary en-touch-btn" id="cvc-slow">🐢 Nghe chậm</button>
          <button class="btn-secondary en-touch-btn" id="cvc-next">Từ tiếp →</button>
        </div>
      </div>

      <div class="ph-cvc-pills">
        ${CVC_WORDS.map((w, i) => `
          <button class="ph-cvc-pill ${i === cvcIdx ? 'active' : ''} ${prog.completedPhonicsIds.includes(w.id) ? 'done' : ''}" data-ci="${i}">
            ${w.word}
          </button>
        `).join('')}
      </div>
    `;

    body.querySelectorAll('.ph-wagon').forEach(btn => {
      btn.onclick = () => {
        const wi = Number(btn.dataset.w);
        activeWagon = wi;
        sound.playClick();
        speakEnglish(item.parts[wi], 0.78);
        renderCvcTrainMode(body, prog);
      };
    });

    body.querySelector('#cvc-blend').onclick = () => {
      blended = true;
      activeWagon = -1;
      sound.playCorrect();
      addStars(1, { phonicsId: item.id });
      speakEnglish(`${item.parts[0]}, ${item.parts[1]}, ${item.parts[2]}. ${item.word}!`, 0.76);
      renderCvcTrainMode(body, loadTrackProgress(trackMeta.storage_key, trackMeta.id));
    };

    body.querySelector('#cvc-slow').onclick = () => speakEnglishSlow(item.word);
    body.querySelector('#cvc-prev').onclick = () => {
      sound.playClick();
      cvcIdx = (cvcIdx - 1 + CVC_WORDS.length) % CVC_WORDS.length;
      blended = false;
      activeWagon = -1;
      draw();
    };
    body.querySelector('#cvc-next').onclick = () => {
      sound.playClick();
      cvcIdx = (cvcIdx + 1) % CVC_WORDS.length;
      blended = false;
      activeWagon = -1;
      draw();
    };
    body.querySelectorAll('.ph-cvc-pill').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        cvcIdx = Number(btn.dataset.ci);
        blended = false;
        activeWagon = -1;
        draw();
      };
    });
  }

  // ===== 3. THỬ THÁCH NGHE & GHÉP ÂM =====
  function renderPhonicsQuizMode(body) {
    const round = [...CVC_WORDS].sort(() => Math.random() - 0.5).slice(0, 6);
    let idx = 0;
    let score = 0;
    let answered = false;

    function drawQ() {
      if (idx >= round.length) {
        addStars(score >= 4 ? 3 : 2);
        body.innerHTML = `
          <div class="en-done-box">
            <div class="en-done-emoji">🚂🏆</div>
            <h3>Bé hoàn thành Thử thách Ghép vần!</h3>
            <p>Đạt <strong>${score}/${round.length}</strong> đoàn tàu chuẩn âm (+${score >= 4 ? 3 : 2} ⭐ &amp; Xu thưởng)</p>
            <button class="btn-primary en-touch-btn" id="pq-retry">🔄 Chơi lượt mới</button>
          </div>
        `;
        body.querySelector('#pq-retry').onclick = () => renderPhonicsQuizMode(body);
        return;
      }

      const item = round[idx];
      answered = false;
      // Ưu tiên đố âm đầu (dễ cho Mầm non) hoặc nguyên âm giữa (cho Tiểu học)
      const hidePos = isPreschool ? 0 : (idx % 2 === 0 ? 0 : 1);
      const answerChar = item.parts[hidePos];
      const poolChars = hidePos === 1
        ? ['a', 'e', 'i', 'o', 'u']
        : ['b', 'c', 'd', 'f', 'h', 'l', 'm', 'p', 'r', 's', 't', 'v'];
      const distractors = poolChars.filter(c => c !== answerChar).sort(() => Math.random() - 0.5).slice(0, 3);
      const options = [answerChar, ...distractors].sort(() => Math.random() - 0.5);

      body.innerHTML = `
        <div class="ph-cvc-stage">
          <div class="ph-cvc-top">
            <span class="ph-tag-blue">Câu ${idx + 1}/${round.length}</span>
            <span style="font-weight:900; color:#EA580C;">⭐ Điểm: ${score}</span>
          </div>

          <div class="ph-cvc-visual-row">
            <span class="ph-cvc-pic">${renderClayVisual(item.emoji, 'md')}</span>
            <div>
              <div class="ph-cvc-meaning">${item.vi}</div>
              <div style="display:flex; gap:8px; margin-top:6px; flex-wrap:wrap;">
                <button class="btn-primary" id="pq-say" style="padding:8px 14px; font-size:0.9rem;">🔊 Nghe từ</button>
                <button class="btn-secondary" id="pq-slow" style="padding:8px 14px; font-size:0.9rem;">🐢 Nghe chậm</button>
              </div>
            </div>
          </div>

          <div class="ph-train-track">
            <div class="ph-train-engine">🚂</div>
            ${item.parts.map((p, wi) => `
              <div class="ph-wagon w-${wi} ${wi === hidePos ? 'missing' : ''}">
                <span class="ph-wagon-letter">${wi === hidePos ? '?' : p}</span>
              </div>
            `).join('')}
          </div>

          <p style="text-align:center; font-weight:800; color:#334155; margin:10px 0;">
            Chạm chọn chữ cái còn thiếu để hoàn thành đoàn tàu <strong>"${item.vi}"</strong>:
          </p>

          <div class="ph-quiz-opts">
            ${options.map(ch => `<button class="ph-quiz-opt-btn" data-ch="${ch}">${ch}</button>`).join('')}
          </div>
          <div class="en-inline-fb" id="pq-fb"></div>
        </div>
      `;

      setTimeout(() => speakEnglish(item.word, 0.8), 180);
      body.querySelector('#pq-say').onclick = () => speakEnglish(item.word, 0.82);
      body.querySelector('#pq-slow').onclick = () => speakEnglishSlow(item.word);

      const fb = body.querySelector('#pq-fb');
      body.querySelectorAll('.ph-quiz-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const ok = btn.dataset.ch === answerChar;
          if (ok) {
            score++;
            btn.classList.add('correct');
            sound.playCorrect();
            speakEnglish(item.word, 0.85);
            fb.innerHTML = `<span style="color:#15803D; font-weight:900;">🎉 Chính xác! ${item.parts.join(' - ')} = <strong>${item.word}</strong></span>
              <button class="btn-primary en-touch-btn" id="pq-next">Tiếp →</button>`;
          } else {
            btn.classList.add('wrong-shake');
            const rightBtn = body.querySelector(`.ph-quiz-opt-btn[data-ch="${answerChar}"]`);
            if (rightBtn) rightBtn.classList.add('correct');
            sound.playWrong();
            fb.innerHTML = `<span style="color:#B45309; font-weight:800;">💛 Gần đúng rồi! Đáp án là <strong>"${answerChar}"</strong> → <strong>${item.word}</strong></span>
              <button class="btn-primary en-touch-btn" id="pq-next">Tiếp →</button>`;
          }
          fb.querySelector('#pq-next').onclick = () => { idx++; drawQ(); };
        };
      });
    }

    drawQ();
  }

  draw();
}
