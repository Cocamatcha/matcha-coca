// Lá chắn bảo vệ nội dung & chống sao chép trái phép cho Matcha - Coca
// - Chặn chuột phải, kéo thả ảnh, bôi đen copy bài tập và phím tắt mở mã nguồn (F12, Ctrl+U, Cmd+Opt+I)
// - Vẫn cho phép nhập liệu bình thường trên các ô <input>, <textarea>, <select> và bảng nháp <canvas>

let initialized = false;

function isEditableTarget(el) {
  if (!el) return false;
  const tag = (el.tagName || '').toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'CANVAS' || Boolean(el.isContentEditable);
}

export function initSecurityGuard() {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') return;
  initialized = true;

  // 1. Chặn nhúng trang vào iframe trái phép (Frame-busting bổ sung cho X-Frame-Options)
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location;
    }
  } catch (e) {}

  // 2. Chặn chuột phải ngoài vùng nhập liệu
  document.addEventListener('contextmenu', e => {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  // 3. Chặn kéo ảnh / icon ra ngoài để tải hàng loạt
  document.addEventListener('dragstart', e => {
    const tag = (e.target && e.target.tagName || '').toUpperCase();
    if (tag === 'IMG' || tag === 'A') {
      e.preventDefault();
    }
  });

  // 4. Chặn copy / cut nội dung đề thi & bài tập (vẫn cho copy trong ô nhập/mã đồng bộ)
  document.addEventListener('copy', e => {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });
  document.addEventListener('cut', e => {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  // 5. Chặn phím tắt phổ biến dùng để xem mã nguồn / tải trang (F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I/J/C, Cmd+Opt+I/U)
  document.addEventListener('keydown', e => {
    const key = String(e.key || '').toLowerCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;
    if (
      e.key === 'F12' ||
      (ctrlOrMeta && (key === 'u' || key === 's')) ||
      (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
      (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(key))
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  });

  // 6. Ngăn bôi đen văn bản hàng loạt (vẫn cho phép bôi đen trong ô nhập liệu)
  const style = document.createElement('style');
  style.textContent = `
    body { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
    input, textarea, select, [contenteditable="true"] { -webkit-user-select: text; user-select: text; -webkit-touch-callout: default; }
    img { -webkit-user-drag: none; user-drag: none; }
  `;
  document.head.appendChild(style);
}
