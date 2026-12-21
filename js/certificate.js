// Tạo Giấy Chứng Nhận Hoàn Thành sắc nét (vẽ bằng HTML5 Canvas + Tải ảnh PNG)

export function drawCertificateCanvas(canvas, { childName, totalStars, completedCount, petIcon, petStage }) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Nền kem ấm áp
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#FFFDF7');
  grad.addColorStop(1, '#FFF3E0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Khung viền đôi
  ctx.strokeStyle = '#FFB300';
  ctx.lineWidth = 14;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  ctx.strokeStyle = '#FF7A59';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 8]);
  ctx.strokeRect(38, 38, w - 76, h - 76);
  ctx.setLineDash([]);

  // Huy hiệu đầu trang
  ctx.textAlign = 'center';
  ctx.font = '56px sans-serif';
  ctx.fillText('🏆', w / 2, 115);

  ctx.fillStyle = '#E65100';
  ctx.font = '900 34px Nunito, sans-serif';
  ctx.fillText('GIẤY CHỨNG NHẬN MATCHA - COCA', w / 2, 168);

  ctx.fillStyle = '#6B7280';
  ctx.font = '700 18px Nunito, sans-serif';
  ctx.fillText('Học viện Tư duy BrainBoo & Học Viện Hạt Dẻ trân trọng trao tặng', w / 2, 204);

  // Tên bé nổi bật
  ctx.fillStyle = '#2D3142';
  ctx.font = '900 48px Nunito, sans-serif';
  ctx.fillText(childName || 'Bé yêu', w / 2, 275);

  // Đường gạch chân trang trí
  ctx.strokeStyle = '#26A69A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 170, 294);
  ctx.lineTo(w / 2 + 170, 294);
  ctx.stroke();

  // Thành tích
  ctx.fillStyle = '#374151';
  ctx.font = '700 22px Nunito, sans-serif';
  ctx.fillText(`Đã hoàn thành xuất sắc ${completedCount} bài học tương tác`, w / 2, 344);
  ctx.fillText(`và tích lũy được ⭐ ${totalStars} ngôi sao tư duy!`, w / 2, 380);

  // Thú cưng đồng hành
  ctx.fillStyle = '#00695C';
  ctx.font = '800 20px Nunito, sans-serif';
  ctx.fillText(`Bạn đồng hành: ${petIcon} ${petStage}`, w / 2, 430);

  // Ngày cấp & Chữ ký
  const today = new Date().toLocaleDateString('vi-VN');
  ctx.fillStyle = '#6B7280';
  ctx.font = '700 16px Nunito, sans-serif';
  ctx.fillText(`Ngày cấp: ${today}   •   Thầy Bobo 🐻 • Cô Mây ☁️ • Cô Hạt Dẻ 🌰`, w / 2, 505);
}

export function downloadCertificatePng(canvas, childName) {
  const link = document.createElement('a');
  const safeName = (childName || 'be-yeu').toLowerCase().replace(/\s+/g, '-');
  link.download = `chung-nhan-${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
