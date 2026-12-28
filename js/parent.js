// Góc Phụ huynh (Parent Gate + Chuyển hồ sơ 2 bé + Báo cáo chi tiết X/40 + Nhật ký câu sai + Sao lưu JSON)
import {
  loadState,
  updateProfile,
  updateSettings,
  addCustomPreschoolLesson,
  deleteCustomPreschoolLesson,
  resetProgress,
  resetLessonMastery,
  getMasteredIds,
  getProfiles,
  getActiveProfileId,
  switchProfile,
  exportBackupJson,
  importBackupJson,
  AVATAR_GALLERY
} from './storage.js';
import { cocaWorkbooks } from './data/cocaWorkbooks.js';
import { sound } from './audio.js';
import { isZoomAllowed, setZoomAllowed } from './zoomControl.js';
import { pullFromCloud, pushToCloudNow } from './cloudSync.js';
import { getAuthAccounts, getAuthSession, isFamilyUsername, isAdminSession, fetchAdminAccountsRegistry, updateAccountPassword, logout } from './auth.js';
import { getFestiveMode, setFestiveMode } from './christmasTheme.js';

let unlocked = false;

export function renderParentView(container, { onBack, onStateChange }) {
  if (!unlocked) {
    renderParentGate(container, () => {
      unlocked = true;
      renderDashboard(container, { onBack, onStateChange });
    }, onBack);
  } else {
    renderDashboard(container, { onBack, onStateChange });
  }
}

function renderParentGate(container, onUnlock, onBack) {
  const a = Math.floor(Math.random() * 5) + 4; // 4..8
  const b = Math.floor(Math.random() * 5) + 4; // 4..8
  const answer = a * b;

  container.innerHTML = `
    <div class="view-header">
      <button class="btn-icon-back" id="gate-back">← Quay lại</button>
    </div>
    <div class="parent-card" style="max-width:460px; margin: 20px auto; text-align:center;">
      <div style="font-size:3rem; margin-bottom:8px;">🔐</div>
      <h2 style="margin-bottom:8px;">Cổng Phụ huynh</h2>
      <p style="color:#6B7280; margin-bottom:20px; font-weight:600;">
        Để đảm bảo bé không tự ý thay đổi cài đặt, vui lòng giải phép tính sau:
      </p>
      <div style="font-size:1.8rem; font-weight:900; margin-bottom:16px; color:#5C6BC0;">
        ${a} × ${b} = ?
      </div>
      <div class="form-group">
        <input type="number" id="gate-input" class="form-input" placeholder="Nhập kết quả..." style="text-align:center; font-size:1.2rem;" />
      </div>
      <p id="gate-error" style="color:#D32F2F; font-weight:700; min-height:22px; margin-bottom:12px;"></p>
      <button class="btn-primary" id="gate-submit">Mở khóa Góc Phụ huynh</button>
    </div>
  `;

  container.querySelector('#gate-back').onclick = () => { sound.playClick(); onBack(); };
  const input = container.querySelector('#gate-input');
  const submit = () => {
    if (Number(input.value) === answer) {
      sound.playCorrect();
      onUnlock();
    } else {
      sound.playWrong();
      container.querySelector('#gate-error').textContent = 'Chưa chính xác, vui lòng thử lại!';
    }
  };
  container.querySelector('#gate-submit').onclick = submit;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
}

function renderDashboard(container, { onBack, onStateChange }) {
  const profiles = getProfiles();
  const activeId = getActiveProfileId();
  const state = loadState();
  const completedEntries = Object.values(state.completedLessons);
  const countByLevel = {
    preschool: completedEntries.filter(x => x.level === 'preschool').length,
    preprimary: completedEntries.filter(x => x.level === 'preprimary').length,
    primary: completedEntries.filter(x => x.level === 'primary').length
  };
  const minutesToday = Math.floor((state.studyLog.secondsToday || 0) / 60);
  const currentAvatarImg = state.profile.avatarImg || (activeId === 'matcha' ? './images/brawl-jessie.png' : './images/brawl-colt.png');

  const totalWbMastered = cocaWorkbooks.reduce((s, wb) => s + getMasteredIds(wb.id).size, 0);
  const totalWbItems = cocaWorkbooks.reduce((s, wb) => s + (wb.totalItems || 40), 0);
  const recentWrongs = (state.questionHistory || []).filter(h => !h.correct).slice(0, 12);

  container.innerHTML = `
    <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:10px;">
      <button class="btn-icon-back" id="parent-back">← Về trang học của bé</button>
      <h2 style="font-weight:900; display:flex; align-items:center; gap:10px;">
        <img src="./images/clay-parents.png" alt="Phụ huynh" class="parents-clay-title" onerror="this.style.display='none'" />
        <span>Bảng điều khiển Phụ huynh</span>
      </h2>
      <button type="button" class="btn-danger" id="btn-parent-logout" style="padding:8px 14px; font-size:0.88rem; font-weight:900;">🚪 Đăng xuất</button>
    </div>

    <div class="parent-card" style="margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h3 style="margin-bottom:4px; display:flex; align-items:center; gap:8px;">
            <img src="./images/clay-parents.png" alt="" class="parents-clay-mini" onerror="this.style.display='none'" />
            <span>Chọn hồ sơ bé đang xem / cài đặt</span>
          </h3>
          <p style="color:#6B7280; font-size:0.9rem; font-weight:600;">Mỗi bé có sao, thú cưng, sticker và lịch sử câu hỏi riêng biệt hoàn toàn.</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          ${profiles.map(p => `
            <button class="char-filter-btn ${p.id === activeId ? 'active' : ''}" data-switch-prof="${p.id}" style="padding:8px 14px;">
              <img src="${p.avatarImg}" alt="${p.name}" class="prof-chip-img" />
              <span>${p.name} (${p.age} tuổi • ⭐ ${p.totalStars})</span>
            </button>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="parent-grid">
      <div class="parent-card">
        <h3 style="margin-bottom:14px;">📊 Báo cáo học tập — ${state.profile.name}</h3>
        <p style="margin-bottom:8px;"><strong>Tổng số sao đạt được:</strong> ⭐ ${state.totalStars}</p>
        <p style="margin-bottom:8px;"><strong>Thời gian học hôm nay:</strong> ⏱️ ${minutesToday} / ${state.settings.dailyLimitMinutes} phút</p>
        <p style="margin-bottom:8px;"><strong>20 Tập Mầm non đã thuộc:</strong> 🧠 <strong>${totalWbMastered} / ${totalWbItems}</strong> câu</p>
        <hr style="border:none; border-top:1px solid #EEE; margin:12px 0;" />
        <p style="margin-bottom:6px; display:flex; align-items:center; gap:8px;"><span class="clay-icon clay-xs clay-main clay-pos-0-0"></span> Mầm non: <strong>${countByLevel.preschool}</strong> bài đã hoàn thành</p>
        <p style="margin-bottom:6px; display:flex; align-items:center; gap:8px;"><span class="clay-icon clay-xs clay-main clay-pos-1-0"></span> Tiền tiểu học: <strong>${countByLevel.preprimary}</strong> bài đã hoàn thành</p>
        <p style="margin-bottom:14px; display:flex; align-items:center; gap:8px;"><span class="clay-icon clay-xs clay-main clay-pos-2-0"></span> Tiểu học: <strong>${countByLevel.primary}</strong> bài đã hoàn thành</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-primary" id="btn-sync-cloud-now">☁️ Đồng bộ Cloud ngay</button>
          <button class="btn-secondary" id="btn-export-json">📥 Sao lưu JSON</button>
          <button class="btn-secondary" id="btn-import-json">📤 Khôi phục JSON</button>
          <button class="btn-secondary" id="btn-copy-sync">📋 Copy mã đồng bộ</button>
          <button class="btn-secondary" id="btn-paste-sync">🔗 Dán mã đồng bộ</button>
          <input type="file" id="input-import-json" accept="application/json" style="display:none;" />
          <button class="btn-danger" id="btn-reset-progress">Đặt lại tiến độ bé này</button>
        </div>
      </div>

      <div class="parent-card">
        <h3 style="margin-bottom:14px;">⚙️ Hồ sơ ${state.profile.name} &amp; An toàn</h3>
        <div class="form-group">
          <label>Tên hiển thị của bé</label>
          <input type="text" id="child-name" class="form-input" value="${state.profile.name}" />
        </div>
        <div class="form-group">
          <label>Độ tuổi của bé</label>
          <input type="number" id="child-age" class="form-input" min="2" max="12" value="${state.profile.age || 4}" />
        </div>
        <div class="form-group">
          <label>Nhân vật đại diện</label>
          <div class="avatar-img-picker" id="avatar-picker">
            ${AVATAR_GALLERY.map(av => `
              <button type="button" class="avatar-img-opt ${av.img === currentAvatarImg ? 'active' : ''}" data-av-img="${av.img}" title="${av.name}">
                <img src="${av.img}" alt="${av.name}" />
              </button>
            `).join('')}
          </div>
        </div>
        <div class="form-group" style="display:flex; align-items:center; gap:8px;">
          <input type="checkbox" id="eye-break-enabled" ${state.settings.eyeBreakEnabled ? 'checked' : ''} />
          <label for="eye-break-enabled" style="margin:0; cursor:pointer;">👀 Bật thông báo nhắc bé nghỉ mắt khi hết giờ quy định</label>
        </div>
        <div class="form-group">
          <label>Thời gian học tối đa trước khi nhắc nghỉ mắt (phút / ngày)</label>
          <input type="number" id="daily-limit" class="form-input" min="5" max="240" step="5" value="${state.settings.dailyLimitMinutes || 30}" />
        </div>
        <div class="form-group" style="display:flex; align-items:center; gap:8px;">
          <input type="checkbox" id="auto-read" ${state.settings.autoRead ? 'checked' : ''} />
          <label for="auto-read" style="margin:0; cursor:pointer;">Tự động đọc to câu hỏi (đọc trực tiếp tên ${state.profile.name.replace(/^Bé\s+/i, '')})</label>
        </div>
        <div class="form-group">
          <label>📱 Chế độ thu phóng màn hình cảm ứng (iPad / Điện thoại)</label>
          <div class="zoom-mode-picker" id="parent-zoom-picker">
            <button type="button" class="zoom-mode-btn ${!isZoomAllowed() ? 'active' : ''}" data-zoom="locked">🔒 Cố định (Khóa zoom tay)</button>
            <button type="button" class="zoom-mode-btn ${isZoomAllowed() ? 'active' : ''}" data-zoom="free">🔍 Mở zoom tay tự do</button>
          </div>
          <small style="color:#64748B; font-weight:700; display:block; margin-top:4px;">Khuyên dùng <strong>Cố định</strong> khi bé nhỏ chạm màn hình để tránh phóng to nhầm.</small>
        </div>
        <div class="form-group">
          <label>🎉 Giao diện Lễ hội (Đổi chủ đề cho cả web)</label>
          <div class="zoom-mode-picker" id="parent-festive-picker">
            <button type="button" class="zoom-mode-btn ${getFestiveMode() === 'normal' ? 'active' : ''}" data-festive="normal">🌸 Thường</button>
            <button type="button" class="zoom-mode-btn ${getFestiveMode() === 'xmas' ? 'active' : ''}" data-festive="xmas">❄️ Noel</button>
            <button type="button" class="zoom-mode-btn ${getFestiveMode() === 'tet' ? 'active' : ''}" data-festive="tet">🧧 Tết</button>
          </div>
        </div>
        <button class="btn-primary" id="btn-save-settings">Lưu cài đặt</button>
        <span id="save-toast" style="margin-left:10px; color:#2E7D32; font-weight:800;"></span>
      </div>
    </div>

    <div class="parent-grid" style="margin-top:16px;">
      <div class="parent-card">
        <h3 style="margin-bottom:10px;">📚 Tiến độ chi tiết 20 Tập Mầm non (${totalWbMastered}/${totalWbItems})</h3>
        <div style="max-height:280px; overflow-y:auto; display:flex; flex-direction:column; gap:8px; padding-right:4px;">
          ${cocaWorkbooks.map(wb => {
            const m = getMasteredIds(wb.id).size;
            const t = wb.totalItems || 40;
            const pct = Math.min(100, Math.round((m / t) * 100));
            return `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; background:#F8FAFC; border-radius:12px;">
                <div style="flex:1; min-width:0;">
                  <div style="font-weight:800; font-size:0.88rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${wb.title}</div>
                  <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
                    <div style="flex:1; height:6px; background:#E2E8F0; border-radius:99px; overflow:hidden;">
                      <div style="width:${pct}%; height:100%; background:#10B981;"></div>
                    </div>
                    <span style="font-size:0.78rem; font-weight:800; color:#047857;">${m}/${t}</span>
                  </div>
                </div>
                ${m > 0 ? `<button class="btn-secondary btn-reset-wb" data-wb="${wb.id}" style="padding:4px 10px; font-size:0.76rem;">Làm lại</button>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="parent-card">
        <h3 style="margin-bottom:10px;">📝 Nhật ký câu bé làm sai gần đây (${recentWrongs.length})</h3>
        <p style="color:#6B7280; font-size:0.86rem; margin-bottom:10px; font-weight:600;">
          Các câu bé chọn sai sẽ không bị loại đi để lần sau bé được ôn lại cho đến khi làm đúng.
        </p>
        ${recentWrongs.length === 0
          ? '<p style="color:#10B981; font-weight:700;">🌟 Tuyệt vời! Chưa ghi nhận câu làm sai nào gần đây.</p>'
          : `<div style="max-height:240px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;">
              ${recentWrongs.map(w => `
                <div style="padding:8px 10px; background:#FEF2F2; border-radius:10px; font-size:0.85rem; display:flex; justify-content:space-between; gap:8px;">
                  <span><strong>${w.lessonId}</strong> • Mã câu <code>${w.qid}</code></span>
                  <span style="color:#9CA3AF;">${new Date(w.date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              `).join('')}
            </div>`
        }
      </div>
    </div>

    ${isAdminSession() ? `
    <div class="parent-card" style="margin-top:16px; border:2px solid #FDBA74; background:linear-gradient(135deg,#FFFBEB,#FFFFFF);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
        <div>
          <h3 style="margin:0 0 4px; color:#9A3412;">🛡️ Bảng Theo Dõi Tài Khoản Đăng Nhập (Chỉ Admin)</h3>
          <p style="margin:0; font-size:0.86rem; color:#78350F; font-weight:700;">
            Tài khoản Admin mặc định quản lý <strong>Bé Coca &amp; Bé Matcha</strong> và theo dõi toàn bộ tài khoản bạn bè đã đăng ký / đăng nhập trên hệ thống.
          </p>
        </div>
        <button class="btn-primary" id="btn-refresh-admin-list" style="padding:8px 14px; font-size:0.86rem;">🔄 Làm mới danh sách</button>
      </div>
      <div id="admin-accounts-box" style="font-size:0.88rem; color:#475569; font-weight:700;">⏳ Đang tải danh sách tài khoản từ Cloud...</div>
    </div>
    ` : ''}

    <div class="parent-card" style="margin-top:16px;">
      <h3 style="margin-bottom:8px;">🔐 Đổi mật khẩu đăng nhập</h3>
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:flex-end;">
        <div class="form-group" style="margin:0; min-width:170px;">
          <label>Tài khoản</label>
          <select id="pwd-account" class="form-select">
            ${(() => {
              const cur = getAuthSession();
              const isFam = !cur || isFamilyUsername(cur.username);
              const list = getAuthAccounts().filter(a => isFam ? isFamilyUsername(a.username) : a.username.toLowerCase() === String(cur.username).toLowerCase());
              return list.map(a => `<option value="${a.username}">${a.username} — ${a.displayName}</option>`).join('');
            })()}
          </select>
        </div>
        <div class="form-group" style="margin:0; flex:1; min-width:170px;">
          <label>Mật khẩu mới (ít nhất 3 ký tự)</label>
          <input type="text" id="pwd-new-val" class="form-input" placeholder="Nhập mật khẩu mới..." />
        </div>
        <button class="btn-primary" id="btn-change-pwd">Đổi mật khẩu</button>
        <span id="pwd-toast" style="color:#2E7D32; font-weight:800;"></span>
      </div>
    </div>

    <div class="parent-card" style="margin-top:16px;">
      <h3 style="margin-bottom:6px;">🧠 Thêm bài học từ tài liệu Phát triển tư duy Mầm non của bạn</h3>
      <p style="color:#6B7280; font-size:0.92rem; margin-bottom:16px; font-weight:600;">
        Bài học thêm tại đây sẽ xuất hiện ngay trong mục <strong>"Phát triển tư duy"</strong> ở cấp độ Mầm non (có giọng đọc tự động).
      </p>

      <div class="parent-grid">
        <div>
          <div class="form-group">
            <label>Tên bài học</label>
            <input type="text" id="custom-title" class="form-input" placeholder="VD: Bé tìm bóng con vật" />
          </div>
          <div class="form-group">
            <label>Câu hỏi (hiển thị và đọc cho bé nghe)</label>
            <input type="text" id="custom-prompt" class="form-input" placeholder="VD: Quả nào có màu đỏ?" />
          </div>
          <div class="form-group">
            <label>Lời khen khi bé chọn đúng</label>
            <input type="text" id="custom-feedback" class="form-input" placeholder="VD: Giỏi lắm! Quả dâu tây có màu đỏ!" />
          </div>
        </div>

        <div>
          <div class="form-group">
            <label>Lựa chọn A (Emoji + Nhãn)</label>
            <div style="display:flex; gap:8px;">
              <input type="text" id="opt-a-vis" class="form-input" style="width:76px; text-align:center;" value="🍓" />
              <input type="text" id="opt-a-lbl" class="form-input" placeholder="Dâu tây" />
            </div>
          </div>
          <div class="form-group">
            <label>Lựa chọn B (Emoji + Nhãn)</label>
            <div style="display:flex; gap:8px;">
              <input type="text" id="opt-b-vis" class="form-input" style="width:76px; text-align:center;" value="🍌" />
              <input type="text" id="opt-b-lbl" class="form-input" placeholder="Quả chuối" />
            </div>
          </div>
          <div class="form-group">
            <label>Đáp án đúng</label>
            <select id="custom-answer" class="form-select">
              <option value="a">Lựa chọn A</option>
              <option value="b">Lựa chọn B</option>
            </select>
          </div>
        </div>
      </div>

      <button class="btn-primary" id="btn-add-custom">+ Thêm bài học vào Mầm non</button>
      <span id="custom-toast" style="margin-left:10px; color:#2E7D32; font-weight:800;"></span>

      <div style="margin-top:20px;">
        <h4 style="margin-bottom:8px;">Danh sách bài học tự thêm (${state.customPreschoolLessons.length}):</h4>
        ${state.customPreschoolLessons.length === 0
          ? '<p style="color:#9CA3AF; font-size:0.9rem;">Chưa có bài học tự thêm nào.</p>'
          : state.customPreschoolLessons.map(l => `
              <div class="custom-lesson-row">
                <div><strong>${l.icon} ${l.title}</strong> — <span style="color:#6B7280;">${l.questions[0]?.prompt || ''}</span></div>
                <button class="btn-danger btn-del-custom" data-id="${l.id}">Xóa</button>
              </div>
            `).join('')
        }
      </div>
    </div>
  `;

  let selectedAvatarImg = currentAvatarImg;

  container.querySelector('#parent-back').onclick = () => { sound.playClick(); onBack(); };

  if (isAdminSession()) {
    const adminBox = container.querySelector('#admin-accounts-box');
    const loadAdminList = async () => {
      if (!adminBox) return;
      adminBox.innerHTML = '⏳ Đang tải danh sách tài khoản từ Cloud...';
      const res = await fetchAdminAccountsRegistry();
      if (!res || !res.ok) {
        adminBox.innerHTML = `<p style="color:#B45309; margin:0;">⚠️ ${(res && res.error) || 'Không tải được danh sách.'}</p>`;
        return;
      }
      const rows = res.accounts || [];
      if (!rows.length) {
        adminBox.innerHTML = `<p style="margin:0; color:#64748B;">Chưa có lượt đăng nhập Cloud nào được ghi nhận (hệ thống sẽ tự ghi nhận ngay khi các tài khoản đăng nhập sau khi deploy).</p>`;
        return;
      }
      const fmtTime = iso => {
        if (!iso) return '—';
        try {
          const d = new Date(iso);
          return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
        } catch (e) { return '—'; }
      };
      const customCount = rows.filter(r => r.isCustom).length;
      adminBox.innerHTML = `
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
          <span class="ph-tag-blue">👥 Tổng tài khoản: <strong>${rows.length}</strong></span>
          <span class="ph-tag-orange">👶 Tài khoản bạn bè mới: <strong>${customCount}</strong></span>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:0.84rem; min-width:560px;">
            <thead>
              <tr style="background:#FFF7ED; color:#9A3412; text-align:left;">
                <th style="padding:8px; border-bottom:2px solid #FED7AA;">Tài khoản</th>
                <th style="padding:8px; border-bottom:2px solid #FED7AA;">Loại</th>
                <th style="padding:8px; border-bottom:2px solid #FED7AA;">Tiến độ</th>
                <th style="padding:8px; border-bottom:2px solid #FED7AA;">Thiết bị</th>
                <th style="padding:8px; border-bottom:2px solid #FED7AA;">Đăng nhập gần nhất</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr style="border-bottom:1px solid #F1F5F9;">
                  <td style="padding:8px; display:flex; align-items:center; gap:8px;">
                    <img src="${r.avatarImg || './images/avatars/dino-mint.png'}" alt="" style="width:28px; height:28px; border-radius:8px; object-fit:contain; background:#F8FAFC;" />
                    <div>
                      <div style="font-weight:900; color:#0F172A;">${r.displayName || r.username}</div>
                      <div style="font-size:0.76rem; color:#64748B;">@${r.username} • ${r.loginCount || 1} lượt</div>
                    </div>
                  </td>
                  <td style="padding:8px;">
                    ${r.isCustom
                      ? '<span style="background:#EFF6FF; color:#1D4ED8; padding:2px 8px; border-radius:999px; font-weight:800; font-size:0.75rem;">👶 Bé mới</span>'
                      : '<span style="background:#FEF3C7; color:#B45309; padding:2px 8px; border-radius:999px; font-weight:800; font-size:0.75rem;">🏠 Gia đình</span>'}
                  </td>
                  <td style="padding:8px; font-weight:800;">⭐ ${r.totalStars || 0} • 🪙 ${r.coins || 0} • 🎁 ${r.unlockedStickersCount || 0}</td>
                  <td style="padding:8px; color:#475569;">${r.device || '—'}</td>
                  <td style="padding:8px; color:#0F766E; font-weight:800;">${fmtTime(r.lastLoginAt || r.lastSyncAt)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    };
    const refreshBtn = container.querySelector('#btn-refresh-admin-list');
    if (refreshBtn) refreshBtn.onclick = () => { sound.playClick(); loadAdminList(); };
    loadAdminList();
  }

  container.querySelectorAll('[data-switch-prof]').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      switchProfile(btn.dataset.switchProf);
      onStateChange();
      renderDashboard(container, { onBack, onStateChange });
    };
  });

  container.querySelectorAll('.btn-reset-wb').forEach(btn => {
    btn.onclick = () => {
      if (confirm('Xóa tiến độ câu đã thuộc của tập này để bé làm lại từ đầu?')) {
        resetLessonMastery(btn.dataset.wb);
        sound.playClick();
        renderDashboard(container, { onBack, onStateChange });
      }
    };
  });

  const syncNowBtn = container.querySelector('#btn-sync-cloud-now');
  if (syncNowBtn) {
    syncNowBtn.onclick = async () => {
      syncNowBtn.disabled = true;
      syncNowBtn.textContent = '⏳ Đang đồng bộ Cloud...';
      const ok = await pullFromCloud({ force: true });
      if (ok) await pushToCloudNow();
      syncNowBtn.disabled = false;
      syncNowBtn.textContent = ok ? '✅ Đã đồng bộ Cloud!' : '⚠️ Chưa kết nối được Cloud';
      if (ok) {
        sound.playCorrect();
        onStateChange();
      }
      setTimeout(() => { syncNowBtn.textContent = '☁️ Đồng bộ Cloud ngay'; }, 2500);
    };
  }

  container.querySelector('#btn-export-json').onclick = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `matcha-coca-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    sound.playCorrect();
  };

  const fileInput = container.querySelector('#input-import-json');
  container.querySelector('#btn-import-json').onclick = () => fileInput.click();
  fileInput.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importBackupJson(reader.result);
        sound.playCorrect();
        onStateChange();
        alert('Khôi phục dữ liệu thành công cho cả 2 bé!');
        renderDashboard(container, { onBack, onStateChange });
      } catch (err) {
        alert('Lỗi khôi phục file: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  container.querySelector('#btn-copy-sync').onclick = async () => {
    try {
      const json = exportBackupJson();
      const b64 = btoa(unescape(encodeURIComponent(json)));
      const code = `MC-SYNC:${b64}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
        sound.playCorrect();
        alert('Đã copy Mã đồng bộ của cả 2 bé! Ba mẹ chỉ cần gửi qua Zalo rồi bấm "Dán mã đồng bộ" ở máy khác nhé.');
      } else {
        window.prompt('Copy toàn bộ mã đồng bộ bên dưới:', code);
      }
    } catch (err) {
      alert('Không tạo được mã đồng bộ: ' + err.message);
    }
  };

  container.querySelector('#btn-paste-sync').onclick = () => {
    const raw = window.prompt('Dán Mã đồng bộ (bắt đầu bằng MC-SYNC:...) từ máy kia vào đây:');
    if (!raw || !raw.trim()) return;
    try {
      const clean = raw.trim().replace(/^MC-SYNC:/, '');
      const json = decodeURIComponent(escape(atob(clean)));
      importBackupJson(json);
      sound.playCorrect();
      onStateChange();
      alert('Đồng bộ tiến độ thành công cho cả 2 bé Coca & Matcha!');
      renderDashboard(container, { onBack, onStateChange });
    } catch (err) {
      alert('Mã đồng bộ không hợp lệ, ba mẹ hãy copy lại đầy đủ nhé.');
    }
  };

  container.querySelectorAll('#parent-zoom-picker .zoom-mode-btn').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      const allow = btn.dataset.zoom === 'free';
      setZoomAllowed(allow);
      container.querySelectorAll('#parent-zoom-picker .zoom-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
  });

  container.querySelectorAll('#parent-festive-picker .zoom-mode-btn').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      setFestiveMode(btn.dataset.festive);
      container.querySelectorAll('#parent-festive-picker .zoom-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
  });

  const parentLogoutBtn = container.querySelector('#btn-parent-logout');
  if (parentLogoutBtn) {
    parentLogoutBtn.onclick = () => {
      if (confirm('Bạn có chắc muốn đăng xuất khỏi tài khoản hiện tại không?')) {
        sound.playClick();
        unlocked = false;
        logout();
        window.location.reload();
      }
    };
  }

  container.querySelectorAll('.avatar-img-opt').forEach(btn => {
    btn.onclick = () => {
      sound.playClick();
      selectedAvatarImg = btn.dataset.avImg;
      container.querySelectorAll('.avatar-img-opt').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
  });

  container.querySelector('#btn-change-pwd').onclick = async () => {
    const acc = container.querySelector('#pwd-account').value;
    const newPwd = container.querySelector('#pwd-new-val').value;
    try {
      updateAccountPassword(acc, newPwd);
      await pushToCloudNow();
      sound.playCorrect();
      container.querySelector('#pwd-new-val').value = '';
      const t = container.querySelector('#pwd-toast');
      t.textContent = `✓ Đã đổi mật khẩu & đồng bộ Cloud cho "${acc}"!`;
      setTimeout(() => (t.textContent = ''), 3000);
    } catch (err) {
      alert(err.message);
    }
  };

  container.querySelector('#btn-save-settings').onclick = async () => {
    const name = container.querySelector('#child-name').value;
    const age = Number(container.querySelector('#child-age').value) || state.profile.age;
    const dailyLimitMinutes = Math.max(5, Math.min(240, Number(container.querySelector('#daily-limit').value) || 30));
    const eyeBreakEnabled = container.querySelector('#eye-break-enabled').checked;
    const autoRead = container.querySelector('#auto-read').checked;
    updateProfile(name, state.profile.avatar, undefined, age, selectedAvatarImg);
    updateSettings({ dailyLimitMinutes, eyeBreakEnabled, autoRead });
    sound.playCorrect();
    onStateChange();
    const toast = container.querySelector('#save-toast');
    toast.textContent = '⏳ Đang lưu & đồng bộ Cloud...';
    await pushToCloudNow();
    toast.textContent = '✓ Đã lưu & đồng bộ Cloud!';
    setTimeout(() => (toast.textContent = ''), 2500);
  };

  container.querySelector('#btn-reset-progress').onclick = () => {
    if (confirm(`Bạn có chắc muốn đặt lại toàn bộ sao và tiến độ học của ${state.profile.name} không?`)) {
      resetProgress();
      onStateChange();
      renderDashboard(container, { onBack, onStateChange });
    }
  };

  container.querySelector('#btn-add-custom').onclick = () => {
    const title = container.querySelector('#custom-title').value.trim();
    const prompt = container.querySelector('#custom-prompt').value.trim();
    const feedback = container.querySelector('#custom-feedback').value.trim() || 'Đúng rồi! Bé giỏi quá!';
    const aVis = container.querySelector('#opt-a-vis').value.trim() || '⭐';
    const aLbl = container.querySelector('#opt-a-lbl').value.trim() || 'Lựa chọn A';
    const bVis = container.querySelector('#opt-b-vis').value.trim() || '🌙';
    const bLbl = container.querySelector('#opt-b-lbl').value.trim() || 'Lựa chọn B';
    const answer = container.querySelector('#custom-answer').value;

    if (!title || !prompt) {
      alert('Vui lòng nhập Tên bài học và Câu hỏi nhé!');
      return;
    }

    const newLesson = {
      id: 'custom-' + Date.now(),
      title,
      icon: '✨',
      type: 'image-choice',
      stars: 3,
      questions: [
        {
          prompt,
          speak: prompt,
          options: [
            { id: 'a', visual: aVis, label: aLbl },
            { id: 'b', visual: bVis, label: bLbl }
          ],
          answer,
          feedback
        }
      ]
    };

    addCustomPreschoolLesson(newLesson);
    sound.playCorrect();
    onStateChange();
    renderDashboard(container, { onBack, onStateChange });
  };

  container.querySelectorAll('.btn-del-custom').forEach(btn => {
    btn.onclick = () => {
      deleteCustomPreschoolLesson(btn.dataset.id);
      onStateChange();
      renderDashboard(container, { onBack, onStateChange });
    };
  });
}
