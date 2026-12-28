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
  </svg>`,

  // ==================== BỔ SUNG ĐỒNG BỘ 29 ICON 3D ĐẤT SÉT (BÀI HỌC, LỊCH TRÌNH 21 NGÀY, TẾT & PHÒNG THI) ====================
  '🗺️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bản đồ 3D">
    <path d="M10 20 L28 13 L52 22 L70 14 L70 60 L52 68 L28 59 L10 66 Z" fill="#86EFAC" stroke="#15803D" stroke-width="3" stroke-linejoin="round"/>
    <path d="M28 13 L52 22 L52 68 L28 59 Z" fill="#FEF08A" stroke="#15803D" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M18 46 Q32 30 44 42 T62 28" fill="none" stroke="#EF4444" stroke-width="3.5" stroke-dasharray="4 4" stroke-linecap="round"/>
    <circle cx="58" cy="28" r="6" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
  </svg>`,

  '🛡️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Khiên bảo vệ">
    <path d="M40 8 L66 18 V38 C66 56 54 67 40 73 C26 67 14 56 14 38 V18 Z" fill="#2563EB" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round"/>
    <path d="M40 16 L58 23 V38 C58 51 49 60 40 65 C31 60 22 51 22 38 V23 Z" fill="#60A5FA"/>
    <path d="M30 40 L37 47 L51 31" fill="none" stroke="#FEF08A" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  '💵': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Tiền Việt Nam">
    <rect x="8" y="20" width="64" height="40" rx="10" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>
    <rect x="14" y="26" width="52" height="28" rx="6" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>
    <circle cx="40" cy="40" r="10" fill="#16A34A"/>
    <text x="40" y="45" text-anchor="middle" font-size="14" font-weight="900" fill="#FEF08A">đ</text>
    <circle cx="21" cy="40" r="3" fill="#15803D"/><circle cx="59" cy="40" r="3" fill="#15803D"/>
  </svg>`,

  '🌼': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Hoa mai vàng">
    <circle cx="40" cy="20" r="12" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="59" cy="34" r="12" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="52" cy="56" r="12" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="28" cy="56" r="12" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="21" cy="34" r="12" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="40" cy="40" r="11" fill="#F97316" stroke="#C2410C" stroke-width="2"/>
    <ellipse cx="36" cy="36" rx="4" ry="2.5" fill="rgba(255,255,255,0.45)"/>
  </svg>`,

  '📜': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Cuộn thư">
    <rect x="18" y="14" width="44" height="52" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
    <rect x="12" y="12" width="56" height="10" rx="5" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
    <rect x="12" y="58" width="56" height="10" rx="5" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
    <line x1="26" y1="32" x2="54" y2="32" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="26" y1="42" x2="50" y2="42" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="26" y1="51" x2="42" y2="51" stroke="#D97706" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  '✨': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Lấp lánh">
    <path d="M40 8 L46 30 L68 36 L46 42 L40 64 L34 42 L12 36 L34 30 Z" fill="#FACC15" stroke="#D97706" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M62 12 L65 20 L73 23 L65 26 L62 34 L59 26 L51 23 L59 20 Z" fill="#FB7185"/>
    <path d="M18 52 L20 58 L26 60 L20 62 L18 68 L16 62 L10 60 L16 58 Z" fill="#38BDF8"/>
  </svg>`,

  '🌟': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Ngôi sao rực rỡ">
    <path d="M40 9 L49 29 L71 31 L54 46 L59 68 L40 56 L21 68 L26 46 L9 31 L31 29 Z" fill="#FACC15" stroke="#EA580C" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="34" cy="34" r="5" fill="rgba(255,255,255,0.55)"/>
  </svg>`,

  '🌅': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bình minh">
    <rect x="8" y="10" width="64" height="60" rx="16" fill="#FDE68A" stroke="#F59E0B" stroke-width="2.5"/>
    <path d="M22 46 A18 18 0 0 1 58 46 Z" fill="#F97316"/>
    <rect x="8" y="46" width="64" height="24" rx="12" fill="#38BDF8"/>
    <path d="M20 56 Q32 52 44 56 T64 56" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </svg>`,

  '🧸': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Gấu bông">
    <circle cx="22" cy="20" r="10" fill="#B45309"/><circle cx="58" cy="20" r="10" fill="#B45309"/>
    <circle cx="22" cy="20" r="5" fill="#FDE68A"/><circle cx="58" cy="20" r="5" fill="#FDE68A"/>
    <ellipse cx="40" cy="56" rx="18" ry="16" fill="#D97706" stroke="#92400E" stroke-width="2.5"/>
    <ellipse cx="40" cy="58" rx="10" ry="9" fill="#FDE68A"/>
    <circle cx="40" cy="34" r="18" fill="#D97706" stroke="#92400E" stroke-width="2.5"/>
    <ellipse cx="40" cy="39" rx="8" ry="6" fill="#FEF3C7"/>
    <circle cx="33" cy="30" r="3" fill="#0F172A"/><circle cx="47" cy="30" r="3" fill="#0F172A"/>
    <circle cx="40" cy="37" r="3.2" fill="#78350F"/>
  </svg>`,

  '🅰️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Chữ A">
    <rect x="10" y="10" width="60" height="60" rx="18" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
    <rect x="16" y="15" width="26" height="8" rx="4" fill="rgba(255,255,255,0.35)"/>
    <text x="40" y="54" text-anchor="middle" font-size="38" font-weight="900" fill="#FFFFFF" font-family="Nunito, sans-serif">A</text>
  </svg>`,

  '📘': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Sách xanh">
    <rect x="16" y="10" width="48" height="60" rx="10" fill="#2563EB" stroke="#1D4ED8" stroke-width="3"/>
    <rect x="24" y="10" width="40" height="60" rx="8" fill="#3B82F6"/>
    <rect x="30" y="24" width="26" height="8" rx="4" fill="#FEF08A"/>
    <rect x="30" y="38" width="20" height="5" rx="2.5" fill="rgba(255,255,255,0.7)"/>
    <rect x="16" y="58" width="48" height="8" rx="4" fill="#FFFFFF"/>
  </svg>`,

  '🔮': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Quả cầu pha lê">
    <rect x="20" y="58" width="40" height="12" rx="6" fill="#78350F" stroke="#451A03" stroke-width="2.5"/>
    <circle cx="40" cy="36" r="26" fill="#A855F7" stroke="#6B21A8" stroke-width="3"/>
    <ellipse cx="30" cy="24" rx="10" ry="6" transform="rotate(-25 30 24)" fill="rgba(255,255,255,0.52)"/>
    <path d="M46 34 L49 41 L56 44 L49 47 L46 54 L43 47 L36 44 L43 41 Z" fill="#FEF08A"/>
  </svg>`,

  '🏗️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Khối xếp hình">
    <rect x="12" y="42" width="26" height="24" rx="6" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.5"/>
    <rect x="42" y="42" width="26" height="24" rx="6" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
    <rect x="27" y="16" width="26" height="24" rx="6" fill="#F97316" stroke="#C2410C" stroke-width="2.5"/>
    <rect x="31" y="20" width="12" height="5" rx="2.5" fill="rgba(255,255,255,0.45)"/>
  </svg>`,

  '🎓': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Mũ tốt nghiệp">
    <path d="M22 40 V54 C22 61 58 61 58 54 V40 Z" fill="#334155" stroke="#0F172A" stroke-width="2.5"/>
    <polygon points="40,14 72,30 40,46 8,30" fill="#1E293B" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M62 34 V56" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
    <circle cx="62" cy="59" r="5" fill="#F59E0B"/>
  </svg>`,

  '🔗': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Mắt xích ghép âm">
    <rect x="10" y="28" width="36" height="24" rx="12" fill="none" stroke="#3B82F6" stroke-width="8"/>
    <rect x="34" y="28" width="36" height="24" rx="12" fill="none" stroke="#F97316" stroke-width="8"/>
  </svg>`,

  '🕵️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Thám tử">
    <circle cx="34" cy="34" r="20" fill="#BAE6FD" stroke="#0284C7" stroke-width="5"/>
    <ellipse cx="27" cy="27" rx="7" ry="4" transform="rotate(-25 27 27)" fill="rgba(255,255,255,0.65)"/>
    <line x1="48" y1="48" x2="68" y2="68" stroke="#92400E" stroke-width="9" stroke-linecap="round"/>
  </svg>`,

  '🗄️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Tủ phân loại">
    <rect x="14" y="10" width="52" height="60" rx="10" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3"/>
    <rect x="20" y="18" width="40" height="14" rx="5" fill="#DBEAFE"/>
    <rect x="20" y="36" width="40" height="14" rx="5" fill="#DBEAFE"/>
    <rect x="20" y="54" width="40" height="10" rx="4" fill="#DBEAFE"/>
    <rect x="34" y="23" width="12" height="4" rx="2" fill="#1D4ED8"/>
    <rect x="34" y="41" width="12" height="4" rx="2" fill="#1D4ED8"/>
  </svg>`,

  '🎪': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Rạp xiếc">
    <polygon points="40,12 70,38 10,38" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="40,12 52,38 28,38" fill="#FFFFFF"/>
    <rect x="14" y="38" width="52" height="30" rx="6" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2.5"/>
    <path d="M31 68 V50 A9 9 0 0 1 49 50 V68 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
  </svg>`,

  '🔧': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Cờ lê">
    <path d="M22 58 L48 32 A14 14 0 1 1 60 20 L51 29 L58 36 L67 27 A14 14 0 0 1 48 44 L26 66 Z" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round"/>
  </svg>`,

  '💰': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Túi xu vàng">
    <path d="M30 22 L24 12 H56 L50 22 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
    <path d="M28 22 C12 36 12 68 40 68 C68 68 68 36 52 22 Z" fill="#FACC15" stroke="#B45309" stroke-width="3"/>
    <circle cx="40" cy="46" r="10" fill="#F59E0B"/>
    <text x="40" y="51" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">$</text>
  </svg>`,

  '🧪': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Ống nghiệm">
    <path d="M32 12 H48 V34 L62 60 Q64 68 56 68 H24 Q16 68 18 60 L32 34 Z" fill="#E0F2FE" stroke="#0284C7" stroke-width="3" stroke-linejoin="round"/>
    <path d="M24 48 H56 L61 60 Q62 65 56 65 H24 Q18 65 19 60 Z" fill="#34D399"/>
    <circle cx="34" cy="56" r="3" fill="#FFFFFF"/><circle cx="47" cy="53" r="2.5" fill="#FFFFFF"/>
  </svg>`,

  '🗂️': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Hộp thẻ màu">
    <rect x="14" y="18" width="52" height="18" rx="6" fill="#F97316"/>
    <rect x="14" y="26" width="52" height="18" rx="6" fill="#22C55E"/>
    <rect x="12" y="34" width="56" height="34" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3"/>
    <rect x="28" y="45" width="24" height="10" rx="5" fill="#FEF08A"/>
  </svg>`,

  '📋': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bảng kẹp">
    <rect x="16" y="14" width="48" height="56" rx="10" fill="#FDBA74" stroke="#C2410C" stroke-width="3"/>
    <rect x="22" y="22" width="36" height="42" rx="6" fill="#FFFFFF"/>
    <rect x="29" y="8" width="22" height="12" rx="5" fill="#64748B"/>
    <line x1="28" y1="34" x2="52" y2="34" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
    <line x1="28" y1="45" x2="48" y2="45" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
    <line x1="28" y1="56" x2="42" y2="56" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  // ==================== ICON TẾT CỔ TRUYỀN 3D ĐẤT SÉT ====================
  '🧧': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bao lì xì">
    <rect x="18" y="8" width="44" height="64" rx="10" fill="#DC2626" stroke="#991B1B" stroke-width="3"/>
    <path d="M18 18 Q40 38 62 18" fill="#B91C1C" stroke="#FACC15" stroke-width="2.5"/>
    <circle cx="40" cy="34" r="10" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
    <text x="40" y="39" text-anchor="middle" font-size="13" font-weight="900" fill="#991B1B">TẾT</text>
  </svg>`,

  '🌸': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Hoa đào">
    <circle cx="40" cy="20" r="12" fill="#FDA4AF" stroke="#E11D48" stroke-width="2"/>
    <circle cx="59" cy="34" r="12" fill="#FB7185" stroke="#E11D48" stroke-width="2"/>
    <circle cx="52" cy="56" r="12" fill="#FDA4AF" stroke="#E11D48" stroke-width="2"/>
    <circle cx="28" cy="56" r="12" fill="#FB7185" stroke="#E11D48" stroke-width="2"/>
    <circle cx="21" cy="34" r="12" fill="#FDA4AF" stroke="#E11D48" stroke-width="2"/>
    <circle cx="40" cy="40" r="10" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
  </svg>`,

  '🏮': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Đèn lồng đỏ">
    <line x1="40" y1="6" x2="40" y2="16" stroke="#F59E0B" stroke-width="3"/>
    <rect x="28" y="14" width="24" height="7" rx="3" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
    <ellipse cx="40" cy="38" rx="22" ry="19" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
    <ellipse cx="40" cy="38" rx="11" ry="19" fill="none" stroke="#FCA5A5" stroke-width="2" opacity="0.7"/>
    <rect x="28" y="55" width="24" height="7" rx="3" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
    <line x1="40" y1="62" x2="40" y2="74" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  '🫔': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Bánh chưng xanh">
    <rect x="14" y="14" width="52" height="52" rx="12" fill="#22C55E" stroke="#15803D" stroke-width="3"/>
    <rect x="20" y="20" width="40" height="40" rx="8" fill="#4ADE80"/>
    <rect x="14" y="36" width="52" height="8" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>
    <rect x="36" y="14" width="8" height="52" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>
  </svg>`,

  '🦁': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Múa lân">
    <circle cx="40" cy="40" r="28" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
    <circle cx="40" cy="42" r="19" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/>
    <circle cx="32" cy="36" r="5" fill="#0F172A"/><circle cx="48" cy="36" r="5" fill="#0F172A"/>
    <circle cx="33.5" cy="34.5" r="1.8" fill="#FFFFFF"/><circle cx="49.5" cy="34.5" r="1.8" fill="#FFFFFF"/>
    <path d="M28 50 Q40 58 52 50" fill="none" stroke="#DC2626" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="40" cy="14" r="7" fill="#FACC15" stroke="#B91C1C" stroke-width="2"/>
  </svg>`,

  '🎆': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Pháo hoa">
    <rect x="8" y="8" width="64" height="64" rx="18" fill="#1E1B4B"/>
    <g stroke-width="4" stroke-linecap="round">
      <line x1="40" y1="40" x2="40" y2="16" stroke="#FACC15"/>
      <line x1="40" y1="40" x2="60" y2="24" stroke="#FB7185"/>
      <line x1="40" y1="40" x2="62" y2="46" stroke="#38BDF8"/>
      <line x1="40" y1="40" x2="46" y2="62" stroke="#FDE047"/>
      <line x1="40" y1="40" x2="22" y2="56" stroke="#4ADE80"/>
      <line x1="40" y1="40" x2="18" y2="30" stroke="#F472B6"/>
    </g>
    <circle cx="40" cy="40" r="6" fill="#FFFFFF"/>
  </svg>`,

  // 🦇 Dơi tím dễ thương (Hồ sơ Mortis / Mầm non)
  '🦇': () => `<svg class="clay-svg-icon" viewBox="0 0 80 80" aria-label="Chú dơi dễ thương">
    <path d="M10 34 Q18 18 32 32 L32 48 Q20 42 10 48 Z" fill="#6D28D9" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M70 34 Q62 18 48 32 L48 48 Q60 42 70 48 Z" fill="#6D28D9" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="40" cy="42" rx="13" ry="15" fill="#7C3AED" stroke="#4C1D95" stroke-width="2.5"/>
    <polygon points="32,29 35,19 39,29" fill="#7C3AED" stroke="#4C1D95" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="41,29 45,19 48,29" fill="#7C3AED" stroke="#4C1D95" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="35" cy="39" r="3" fill="#FEF08A"/><circle cx="45" cy="39" r="3" fill="#FEF08A"/>
    <circle cx="35" cy="39" r="1.4" fill="#0F172A"/><circle cx="45" cy="39" r="1.4" fill="#0F172A"/>
  </svg>`
};
