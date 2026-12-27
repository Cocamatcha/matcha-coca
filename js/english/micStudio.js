// Phòng Luyện Nói & Thu Âm (Mic Studio) — Dành cho Bé & Ba Mẹ cùng luyện phát âm tại nhà
// Tính năng:
// - Luyện nói theo Từ vựng (Mầm non/Tiền tiểu học) hoặc Mẫu câu (Tiểu học)
// - Nghe chuẩn (1.0x) + Nghe chậm (0.75x) + Dừng đọc
// - Thu âm giọng bé ngay trên trình duyệt (MediaRecorder, 100% cục bộ không gửi lên mạng) & Nghe lại giọng mình!
// - Máy nghe chấm phát âm tự động (Web Speech Recognition) + nút tự xác nhận nhẹ nhàng dự phòng cho iPad/Safari

import { renderMediaHtml, hydrateSprites, speakEnglish, speakEnglishSlow, stopSpeaking } from './mediaRenderer.js';
import { sound } from '../audio.js';

export function renderMicStudio(stage, trackMeta, { allVocab, allSentences, addStars }) {
  const isPreschool = ['preschool', 'pre_primary'].includes(trackMeta.id);
  let mode = (isPreschool && allVocab.length > 0) ? 'vocab' : (allSentences.length > 0 ? 'sentence' : 'vocab');
  let idx = 0;

  let mediaRecorder = null;
  let audioChunks = [];
  let recordedUrl = null;
  let isRecording = false;
  let recordTimer = null;

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  function cleanupRecording() {
    if (recordTimer) {
      clearTimeout(recordTimer);
      recordTimer = null;
    }
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch (e) {}
    }
    isRecording = false;
  }

  function clearRecordedAudio() {
    if (recordedUrl) {
      try { URL.revokeObjectURL(recordedUrl); } catch (e) {}
      recordedUrl = null;
    }
  }

  function getPool() {
    if (mode === 'vocab') {
      return allVocab.map(v => ({
        id: v.id,
        unitLabel: v.unitLabel || trackMeta.level,
        en: v.en,
        ipa: v.ipa || '',
        read: v.read || '',
        vi: v.vi || '',
        media: v.media || null,
        tip: 'Ba mẹ bấm "Nghe chậm 0.75x" trước, cho bé đọc to 2 lần rồi bấm "Thu âm" để bé nghe lại giọng mình nhé!'
      }));
    }
    return allSentences.map((s, i) => ({
      id: `sent_${i}`,
      unitLabel: s.unitLabel || trackMeta.level,
      en: String(s.text || '').split('—')[0].trim(),
      ipa: '',
      read: '',
      vi: String(s.text || '').includes('—') ? String(s.text).split('—')[1].trim() : 'Mẫu câu giao tiếp trong bài',
      media: null,
      tip: 'Khuyến khích bé nói trọn câu theo nhịp ngữ điệu, không cần vội — nói sai vẫn khen bé dũng cảm thử lại!'
    }));
  }

  function draw() {
    cleanupRecording();
    stopSpeaking();
    const pool = getPool();
    if (!pool.length) {
      stage.innerHTML = `<div class="en-done-box"><p>Chưa có dữ liệu luyện nói cho cấp độ này.</p></div>`;
      return;
    }
    if (idx >= pool.length) idx = 0;
    const item = pool[idx];

    stage.innerHTML = `
      <div class="mic-top-bar">
        <div class="ph-subtabs" style="margin:0;">
          <button class="ph-subtab ${mode === 'vocab' ? 'active' : ''}" data-mm="vocab">🍎 Luyện nói Từ vựng (${allVocab.length})</button>
          <button class="ph-subtab ${mode === 'sentence' ? 'active' : ''}" data-mm="sentence">💬 Luyện nói Mẫu câu (${allSentences.length})</button>
        </div>
        <span class="ph-tag-blue">${item.unitLabel} • ${idx + 1}/${pool.length}</span>
      </div>

      <div class="mic-studio-card">
        ${item.media ? `<div class="mic-media-wrap">${renderMediaHtml(item.media, item.en, 'md')}</div>` : ''}

        <div class="shadow-sentence">${item.en}</div>
        ${item.ipa ? `<div class="g3-v-ipa" style="font-size:1rem;">${item.ipa}</div>` : ''}
        ${item.read ? `<div class="g3-v-read" style="margin:6px auto;">Đọc gợi ý: ${item.read}</div>` : ''}
        ${item.vi ? `<div style="font-weight:800; color:#0F766E; margin-top:4px;">${item.vi}</div>` : ''}

        <div class="ph-parent-tip" style="margin:14px auto; max-width:560px; text-align:left;">
          💡 <strong>Góc Ba Mẹ đồng hành:</strong> ${item.tip}
        </div>

        <div class="mic-listen-row">
          <button class="btn-secondary en-touch-btn" id="mic-slow">🐢 Nghe chậm (0.75x)</button>
          <button class="btn-primary en-touch-btn" id="mic-norm">🔊 Nghe chuẩn</button>
          <button class="btn-secondary en-touch-btn" id="mic-stop">⏹ Dừng</button>
        </div>

        <div class="mic-record-panel">
          <div class="mic-record-title">🎙️ Studio Thu âm &amp; Chấm phát âm</div>
          <div class="mic-action-row">
            <button class="mic-rec-btn" id="btn-mic-record">🎙️ Thu âm giọng bé</button>
            <button class="btn-secondary en-touch-btn" id="btn-mic-playback" ${recordedUrl ? '' : 'disabled'} style="${recordedUrl ? '' : 'opacity:0.45;'}">
              ▶️ Nghe lại giọng bé
            </button>
            <button class="btn-primary en-touch-btn" id="btn-mic-grade" style="background:linear-gradient(135deg,#0EA5E9,#2563EB);">
              🤖 Cô nghe chấm sao
            </button>
          </div>
          <div class="mic-self-row">
            <button class="btn-secondary" id="btn-mic-self-ok" style="font-size:0.88rem; padding:8px 14px;">
              🌟 Con đã đọc to rõ ràng! (+1 ⭐)
            </button>
          </div>
          <div class="shadow-result" id="mic-result"></div>
        </div>

        <div class="en-fc-controls" style="margin-top:16px;">
          <button class="btn-secondary en-touch-btn" id="mic-prev">← Câu trước</button>
          <button class="btn-secondary en-touch-btn" id="mic-next">Câu tiếp →</button>
        </div>
      </div>
    `;

    hydrateSprites(stage);

    const resEl = stage.querySelector('#mic-result');
    const recBtn = stage.querySelector('#btn-mic-record');
    const playBtn = stage.querySelector('#btn-mic-playback');

    stage.querySelectorAll('.ph-subtab').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        clearRecordedAudio();
        mode = btn.dataset.mm;
        idx = 0;
        draw();
      };
    });

    stage.querySelector('#mic-slow').onclick = () => speakEnglishSlow(item.en);
    stage.querySelector('#mic-norm').onclick = () => speakEnglish(item.en, 0.92);
    stage.querySelector('#mic-stop').onclick = () => stopSpeaking();

    stage.querySelector('#mic-prev').onclick = () => {
      sound.playClick();
      clearRecordedAudio();
      idx = (idx - 1 + pool.length) % pool.length;
      draw();
    };
    stage.querySelector('#mic-next').onclick = () => {
      sound.playClick();
      clearRecordedAudio();
      idx = (idx + 1) % pool.length;
      draw();
    };

    // 1. Thu âm giọng bé cục bộ bằng MediaRecorder (không upload)
    recBtn.onclick = async () => {
      if (isRecording) {
        cleanupRecording();
        recBtn.classList.remove('recording');
        recBtn.textContent = '🎙️ Thu âm giọng bé';
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        resEl.innerHTML = '💡 Thiết bị này chưa hỗ trợ ghi âm trên trình duyệt — bé hãy bấm <strong>"🌟 Con đã đọc to rõ ràng!"</strong> sau khi đọc cùng ba mẹ nhé!';
        return;
      }

      try {
        stopSpeaking();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = e => {
          if (e.data && e.data.size > 0) audioChunks.push(e.data);
        };
        mediaRecorder.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          if (audioChunks.length) {
            clearRecordedAudio();
            const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
            recordedUrl = URL.createObjectURL(blob);
            playBtn.disabled = false;
            playBtn.style.opacity = '1';
            resEl.innerHTML = '🎉 <strong>Đã thu âm xong!</strong> Bấm <strong>"▶️ Nghe lại giọng bé"</strong> để nghe xem con đọc hay thế nào nhé!';
            sound.playCorrect();
          }
          recBtn.classList.remove('recording');
          recBtn.textContent = '🎙️ Thu âm lại';
          isRecording = false;
        };

        mediaRecorder.start();
        isRecording = true;
        recBtn.classList.add('recording');
        recBtn.textContent = '⏹ Đang thu âm... (Bấm để dừng)';
        resEl.innerHTML = '🔴 <strong>Đang thu âm giọng bé...</strong> Hãy đọc thật to rõ nhé (tự dừng sau 6 giây)!';
        recordTimer = setTimeout(() => {
          if (isRecording) cleanupRecording();
        }, 6000);
      } catch (err) {
        resEl.innerHTML = '🔒 Chưa cấp quyền Micro cho trình duyệt. Ba mẹ chọn "Cho phép Micro" hoặc dùng nút <strong>"🌟 Con đã đọc to rõ ràng!"</strong> bên dưới nhé!';
      }
    };

    playBtn.onclick = () => {
      if (!recordedUrl) return;
      stopSpeaking();
      const audio = new Audio(recordedUrl);
      audio.play().catch(() => {});
    };

    // 2. Cô nghe chấm phát âm (SpeechRecognition)
    stage.querySelector('#btn-mic-grade').onclick = () => {
      cleanupRecording();
      stopSpeaking();
      if (!SpeechRec) {
        resEl.innerHTML = '💛 Trình duyệt trên máy này chưa bật chế độ máy tự chấm giọng nói — bé cứ đọc to cùng ba mẹ rồi bấm <strong>"🌟 Con đã đọc to rõ ràng!"</strong> để nhận sao nhé!';
        return;
      }
      try {
        const rec = new SpeechRec();
        rec.lang = 'en-US';
        rec.interimResults = false;
        resEl.innerHTML = '🤖 <strong>Cô đang lắng nghe bé đọc...</strong> Hãy nói thật rõ nhé!';
        rec.onresult = e => {
          const spoken = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || '';
          const norm = s => s.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').trim().split(/\s+/).filter(Boolean);
          const targetWords = norm(item.en);
          const spokenSet = new Set(norm(spoken));
          let matched = 0;
          const diffHtml = targetWords.map(w => {
            const ok = spokenSet.has(w) || spokenSet.has(w.replace(/'/g, ''));
            if (ok) matched++;
            return `<span style="display:inline-block; padding:3px 8px; margin:2px; border-radius:8px; font-weight:800; background:${ok ? '#DCFCE7' : '#FEF3C7'}; color:${ok ? '#15803D' : '#B45309'};">${w}</span>`;
          }).join(' ');
          const pct = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 100;
          const reward = pct >= 75 ? 2 : 1;
          sound.playCorrect();
          addStars(reward);
          resEl.innerHTML = `
            <div style="margin-bottom:6px;">
              <strong>${pct >= 75 ? '🌟 Phát âm siêu chuẩn!' : '💛 Cố gắng rất tốt, thử thêm 1 lần nữa nào!'}</strong>
              Độ khớp: <strong style="color:${pct >= 75 ? '#15803D' : '#D97706'}; font-size:1.08rem;">${pct}%</strong> (+${reward} ⭐ &amp; Xu thưởng)
            </div>
            <div style="font-size:0.86rem; color:#475569; margin-bottom:6px;">Cô nghe bé đọc: <em>"${spoken}"</em></div>
            <div>${diffHtml}</div>
          `;
        };
        rec.onerror = () => {
          resEl.innerHTML = '💛 Chưa nghe rõ giọng bé — bé đứng gần micro hơn hoặc bấm <strong>"🌟 Con đã đọc to rõ ràng!"</strong> sau khi đọc cùng ba mẹ nhé!';
        };
        rec.start();
      } catch (e) {
        resEl.innerHTML = '💛 Bé cứ đọc to câu trên 2 lần cùng ba mẹ rồi bấm nút nhận sao nhé!';
      }
    };

    // 3. Nút tự đánh giá nhẹ nhàng cho Ba Mẹ & Bé
    stage.querySelector('#btn-mic-self-ok').onclick = () => {
      sound.playCorrect();
      addStars(1);
      resEl.innerHTML = '🎉 <strong>Tuyệt vời quá!</strong> Bé đã tự tin đọc to rõ ràng (+1 ⭐ &amp; thưởng Xu nuôi thú)!';
    };
  }

  draw();
}
