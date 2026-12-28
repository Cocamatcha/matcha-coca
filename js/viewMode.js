// Quản lý chế độ hiển thị toàn web: Dạng Bản đồ khám phá ('map') ↔ Dạng Danh sách ('list')
const VIEW_MODE_KEY = 'matcha_coca_view_mode_v1';

const listeners = new Set();

export function getViewMode() {
  try {
    const saved = localStorage.getItem(VIEW_MODE_KEY);
    if (saved === 'list' || saved === 'map') return saved;
  } catch (e) {}
  return 'map';
}

export function isMapMode() {
  return getViewMode() === 'map';
}

export function setViewMode(mode) {
  const next = mode === 'list' ? 'list' : 'map';
  try {
    localStorage.setItem(VIEW_MODE_KEY, next);
  } catch (e) {}
  listeners.forEach(fn => {
    try { fn(next); } catch (e) {}
  });
  return next;
}

export function toggleViewMode() {
  return setViewMode(isMapMode() ? 'list' : 'map');
}

export function onViewModeChange(fn) {
  if (typeof fn === 'function') listeners.add(fn);
  return () => listeners.delete(fn);
}

export function renderViewModeToggleBtn(id = 'btn-global-view-mode', extraClass = '') {
  const map = isMapMode();
  return `<button type="button" class="btn-secondary view-mode-toggle-btn ${extraClass}" id="${id}" data-mode="${map ? 'map' : 'list'}" title="Chuyển giữa Dạng Danh sách và Bản đồ khám phá">${map ? '📋 Dạng Danh sách' : '🗺️ Bản đồ khám phá'}</button>`;
}
