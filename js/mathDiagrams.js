// Bộ vẽ hình minh họa SVG chuẩn đề thi Toán Lớp 2 (Đoạn thẳng, Tứ giác, Đường gấp khúc, Đồng hồ kim 12 số & Lịch tháng)

export function renderMathDiagram(diagram) {
  if (!diagram || !diagram.kind) return '';

  // 1. Đường thẳng có các điểm đặt tên (VD: A — B — C — D)
  if (diagram.kind === 'segments') {
    const pts = diagram.points || ['A', 'B', 'C', 'D'];
    const w = 360;
    const pad = 42;
    const step = (w - pad * 2) / Math.max(1, pts.length - 1);
    return `
      <div class="math-diagram-box">
        <svg viewBox="0 0 ${w} 88" class="math-svg" role="img" aria-label="Đoạn thẳng ${pts.join('-')}">
          <line x1="18" y1="46" x2="${w - 18}" y2="46" stroke="#2563EB" stroke-width="4" stroke-linecap="round" />
          ${pts.map((p, i) => {
            const cx = pad + i * step;
            return `
              <circle cx="${cx}" cy="46" r="7" fill="#F97316" stroke="#FFFFFF" stroke-width="2.5" />
              <text x="${cx}" y="26" text-anchor="middle" font-size="16" font-weight="900" fill="#0F172A">${p}</text>
            `;
          }).join('')}
        </svg>
      </div>
    `;
  }

  // 2. Hình chữ nhật có 1 đường chéo chia thành 2 tam giác
  if (diagram.kind === 'rect-diag') {
    return `
      <div class="math-diagram-box">
        <svg viewBox="0 0 280 140" class="math-svg" role="img" aria-label="Hình chữ nhật có đường chéo">
          <rect x="44" y="24" width="192" height="92" fill="#EFF6FF" stroke="#2563EB" stroke-width="3.5" rx="2" />
          <line x1="44" y1="24" x2="236" y2="116" stroke="#F97316" stroke-width="3.2" stroke-dasharray="7 4" />
          <text x="108" y="92" font-size="15" font-weight="900" fill="#1D4ED8">1</text>
          <text x="172" y="56" font-size="15" font-weight="900" fill="#EA580C">2</text>
          <text x="34" y="20" font-size="13" font-weight="800" fill="#334155">A</text>
          <text x="242" y="20" font-size="13" font-weight="800" fill="#334155">B</text>
          <text x="242" y="130" font-size="13" font-weight="800" fill="#334155">C</text>
          <text x="34" y="130" font-size="13" font-weight="800" fill="#334155">D</text>
        </svg>
      </div>
    `;
  }

  // 3. Hai mảnh tứ giác nhỏ ghép thành 1 tứ giác lớn
  if (diagram.kind === 'two-quads') {
    return `
      <div class="math-diagram-box">
        <svg viewBox="0 0 280 130" class="math-svg" role="img" aria-label="Hai mảnh tứ giác ghép lại">
          <rect x="38" y="22" width="102" height="86" fill="#DBEAFE" stroke="#2563EB" stroke-width="3.2" />
          <rect x="140" y="22" width="102" height="86" fill="#FEF3C7" stroke="#2563EB" stroke-width="3.2" />
          <text x="89" y="72" text-anchor="middle" font-size="20" font-weight="900" fill="#1D4ED8">(1)</text>
          <text x="191" y="72" text-anchor="middle" font-size="20" font-weight="900" fill="#D97706">(2)</text>
        </svg>
      </div>
    `;
  }

  // 4. So sánh 4 hình (Vuông, Chữ nhật, Tam giác, Thang)
  if (diagram.kind === 'quad-compare') {
    return `
      <div class="math-diagram-box">
        <svg viewBox="0 0 380 110" class="math-svg" role="img" aria-label="So sánh hình vuông, chữ nhật, tam giác, thang">
          <rect x="18" y="20" width="54" height="54" fill="#DBEAFE" stroke="#2563EB" stroke-width="3" />
          <text x="45" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">Vuông</text>

          <rect x="98" y="26" width="76" height="44" fill="#DCFCE7" stroke="#16A34A" stroke-width="3" />
          <text x="136" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">Chữ nhật</text>

          <polygon points="228,18 196,74 260,74" fill="#FEE2E2" stroke="#DC2626" stroke-width="3" />
          <text x="228" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">Tam giác</text>

          <polygon points="300,24 344,24 362,74 282,74" fill="#FEF3C7" stroke="#D97706" stroke-width="3" />
          <text x="322" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">Hình thang</text>
        </svg>
      </div>
    `;
  }

  // 5. Đường gấp khúc có độ dài từng đoạn (2 hoặc 3 đoạn)
  if (diagram.kind === 'polyline') {
    const pts = diagram.points || ['A', 'B', 'C', 'D'];
    const labels = diagram.labels || [];
    const coords = pts.length === 3
      ? [[46, 98], [180, 32], [314, 98]]
      : [[34, 96], [134, 30], [234, 96], [334, 34]];

    const polyStr = coords.map(c => c.join(',')).join(' ');
    return `
      <div class="math-diagram-box">
        <svg viewBox="0 0 368 126" class="math-svg" role="img" aria-label="Đường gấp khúc ${pts.join('')}">
          <polyline points="${polyStr}" fill="none" stroke="#2563EB" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          ${labels.map((lbl, i) => {
            if (!lbl || !coords[i + 1]) return '';
            const mx = (coords[i][0] + coords[i + 1][0]) / 2;
            const my = (coords[i][1] + coords[i + 1][1]) / 2 - 10;
            return `<text x="${mx}" y="${my}" text-anchor="middle" font-size="13" font-weight="900" fill="#EA580C">${lbl}</text>`;
          }).join('')}
          ${coords.map(([x, y], i) => `
            <circle cx="${x}" cy="${y}" r="6" fill="#F97316" stroke="#FFFFFF" stroke-width="2" />
            <text x="${x}" y="${y > 60 ? y + 20 : y - 12}" text-anchor="middle" font-size="14" font-weight="900" fill="#0F172A">${pts[i]}</text>
          `).join('')}
        </svg>
      </div>
    `;
  }

  // 6. Sơ đồ sợi dây cắt đoạn (1m cắt 35cm)
  if (diagram.kind === 'rope-cut') {
    return `
      <div class="math-diagram-box">
        <svg viewBox="0 0 360 96" class="math-svg" role="img" aria-label="Sơ đồ cắt sợi dây">
          <text x="180" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="#1E3A8A">Cả sợi dây: ${diagram.total || '100 cm'}</text>
          <rect x="26" y="34" width="110" height="22" rx="6" fill="#FCA5A5" stroke="#DC2626" stroke-width="2.5" />
          <rect x="140" y="34" width="194" height="22" rx="6" fill="#93C5FD" stroke="#2563EB" stroke-width="2.5" />
          <text x="81" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">Đã cắt: ${diagram.cut || '35 cm'}</text>
          <text x="237" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#1D4ED8">Còn lại: ${diagram.remain || '? cm'}</text>
        </svg>
      </div>
    `;
  }

  // 7. Đồng hồ kim 12 số chuẩn đề thi
  if (diagram.kind === 'clock') {
    const h = Number(diagram.hour || 12) % 12;
    const m = Number(diagram.minute || 0);
    const minAngle = (m * 6 - 90) * (Math.PI / 180);
    const hourAngle = ((h + m / 60) * 30 - 90) * (Math.PI / 180);
    const cx = 85, cy = 85;
    const hx = cx + Math.cos(hourAngle) * 38;
    const hy = cy + Math.sin(hourAngle) * 38;
    const mx = cx + Math.cos(minAngle) * 56;
    const my = cy + Math.sin(minAngle) * 56;

    const nums = Array.from({ length: 12 }, (_, idx) => {
      const n = idx + 1;
      const ang = (n * 30 - 90) * (Math.PI / 180);
      const nx = cx + Math.cos(ang) * 63;
      const ny = cy + Math.sin(ang) * 63 + 5;
      return `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="900" fill="#1E293B">${n}</text>`;
    }).join('');

    return `
      <div class="math-diagram-box clock-diagram-box">
        <svg viewBox="0 0 170 170" class="math-svg-clock" role="img" aria-label="Đồng hồ chỉ ${h || 12} giờ ${m} phút">
          <circle cx="${cx}" cy="${cy}" r="78" fill="#FFFBEB" stroke="#F59E0B" stroke-width="6" />
          <circle cx="${cx}" cy="${cy}" r="72" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2" />
          ${nums}
          <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#2563EB" stroke-width="4" stroke-linecap="round" />
          <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#EF4444" stroke-width="5.5" stroke-linecap="round" />
          <circle cx="${cx}" cy="${cy}" r="5.5" fill="#0F172A" />
        </svg>
        ${diagram.period ? `<div class="clock-period-pill">🕒 ${diagram.period}</div>` : ''}
      </div>
    `;
  }

  // 8. Tờ lịch tháng mini trực quan
  if (diagram.kind === 'calendar') {
    return `
      <div class="math-diagram-box">
        <div class="mini-cal-card">
          <div class="mini-cal-head">📅 Gợi ý sơ đồ Lịch tháng</div>
          <div class="mini-cal-body">
            <span class="mini-cal-badge">Mốc: <strong>${diagram.startWeekday} – Ngày ${diagram.startDay}</strong></span>
            <span style="font-weight:900; color:#F97316;">➔</span>
            <span class="mini-cal-badge target">Cần tìm: <strong>${diagram.targetLabel || `Ngày ${diagram.targetDay}`}</strong></span>
          </div>
        </div>
      </div>
    `;
  }

  return '';
}
