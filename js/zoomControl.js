// Điều khiển chế độ Zoom màn hình cho iPad / Điện thoại / Máy tính
// 2 chế độ:
//   1. Cố định (allowZoom = false, mặc định): Khóa zoom tay & double-tap zoom giúp bé bấm cảm ứng không bị lệch/phóng to nhầm
//   2. Tự do (allowZoom = true): Mở cho phép dùng 2 ngón tay phóng to/thu nhỏ thoải mái

const ZOOM_STORAGE_KEY = 'matcha_coca_allow_zoom_v1';
let guardsAttached = false;
let currentAllowZoom = false;

export function isZoomAllowed() {
  try {
    return localStorage.getItem(ZOOM_STORAGE_KEY) === '1';
  } catch (e) {
    return false;
  }
}

function attachSafariZoomGuards() {
  if (guardsAttached) return;
  guardsAttached = true;

  // Chặn pinch-zoom trên Safari iOS/iPadOS khi đang bật chế độ Cố định
  const blockGesture = e => {
    if (!currentAllowZoom) e.preventDefault();
  };
  document.addEventListener('gesturestart', blockGesture, { passive: false });
  document.addEventListener('gesturechange', blockGesture, { passive: false });

  // Chặn multi-touch pinch khi khóa zoom (không ảnh hưởng vuốt 1 ngón cuộn trang hay vẽ bảng nháp)
  document.addEventListener('touchmove', e => {
    if (!currentAllowZoom && e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  // Chặn double-tap zoom nhanh ngoài ý muốn trên iOS khi đang khóa zoom
  let lastTouchEnd = 0;
  document.addEventListener('touchend', e => {
    if (currentAllowZoom) return;
    if (e.target && e.target.closest('input, textarea, canvas')) return;
    const now = Date.now();
    if (now - lastTouchEnd <= 280) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });
}

export function setZoomAllowed(allow) {
  currentAllowZoom = Boolean(allow);
  try {
    localStorage.setItem(ZOOM_STORAGE_KEY, currentAllowZoom ? '1' : '0');
  } catch (e) {}

  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'viewport';
    document.head.appendChild(meta);
  }
  meta.setAttribute(
    'content',
    currentAllowZoom
      ? 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes'
      : 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
  );

  document.documentElement.classList.toggle('zoom-locked', !currentAllowZoom);
  document.body.classList.toggle('zoom-locked', !currentAllowZoom);

  // Đồng bộ nút nhanh trong Mega Menu nếu có
  const quickBtn = document.getElementById('btn-toggle-zoom');
  if (quickBtn) {
    quickBtn.textContent = currentAllowZoom ? '🔍 Zoom: Tự do' : '🔒 Zoom: Cố định';
    quickBtn.setAttribute('aria-pressed', String(!currentAllowZoom));
  }
  return currentAllowZoom;
}

export function initZoomControl() {
  attachSafariZoomGuards();
  setZoomAllowed(isZoomAllowed());

  const quickBtn = document.getElementById('btn-toggle-zoom');
  if (quickBtn) {
    quickBtn.onclick = () => {
      setZoomAllowed(!currentAllowZoom);
    };
  }
}
