// Bộ 18 hình minh họa SVG phong cách 3D Đất Sét chuẩn xác 100% cho từ vựng Tiếng Anh Lớp 2
// Thay thế hoàn toàn các icon gán tạm bị sai nghĩa (pasta, popcorn, kite, backyard, ox, cow, jelly, juice, van, volleyball, violin...)

export const EXTRA_CLAY_SVGS = {
  // 🍝 Pasta (Bát mì ống vàng sốt cà chua & nĩa)
  '🍝': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Mì ống pasta">
    <ellipse cx="40" cy="64" rx="26" ry="6" fill="rgba(15,23,42,0.12)"/>
    <path d="M12 40 Q14 63 40 63 Q66 63 68 40 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
    <ellipse cx="40" cy="40" rx="28" ry="9" fill="#FEF08A" stroke="#EAB308" stroke-width="2.5"/>
    <path d="M18 39 Q26 28 36 37 Q44 26 54 36 Q60 32 63 39" fill="none" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
    <path d="M22 42 Q32 32 42 41 Q50 32 58 41" fill="none" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/>
    <circle cx="34" cy="36" r="5" fill="#EF4444"/><circle cx="46" cy="37" r="5.5" fill="#DC2626"/><circle cx="40" cy="32" r="4.5" fill="#EF4444"/>
    <ellipse cx="38" cy="30" rx="2.5" ry="1.2" fill="#22C55E"/>
    <path d="M56 14 L46 34" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  // 🍿 Popcorn (Hộp bắp rang bơ sọc đỏ trắng)
  '🍿': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bắp rang bơ popcorn">
    <ellipse cx="40" cy="70" rx="20" ry="5" fill="rgba(15,23,42,0.12)"/>
    <circle cx="28" cy="28" r="8" fill="#FEF9C3" stroke="#FACC15" stroke-width="2"/>
    <circle cx="40" cy="22" r="9" fill="#FEF08A" stroke="#FACC15" stroke-width="2"/>
    <circle cx="52" cy="28" r="8" fill="#FEF9C3" stroke="#FACC15" stroke-width="2"/>
    <circle cx="35" cy="31" r="7" fill="#FFFBEB" stroke="#FDE047" stroke-width="2"/>
    <circle cx="46" cy="31" r="7" fill="#FEF08A" stroke="#FACC15" stroke-width="2"/>
    <polygon points="18,34 62,34 55,68 25,68" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="24,34 32,34 31,68 26,68" fill="#EF4444"/>
    <polygon points="40,34 48,34 47,68 41,68" fill="#EF4444"/>
    <polygon points="54,34 60,34 54,68 50,68" fill="#EF4444"/>
    <rect x="16" y="31" width="48" height="7" rx="3.5" fill="#EF4444"/>
  </svg>`,

  // 🪁 Kite (Cánh diều hình thoi rực rỡ có đuôi nơ)
  '🪁': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Cánh diều kite">
    <path d="M40 50 Q46 62 34 68 Q26 72 20 75" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
    <circle cx="40" cy="60" r="3.5" fill="#EF4444"/><circle cx="30" cy="70" r="3.5" fill="#3B82F6"/>
    <polygon points="40,8 62,28 40,52 18,28" fill="#F97316" stroke="#EA580C" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="40,8 62,28 40,28" fill="#FACC15"/>
    <polygon points="40,28 18,28 40,52" fill="#38BDF8"/>
    <polygon points="40,28 62,28 40,52" fill="#EC4899"/>
    <line x1="40" y1="8" x2="40" y2="52" stroke="#FFFFFF" stroke-width="2" opacity="0.85"/>
    <line x1="18" y1="28" x2="62" y2="28" stroke="#FFFFFF" stroke-width="2" opacity="0.85"/>
  </svg>`,

  // 🏡 Backyard (Ngôi nhà nhỏ với sân sau cỏ xanh & hàng rào gỗ)
  '🏡': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Sân sau backyard">
    <rect x="6" y="48" width="68" height="24" rx="10" fill="#4ADE80"/>
    <rect x="22" y="30" width="36" height="26" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
    <polygon points="16,32 40,12 64,32" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="35" y="40" width="10" height="16" rx="3" fill="#B45309"/>
    <rect x="25" y="36" width="7" height="7" rx="2" fill="#38BDF8"/>
    <rect x="48" y="36" width="7" height="7" rx="2" fill="#38BDF8"/>
    <rect x="10" y="54" width="6" height="14" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
    <rect x="20" y="54" width="6" height="14" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
    <rect x="54" y="54" width="6" height="14" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
    <rect x="64" y="54" width="6" height="14" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
    <line x1="8" y1="60" x2="28" y2="60" stroke="#F59E0B" stroke-width="3"/>
    <line x1="52" y1="60" x2="72" y2="60" stroke="#F59E0B" stroke-width="3"/>
  </svg>`,

  // 🏘️ Village (Ngôi làng nhỏ 2 ngôi nhà xinh & cây xanh)
  '🏘️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Ngôi làng village">
    <rect x="6" y="52" width="68" height="20" rx="10" fill="#86EFAC"/>
    <rect x="12" y="36" width="24" height="22" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
    <polygon points="8,38 24,22 40,38" fill="#F97316" stroke="#C2410C" stroke-width="2" stroke-linejoin="round"/>
    <rect x="20" y="45" width="7" height="13" rx="2" fill="#92400E"/>
    <rect x="42" y="32" width="26" height="26" rx="3" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
    <polygon points="38,34 55,16 72,34" fill="#EF4444" stroke="#B91C1C" stroke-width="2" stroke-linejoin="round"/>
    <rect x="51" y="44" width="8" height="14" rx="2" fill="#78350F"/>
    <circle cx="14" cy="22" r="6" fill="#FDE047"/>
  </svg>`,

  // 🏖️ Sand (Bãi cát vàng & ô đi biển)
  '🏖️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Cát sand">
    <rect x="6" y="10" width="68" height="36" rx="12" fill="#BAE6FD"/>
    <path d="M6 48 Q40 36 74 48 L74 66 Q74 72 66 72 L14 72 Q6 72 6 66 Z" fill="#FDE68A" stroke="#F59E0B" stroke-width="2.5"/>
    <line x1="36" y1="22" x2="36" y2="54" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M16 32 Q36 10 56 32 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>
    <path d="M28 32 Q36 14 44 32 Z" fill="#FFFFFF"/>
    <circle cx="58" cy="58" r="6" fill="#FB923C"/>
    <circle cx="24" cy="60" r="3" fill="#D97706" opacity="0.5"/><circle cx="45" cy="62" r="2.5" fill="#D97706" opacity="0.5"/>
  </svg>`,

  // 🏝️ Seaside (Bờ biển xanh có cây dừa & mặt trời)
  '🏝️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bờ biển seaside">
    <rect x="6" y="10" width="68" height="34" rx="12" fill="#7DD3FC"/>
    <circle cx="20" cy="22" r="7" fill="#FACC15"/>
    <rect x="6" y="42" width="68" height="28" rx="10" fill="#0284C7"/>
    <path d="M22 58 Q46 44 68 58 Q68 68 46 68 Q22 68 22 58 Z" fill="#FDE68A"/>
    <path d="M46 54 Q48 38 42 28" fill="none" stroke="#92400E" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M42 28 Q30 22 24 30" fill="none" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
    <path d="M42 28 Q54 20 60 28" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
    <path d="M42 28 Q44 16 52 16" fill="none" stroke="#4ADE80" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  // 🏞️ River (Dòng sông xanh uốn lượn qua đồng cỏ)
  '🏞️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Dòng sông river">
    <rect x="6" y="10" width="68" height="60" rx="16" fill="#86EFAC" stroke="#22C55E" stroke-width="2.5"/>
    <rect x="6" y="10" width="68" height="22" rx="14" fill="#BAE6FD"/>
    <path d="M36 30 Q54 40 34 50 Q18 58 42 70 L62 70 Q38 58 54 50 Q68 40 48 30 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
    <circle cx="20" cy="40" r="7" fill="#16A34A"/><circle cx="62" cy="42" r="6" fill="#15803D"/>
  </svg>`,

  // 🛣️ Road (Con đường nhựa có vạch kẻ trắng)
  '🛣️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Con đường road">
    <rect x="6" y="10" width="68" height="60" rx="16" fill="#BBF7D0" stroke="#4ADE80" stroke-width="2.5"/>
    <polygon points="30,10 50,10 68,70 12,70" fill="#475569" stroke="#1E293B" stroke-width="2.5"/>
    <line x1="40" y1="16" x2="40" y2="26" stroke="#FEF08A" stroke-width="4" stroke-linecap="round"/>
    <line x1="40" y1="34" x2="40" y2="46" stroke="#FEF08A" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="40" y1="54" x2="40" y2="66" stroke="#FEF08A" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  // 🌾 Countryside (Đồng quê đồi xanh & lúa chín vàng)
  '🌾': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Vùng nông thôn countryside">
    <rect x="6" y="10" width="68" height="60" rx="16" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="58" cy="22" r="8" fill="#FACC15"/>
    <path d="M6 48 Q26 30 48 46 Q62 34 74 44 L74 70 L6 70 Z" fill="#4ADE80"/>
    <path d="M6 56 Q40 44 74 58 L74 70 L6 70 Z" fill="#FACC15"/>
    <path d="M18 64 L22 50 M30 64 L32 50 M44 64 L44 50 M56 64 L54 50" stroke="#CA8A04" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  // 🚜 Farm (Nông trại với chuồng đỏ & máy cày)
  '🚜': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Nông trại farm">
    <rect x="6" y="54" width="68" height="16" rx="8" fill="#86EFAC"/>
    <rect x="16" y="34" width="32" height="24" rx="6" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5"/>
    <rect x="20" y="20" width="18" height="16" rx="4" fill="#38BDF8" stroke="#B91C1C" stroke-width="2.5"/>
    <rect x="44" y="24" width="5" height="12" rx="2" fill="#475569"/>
    <circle cx="24" cy="58" r="11" fill="#1E293B" stroke="#0F172A" stroke-width="2"/><circle cx="24" cy="58" r="5" fill="#FACC15"/>
    <circle cx="46" cy="60" r="8" fill="#1E293B"/><circle cx="46" cy="60" r="3.5" fill="#FACC15"/>
  </svg>`,

  // 🐂 Ox (Chú bò đực nâu có sừng cong)
  '🐂': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Con bò đực ox">
    <path d="M22 24 Q14 14 22 10" fill="none" stroke="#FEF3C7" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 24 Q66 14 58 10" fill="none" stroke="#FEF3C7" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="18" cy="30" rx="7" ry="4" fill="#92400E"/><ellipse cx="62" cy="30" rx="7" ry="4" fill="#92400E"/>
    <rect x="18" y="20" width="44" height="44" rx="20" fill="#B45309" stroke="#78350F" stroke-width="2.5"/>
    <ellipse cx="40" cy="50" rx="18" ry="12" fill="#FDE68A"/>
    <circle cx="31" cy="34" r="3.5" fill="#1E293B"/><circle cx="49" cy="34" r="3.5" fill="#1E293B"/>
    <circle cx="34" cy="48" r="2.5" fill="#78350F"/><circle cx="46" cy="48" r="2.5" fill="#78350F"/>
    <path d="M34 55 Q40 59 46 55" fill="none" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  // 🐮 Cow (Chú bò sữa trắng đốm đen)
  '🐮': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Con bò sữa cow">
    <ellipse cx="18" cy="28" rx="8" ry="4.5" fill="#1E293B"/><ellipse cx="62" cy="28" rx="8" ry="4.5" fill="#1E293B"/>
    <rect x="18" y="18" width="44" height="46" rx="20" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>
    <circle cx="28" cy="26" r="7" fill="#1E293B"/><circle cx="52" cy="36" r="6" fill="#1E293B"/>
    <ellipse cx="40" cy="52" rx="18" ry="11" fill="#FBCFE8" stroke="#F472B6" stroke-width="2"/>
    <circle cx="31" cy="36" r="3.2" fill="#1E293B"/><circle cx="49" cy="36" r="3.2" fill="#1E293B"/>
    <circle cx="34" cy="50" r="2.4" fill="#9D174D"/><circle cx="46" cy="50" r="2.4" fill="#9D174D"/>
  </svg>`,

  // 🍮 Jelly (Miếng thạch rau câu hồng cam núng nính trên đĩa)
  '🍮': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Thạch jelly">
    <ellipse cx="40" cy="62" rx="30" ry="8" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
    <path d="M18 58 L24 30 Q40 20 56 30 L62 58 Q40 64 18 58 Z" fill="#FB7185" stroke="#E11D48" stroke-width="2.5"/>
    <path d="M24 30 Q40 20 56 30 Q48 36 40 34 Q32 36 24 30 Z" fill="#FDE047"/>
    <ellipse cx="32" cy="42" rx="4" ry="8" transform="rotate(-12 32 42)" fill="rgba(255,255,255,0.45)"/>
    <circle cx="40" cy="22" r="5" fill="#EF4444"/>
  </svg>`,

  // 🧃 Juice (Ly nước ép cam tươi có ống hút & lát cam)
  '🧃': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Nước ép juice">
    <path d="M46 10 L42 32" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>
    <circle cx="56" cy="28" r="9" fill="#FB923C" stroke="#EA580C" stroke-width="2"/><circle cx="56" cy="28" r="5.5" fill="#FDE68A"/>
    <polygon points="22,26 54,26 49,68 27,68" fill="#FED7AA" stroke="#EA580C" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="24,34 52,34 48,66 28,66" fill="#F97316"/>
    <ellipse cx="32" cy="46" rx="3" ry="9" fill="rgba(255,255,255,0.38)"/>
  </svg>`,

  // 🚐 Van (Xe tải nhỏ van màu xanh dương)
  '🚐': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Xe tải nhỏ van">
    <rect x="8" y="26" width="60" height="32" rx="12" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>
    <rect x="14" y="32" width="16" height="12" rx="4" fill="#E0F2FE"/>
    <rect x="34" y="32" width="14" height="12" rx="4" fill="#E0F2FE"/>
    <path d="M52 32 H62 Q65 32 65 44 H52 Z" fill="#BAE6FD"/>
    <rect x="64" y="47" width="6" height="5" rx="2" fill="#FACC15"/>
    <circle cx="22" cy="58" r="8" fill="#1E293B"/><circle cx="22" cy="58" r="3.5" fill="#CBD5E1"/>
    <circle cx="56" cy="58" r="8" fill="#1E293B"/><circle cx="56" cy="58" r="3.5" fill="#CBD5E1"/>
  </svg>`,

  // 🏐 Volleyball (Quả bóng chuyền sọc xanh vàng trắng)
  '🏐': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bóng chuyền volleyball">
    <circle cx="40" cy="40" r="30" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="3"/>
    <path d="M14 26 Q40 42 66 26" fill="none" stroke="#2563EB" stroke-width="6"/>
    <path d="M14 54 Q40 38 66 54" fill="none" stroke="#FACC15" stroke-width="6"/>
    <path d="M40 10 Q28 40 40 70" fill="none" stroke="#1D4ED8" stroke-width="3"/>
    <circle cx="40" cy="40" r="30" fill="none" stroke="#1E3A8A" stroke-width="3"/>
  </svg>`,

  // 🎻 Violin (Đàn vi-ô-lông gỗ nâu & vĩ kéo)
  '🎻': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Đàn violin">
    <line x1="14" y1="64" x2="66" y2="16" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
    <rect x="44" y="14" width="8" height="24" rx="3" transform="rotate(35 48 26)" fill="#78350F"/>
    <ellipse cx="32" cy="48" rx="16" ry="19" transform="rotate(35 32 48)" fill="#D97706" stroke="#92400E" stroke-width="2.5"/>
    <ellipse cx="42" cy="36" rx="11" ry="13" transform="rotate(35 42 36)" fill="#EA580C" stroke="#92400E" stroke-width="2.5"/>
    <line x1="22" y1="58" x2="54" y2="20" stroke="#FEF3C7" stroke-width="2"/>
  </svg>`,

  // 🍳 Kitchen (Nhà bếp với chảo rán trứng & muỗng gỗ)
  '🍳': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Nhà bếp kitchen">
    <rect x="52" y="48" width="22" height="8" rx="4" transform="rotate(30 52 48)" fill="#475569"/>
    <circle cx="36" cy="40" r="24" fill="#334155" stroke="#0F172A" stroke-width="3"/>
    <circle cx="36" cy="40" r="19" fill="#475569"/>
    <path d="M24 38 Q26 24 38 26 Q50 28 48 40 Q46 52 34 50 Q22 48 24 38 Z" fill="#FFFFFF"/>
    <circle cx="36" cy="38" r="7" fill="#FACC15" stroke="#F59E0B" stroke-width="2"/>
  </svg>`,

  // 🇻🇳 Quốc kỳ Việt Nam (Cờ đỏ sao vàng 5 cánh chuẩn)
  '🇻🇳': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Quốc kỳ Việt Nam">
    <rect x="8" y="16" width="64" height="46" rx="10" fill="#DA251D" stroke="#991B1B" stroke-width="2.5"/>
    <polygon points="40,25 43.8,35.6 55,35.8 46,42.5 49.2,53.2 40,46.8 30.8,53.2 34,42.5 25,35.8 36.2,35.6" fill="#FFFF00"/>
  </svg>`,

  // 🇺🇸 Quốc kỳ Mỹ
  '🇺🇸': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Lá cờ nước Mỹ">
    <rect x="8" y="16" width="64" height="46" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>
    <rect x="9" y="18" width="62" height="6" fill="#DC2626"/>
    <rect x="9" y="30" width="62" height="6" fill="#DC2626"/>
    <rect x="9" y="42" width="62" height="6" fill="#DC2626"/>
    <rect x="9" y="54" width="62" height="6" fill="#DC2626"/>
    <rect x="8" y="16" width="28" height="24" rx="4" fill="#1D4ED8"/>
    <circle cx="15" cy="23" r="2" fill="#FFFFFF"/><circle cx="22" cy="23" r="2" fill="#FFFFFF"/><circle cx="29" cy="23" r="2" fill="#FFFFFF"/>
    <circle cx="18" cy="31" r="2" fill="#FFFFFF"/><circle cx="26" cy="31" r="2" fill="#FFFFFF"/>
  </svg>`,

  // 🇫🇷 Quốc kỳ Pháp
  '🇫🇷': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Lá cờ nước Pháp">
    <rect x="8" y="16" width="64" height="46" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>
    <path d="M18 17 H30 V61 H18 Q9 61 9 52 V26 Q9 17 18 17 Z" fill="#1D4ED8"/>
    <path d="M50 17 H62 Q71 17 71 26 V52 Q71 61 62 61 H50 Z" fill="#DC2626"/>
  </svg>`,

  // 🚶‍♂️ Biển báo người đi bộ sang đường (I.423a — xanh dương)
  '🚶‍♂️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Biển báo người đi bộ sang đường">
    <rect x="10" y="10" width="60" height="60" rx="14" fill="#2563EB" stroke="#1E40AF" stroke-width="3"/>
    <polygon points="40,18 62,60 18,60" fill="#FFFFFF"/>
    <circle cx="40" cy="32" r="4.5" fill="#0F172A"/>
    <path d="M40 37 L38 48 L33 56 M38 48 L45 56 M34 42 L45 43" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`,

  // ⛔ Biển cấm đi ngược chiều (P.102 — đỏ gạch trắng)
  '⛔': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Biển cấm đi ngược chiều">
    <circle cx="40" cy="40" r="30" fill="#DC2626" stroke="#991B1B" stroke-width="3"/>
    <rect x="18" y="34" width="44" height="12" rx="4" fill="#FFFFFF"/>
  </svg>`,

  // ⚠️ Biển cảnh báo nguy hiểm (tam giác vàng viền đỏ)
  '⚠️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Biển cảnh báo nguy hiểm">
    <path d="M40 10 L70 66 Q72 70 67 70 L13 70 Q8 70 10 66 Z" fill="#FACC15" stroke="#DC2626" stroke-width="5" stroke-linejoin="round"/>
    <rect x="37" y="28" width="6" height="22" rx="3" fill="#0F172A"/>
    <circle cx="40" cy="58" r="3.5" fill="#0F172A"/>
  </svg>`,

  // 🌶️ Quả ớt đỏ cay
  '🌶️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Quả ớt đỏ">
    <path d="M52 14 Q58 20 52 26" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 24 C60 34 50 62 22 66 C18 66 16 62 20 58 C34 50 38 36 42 24 C45 20 50 20 52 24 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5"/>
    <path d="M44 30 Q40 44 28 54" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`
};
