// Bộ dựng khung cảnh không gian 3D Đất Sét trực quan cho bé Mầm non
// Hỗ trợ 6 dạng vị trí: Trên–Dưới (on-under), Trong–Ngoài (in-out), Trái–Phải (left-right),
// Xếp hàng 3 vật (row-3), Trước–Sau (front-behind), và Bầu trời–Mặt đất/Biển (sky-ground)
import { renderClayVisual } from './clayIcons.js';

export function renderSpatialSceneHtml(scene) {
  if (!scene || !scene.kind) return '';

  if (scene.kind === 'on-under') {
    return `
      <div class="spatial-stage spatial-on-under" aria-label="Minh họa vị trí trên và dưới">
        <div class="sp-wall-bg"></div>
        <div class="sp-floor-bg"></div>
        <div class="sp-table-wrap">
          <div class="sp-item sp-on-top">${renderClayVisual(scene.topItem, 'md')}</div>
          <div class="sp-clay-table">
            <div class="sp-table-top"></div>
            <div class="sp-table-legs">
              <span></span><span></span>
            </div>
          </div>
          <div class="sp-item sp-under-bot">${renderClayVisual(scene.bottomItem, 'md')}</div>
        </div>
      </div>
    `;
  }

  if (scene.kind === 'in-out') {
    return `
      <div class="spatial-stage spatial-in-out" aria-label="Minh họa vị trí trong và ngoài">
        <div class="sp-wall-bg sp-wall-mint"></div>
        <div class="sp-floor-bg sp-floor-mint"></div>
        <div class="sp-inout-row">
          <div class="sp-box-unit">
            <div class="sp-box-back"></div>
            <div class="sp-item sp-inside-item">${renderClayVisual(scene.insideItem, 'md')}</div>
            <div class="sp-box-front">
              <span class="sp-box-handle"></span>
            </div>
          </div>
          <div class="sp-outside-unit">
            <div class="sp-item sp-outside-item">${renderClayVisual(scene.outsideItem, 'md')}</div>
            <div class="sp-item-shadow"></div>
          </div>
        </div>
      </div>
    `;
  }

  if (scene.kind === 'left-right') {
    return `
      <div class="spatial-stage spatial-left-right" aria-label="Minh họa vị trí bên trái và bên phải">
        <div class="sp-lr-card sp-lr-left">
          <div class="sp-lr-tag">⬅️ Bên trái</div>
          <div class="sp-item">${renderClayVisual(scene.leftItem, 'md')}</div>
        </div>
        <div class="sp-lr-divider" aria-hidden="true">
          <span class="sp-lr-star">⭐</span>
        </div>
        <div class="sp-lr-card sp-lr-right">
          <div class="sp-lr-tag">Bên phải ➡️</div>
          <div class="sp-item">${renderClayVisual(scene.rightItem, 'md')}</div>
        </div>
      </div>
    `;
  }

  if (scene.kind === 'row-3') {
    const items = scene.items || [];
    const labels = ['Trái (Đầu)', 'Ở giữa', 'Phải (Cuối)'];
    return `
      <div class="spatial-stage spatial-row-3" aria-label="Minh họa hàng ngang 3 đồ vật">
        <div class="sp-row3-track">
          ${items.slice(0, 3).map((it, i) => `
            <div class="sp-podium sp-podium-${i}">
              <div class="sp-item">${renderClayVisual(it, 'md')}</div>
              <div class="sp-podium-base">${scene.hideLabels ? `${i + 1}` : labels[i]}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (scene.kind === 'front-behind') {
    return `
      <div class="spatial-stage spatial-front-behind" aria-label="Minh họa vị trí phía trước và phía sau">
        <div class="sp-wall-bg sp-wall-sky"></div>
        <div class="sp-floor-bg sp-floor-grass"></div>
        <div class="sp-fb-wrap">
          <div class="sp-item sp-behind-item">${renderClayVisual(scene.behindItem, 'md')}</div>
          <div class="sp-clay-fence" aria-hidden="true">
            <span class="sp-fence-post"></span>
            <span class="sp-fence-post"></span>
            <span class="sp-fence-post"></span>
            <span class="sp-fence-post"></span>
            <div class="sp-fence-rail sp-rail-1"></div>
            <div class="sp-fence-rail sp-rail-2"></div>
          </div>
          <div class="sp-item sp-front-item">${renderClayVisual(scene.frontItem, 'md')}</div>
        </div>
      </div>
    `;
  }

  if (scene.kind === 'sky-ground') {
    const isWater = scene.ground === 'water';
    return `
      <div class="spatial-stage spatial-sky-ground" aria-label="Minh họa vị trí trên cao và dưới thấp">
        <div class="sp-sky-half">
          <span class="sp-cloud sp-cloud-1"></span>
          <span class="sp-cloud sp-cloud-2"></span>
          <div class="sp-item sp-sky-item">${renderClayVisual(scene.topItem, 'md')}</div>
        </div>
        <div class="sp-ground-half ${isWater ? 'sp-water-half' : ''}">
          <div class="sp-item sp-ground-item">${renderClayVisual(scene.bottomItem, 'md')}</div>
        </div>
      </div>
    `;
  }

  // ===== CÁC KHUNG HÌNH MINH HỌA TRỰC QUAN CHO "SIÊU TRÍ TUỆ NHÍ" =====
  if (scene.kind === 'count-animals') {
    const items = scene.items || ['🐶', '🐱', '🐰', '🐘', '🦒', '🦆', '🐻'];
    return `
      <div class="spatial-stage stt-scene-meadow" aria-label="Đếm số con vật trong tranh">
        <div class="stt-animal-grid">
          ${items.map(it => `<div class="stt-animal-chip">${renderClayVisual(it, 'sm')}</div>`).join('')}
        </div>
      </div>
    `;
  }

  if (scene.kind === 'apple-subtract') {
    const total = Number(scene.total || 3);
    const eaten = Number(scene.eaten || 1);
    return `
      <div class="spatial-stage stt-scene-apples" aria-label="Minh họa phép trừ quả táo">
        <div class="stt-apple-row">
          ${Array.from({ length: total }).map((_, i) => {
            const isEaten = i >= total - eaten;
            return `
              <div class="stt-apple-slot ${isEaten ? 'is-eaten' : ''}">
                ${renderClayVisual('🍎', 'md')}
                ${isEaten ? '<span class="stt-eaten-badge">Đã ăn</span>' : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (scene.kind === 'apple-split') {
    const perGroup = Number(scene.perGroup || 3);
    return `
      <div class="spatial-stage stt-scene-split" aria-label="Tách 6 quả táo thành 2 phần bằng nhau">
        <div class="stt-plate-wrap">
          <div class="stt-plate">
            <div class="stt-plate-label">Phần 1</div>
            <div class="stt-plate-items">${Array.from({ length: perGroup }).map(() => renderClayVisual('🍎', 'sm')).join('')}</div>
          </div>
          <div class="stt-plate">
            <div class="stt-plate-label">Phần 2</div>
            <div class="stt-plate-items">${Array.from({ length: perGroup }).map(() => renderClayVisual('🍎', 'sm')).join('')}</div>
          </div>
        </div>
      </div>
    `;
  }

  if (scene.kind === 'poem-card') {
    return `
      <div class="spatial-stage stt-scene-poem" aria-label="Khổ thơ minh họa">
        <div class="stt-poem-box">
          <div class="stt-poem-icon">${renderClayVisual('🌊', 'sm')}</div>
          <div class="stt-poem-lines">${(scene.lines || []).map(l => `<div>“${l}”</div>`).join('')}</div>
        </div>
      </div>
    `;
  }

  if (scene.kind === 'folk-game') {
    return `
      <div class="spatial-stage stt-scene-folk" aria-label="Minh họa trò chơi dân gian Bịt mắt bắt dê">
        <svg viewBox="0 0 360 170" style="width:100%; max-width:350px; height:auto;">
          <rect x="6" y="6" width="348" height="158" rx="22" fill="#ECFDF5" stroke="#86EFAC" stroke-width="3"/>
          <ellipse cx="180" cy="132" rx="145" ry="26" fill="#BBF7D0"/>
          <!-- Bạn nhỏ bịt mắt bằng khăn đỏ -->
          <circle cx="122" cy="66" r="24" fill="#FED7AA" stroke="#EA580C" stroke-width="2.5"/>
          <rect x="98" y="57" width="48" height="13" rx="6" fill="#EF4444"/>
          <path d="M146 62 L162 56 M146 66 L160 72" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>
          <path d="M114 78 Q122 84 130 78" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="104" y="90" width="36" height="40" rx="14" fill="#3B82F6"/>
          <path d="M140 100 L176 94" stroke="#FED7AA" stroke-width="9" stroke-linecap="round"/>
          <path d="M140 112 L174 108" stroke="#FED7AA" stroke-width="9" stroke-linecap="round"/>
          <!-- Chú dê nhỏ đang chạy trốn -->
          <ellipse cx="248" cy="108" rx="30" ry="20" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>
          <circle cx="222" cy="86" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>
          <path d="M214 72 Q208 60 218 62 M228 72 Q234 60 224 62" fill="none" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="217" cy="84" r="2.5" fill="#1E293B"/><circle cx="226" cy="84" r="2.5" fill="#1E293B"/>
          <path d="M220 92 Q222 95 225 92" fill="none" stroke="#475569" stroke-width="2"/>
          <line x1="230" y1="126" x2="226" y2="142" stroke="#64748B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="244" y1="128" x2="244" y2="142" stroke="#64748B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="262" y1="126" x2="266" y2="142" stroke="#64748B" stroke-width="4.5" stroke-linecap="round"/>
          <text x="180" y="28" text-anchor="middle" font-size="14" font-weight="900" fill="#047857">Bạn nhỏ bịt khăn đỏ đang tìm chú dê!</text>
        </svg>
      </div>
    `;
  }

  return '';
}
