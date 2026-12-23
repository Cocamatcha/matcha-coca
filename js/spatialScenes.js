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

  return '';
}
