// Module độc lập: Lộ trình Tiếng Anh liên cấp (Mầm non -> Tiền tiểu học -> Lớp 1 -> Lớp 2 -> Lớp 3)
// Đọc từ data/english/tracks_config.json và cô lập hoàn toàn dữ liệu & tiến độ với các khóa cũ.
import { loadTrackProgress } from './enStorage.js';
import { renderStarterTrack } from './starterMode.js';
import { renderGrade3Track } from './grade3Mode.js';
import { renderParentHomeEnglish } from './parentHomeEnglish.js';
import { sound } from '../audio.js';
import { setScratchpadVisible } from '../scratchpad.js';

let cachedConfig = null;
const cachedTrackData = new Map();

async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Không tải được ${url} (HTTP ${res.status})`);
  return res.json();
}

async function getConfig() {
  if (!cachedConfig) {
    cachedConfig = await fetchJson('./data/english/tracks_config.json');
  }
  return cachedConfig;
}

async function getTrackData(trackMeta) {
  if (!cachedTrackData.has(trackMeta.id)) {
    const data = await fetchJson(trackMeta.data_file);
    cachedTrackData.set(trackMeta.id, data);
  }
  return cachedTrackData.get(trackMeta.id);
}

export async function renderEnglishHub(container, { onBack, initialTrackId = 'preschool' } = {}) {
  setScratchpadVisible(false);
  container.innerHTML = `<div class="en-loading">⏳ Đang tải Lộ trình Tiếng Anh liên cấp...</div>`;

  let config;
  try {
    config = await getConfig();
  } catch (err) {
    container.innerHTML = `
      <div class="en-stage-card">
        <button class="btn-icon-back" id="en-err-back">← Về trang chủ</button>
        <p style="margin-top:14px; color:#C62828; font-weight:800;">Không tải được tracks_config.json: ${err.message}</p>
      </div>
    `;
    container.querySelector('#en-err-back').onclick = onBack;
    return;
  }

  const tracks = config.tracks || [];
  let activeTrackId = tracks.some(t => t.id === initialTrackId) ? initialTrackId : (tracks[0]?.id || 'preschool');

  async function render() {
    const currentTrack = tracks.find(t => t.id === activeTrackId) || tracks[0];

    container.innerHTML = `
      <div class="en-hub-root">
        <div class="view-header">
          <button class="btn-icon-back" id="en-home-back">← Về Matcha - Coca</button>
          <span class="en-iso-pill" title="Mỗi cấp lưu vào storage_key riêng biệt">🔒 Tiến độ cô lập theo từng cấp</span>
        </div>

        <section class="en-hub-banner" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div class="en-hub-kicker">🇬🇧 ${config.hub_name} • Cô giáo: ${config.homeroom_teacher || 'Mẹ Nấm'}</div>
            <h1 class="en-hub-title">Chọn cấp độ Tiếng Anh của bé</h1>
          </div>
          <button class="btn-primary en-touch-btn" id="btn-open-parent-home-en" style="background:linear-gradient(135deg,#F59E0B,#EA580C);">
            🏡 60 câu Ba Mẹ nói cùng con
          </button>
        </section>

        <nav class="en-track-nav" aria-label="Điều hướng 7 cấp Tiếng Anh">
          ${tracks.map(t => {
            const prog = loadTrackProgress(t.storage_key, t.id);
            const isFull = t.status === 'full_dataset_ready';
            const clayMap = {
              preschool: 'clay-main clay-pos-0-0',
              pre_primary: 'clay-main clay-pos-1-0',
              grade_1: 'clay-extra clay-pos-2-1',
              grade_2: 'clay-tabs clay-pos-2-0',
              grade_3: 'clay-main clay-pos-2-0',
              grade_4: 'clay-extra clay-pos-1-1',
              grade_5: 'clay-tabs clay-pos-1-0'
            };
            const clayCls = clayMap[t.id] || 'clay-main clay-pos-0-1';
            return `
              <button class="en-track-btn ${t.id === activeTrackId ? 'active' : ''} ${isFull ? 'full' : ''}" data-track="${t.id}">
                <div class="en-tb-top">
                  <span class="clay-icon clay-sm ${clayCls}" aria-hidden="true"></span>
                  <span class="en-tb-star">⭐ ${prog.stars}</span>
                </div>
                <strong class="en-tb-level">${t.level}</strong>
                <span class="en-tb-age">${t.age_range}</span>
                <span class="en-tb-tag">Phonics • Mic • 30 ngày</span>
              </button>
            `;
          }).join('')}
        </nav>

        <div id="en-track-body" class="en-track-body">
          <div class="en-loading">⏳ Đang nạp dữ liệu ${currentTrack.level}...</div>
        </div>
      </div>
    `;

    container.querySelector('#en-home-back').onclick = () => {
      sound.playClick();
      if (onBack) onBack();
    };

    const parentHomeBtn = container.querySelector('#btn-open-parent-home-en');
    if (parentHomeBtn) {
      parentHomeBtn.onclick = () => {
        sound.playClick();
        renderParentHomeEnglish(container, { onBack: () => render() });
      };
    }

    container.querySelectorAll('.en-track-btn').forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.track === activeTrackId) return;
        sound.playClick();
        activeTrackId = btn.dataset.track;
        render();
      };
    });

    const bodyEl = container.querySelector('#en-track-body');
    try {
      const data = await getTrackData(currentTrack);
      // Kiểm tra người dùng chưa kịp chuyển sang cấp khác trong lúc đang tải
      if (activeTrackId !== currentTrack.id) return;

      const updateNavStars = () => {
        const starEl = container.querySelector(`.en-track-btn[data-track="${currentTrack.id}"] .en-tb-star`);
        if (starEl) {
          const updated = loadTrackProgress(currentTrack.storage_key, currentTrack.id);
          starEl.textContent = `⭐ ${updated.stars}`;
        }
      };

      // Áp dụng đầy đủ 6 chế độ (Học từ, 12 Trò chơi, 8 Luyện tập, Kiểm tra 20 câu, Story time, Shadowing) cho TẤT CẢ 5 cấp!
      renderGrade3Track(bodyEl, currentTrack, data, { onProgressUpdate: updateNavStars });
    } catch (err) {
      bodyEl.innerHTML = `<div class="en-stage-card"><p style="color:#C62828; font-weight:800;">Lỗi tải dữ liệu cấp ${currentTrack.level}: ${err.message}</p></div>`;
    }
  }

  await render();
}
