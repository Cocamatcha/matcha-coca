// Bộ xây dựng ngân hàng >= 40 câu / màn / thẻ KHÔNG TRÙNG LẶP cho từng tập trong 20 Tập Mầm non
// Đảm bảo mỗi câu có qid ổn định (wbXX_qYY) để lưu tiến độ & loại dần câu bé đã làm đúng

// Seeded PRNG (Mulberry32) để mỗi tập luôn có bộ 40 câu cố định, không bị xáo mất qid khi tải lại trang
function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const ITEMS_CATALOG = [
  { v: '🐘', name: 'Chú voi', cat: 'animal', size: 10, color: 'gray', env: 'land' },
  { v: '🦒', name: 'Hươu cao cổ', cat: 'animal', size: 9, color: 'yellow', env: 'land' },
  { v: '🐻', name: 'Chú gấu', cat: 'animal', size: 8, color: 'brown', env: 'land' },
  { v: '🐶', name: 'Chú chó', cat: 'animal', size: 5, color: 'brown', env: 'land' },
  { v: '🐱', name: 'Chú mèo', cat: 'animal', size: 4, color: 'yellow', env: 'land' },
  { v: '🐰', name: 'Chú thỏ', cat: 'animal', size: 3, color: 'white', env: 'land' },
  { v: '🦆', name: 'Chú vịt', cat: 'animal', size: 3, color: 'yellow', env: 'water' },
  { v: '🐭', name: 'Chú chuột', cat: 'animal', size: 1, color: 'gray', env: 'land' },
  { v: '🦉', name: 'Cú mèo', cat: 'animal', size: 4, color: 'brown', env: 'sky' },
  { v: '🦊', name: 'Chú cáo', cat: 'animal', size: 5, color: 'orange', env: 'land' },
  { v: '🐸', name: 'Chú ếch', cat: 'animal', size: 2, color: 'green', env: 'water' },
  { v: '🐢', name: 'Chú rùa', cat: 'animal', size: 3, color: 'green', env: 'water' },
  { v: '🐟', name: 'Cá vàng', cat: 'animal', size: 2, color: 'orange', env: 'water' },
  { v: '🐙', name: 'Bạch tuộc', cat: 'animal', size: 5, color: 'pink', env: 'water' },
  { v: '🐬', name: 'Cá heo', cat: 'animal', size: 8, color: 'blue', env: 'water' },
  { v: '🦋', name: 'Bươm bướm', cat: 'animal', size: 1, color: 'blue', env: 'sky' },
  { v: '🐝', name: 'Ong mật', cat: 'animal', size: 1, color: 'yellow', env: 'sky' },
  { v: '🦅', name: 'Đại bàng', cat: 'animal', size: 6, color: 'brown', env: 'sky' },
  { v: '🍎', name: 'Quả táo', cat: 'fruit', size: 2, color: 'red', env: 'food' },
  { v: '🍌', name: 'Quả chuối', cat: 'fruit', size: 2, color: 'yellow', env: 'food' },
  { v: '🍓', name: 'Dâu tây', cat: 'fruit', size: 1, color: 'red', env: 'food' },
  { v: '🍉', name: 'Dưa hấu', cat: 'fruit', size: 6, color: 'green', env: 'food' },
  { v: '🍇', name: 'Chùm nho', cat: 'fruit', size: 3, color: 'purple', env: 'food' },
  { v: '🍊', name: 'Quả cam', cat: 'fruit', size: 2, color: 'orange', env: 'food' },
  { v: '🍋', name: 'Quả chanh', cat: 'fruit', size: 2, color: 'yellow', env: 'food' },
  { v: '🍕', name: 'Bánh Pizza', cat: 'food', size: 4, color: 'orange', env: 'food' },
  { v: '🍔', name: 'Bánh kẹp', cat: 'food', size: 3, color: 'brown', env: 'food' },
  { v: '🍦', name: 'Que kem', cat: 'food', size: 2, color: 'pink', env: 'food' },
  { v: '🎂', name: 'Bánh sinh nhật', cat: 'food', size: 5, color: 'pink', env: 'food' },
  { v: '🧁', name: 'Bánh cupcake', cat: 'food', size: 2, color: 'pink', env: 'food' },
  { v: '🚗', name: 'Ô tô đỏ', cat: 'vehicle', size: 8, color: 'red', env: 'land' },
  { v: '✈️', name: 'Máy bay', cat: 'vehicle', size: 10, color: 'blue', env: 'sky' },
  { v: '🚢', name: 'Tàu thủy', cat: 'vehicle', size: 10, color: 'blue', env: 'water' },
  { v: '🚌', name: 'Xe buýt', cat: 'vehicle', size: 9, color: 'yellow', env: 'land' },
  { v: '🚲', name: 'Xe đạp', cat: 'vehicle', size: 5, color: 'blue', env: 'land' },
  { v: '🚒', name: 'Xe cứu hỏa', cat: 'vehicle', size: 9, color: 'red', env: 'land' },
  { v: '🚂', name: 'Tàu hỏa', cat: 'vehicle', size: 10, color: 'red', env: 'land' },
  { v: '🚁', name: 'Trực thăng', cat: 'vehicle', size: 8, color: 'blue', env: 'sky' },
  { v: '🎒', name: 'Cặp sách', cat: 'school', size: 4, color: 'blue', env: 'school' },
  { v: '📖', name: 'Quyển sách', cat: 'school', size: 3, color: 'blue', env: 'school' },
  { v: '✏️', name: 'Bút chì', cat: 'school', size: 1, color: 'yellow', env: 'school' },
  { v: '📏', name: 'Thước kẻ', cat: 'school', size: 2, color: 'yellow', env: 'school' },
  { v: '⚽', name: 'Quả bóng đá', cat: 'toy', size: 3, color: 'white', env: 'toy' },
  { v: '🎈', name: 'Bóng bay đỏ', cat: 'toy', size: 2, color: 'red', env: 'sky' },
  { v: '🎁', name: 'Hộp quà', cat: 'toy', size: 4, color: 'red', env: 'toy' },
  { v: '🤖', name: 'Robot', cat: 'toy', size: 5, color: 'blue', env: 'toy' },
  { v: '⭐', name: 'Ngôi sao', cat: 'nature', size: 5, color: 'yellow', env: 'sky' },
  { v: '🌙', name: 'Mặt trăng', cat: 'nature', size: 7, color: 'yellow', env: 'sky' },
  { v: '☀️', name: 'Mặt trời', cat: 'nature', size: 9, color: 'yellow', env: 'sky' },
  { v: '🌈', name: 'Cầu vồng', cat: 'nature', size: 9, color: 'rainbow', env: 'sky' },
  { v: '🌻', name: 'Hoa hướng dương', cat: 'nature', size: 3, color: 'yellow', env: 'land' },
  { v: '🌳', name: 'Cây xanh', cat: 'nature', size: 9, color: 'green', env: 'land' }
];

// Kiểm tra 1 mê cung 5x5 có đường đi từ S -> tất cả I -> G (BFS)
function isMazeSolvable(map) {
  const R = map.length;
  const C = map[0].length;
  let start = null;
  let goal = null;
  const items = [];
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (map[r][c] === 'S') start = [r, c];
      if (map[r][c] === 'G') goal = [r, c];
      if (map[r][c] === 'I') items.push(`${r},${c}`);
    }
  }
  if (!start || !goal) return false;
  const vis = new Set([`${start[0]},${start[1]}`]);
  const q = [start];
  while (q.length) {
    const [r, c] = q.shift();
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const nr = r + dr;
      const nc = c + dc;
      const k = `${nr},${nc}`;
      if (nr >= 0 && nr < R && nc >= 0 && nc < C && map[nr][nc] !== '1' && !vis.has(k)) {
        vis.add(k);
        q.push([nr, nc]);
      }
    }
  }
  if (!vis.has(`${goal[0]},${goal[1]}`)) return false;
  return items.every(k => vis.has(k));
}

// Sinh 1 mê cung 5x5 giải được hoàn toàn từ đường đi ngẫu nhiên (deterministic theo rng)
function generateSolvableMaze5x5(rng, itemCount = 0) {
  for (let attempt = 0; attempt < 80; attempt++) {
    const map = Array.from({ length: 5 }, () => Array(5).fill('1'));
    // Carving a guaranteed winding path from (0,0) to (4,4)
    let r = 0, c = 0;
    const path = [[0, 0]];
    map[0][0] = '0';
    let steps = 0;
    while ((r !== 4 || c !== 4) && steps < 30) {
      steps++;
      const moves = [];
      if (c < 4) moves.push([r, c + 1], [r, c + 1]);
      if (r < 4) moves.push([r + 1, c], [r + 1, c]);
      if (c > 0 && rng() < 0.35) moves.push([r, c - 1]);
      if (r > 0 && rng() < 0.35) moves.push([r - 1, c]);
      const [nr, nc] = moves[Math.floor(rng() * moves.length)];
      r = nr;
      c = nc;
      if (map[r][c] === '1') {
        map[r][c] = '0';
        path.push([r, c]);
      }
    }
    // Thêm 2-3 nhánh giả để tăng độ thú vị
    for (let b = 0; b < 3; b++) {
      const rr = Math.floor(rng() * 5);
      const cc = Math.floor(rng() * 5);
      if (map[rr][cc] === '1') map[rr][cc] = '0';
    }
    map[0][0] = 'S';
    map[4][4] = 'G';
    const inner = path.slice(1, -1);
    const chosenItems = seededShuffle(inner, rng).slice(0, itemCount);
    chosenItems.forEach(([ir, ic]) => { map[ir][ic] = 'I'; });
    if (isMazeSolvable(map)) return map;
  }
  // Safe fallback guaranteed solvable
  return [
    ['S', '0', '0', '1', '1'],
    ['1', '1', '0', '1', '1'],
    ['1', '0', '0', '0', '1'],
    ['1', '0', '1', '0', '1'],
    ['1', '0', '0', '0', 'G']
  ];
}

// Mở rộng tự động từng tập lên tối thiểu 40 câu / màn / thẻ KHÔNG TRÙNG LẶP
export function expandWorkbookTo40(wb) {
  const TARGET = 40;
  const rng = createRng(wb.workbookNumber * 9973 + 137);
  const prefix = `${wb.id}_q`;

  // 1. SPOT-HIDDEN (Tập 1: Nhà Quan Sát Nhí & Tập 9: Cánh Cửa Bí Mật)
  if (wb.type === 'spot-hidden') {
    const rounds = (wb.rounds || []).map((r, i) => ({ ...r, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const usedKeys = new Set(rounds.map(r => r.prompt));

    if (wb.workbookNumber === 1) {
      // Tìm 2 hoặc 3 hình giống nhau trong bảng 3x3
      let idx = 0;
      while (rounds.length < TARGET && idx < 300) {
        const target = ITEMS_CATALOG[idx % ITEMS_CATALOG.length];
        const count = (idx % 2 === 0) ? 3 : 2;
        const prompt = `Thử thách ${rounds.length + 1}: Bé hãy tìm đủ ${count} hình ${target.name} ${target.v} trong bảng!`;
        idx++;
        if (usedKeys.has(prompt)) continue;
        usedKeys.add(prompt);
        const others = seededShuffle(ITEMS_CATALOG.filter(x => x.v !== target.v), rng).slice(0, 9 - count).map(x => x.v);
        const grid = seededShuffle([...Array(count).fill(target.v), ...others], rng);
        rounds.push({
          qid: `${prefix}${String(rounds.length + 1).padStart(2, '0')}`,
          prompt,
          speak: `Bé hãy tìm đủ ${count} hình ${target.name} trong bảng nhé!`,
          targetVisual: target.v,
          targetCount: count,
          grid
        });
      }
    } else {
      // Tập 9: Tìm 1 hình khác nhóm/khác loại
      const groups = [
        { label: 'con vật', items: ITEMS_CATALOG.filter(x => x.cat === 'animal') },
        { label: 'hoa quả', items: ITEMS_CATALOG.filter(x => x.cat === 'fruit') },
        { label: 'phương tiện', items: ITEMS_CATALOG.filter(x => x.cat === 'vehicle') },
        { label: 'đồ dùng học tập', items: ITEMS_CATALOG.filter(x => x.cat === 'school') },
        { label: 'đồ ăn', items: ITEMS_CATALOG.filter(x => x.cat === 'food' || x.cat === 'fruit') }
      ];
      let gIdx = 0;
      while (rounds.length < TARGET && gIdx < 300) {
        const g = groups[gIdx % groups.length];
        const oddPool = ITEMS_CATALOG.filter(x => !g.items.some(m => m.v === x.v));
        const odd = oddPool[Math.floor(rng() * oddPool.length)];
        const prompt = `Cánh cửa ${rounds.length + 1}: Tìm 1 hình KHÔNG PHẢI là ${g.label} (${odd.name} đang trốn)!`;
        const cleanPrompt = `Cánh cửa ${rounds.length + 1}: Tìm 1 hình KHÔNG PHẢI là ${g.label}!`;
        gIdx++;
        const sig = `${g.label}_${odd.v}`;
        if (usedKeys.has(sig)) continue;
        usedKeys.add(sig);
        const fillers = [];
        for (let k = 0; k < 8; k++) fillers.push(g.items[(gIdx + k) % g.items.length].v);
        const grid = seededShuffle([odd.v, ...fillers], rng);
        rounds.push({
          qid: `${prefix}${String(rounds.length + 1).padStart(2, '0')}`,
          prompt: cleanPrompt,
          speak: `Cánh cửa số ${rounds.length + 1}! Tìm một hình không phải là ${g.label} nhé!`,
          targetVisual: odd.v,
          targetCount: 1,
          grid
        });
      }
    }
    return { ...wb, totalItems: rounds.length, rounds };
  }

  // 2. SHADOW-MATCH (Tập 2: Thám Tử Bóng Đen & Tập 11: Xưởng Sửa Hình)
  if (wb.type === 'shadow-match') {
    const rounds = (wb.rounds || []).map((r, i) => ({ ...r, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const usedTargets = new Set(rounds.map(r => r.targetVisual));
    const pool = seededShuffle(ITEMS_CATALOG, rng);
    const isRepair = wb.workbookNumber === 11;

    for (const item of pool) {
      if (rounds.length >= TARGET) break;
      if (usedTargets.has(item.v)) continue;
      usedTargets.add(item.v);
      const dist = seededShuffle(ITEMS_CATALOG.filter(x => x.v !== item.v), rng).slice(0, 2);
      const opts = seededShuffle([item, ...dist], rng);
      const ids = ['a', 'b', 'c'];
      const labels = isRepair ? ['Khuôn A', 'Khuôn B', 'Khuôn C'] : ['Bóng A', 'Bóng B', 'Bóng C'];
      const ansIdx = opts.findIndex(o => o.v === item.v);
      rounds.push({
        qid: `${prefix}${String(rounds.length + 1).padStart(2, '0')}`,
        prompt: isRepair
          ? `Màn ${rounds.length + 1}: Tìm đúng khuôn hình để sửa ${item.name.toUpperCase()}!`
          : `Màn ${rounds.length + 1}: Bóng đen nào là của ${item.name.toUpperCase()}?`,
        speak: isRepair
          ? `Bé hãy chọn đúng khuôn hình để sửa ${item.name} nhé!`
          : `Bé hãy soi kỹ xem bóng đen nào là của ${item.name} nhé!`,
        targetVisual: item.v,
        targetLabel: item.name,
        options: opts.map((o, k) => ({ id: ids[k], visual: o.v, label: labels[k] })),
        answer: ids[ansIdx],
        feedback: `Chính xác! Đây đúng là ${isRepair ? 'khuôn' : 'bóng đen'} của ${item.name}!`
      });
    }
    return { ...wb, totalItems: rounds.length, rounds };
  }

  // 3. DRAG-CLASSIFY (Tập 3, Tập 6, Tập 17 -> 40 thẻ phân loại độc nhất, chơi mỗi lượt 8 thẻ)
  if (wb.type === 'drag-classify') {
    const items = (wb.items || []).map((it, i) => ({ ...it, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const bin0 = wb.bins[0].id;
    const bin1 = wb.bins[1].id;
    const extraTemplates = {
      3: [
        ['🍓', 'Dâu tây chín', bin0], ['🍒', 'Quả anh đào', bin0], ['🌹', 'Hoa hồng đỏ', bin0], ['🍄', 'Nấm đỏ', bin0],
        ['🐞', 'Bọ rùa đỏ', bin0], ['🦀', 'Cua biển đỏ', bin0], ['🌶️', 'Quả ớt đỏ', bin0], ['🍅', 'Cà chua đỏ', bin0],
        ['🧣', 'Khăn len đỏ', bin0], ['🎈', 'Bóng bay đỏ tươi', bin0], ['🥊', 'Găng tay đỏ', bin0], ['❤️', 'Trái tim đỏ', bin0],
        ['🍒', 'Chùm cherry', bin0], ['🍎', 'Táo đỏ tươi', bin0], ['🚒', 'Xe chữa cháy', bin0],
        ['🌊', 'Sóng biển xanh', bin1], ['🐋', 'Cá voi xanh dương', bin1], ['🦋', 'Bướm xanh', bin1], ['🚙', 'Xe hơi xanh', bin1],
        ['📘', 'Sách bìa xanh', bin1], ['🧵', 'Cuộn chỉ xanh', bin1], ['🫐', 'Quả việt quất', bin1], ['🛋️', 'Ghế sofa xanh', bin1],
        ['👖', 'Quần jean xanh', bin1], ['🧊', 'Viên đá lạnh', bin1], ['🌐', 'Quả địa cầu', bin1], ['🥏', 'Đĩa bay xanh', bin1],
        ['🟦', 'Hình vuông xanh', bin1], ['🔵', 'Hình tròn xanh', bin1], ['🎽', 'Áo thể thao xanh', bin1]
      ],
      6: [
        ['🍇', 'Chùm nho ngọt', bin0], ['🍊', 'Quả cam tươi', bin0], ['🍋', 'Quả chanh vàng', bin0], ['🥭', 'Quả xoài chín', bin0],
        ['🍍', 'Quả dứa thơm', bin0], ['🍒', 'Quả cherry', bin0], ['🍑', 'Quả đào', bin0], ['🍐', 'Quả lê', bin0],
        ['🍔', 'Bánh kẹp thịt', bin0], ['🌭', 'Bánh xúc xích', bin0], ['🍟', 'Khoai tây chiên', bin0], ['🥪', 'Bánh mì lát', bin0],
        ['🎂', 'Bánh sinh nhật', bin0], ['🧁', 'Bánh cupcake', bin0], ['🍦', 'Kem ốc quế', bin0],
        ['🚕', 'Xe taxi vàng', bin1], ['🚙', 'Xe gia đình', bin1], ['🚓', 'Xe cảnh sát', bin1], ['🚑', 'Xe cứu thương', bin1],
        ['🚒', 'Xe cứu hỏa', bin1], ['🚜', 'Máy cày nông trại', bin1], ['🚂', 'Đầu máy tàu hỏa', bin1], ['🚁', 'Máy bay trực thăng', bin1],
        ['⛵', 'Thuyền buồm', bin1], ['🚤', 'Ca nô lướt sóng', bin1], ['🛵', 'Xe máy tay ga', bin1], ['🚚', 'Xe tải chở hàng', bin1],
        ['🚐', 'Xe tải nhỏ', bin1], ['🚀', 'Tên lửa vũ trụ', bin1], ['🛶', 'Thuyền gỗ', bin1]
      ],
      17: [
        ['🐦', 'Chim sẻ nhỏ', bin0], ['🐥', 'Chim non vỗ cánh', bin0], ['🦜', 'Chú vẹt màu sắc', bin0], ['🦩', 'Chim hồng hạc', bin0],
        ['🕊️', 'Chim bồ câu', bin0], ['🦢', 'Thiên nga bay', bin0], ['🦇', 'Chú dơi đêm', bin0], ['🐞', 'Bọ rùa có cánh', bin0],
        ['🦟', 'Chuồn chuồn nhỏ', bin0], ['🚁', 'Trực thăng bay', bin0], ['🚀', 'Tên lửa bay cao', bin0], ['🎈', 'Khinh khí cầu', bin0],
        ['🪁', 'Cánh diều bay', bin0], ['🛸', 'Đĩa bay vũ trụ', bin0], ['🕊️', 'Bồ câu trắng', bin0],
        ['🐟', 'Cá vàng bơi', bin1], ['🐠', 'Cá nhiệt đới', bin1], ['🐡', 'Cá nóc tròn', bin1], ['🦈', 'Cá mập đại dương', bin1],
        ['🐳', 'Cá voi xanh', bin1], ['🐋', 'Cá voi lưng gù', bin1], ['🦭', 'Hải cẩu dễ thương', bin1], ['🦞', 'Tôm hùm biển', bin1],
        ['🦐', 'Chú tôm hồng', bin1], ['🦑', 'Mực ống bơi', bin1], ['🪼', 'Sứa biển phát sáng', bin1], ['🪸', 'San hô đáy biển', bin1],
        ['⛵', 'Thuyền buồm biển', bin1], ['🚤', 'Ca nô nước', bin1], ['🤿', 'Thợ lặn biển', bin1]
      ]
    };

    const extras = extraTemplates[wb.workbookNumber] || [];
    for (const [vis, lbl, b] of extras) {
      if (items.length >= TARGET) break;
      if (items.some(x => x.label === lbl)) continue;
      items.push({
        id: `${wb.id}_i${items.length + 1}`,
        qid: `${prefix}${String(items.length + 1).padStart(2, '0')}`,
        visual: vis,
        label: lbl,
        bin: b
      });
    }
    return { ...wb, totalItems: items.length, items };
  }

  // 4. MEMORY-MATCH (Tập 7, Tập 14, Tập 16 -> 40 cặp độc nhất, chơi mỗi lượt 5 cặp = 10 thẻ)
  if (wb.type === 'memory-match') {
    const pairs = (wb.pairs || []).map((p, i) => ({ ...p, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const usedLabels = new Set(pairs.map(p => p.label));
    if (wb.workbookNumber === 14) {
      // Cặp đôi liên kết logic độc đáo
      const logicPairs = [
        ['🐶', '🦴', 'Chó & Xương'], ['🐮', '🥛', 'Bò & Sữa'], ['🐓', '🥚', 'Gà & Trứng'], ['🐵', '🍌', 'Khỉ & Chuối'],
        ['🐼', '🎋', 'Gấu trúc & Tre'], ['🐸', '🪷', 'Ếch & Hoa sen'], ['🐿️', '🌰', 'Sóc & Hạt dẻ'], ['🐦', '🪹', 'Chim & Tổ'],
        ['☀️', '🕶️', 'Nắng & Kính râm'], ['❄️', '🧤', 'Lạnh & Găng tay'], ['🌙', '⭐', 'Trăng & Sao'], ['🌊', '⛵', 'Biển & Thuyền'],
        ['🌳', '🍃', 'Cây & Lá'], ['🌸', '🦋', 'Hoa & Bướm'], ['🔥', '🚒', 'Lửa & Xe cứu hỏa'], ['⚽', '🥅', 'Bóng & Khung thành'],
        ['🖌️', '🎨', 'Cọ & Bảng màu'], ['🪥', '🦷', 'Bàn chải & Răng'], ['🧼', '🙌', 'Xà phòng & Tay'], ['🛏️', '😴', 'Giường & Giấc ngủ'],
        ['🍽️', '🥄', 'Đĩa & Thìa'], ['🎂', '🕯️', 'Bánh kem & Nến'], ['✉️', '📮', 'Thư & Hòm thư'], ['👑', '🏰', 'Vương miện & Lâu đài'],
        ['🎸', '🎵', 'Đàn & Nốt nhạc'], ['📷', '🖼️', 'Máy ảnh & Bức tranh'], ['🩺', '👩‍⚕️', 'Ống nghe & Bác sĩ'], ['🍳', '👨‍🍳', 'Chảo & Đầu bếp'],
        ['🎒', '🏫', 'Cặp sách & Trường học'], ['🚗', '⛽', 'Ô tô & Trạm xăng'], ['✈️', '☁️', 'Máy bay & Đám mây'], ['🚂', '🛤️', 'Tàu hỏa & Đường ray'],
        ['🔨', '🪵', 'Búa & Gỗ'], ['✂️', '📄', 'Kéo & Giấy'], ['👓', '👀', 'Kính & Đôi mắt'], ['👟', '🦶', 'Giày & Bàn chân']
      ];
      for (const [a, b, label] of logicPairs) {
        if (pairs.length >= TARGET) break;
        if (usedLabels.has(label)) continue;
        usedLabels.add(label);
        pairs.push({ id: `${wb.id}_p${pairs.length + 1}`, qid: `${prefix}${String(pairs.length + 1).padStart(2, '0')}`, a, b, label });
      }
    } else {
      for (const item of ITEMS_CATALOG) {
        if (pairs.length >= TARGET) break;
        if (usedLabels.has(item.name)) continue;
        usedLabels.add(item.name);
        pairs.push({ id: `${wb.id}_p${pairs.length + 1}`, qid: `${prefix}${String(pairs.length + 1).padStart(2, '0')}`, a: item.v, b: item.v, label: item.name });
      }
    }
    return { ...wb, totalItems: pairs.length, pairs };
  }

  // 5. MAZE-GRID (Tập 10 & Tập 19 -> 40 màn mê cung độc nhất, đều được kiểm tra giải được bằng BFS!)
  if (wb.type === 'maze-grid') {
    const levels = (wb.levels || []).map((l, i) => ({ ...l, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
    const isRobot = wb.workbookNumber === 19;
    const themes = isRobot
      ? [
          { player: '🤖', goal: '⚡', wall: '📦', item: '🔋', itemLabel: 'viên pin', desc: 'lấy pin về trạm sạc' },
          { player: '🤖', goal: '🚀', wall: '🪨', item: '⭐', itemLabel: 'ngôi sao', desc: 'thu thập sao năng lượng về bệ phóng' },
          { player: '🤖', goal: '🏆', wall: '⚙️', item: '💎', itemLabel: 'viên ngọc', desc: 'nhặt ngọc về đích vô địch' },
          { player: '🤖', goal: '🛸', wall: '🧱', item: '🔑', itemLabel: 'chìa khóa', desc: 'lấy chìa khóa mở phi thuyền' }
        ]
      : [
          { player: '☁️', goal: '🏠', wall: '🌲', item: '⭐', itemLabel: 'ngôi sao', desc: 'về ngôi nhà cầu vồng' },
          { player: '🐰', goal: '🥕', wall: '🌿', item: '🌸', itemLabel: 'bông hoa', desc: 'tìm giỏ cà rốt ngon lành' },
          { player: '🐱', goal: '🧶', wall: '📦', item: '🐟', itemLabel: 'con cá nhỏ', desc: 'tìm cuộn len nhiều màu' },
          { player: '🚗', goal: '🏁', wall: '🚧', item: '⭐', itemLabel: 'ngôi sao', desc: 'tránh đường sửa về đích' },
          { player: '🐟', goal: '🪸', wall: '🕸️', item: '💎', itemLabel: 'viên ngọc', desc: 'tránh lưới về rạn san hô' },
          { player: '☁️', goal: '🏰', wall: '💧', item: '💎', itemLabel: 'viên đá cầu vồng', desc: 'tránh vũng nước về lâu đài' }
        ];

    while (levels.length < TARGET) {
      const idx = levels.length + 1;
      const th = themes[idx % themes.length];
      const itemCount = idx <= 15 ? 0 : idx <= 28 ? 1 : idx <= 35 ? 2 : 3;
      const map = generateSolvableMaze5x5(rng, itemCount);
      levels.push({
        qid: `${prefix}${String(idx).padStart(2, '0')}`,
        pageRef: isRobot ? `Nhiệm vụ Robot ${idx}` : `Mê cung số ${idx}`,
        title: isRobot ? `Lập trình Robot chặng ${idx}` : `Hành trình Cầu Vồng ${idx}`,
        task: itemCount > 0
          ? `Dẫn ${th.player} nhặt đủ ${itemCount} ${th.itemLabel} ${th.item}, tránh ${th.wall} rồi ${th.desc} ${th.goal}!`
          : `Dẫn ${th.player} tránh vật cản ${th.wall} để ${th.desc} ${th.goal}!`,
        speak: itemCount > 0
          ? `Màn ${idx}! Bé hãy thu thập đủ ${itemCount} ${th.itemLabel} rồi đi về đích nhé!`
          : `Màn ${idx}! Bé hãy tìm đường tránh vật cản để đi về đích nhé!`,
        parentTip: 'Khuyến khích bé nhìn trước 2–3 ô để chọn lối đi không bị cụt.',
        player: th.player,
        goal: th.goal,
        wallIcon: th.wall,
        ...(itemCount > 0 ? { itemIcon: th.item, itemLabel: th.itemLabel } : {}),
        map
      });
    }
    return { ...wb, totalItems: levels.length, levels };
  }

  // 6. IMAGE-CHOICE (Tập 4, 5, 8, 12, 13, 15, 18, 20 -> đủ 40 câu KHÔNG TRÙNG LẶP theo đúng chủ đề từng tập!)
  const questions = (wb.questions || []).map((q, i) => ({ ...q, qid: `${prefix}${String(i + 1).padStart(2, '0')}` }));
  const usedPrompts = new Set(questions.map(q => q.prompt));

  function pushUnique(q) {
    if (questions.length >= TARGET || usedPrompts.has(q.prompt)) return false;
    usedPrompts.add(q.prompt);
    questions.push({ ...q, qid: `${prefix}${String(questions.length + 1).padStart(2, '0')}` });
    return true;
  }

  const numEmojis = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
  const ids3 = ['a', 'b', 'c'];

  let guard = 0;
  while (questions.length < TARGET && guard < 400) {
    guard++;
    const n = questions.length + 1;

    if (wb.workbookNumber === 4 || wb.workbookNumber === 15) {
      // Vị trí & Không gian 3D đất sét đầy đủ 5 nhóm: Trên–Dưới, Trong–Ngoài, Trái–Phải, Ở giữa/Đầu–Cuối, Trước–Sau
      const [a, b, c] = seededShuffle(ITEMS_CATALOG, rng).slice(0, 3);
      const mode = guard % 8;
      if (mode === 0) {
        // Trên bàn
        const opts = rng() > 0.5 ? [a, b] : [b, a];
        pushUnique({
          prompt: `Câu ${n}: Nhìn chiếc bàn gỗ — Vật nào đang đặt Ở TRÊN bàn?`,
          speak: `Nhìn chiếc bàn gỗ nhé! Đố bé vật nào đang đặt ở trên mặt bàn?`,
          scene: { kind: 'on-under', topItem: a.v, bottomItem: b.v },
          options: opts.map((o, k) => ({ id: k === 0 ? 'a' : 'b', visual: o.v, label: o.name })),
          answer: opts[0] === a ? 'a' : 'b',
          feedback: `Giỏi quá! ${a.name} đang đặt ở phía TRÊN mặt bàn.`
        });
      } else if (mode === 1) {
        // Dưới gầm bàn
        const opts = rng() > 0.5 ? [a, b] : [b, a];
        pushUnique({
          prompt: `Câu ${n}: Nhìn chiếc bàn gỗ — Vật nào đang nằm Ở DƯỚI gầm bàn?`,
          speak: `Nhìn chiếc bàn gỗ nhé! Đố bé vật nào đang nằm ở dưới gầm bàn?`,
          scene: { kind: 'on-under', topItem: a.v, bottomItem: b.v },
          options: opts.map((o, k) => ({ id: k === 0 ? 'a' : 'b', visual: o.v, label: o.name })),
          answer: opts[0] === b ? 'a' : 'b',
          feedback: `Chính xác! ${b.name} nằm ở phía DƯỚI gầm bàn.`
        });
      } else if (mode === 2) {
        // Trong hộp
        const opts = rng() > 0.5 ? [a, b] : [b, a];
        pushUnique({
          prompt: `Câu ${n}: Nhìn chiếc hộp đồ chơi — Vật nào đang ở BÊN TRONG hộp?`,
          speak: `Nhìn chiếc hộp đồ chơi nhé! Vật nào đang nằm ở bên trong hộp?`,
          scene: { kind: 'in-out', insideItem: a.v, outsideItem: b.v },
          options: opts.map((o, k) => ({ id: k === 0 ? 'a' : 'b', visual: o.v, label: o.name })),
          answer: opts[0] === a ? 'a' : 'b',
          feedback: `Chuẩn luôn! ${a.name} đang nằm gọn BÊN TRONG chiếc hộp.`
        });
      } else if (mode === 3) {
        // Ngoài hộp
        const opts = rng() > 0.5 ? [a, b] : [b, a];
        pushUnique({
          prompt: `Câu ${n}: Nhìn chiếc hộp đồ chơi — Vật nào đang ở BÊN NGOÀI hộp?`,
          speak: `Nhìn chiếc hộp đồ chơi nhé! Vật nào đang đặt ở bên ngoài hộp?`,
          scene: { kind: 'in-out', insideItem: a.v, outsideItem: b.v },
          options: opts.map((o, k) => ({ id: k === 0 ? 'a' : 'b', visual: o.v, label: o.name })),
          answer: opts[0] === b ? 'a' : 'b',
          feedback: `Tuyệt vời! ${b.name} đặt ở BÊN NGOÀI hộp.`
        });
      } else if (mode === 4) {
        // Bên trái / Bên phải
        const askLeft = (Math.floor(guard / 8) % 2) === 0;
        const target = askLeft ? a : b;
        const opts = rng() > 0.5 ? [a, b] : [b, a];
        pushUnique({
          prompt: `Câu ${n}: Nhìn tranh — Đồ vật nào đang nằm ở ${askLeft ? 'BÊN TRÁI' : 'BÊN PHẢI'}?`,
          speak: `Nhìn tranh nhé! Đồ vật nào đang nằm ở ${askLeft ? 'bên trái' : 'bên phải'}?`,
          scene: { kind: 'left-right', leftItem: a.v, rightItem: b.v },
          options: opts.map((o, k) => ({ id: k === 0 ? 'a' : 'b', visual: o.v, label: o.name })),
          answer: opts[0] === target ? 'a' : 'b',
          feedback: `Đúng rồi! ${target.name} nằm ở ${askLeft ? 'BÊN TRÁI' : 'BÊN PHẢI'}.`
        });
      } else if (mode === 5) {
        // Phía trước / Phía sau hàng rào
        const askFront = (Math.floor(guard / 8) % 2) === 0;
        const target = askFront ? a : b;
        const opts = rng() > 0.5 ? [a, b] : [b, a];
        pushUnique({
          prompt: `Câu ${n}: Nhìn hàng rào gỗ — Hình nào đang ở ${askFront ? 'PHÍA TRƯỚC' : 'PHÍA SAU'} hàng rào?`,
          speak: `Nhìn hàng rào gỗ nhé! Hình nào đang ở ${askFront ? 'phía trước' : 'phía sau'} hàng rào?`,
          scene: { kind: 'front-behind', frontItem: a.v, behindItem: b.v },
          options: opts.map((o, k) => ({ id: k === 0 ? 'a' : 'b', visual: o.v, label: o.name })),
          answer: opts[0] === target ? 'a' : 'b',
          feedback: `Xuất sắc! ${target.name} đang ở ${askFront ? 'PHÍA TRƯỚC' : 'PHÍA SAU'} hàng rào.`
        });
      } else if (mode === 6) {
        // Ở giữa hàng 3 vật
        pushUnique({
          prompt: `Câu ${n}: Nhìn hàng xếp 3 hình — Hình nào đứng Ở GIỮA?`,
          speak: `Trong hàng có ${a.name}, ${b.name} và ${c.name}. Hình nào đứng ở giữa?`,
          scene: { kind: 'row-3', hideLabels: true, items: [a.v, b.v, c.v] },
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: 'b',
          feedback: `Chính xác! ${b.name} đứng ngay Ở GIỮA hàng.`
        });
      } else {
        // Đầu hàng bên trái / Cuối hàng bên phải
        const askFirst = (Math.floor(guard / 8) % 2) === 0;
        const target = askFirst ? a : c;
        pushUnique({
          prompt: `Câu ${n}: Nhìn hàng xếp 3 hình — Hình nào ở ${askFirst ? 'ĐẦU HÀNG (bên trái)' : 'CUỐI HÀNG (bên phải)'}?`,
          speak: `Trong hàng có ${a.name}, ${b.name} và ${c.name}. Hình nào đứng ở ${askFirst ? 'đầu hàng bên trái' : 'cuối hàng bên phải'}?`,
          scene: { kind: 'row-3', hideLabels: true, items: [a.v, b.v, c.v] },
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: askFirst ? 'a' : 'c',
          feedback: `Chuẩn luôn! ${target.name} đứng ở ${askFirst ? 'ĐẦU HÀNG (bên trái)' : 'CUỐI HÀNG (bên phải)'}.`
        });
      }
    } else if (wb.workbookNumber === 5) {
      // Kích thước To – Nhỏ
      const [a, b] = seededShuffle(ITEMS_CATALOG, rng).slice(0, 2);
      if (Math.abs(a.size - b.size) < 3) continue;
      const askBig = guard % 2 === 0;
      const big = a.size > b.size ? a : b;
      const small = a.size > b.size ? b : a;
      const opts = rng() > 0.5 ? [big, small] : [small, big];
      const target = askBig ? big : small;
      pushUnique({
        prompt: `Câu ${n}: Giữa ${opts[0].name} và ${opts[1].name}, vật nào ${askBig ? 'TO HƠN' : 'NHỎ HƠN'}?`,
        speak: `Giữa ${opts[0].name} và ${opts[1].name}, cái nào ${askBig ? 'to hơn' : 'nhỏ hơn'}?`,
        options: opts.map((o, k) => ({ id: k === 0 ? 'a' : 'b', visual: o.v, label: o.name, size: o === big ? 'lg' : 'sm' })),
        answer: opts[0] === target ? 'a' : 'b',
        feedback: `Đúng rồi! ${target.name} ${askBig ? 'to hơn' : 'nhỏ hơn'}!`
      });
    } else if (wb.workbookNumber === 8) {
      // Ga Quy Luật (ABAB, AAB, ABC)
      const [a, b, c] = seededShuffle(ITEMS_CATALOG, rng).slice(0, 3);
      const mode = guard % 3;
      if (mode === 0) {
        pushUnique({
          prompt: `Câu ${n}: Tiếp theo là gì?  ${a.v} ${b.v} ${a.v} ${b.v} ❓`,
          speak: `${a.name}, ${b.name}, ${a.name}, ${b.name}... Tiếp theo là gì?`,
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: 'a',
          feedback: `Chuẩn luôn! Tiếp theo là ${a.name}.`
        });
      } else if (mode === 1) {
        pushUnique({
          prompt: `Câu ${n}: Tiếp theo là gì?  ${a.v} ${a.v} ${b.v} ${a.v} ${a.v} ❓`,
          speak: `Hai ${a.name}, một ${b.name}, hai ${a.name}... Tiếp theo là gì?`,
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: 'b',
          feedback: `Tuyệt vời! Tiếp theo là ${b.name}.`
        });
      } else {
        pushUnique({
          prompt: `Câu ${n}: Tiếp theo là gì?  ${a.v} ${b.v} ${c.v} ${a.v} ${b.v} ❓`,
          speak: `${a.name}, ${b.name}, ${c.name}, ${a.name}, ${b.name}... Tiếp theo là gì?`,
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: 'c',
          feedback: `Xuất sắc! ${c.name} khép lại chu kỳ 3 hình!`
        });
      }
    } else if (wb.workbookNumber === 12) {
      // Chiếc đồng hồ kỳ diệu (Đa dạng 4 dạng: đọc kim đồng hồ, đồng hồ điện tử, thêm 1 giờ, bớt 1 giờ)
      const h = (guard % 10) + 1;
      const mode = Math.floor(guard / 10) % 4;
      const activities = ['thức dậy', 'ăn sáng', 'học vẽ', 'đọc sách', 'ăn trưa', 'ngủ trưa', 'chơi thể thao', 'ăn tối', 'nghe kể chuyện', 'đi ngủ'];
      const act = activities[(guard + mode * 3) % activities.length];
      if (mode === 0) {
        const w1 = h === 10 ? 8 : h + 1;
        const w2 = h === 1 ? 3 : h - 1;
        const opts = seededShuffle([h, w1, w2], rng);
        pushUnique({
          prompt: `Câu ${n}: Đồng hồ chỉ kim ngắn số ${h}, kim dài số 12 (giờ bé ${act}). Là mấy giờ?`,
          speak: `Kim ngắn chỉ số ${h}, kim dài chỉ số mười hai là mấy giờ?`,
          options: opts.map((val, k) => ({ id: ids3[k], visual: numEmojis[val], label: `${val} giờ đúng` })),
          answer: ids3[opts.indexOf(h)],
          feedback: `Chính xác! Kim ngắn số ${h}, kim dài số 12 là ${h} giờ đúng.`
        });
      } else if (mode === 1) {
        const w1 = h === 10 ? 7 : h + 1;
        const w2 = h === 1 ? 4 : h - 1;
        const opts = seededShuffle([h, w1, w2], rng);
        pushUnique({
          prompt: `Câu ${n}: Đồng hồ điện tử hiện ${h}:00 lúc bé ${act}. Đọc là mấy giờ?`,
          speak: `Đồng hồ điện tử hiện ${h} giờ không không. Đọc là mấy giờ?`,
          options: opts.map((val, k) => ({ id: ids3[k], visual: numEmojis[val], label: `${val} giờ` })),
          answer: ids3[opts.indexOf(h)],
          feedback: `Chuẩn luôn! ${h}:00 đọc là ${h} giờ đúng.`
        });
      } else if (mode === 2) {
        const base = (guard % 9) + 1;
        const ans = base + 1;
        const w1 = base;
        const w2 = ans === 10 ? 8 : ans + 1;
        const opts = seededShuffle([ans, w1, w2], rng);
        pushUnique({
          prompt: `Câu ${n}: Bây giờ là ${base} giờ. Thêm 1 giờ nữa (lúc bé ${act}) là mấy giờ?`,
          speak: `Bây giờ là ${base} giờ. Thêm một giờ nữa là mấy giờ?`,
          options: opts.map((val, k) => ({ id: ids3[k], visual: numEmojis[val], label: `${val} giờ` })),
          answer: ids3[opts.indexOf(ans)],
          feedback: `Giỏi quá! ${base} giờ thêm 1 giờ nữa là ${ans} giờ.`
        });
      } else {
        const base = (guard % 8) + 2;
        const ans = base - 1;
        const w1 = base;
        const w2 = base === 9 ? 7 : base + 1;
        const opts = seededShuffle([ans, w1, w2], rng);
        pushUnique({
          prompt: `Câu ${n}: Trước ${base} giờ đúng 1 tiếng (giờ bé ${act}) là mấy giờ?`,
          speak: `Trước ${base} giờ một tiếng là mấy giờ?`,
          options: opts.map((val, k) => ({ id: ids3[k], visual: numEmojis[val], label: `${val} giờ` })),
          answer: ids3[opts.indexOf(ans)],
          feedback: `Xuất sắc! Trước ${base} giờ một tiếng là ${ans} giờ.`
        });
      }
    } else if (wb.workbookNumber === 13) {
      // Kho Báu Những Con Số (Đếm 2..9, So sánh, Số liền trước/sau)
      const mode = guard % 3;
      const item = ITEMS_CATALOG[guard % 22];
      if (mode === 0) {
        const cnt = (guard % 8) + 2; // 2..9
        const o = seededShuffle([cnt, cnt === 2 ? 3 : cnt - 1, cnt === 9 ? 7 : cnt + 1], rng);
        pushUnique({
          prompt: `Câu ${n}: Đếm xem có mấy ${item.name}?  ${item.v.repeat(cnt)}`,
          speak: `Bé hãy đếm xem có tất cả mấy ${item.name} nhé!`,
          options: o.map((val, k) => ({ id: ids3[k], visual: numEmojis[val], label: `${val} hình` })),
          answer: ids3[o.indexOf(cnt)],
          feedback: `Đúng rồi! Đếm được đúng ${cnt} ${item.name}!`
        });
      } else if (mode === 1) {
        const a = (guard % 8) + 1;
        const ans = a + 1;
        const o = seededShuffle([ans, a, ans === 10 ? 7 : ans + 1], rng);
        pushUnique({
          prompt: `Câu ${n}: Số liền sau của số ${a} là số mấy?  (${a}, ❓)`,
          speak: `Đứng ngay sau số ${a} là số mấy?`,
          options: o.map((val, k) => ({ id: ids3[k], visual: numEmojis[val], label: `Số ${val}` })),
          answer: ids3[o.indexOf(ans)],
          feedback: `Chính xác! Liền sau số ${a} là số ${ans}.`
        });
      } else {
        const c1 = (guard % 5) + 1;
        const c2 = c1 + 2;
        const swap = guard % 2 === 0;
        pushUnique({
          prompt: `Câu ${n}: Bên nào có NHIỀU ${item.name} hơn?`,
          speak: `Bên nào có nhiều ${item.name} hơn?`,
          options: swap
            ? [{ id: 'a', visual: item.v.repeat(c2), label: `${c2} hình` }, { id: 'b', visual: item.v.repeat(c1), label: `${c1} hình` }]
            : [{ id: 'a', visual: item.v.repeat(c1), label: `${c1} hình` }, { id: 'b', visual: item.v.repeat(c2), label: `${c2} hình` }],
          answer: swap ? 'a' : 'b',
          feedback: `Giỏi lắm! ${c2} nhiều hơn ${c1}.`
        });
      }
    } else if (wb.workbookNumber === 18) {
      // Hồ sơ Ba Manh Mối
      const target = ITEMS_CATALOG[guard % ITEMS_CATALOG.length];
      const catVi = { animal: 'Con vật', fruit: 'Hoa quả', food: 'Đồ ăn', vehicle: 'Phương tiện', school: 'Đồ dùng học tập', toy: 'Đồ chơi', nature: 'Thiên nhiên' }[target.cat] || 'Đồ vật';
      const envVi = { land: 'Ở trên cạn', water: 'Ở dưới nước', sky: 'Ở trên bầu trời', food: 'Dùng để ăn ngon', school: 'Mang đi học', toy: 'Dùng để vui chơi' }[target.env] || 'Rất quen thuộc';
      const dist = seededShuffle(ITEMS_CATALOG.filter(x => x.cat !== target.cat), rng).slice(0, 2);
      const opts = seededShuffle([target, ...dist], rng);
      pushUnique({
        prompt: `Hồ sơ ${n}: (1) Nhóm: ${catVi} • (2) Đặc điểm: ${envVi} • (3) Tên bắt đầu bằng "${target.name[0]}". Là gì?`,
        speak: `Hồ sơ ${n}: Thuộc nhóm ${catVi}, ${envVi}. Đố bé là hình nào?`,
        options: opts.map((o, k) => ({ id: ids3[k], visual: o.v, label: o.name })),
        answer: ids3[opts.indexOf(target)],
        feedback: `Phá án thành công! Đó chính là ${target.name}!`
      });
    } else {
      // Tập 20: Đại Thử Thách Tổng Hợp (mix Đếm, Quy luật, Kích thước, Khác biệt)
      const [a, b, c] = seededShuffle(ITEMS_CATALOG, rng).slice(0, 3);
      const m = guard % 3;
      if (m === 0) {
        const cnt = (guard % 7) + 2;
        const o = seededShuffle([cnt, cnt - 1, cnt + 1], rng);
        pushUnique({
          prompt: `Thử thách ${n} (Đếm số): Có mấy ${a.name}?  ${a.v.repeat(cnt)}`,
          speak: `Thử thách ${n}: Có mấy ${a.name}?`,
          options: o.map((val, k) => ({ id: ids3[k], visual: numEmojis[val], label: `${val} hình` })),
          answer: ids3[o.indexOf(cnt)],
          feedback: `Xuất sắc! Có đúng ${cnt} ${a.name}!`
        });
      } else if (m === 1) {
        pushUnique({
          prompt: `Thử thách ${n} (Quy luật):  ${a.v} ${b.v} ${a.v} ${b.v} ❓`,
          speak: `Thử thách ${n}: ${a.name}, ${b.name}, ${a.name}, ${b.name}... Tiếp theo là gì?`,
          options: [{ id: 'a', visual: a.v, label: a.name }, { id: 'b', visual: b.v, label: b.name }, { id: 'c', visual: c.v, label: c.name }],
          answer: 'a',
          feedback: `Chuẩn luôn! Tiếp theo là ${a.name}!`
        });
      } else {
        const big = a.size >= b.size ? a : b;
        const small = a.size >= b.size ? b : a;
        if (big.size === small.size) continue;
        pushUnique({
          prompt: `Thử thách ${n} (So sánh): Giữa ${big.name} và ${small.name}, bạn nào TO HƠN?`,
          speak: `Thử thách ${n}: Giữa ${big.name} và ${small.name}, cái nào to hơn?`,
          options: [{ id: 'a', visual: big.v, label: big.name, size: 'lg' }, { id: 'b', visual: small.v, label: small.name, size: 'sm' }],
          answer: 'a',
          feedback: `Chính xác! ${big.name} to hơn ${small.name}!`
        });
      }
    }
  }

  return { ...wb, totalItems: questions.length, questions };
}
