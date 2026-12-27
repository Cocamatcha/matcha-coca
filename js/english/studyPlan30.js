// Lộ trình 30 ngày × 10–15 phút cho Bé & Ba Mẹ đồng hành tại nhà
// Tự động phân bổ theo các Chủ đề/Unit của cấp độ đang chọn, kèm nút nhảy thẳng vào bài học & thưởng sao/xu

import { loadTrackProgress } from './enStorage.js';
import { sound } from '../audio.js';

function build30Days(units, trackMeta) {
  const isPreschool = ['preschool', 'pre_primary'].includes(trackMeta.id);
  const safeUnits = units && units.length ? units : [{ label: 'Chủ đề 1', title_vi: 'Từ vựng cơ bản', title_en: 'Basics' }];
  const days = [];

  for (let d = 1; d <= 30; d++) {
    if (d <= 16) {
      const uIdx = Math.floor((d - 1) / 2) % safeUnits.length;
      const u = safeUnits[uIdx];
      const isLearnDay = d % 2 === 1;
      days.push({
        day: d,
        phase: 'Giai đoạn 1 • Làm quen & Ghi nhớ',
        duration: isPreschool ? '10 phút' : '15 phút',
        unitIdx: uIdx,
        title: isLearnDay ? `Học từ mới: ${u.title_vi}` : `Chơi & Luyện nói: ${u.title_vi}`,
        targetTab: isLearnDay ? 'units' : 'shadowing',
        secondaryTab: isLearnDay ? 'phonics' : 'games',
        tasks: isLearnDay
          ? [
              `Mở ${u.label} (${u.title_en}), bấm 🐢 Nghe chậm 0.75x từng từ`,
              'Vào Phòng Phonics nghe 2 âm chữ cái mới (hoặc ghép 2 từ CVC)',
              'Đánh dấu ❤️ những từ bé cần ôn lại'
            ]
          : [
              `Vào Mic Studio thu âm giọng bé đọc từ/câu của ${u.label}`,
              'Chơi 1 trò chơi Nghe & Chọn tranh hoặc Lật thẻ song ngữ',
              'Ba mẹ khen bé và cho bé ăn năng lượng nuôi Thú cưng!'
            ]
      });
    } else if (d <= 24) {
      const sIdx = (d - 17) % Math.max(1, safeUnits.length);
      const u = safeUnits[sIdx];
      days.push({
        day: d,
        phase: 'Giai đoạn 2 • Đọc truyện & Phản xạ',
        duration: isPreschool ? '10 phút' : '15 phút',
        unitIdx: sIdx,
        title: `Story time #${sIdx + 1}: ${u.title_vi}`,
        targetTab: 'stories',
        secondaryTab: 'games',
        tasks: [
          `Mở Story ${sIdx + 1}: Ba mẹ đọc vai Matcha, bé đọc vai Coca`,
          'Trả lời 2 câu Mini Quiz vui cuối truyện',
          'Chơi thêm 1 trò chơi phản xạ tốc độ'
        ]
      });
    } else {
      const isFinal = d === 30;
      days.push({
        day: d,
        phase: 'Giai đoạn 3 • Ôn từ khó & Về đích',
        duration: '15 phút',
        unitIdx: (d - 25) % safeUnits.length,
        title: isFinal ? '🏆 Về đích 30 ngày — Thử thách tổng hợp' : `Ôn thẻ chưa thuộc & Ghép vần ngày ${d}`,
        targetTab: isFinal ? 'exam' : 'practice',
        secondaryTab: 'phonics',
        tasks: isFinal
          ? [
              'Làm bài thử thách 20 câu tổng hợp vui vẻ cùng Ba Mẹ',
              'Mở Mic Studio thu âm 3 câu bé thích nhất làm kỷ niệm',
              'Vào Cửa hàng Sticker đổi quà bằng Xu đã tích lũy!'
            ]
          : [
              'Mở Flashcards và bật lọc "🎯 Chỉ học thẻ chưa thuộc"',
              'Chơi Thử thách Nghe & Ghép âm trong Phòng Phonics',
              'Dùng 2 câu tiếng Anh giao tiếp cùng con trong bữa ăn / giờ chơi'
            ]
      });
    }
  }
  return days;
}

export function renderStudyPlan30Tab(stage, trackMeta, { units, addStars, onJumpTab }) {
  const days = build30Days(units, trackMeta);
  const progInit = loadTrackProgress(trackMeta.storage_key, trackMeta.id);
  // Tự mở ngày chưa hoàn thành đầu tiên
  let selectedDay = 1;
  for (let d = 1; d <= 30; d++) {
    if (!progInit.completedPlanDays.includes(d)) {
      selectedDay = d;
      break;
    }
  }

  function draw() {
    const prog = loadTrackProgress(trackMeta.storage_key, trackMeta.id);
    const doneSet = new Set(prog.completedPlanDays || []);
    const item = days[selectedDay - 1] || days[0];
    const isDone = doneSet.has(item.day);
    const pct = Math.round((doneSet.size / 30) * 100);

    stage.innerHTML = `
      <div class="ph-header-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <span class="en-full-badge">🗓️ LỘ TRÌNH 30 NGÀY • CHỈ 10–15 PHÚT MỖI NGÀY</span>
            <h3 style="margin:6px 0 4px; font-weight:900;">Kế hoạch học đều đặn cùng Ba Mẹ (${trackMeta.level})</h3>
            <p style="margin:0; font-size:0.88rem; color:#475569; font-weight:700;">
              Đã hoàn thành <strong>${doneSet.size}/30 ngày</strong> (${pct}%) • Mỗi ngày xong thưởng ngay <strong>+3 ⭐ &amp; Xu đổi Sticker</strong>!
            </p>
          </div>
          <div style="min-width:140px; flex:0 1 200px;">
            <div class="progress-wrap" style="height:12px;"><div class="progress-bar" style="width:${pct}%"></div></div>
          </div>
        </div>
      </div>

      <div class="plan30-detail-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
          <span class="ph-tag-orange">Ngày ${item.day}/30 • ${item.phase}</span>
          <span class="ph-tag-blue">⏱️ ${item.duration}</span>
        </div>
        <h3 style="margin:4px 0 10px; font-weight:900; color:#0F172A;">${item.title}</h3>
        <ul class="plan30-tasks">
          ${item.tasks.map(t => `<li>✅ ${t}</li>`).join('')}
        </ul>
        <div class="ph-az-actions" style="margin-top:12px;">
          <button class="btn-primary en-touch-btn" id="p30-go-main">🚀 Vào học ngay nhiệm vụ hôm nay</button>
          <button class="btn-secondary en-touch-btn" id="p30-go-sec">🎮 Chơi / Luyện thêm</button>
          <button class="btn-secondary en-touch-btn" id="p30-complete" style="${isDone ? 'background:#DCFCE7; color:#15803D; border-color:#86EFAC;' : ''}">
            ${isDone ? '🏆 Đã hoàn thành Ngày ' + item.day : '⭐ Đánh dấu xong Ngày ' + item.day + ' (+3 ⭐)'}
          </button>
        </div>
      </div>

      <div style="font-size:0.86rem; font-weight:800; color:#475569; margin:14px 0 8px;">
        Bản đồ 30 ngày (Chạm vào bất kỳ ngày nào để xem nhiệm vụ):
      </div>
      <div class="plan30-grid">
        ${days.map(d => {
          const done = doneSet.has(d.day);
          return `
            <button class="plan30-cell ${d.day === selectedDay ? 'active' : ''} ${done ? 'done' : ''}" data-day="${d.day}">
              <span class="p30-num">Ngày ${d.day}</span>
              <span class="p30-ico">${done ? '⭐' : (d.day <= 16 ? '📘' : d.day <= 24 ? '📖' : '🏆')}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    stage.querySelectorAll('.plan30-cell').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        selectedDay = Number(btn.dataset.day);
        draw();
      };
    });

    stage.querySelector('#p30-go-main').onclick = () => {
      sound.playClick();
      if (onJumpTab) onJumpTab(item.targetTab, item.unitIdx);
    };
    stage.querySelector('#p30-go-sec').onclick = () => {
      sound.playClick();
      if (onJumpTab) onJumpTab(item.secondaryTab, item.unitIdx);
    };
    stage.querySelector('#p30-complete').onclick = () => {
      if (isDone) return;
      sound.playVictory();
      addStars(3, { planDay: item.day });
      draw();
    };
  }

  draw();
}
