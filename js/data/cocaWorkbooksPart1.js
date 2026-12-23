// Bộ 20 Tập Tư Duy Mầm Non — Phần 1: Tập 1 -> Tập 10 (Thầy Bobo & Cô Mây)
// Đã mở rộng đầy đủ 8–10 câu / màn / thẻ cho mỗi tập để bé rèn luyện chuyên sâu

export const cocaWorkbooksPart1 = [
  {
    id: 'wb-01',
    workbookNumber: 1,
    character: 'Thầy Bobo',
    characterIcon: '🐻',
    title: 'Tập 1: Nhà Quan Sát Nhí',
    subtitle: '8 vòng kính lúp tìm hình giống nhau, quan sát chi tiết trong tranh',
    icon: '🔍',
    type: 'spot-hidden',
    stars: 3,
    parentTip: 'Khuyến khích bé quét mắt từ trái sang phải, từ trên xuống dưới để không bỏ sót hình nào.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    rounds: [
      { prompt: 'Vòng 1: Tìm tất cả 3 BÔNG HOA HƯỚNG DƯƠNG 🌻 trong vườn nhé!', speak: 'Bé hãy tìm tất cả ba bông hoa hướng dương trong khu vườn nhé!', targetVisual: '🌻', targetCount: 3, grid: ['🌷', '🌻', '🍀', '🌼', '🌻', '🌹', '🍄', '🌷', '🌻'] },
      { prompt: 'Vòng 2: Tìm tất cả 3 CHÚ BƯỚM 🦋 đang trốn giữa các bạn côn trùng!', speak: 'Bé hãy tìm tất cả ba chú bướm đang trốn nhé!', targetVisual: '🦋', targetCount: 3, grid: ['🐝', '🐞', '🦋', '🐛', '🦋', '🐌', '🦋', '🐜', '🐝'] },
      { prompt: 'Vòng 3: Tìm tất cả 3 CHIẾC CẶP SÁCH 🎒 chuẩn bị đến lớp!', speak: 'Bé hãy chạm vào tất cả ba chiếc cặp sách nhé!', targetVisual: '🎒', targetCount: 3, grid: ['🎒', '📚', '✏️', '🎨', '🎒', '🧸', '⚽', '🎒', '🖍️'] },
      { prompt: 'Vòng 4: Tìm tất cả 3 QUẢ TÁO ĐỎ 🍎 trên đĩa hoa quả!', speak: 'Bé hãy tìm tất cả ba quả táo đỏ thật nhanh nhé!', targetVisual: '🍎', targetCount: 3, grid: ['🍌', '🍎', '🍇', '🍉', '🍓', '🍎', '🍎', '🍊', '🍌'] },
      { prompt: 'Vòng 5: Tìm tất cả 3 NGÔI SAO VÀNG ⭐ trên bầu trời đêm!', speak: 'Trên bầu trời đêm có ba ngôi sao vàng, bé chạm vào đủ ba ngôi sao nhé!', targetVisual: '⭐', targetCount: 3, grid: ['🌙', '☁️', '⭐', '⭐', '☁️', '🌙', '🌧️', '⭐', '☁️'] },
      { prompt: 'Vòng 6: Tìm tất cả 3 CHÚ CHÓ CON 🐶 trong công viên!', speak: 'Bé hãy tìm tất cả ba chú chó con đang chơi đùa nhé!', targetVisual: '🐶', targetCount: 3, grid: ['🐱', '🐶', '🐰', '🐶', '🐻', '🐱', '🦊', '🐰', '🐶'] },
      { prompt: 'Vòng 7: Tìm tất cả 3 CHIẾC Ô TÔ 🚗 trên đường phố!', speak: 'Bé hãy tinh mắt tìm đủ ba chiếc ô tô nhé!', targetVisual: '🚗', targetCount: 3, grid: ['🚌', '🚲', '🚗', '✈️', '🚗', '🚢', '🚗', '🚂', '🚲'] },
      { prompt: 'Vòng 8: Tìm tất cả 3 QUẢ DÂU TÂY 🍓 chín mọng!', speak: 'Vòng cuối cùng! Tìm đủ ba quả dâu tây đỏ mọng nhé!', targetVisual: '🍓', targetCount: 3, grid: ['🍓', '🍒', '🍎', '🍉', '🍓', '🍇', '🍌', '🍊', '🍓'] }
    ]
  },
  {
    id: 'wb-02',
    workbookNumber: 2,
    character: 'Thầy Bobo',
    characterIcon: '🐻',
    title: 'Tập 2: Thám Tử Bóng Đen',
    subtitle: '8 màn soi đường nét, nối hình với đúng bóng đen của nó',
    icon: '🕵️',
    type: 'shadow-match',
    stars: 3,
    parentTip: 'Gợi ý bé nhìn vào các chi tiết đặc trưng như tai dài, vòi voi, cánh máy bay hoặc cổ cao.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    rounds: [
      { prompt: 'Màn 1: Bóng đen nào là của CHÚ VOI?', speak: 'Bé hãy tìm đúng chiếc bóng đen của chú voi nhé!', targetVisual: '🐘', targetLabel: 'Chú voi', options: [{ id: 'a', visual: '🦒', label: 'Bóng A' }, { id: 'b', visual: '🐘', label: 'Bóng B' }, { id: 'c', visual: '🐭', label: 'Bóng C' }], answer: 'b', feedback: 'Xuất sắc! Chiếc vòi dài và đôi tai to chính là bóng của chú voi!' },
      { prompt: 'Màn 2: Tìm đúng bóng đen của MÁY BAY!', speak: 'Đâu là bóng đen của chiếc máy bay?', targetVisual: '✈️', targetLabel: 'Máy bay', options: [{ id: 'a', visual: '🚗', label: 'Bóng A' }, { id: 'b', visual: '🚢', label: 'Bóng B' }, { id: 'c', visual: '✈️', label: 'Bóng C' }], answer: 'c', feedback: 'Chuẩn luôn! Hai cánh rộng hai bên là bóng của máy bay.' },
      { prompt: 'Màn 3: Bóng đen nào là của CHÚ THỎ TAI DÀI?', speak: 'Bé hãy tìm bóng đen của chú thỏ tai dài nhé!', targetVisual: '🐰', targetLabel: 'Chú thỏ', options: [{ id: 'a', visual: '🐰', label: 'Bóng A' }, { id: 'b', visual: '🐱', label: 'Bóng B' }, { id: 'c', visual: '🐻', label: 'Bóng C' }], answer: 'a', feedback: 'Đúng rồi! Đôi tai dài vểnh lên chính là bạn thỏ đấy.' },
      { prompt: 'Màn 4: Tìm bóng đen của CÂY DÙ giúp Thầy Bobo!', speak: 'Đâu là bóng đen của cây dù nào?', targetVisual: '☂️', targetLabel: 'Cây dù', options: [{ id: 'a', visual: '🎈', label: 'Bóng A' }, { id: 'b', visual: '☂️', label: 'Bóng B' }, { id: 'c', visual: '🎩', label: 'Bóng C' }], answer: 'b', feedback: 'Thám tử nhí giỏi quá! Tìm đúng bóng cây dù rồi!' },
      { prompt: 'Màn 5: Tìm bóng đen của HƯƠU CAO CỔ!', speak: 'Bóng đen nào có chiếc cổ dài của hươu cao cổ?', targetVisual: '🦒', targetLabel: 'Hươu cao cổ', options: [{ id: 'a', visual: '🐶', label: 'Bóng A' }, { id: 'b', visual: '🦒', label: 'Bóng B' }, { id: 'c', visual: '🦆', label: 'Bóng C' }], answer: 'b', feedback: 'Chính xác! Chiếc cổ cao vút nhận ra ngay!' },
      { prompt: 'Màn 6: Tìm bóng đen của QUẢ CHUỐI!', speak: 'Bé hãy tìm bóng đen cong dài của quả chuối nhé!', targetVisual: '🍌', targetLabel: 'Quả chuối', options: [{ id: 'a', visual: '🍎', label: 'Bóng A' }, { id: 'b', visual: '🍉', label: 'Bóng B' }, { id: 'c', visual: '🍌', label: 'Bóng C' }], answer: 'c', feedback: 'Tuyệt vời! Quả chuối có dáng cong thật dễ nhận ra.' },
      { prompt: 'Màn 7: Tìm bóng đen của NGÔI SAO 5 CÁNH!', speak: 'Đâu là bóng đen của ngôi sao năm cánh?', targetVisual: '⭐', targetLabel: 'Ngôi sao', options: [{ id: 'a', visual: '⭐', label: 'Bóng A' }, { id: 'b', visual: '🍎', label: 'Bóng B' }, { id: 'c', visual: '🚗', label: 'Bóng C' }], answer: 'a', feedback: 'Đúng rồi! Ngôi sao 5 cánh lấp lánh!' },
      { prompt: 'Màn 8: Tìm bóng đen của CHÚ VỊT VÀNG!', speak: 'Màn cuối cùng! Tìm đúng bóng đen của chú vịt nhé!', targetVisual: '🦆', targetLabel: 'Chú vịt', options: [{ id: 'a', visual: '🐘', label: 'Bóng A' }, { id: 'b', visual: '🐰', label: 'Bóng B' }, { id: 'c', visual: '🦆', label: 'Bóng C' }], answer: 'c', feedback: 'Hoan hô! Bé đã phá đảo cả 8 màn Thám Tử Bóng Đen!' }
    ]
  },
  {
    id: 'wb-03',
    workbookNumber: 3,
    character: 'Thầy Bobo',
    characterIcon: '🐻',
    title: 'Tập 3: Mật Mã Mảnh Ghép – Chiếc Tủ Bí Mật',
    subtitle: '10 thẻ phân loại màu sắc & đồ vật vào đúng ngăn tủ bí mật',
    icon: '🗄️',
    type: 'drag-classify',
    stars: 3,
    instruction: 'Sắp xếp tất cả 10 đồ vật vào đúng 2 ngăn tủ bí mật: Ngăn Màu Đỏ và Ngăn Màu Xanh!',
    speak: 'Bé hãy xếp tất cả mười đồ vật vào đúng ngăn màu đỏ và ngăn màu xanh nhé!',
    parentTip: 'Hỏi bé tên từng đồ vật và màu sắc của nó trước khi bé thả vào ngăn tủ.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    bins: [
      { id: 'red', label: 'Ngăn Màu Đỏ', icon: '🔴', color: '#EF5350' },
      { id: 'blue', label: 'Ngăn Màu Xanh', icon: '🔵', color: '#42A5F5' }
    ],
    items: [
      { id: 'r1', visual: '🍎', label: 'Quả táo đỏ', bin: 'red' },
      { id: 'b1', visual: '🐳', label: 'Cá voi xanh', bin: 'blue' },
      { id: 'r2', visual: '🍓', label: 'Dâu tây', bin: 'red' },
      { id: 'b2', visual: '🧢', label: 'Mũ xanh', bin: 'blue' },
      { id: 'r3', visual: '🚒', label: 'Xe cứu hỏa', bin: 'red' },
      { id: 'b3', visual: '💎', label: 'Kim cương xanh', bin: 'blue' },
      { id: 'r4', visual: '🚗', label: 'Ô tô đỏ', bin: 'red' },
      { id: 'b4', visual: '✈️', label: 'Máy bay xanh', bin: 'blue' },
      { id: 'r5', visual: '🎈', label: 'Bóng bay đỏ', bin: 'red' },
      { id: 'b5', visual: '🐬', label: 'Cá heo xanh', bin: 'blue' }
    ]
  },
  {
    id: 'wb-04',
    workbookNumber: 4,
    character: 'Thầy Bobo',
    characterIcon: '🐻',
    title: 'Tập 4: Thế Giới Vị Trí',
    subtitle: '40 câu tư duy không gian 3D: Trên–Dưới, Trong–Ngoài, Trái–Phải, Trước–Sau, Ở giữa',
    icon: '🧭',
    type: 'image-choice',
    stars: 3,
    parentTip: 'Ba mẹ có thể lấy đồ chơi thật đặt lên trên, xuống dưới hoặc vào trong hộp để bé liên hệ thực tế.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Câu 1: Nhìn tranh — Vật nào đang ở TRÊN bầu trời?', speak: 'Nhìn tranh nhé! Vật nào đang bay ở trên bầu trời?', scene: { kind: 'sky-ground', ground: 'water', topItem: '✈️', bottomItem: '🚢' }, options: [{ id: 'a', visual: '✈️', label: 'Máy bay' }, { id: 'b', visual: '🚢', label: 'Tàu thủy' }], answer: 'a', feedback: 'Đúng rồi! Máy bay bay tít trên bầu trời.' },
      { prompt: 'Câu 2: Nhìn tranh — Bạn nào đang ở DƯỚI nước?', speak: 'Nhìn tranh nhé! Bạn nào đang bơi ở dưới nước?', scene: { kind: 'sky-ground', ground: 'water', topItem: '🦒', bottomItem: '🐙' }, options: [{ id: 'a', visual: '🦒', label: 'Hươu cao cổ' }, { id: 'b', visual: '🐙', label: 'Bạch tuộc' }], answer: 'b', feedback: 'Giỏi quá! Bạch tuộc sống ở dưới đại dương.' },
      { prompt: 'Câu 3: Nhìn chiếc bàn — Vật nào đang đặt ở DƯỚI gầm bàn?', speak: 'Quả táo đặt trên bàn, chiếc hộp nằm dưới bàn. Đố bé vật nào đang nằm ở dưới?', scene: { kind: 'on-under', topItem: '🍎', bottomItem: '📦' }, options: [{ id: 'a', visual: '🍎', label: 'Quả táo' }, { id: 'b', visual: '📦', label: 'Chiếc hộp' }], answer: 'b', feedback: 'Chính xác! Chiếc hộp nằm ở phía dưới gầm bàn.' },
      { prompt: 'Câu 4: Nhìn chiếc hộp — Vật nào đang nằm BÊN TRONG hộp?', speak: 'Nhìn chiếc hộp đồ chơi nhé! Vật nào đang nằm ở bên trong hộp?', scene: { kind: 'in-out', insideItem: '📖', outsideItem: '🎒' }, options: [{ id: 'a', visual: '📖', label: 'Quyển sách' }, { id: 'b', visual: '🎒', label: 'Cặp sách' }], answer: 'a', feedback: 'Chuẩn luôn! Quyển sách nằm gọn ở bên trong hộp.' },
      { prompt: 'Câu 5: Nhìn hàng xếp — Bạn nào đứng ĐẦU HÀNG (bên trái)?', speak: 'Bạn chó, bạn mèo và bạn thỏ xếp hàng. Bạn nào đứng đầu hàng bên trái?', scene: { kind: 'row-3', hideLabels: true, items: ['🐶', '🐱', '🐰'] }, options: [{ id: 'a', visual: '🐶', label: 'Bạn chó' }, { id: 'b', visual: '🐱', label: 'Bạn mèo' }, { id: 'c', visual: '🐰', label: 'Bạn thỏ' }], answer: 'a', feedback: 'Đúng rồi! Bạn chó đứng đầu hàng bên trái.' },
      { prompt: 'Câu 6: Nhìn hàng xếp — Quả nào nằm Ở GIỮA?', speak: 'Táo, chuối và dưa hấu xếp hàng. Quả nào nằm ở giữa?', scene: { kind: 'row-3', hideLabels: true, items: ['🍎', '🍌', '🍉'] }, options: [{ id: 'a', visual: '🍎', label: 'Quả táo' }, { id: 'b', visual: '🍌', label: 'Quả chuối' }, { id: 'c', visual: '🍉', label: 'Dưa hấu' }], answer: 'b', feedback: 'Tuyệt vời! Quả chuối nằm ngay ở giữa.' },
      { prompt: 'Câu 7: Nhìn hàng rào — Bạn nào đang đứng PHÍA TRƯỚC hàng rào?', speak: 'Nhìn hàng rào gỗ nhé! Bạn nào đang đứng ở phía trước hàng rào?', scene: { kind: 'front-behind', frontItem: '🐶', behindItem: '🦊' }, options: [{ id: 'a', visual: '🐶', label: 'Chú chó' }, { id: 'b', visual: '🦊', label: 'Chú cáo' }], answer: 'a', feedback: 'Chính xác! Chú chó đứng ngay phía trước hàng rào.' },
      { prompt: 'Câu 8: Nhìn 2 bên — Đồ vật nào nằm ở BÊN PHẢI?', speak: 'Nhìn tranh xem đồ vật nào đang nằm ở bên phải nhé!', scene: { kind: 'left-right', leftItem: '🧢', rightItem: '👟' }, options: [{ id: 'a', visual: '🧢', label: 'Chiếc mũ' }, { id: 'b', visual: '👟', label: 'Đôi giày' }], answer: 'b', feedback: 'Hoan hô! Bé hiểu rất rõ các vị trí không gian rồi!' }
    ]
  },
  {
    id: 'wb-05',
    workbookNumber: 5,
    character: 'Thầy Bobo',
    characterIcon: '🐻',
    title: 'Tập 5: Thế Giới Kích Thước',
    subtitle: '8 câu so sánh To – Nhỏ, Dài – Ngắn, Cao – Thấp, Nặng – Nhẹ',
    icon: '📏',
    type: 'image-choice',
    stars: 3,
    parentTip: 'Cho bé dùng tay diễn tả to – nhỏ, cao – thấp để bé ghi nhớ trực quan.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Câu 1: Bạn nào CAO HƠN?', speak: 'Giữa bạn hươu cao cổ và bạn chuột, bạn nào cao hơn?', options: [{ id: 'a', visual: '🦒', label: 'Hươu cao cổ', size: 'lg' }, { id: 'b', visual: '🐭', label: 'Chú chuột', size: 'sm' }], answer: 'a', feedback: 'Chuẩn luôn! Hươu cao cổ siêu cao.' },
      { prompt: 'Câu 2: Đoàn tàu nào DÀI HƠN?', speak: 'Bé nhìn xem đoàn tàu nào dài hơn nhé!', options: [{ id: 'a', visual: '🚂🚃', label: 'Tàu 2 toa' }, { id: 'b', visual: '🚂🚃🚃🚃🚃', label: 'Tàu 5 toa' }], answer: 'b', feedback: 'Đúng rồi! Đoàn tàu 5 toa dài hơn rất nhiều!' },
      { prompt: 'Câu 3: Chiếc bánh nào NHỎ HƠN?', speak: 'Giữa bánh kem sinh nhật to và bánh cupcake nhỏ, cái nào nhỏ hơn?', options: [{ id: 'a', visual: '🎂', label: 'Bánh kem to', size: 'lg' }, { id: 'b', visual: '🧁', label: 'Bánh cupcake', size: 'sm' }], answer: 'b', feedback: 'Tuyệt vời! Chiếc bánh cupcake nhỏ xinh hơn.' },
      { prompt: 'Câu 4: Con vật nào TO HƠN?', speak: 'Giữa chú voi và chú vịt, bạn nào to hơn?', options: [{ id: 'a', visual: '🐘', label: 'Chú voi', size: 'lg' }, { id: 'b', visual: '🦆', label: 'Chú vịt', size: 'sm' }], answer: 'a', feedback: 'Đúng rồi! Chú voi to lớn hơn chú vịt.' },
      { prompt: 'Câu 5: Quả nào NHỎ HƠN?', speak: 'Giữa quả dưa hấu và quả dâu tây, quả nào nhỏ hơn?', options: [{ id: 'a', visual: '🍉', label: 'Dưa hấu', size: 'lg' }, { id: 'b', visual: '🍓', label: 'Dâu tây', size: 'sm' }], answer: 'b', feedback: 'Chính xác! Quả dâu tây nhỏ hơn dưa hấu.' },
      { prompt: 'Câu 6: Phương tiện nào NẶNG HƠN?', speak: 'Giữa xe cứu hỏa và xe đạp, xe nào nặng hơn?', options: [{ id: 'a', visual: '🚒', label: 'Xe cứu hỏa', size: 'lg' }, { id: 'b', visual: '🚲', label: 'Xe đạp', size: 'sm' }], answer: 'a', feedback: 'Giỏi lắm! Xe cứu hỏa rất to và nặng.' },
      { prompt: 'Câu 7: Vật nào NGẮN HƠN?', speak: 'Giữa chiếc bút chì và cây cầu lớn, cái nào ngắn hơn?', options: [{ id: 'a', visual: '✏️', label: 'Bút chì', size: 'sm' }, { id: 'b', visual: '🚂🚃🚃🚃', label: 'Đoàn tàu', size: 'lg' }], answer: 'a', feedback: 'Đúng rồi! Chiếc bút chì ngắn hơn nhiều.' },
      { prompt: 'Câu 8: Bạn nào NHẸ HƠN?', speak: 'Giữa quả bóng bay và chiếc ô tô, vật nào nhẹ hơn?', options: [{ id: 'a', visual: '🎈', label: 'Bóng bay', size: 'sm' }, { id: 'b', visual: '🚗', label: 'Chiếc ô tô', size: 'lg' }], answer: 'a', feedback: 'Xuất sắc! Quả bóng bay nhẹ tênh bay lên trời!' }
    ]
  },
  {
    id: 'wb-06',
    workbookNumber: 6,
    character: 'Thầy Bobo',
    characterIcon: '🐻',
    title: 'Tập 6: Chiếc Rổ Phân Loại',
    subtitle: '10 thẻ phân loại theo công dụng: Đồ ăn ngon & Phương tiện giao thông',
    icon: '🧺',
    type: 'drag-classify',
    stars: 3,
    instruction: 'Xếp đủ 10 thẻ vào đúng Chiếc Rổ Phân Loại: Đồ ăn ngon & Phương tiện nhé!',
    speak: 'Bé hãy xếp mười thẻ vào đúng rổ đồ ăn ngon và rổ phương tiện giao thông nhé!',
    parentTip: 'Hỏi bé: "Món này dùng để làm gì?" để bé hiểu bản chất phân loại theo công dụng.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    bins: [
      { id: 'food', label: 'Đồ ăn ngon', icon: '🍽️', color: '#FFA726' },
      { id: 'vehicle', label: 'Phương tiện', icon: '🚦', color: '#26A69A' }
    ],
    items: [
      { id: 'f1', visual: '🍕', label: 'Bánh Pizza', bin: 'food' },
      { id: 'v1', visual: '🚗', label: 'Ô tô', bin: 'vehicle' },
      { id: 'f2', visual: '🍎', label: 'Quả táo', bin: 'food' },
      { id: 'v2', visual: '✈️', label: 'Máy bay', bin: 'vehicle' },
      { id: 'f3', visual: '🍌', label: 'Quả chuối', bin: 'food' },
      { id: 'v3', visual: '🚢', label: 'Tàu thủy', bin: 'vehicle' },
      { id: 'f4', visual: '🍓', label: 'Dâu tây', bin: 'food' },
      { id: 'v4', visual: '🚌', label: 'Xe buýt', bin: 'vehicle' },
      { id: 'f5', visual: '🍉', label: 'Dưa hấu', bin: 'food' },
      { id: 'v5', visual: '🚲', label: 'Xe đạp', bin: 'vehicle' }
    ]
  },
  {
    id: 'wb-07',
    workbookNumber: 7,
    character: 'Thầy Bobo',
    characterIcon: '🐻',
    title: 'Tập 7: Lễ Hội Tư Duy Nhí',
    subtitle: '6 cặp lật thẻ trí nhớ lễ hội (12 thẻ thử thách trí nhớ)',
    icon: '🎪',
    type: 'memory-match',
    stars: 3,
    instruction: 'Chào mừng bé đến Lễ Hội Tư Duy! Hãy lật tìm đủ 6 cặp biểu tượng lễ hội giống nhau nhé!',
    speak: 'Bé hãy lật thẻ để tìm đủ sáu cặp hình giống nhau trong lễ hội tư duy nhé!',
    parentTip: 'Khi bé lật sai, nhắc bé ghi nhớ vị trí thẻ vừa mở để lần sau tìm nhanh hơn.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    pairs: [
      { id: 'l1', a: '🎪', b: '🎪', label: 'Rạp xiếc' },
      { id: 'l2', a: '🎈', b: '🎈', label: 'Bóng bay' },
      { id: 'l3', a: '🎁', b: '🎁', label: 'Hộp quà' },
      { id: 'l4', a: '⭐', b: '⭐', label: 'Ngôi sao' },
      { id: 'l5', a: '🎂', b: '🎂', label: 'Bánh kem' },
      { id: 'l6', a: '🌈', b: '🌈', label: 'Cầu vồng' }
    ]
  },
  {
    id: 'wb-08',
    workbookNumber: 8,
    character: 'Cô Mây',
    characterIcon: '☁️',
    title: 'Tập 8: Chuỗi Hình Kỳ Diệu (Ga Quy Luật)',
    subtitle: '8 câu chinh phục quy luật lặp lại ABAB, AAB, ABC & hình khối',
    icon: '🚂',
    type: 'image-choice',
    stars: 3,
    parentTip: 'Cho bé đọc thành tiếng theo nhịp (ví dụ: sao - trăng - sao - trăng) để bé tự nhận ra quy luật.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Câu 1:  ⭐ 🌙 ⭐ 🌙 ❓', speak: 'Sao, trăng, sao, trăng... Tiếp theo là gì?', options: [{ id: 'a', visual: '⭐', label: 'Ngôi sao' }, { id: 'b', visual: '🌙', label: 'Mặt trăng' }, { id: 'c', visual: '☀️', label: 'Mặt trời' }], answer: 'a', feedback: 'Đúng rồi! Quy luật xen kẽ: Sao – Trăng – Sao!' },
      { prompt: 'Câu 2:  🍎 🍎 🍌 🍎 🍎 ❓', speak: 'Hai quả táo, một quả chuối, hai quả táo... Tiếp theo là quả gì?', options: [{ id: 'a', visual: '🍎', label: 'Quả táo' }, { id: 'b', visual: '🍌', label: 'Quả chuối' }, { id: 'c', visual: '🍇', label: 'Chùm nho' }], answer: 'b', feedback: 'Cô Mây khen bé thông minh quá! Tiếp theo là Quả chuối.' },
      { prompt: 'Câu 3:  🔺 🟡 🟦 🔺 🟡 ❓', speak: 'Tam giác đỏ, tròn vàng, vuông xanh... Tiếp theo là hình gì?', options: [{ id: 'a', visual: '🔺', label: 'Tam giác đỏ' }, { id: 'b', visual: '🟦', label: 'Vuông xanh' }, { id: 'c', visual: '🟡', label: 'Tròn vàng' }], answer: 'b', feedback: 'Xuất sắc! Vuông xanh hoàn thành chu kỳ 3 hình!' },
      { prompt: 'Câu 4:  🔴 🟢 🔴 🟢 🔴 ❓', speak: 'Đỏ, xanh lá, đỏ, xanh lá, đỏ... Tiếp theo là màu gì?', options: [{ id: 'a', visual: '🔴', label: 'Màu đỏ' }, { id: 'b', visual: '🟢', label: 'Xanh lá' }, { id: 'c', visual: '🔵', label: 'Xanh dương' }], answer: 'b', feedback: 'Chính xác! Tiếp theo là hình tròn xanh lá.' },
      { prompt: 'Câu 5:  🐶 🐱 🐰 🐶 🐱 ❓', speak: 'Chó, mèo, thỏ, chó, mèo... Tiếp theo là bạn nào?', options: [{ id: 'a', visual: '🐶', label: 'Chú chó' }, { id: 'b', visual: '🐱', label: 'Chú mèo' }, { id: 'c', visual: '🐰', label: 'Chú thỏ' }], answer: 'c', feedback: 'Đúng rồi! Bạn Thỏ nhé!' },
      { prompt: 'Câu 6:  🚗 ✈️ ✈️ 🚗 ✈️ ❓', speak: 'Một ô tô, hai máy bay, một ô tô, một máy bay... Còn thiếu gì nữa?', options: [{ id: 'a', visual: '🚗', label: 'Ô tô' }, { id: 'b', visual: '✈️', label: 'Máy bay' }, { id: 'c', visual: '🚢', label: 'Tàu thủy' }], answer: 'b', feedback: 'Quá đỉnh! Phải có đủ 2 máy bay theo quy luật ABB!' },
      { prompt: 'Câu 7:  1️⃣ 2️⃣ 1️⃣ 2️⃣ 1️⃣ ❓', speak: 'Một, hai, một, hai, một... Tiếp theo là số mấy?', options: [{ id: 'a', visual: '1️⃣', label: 'Số 1' }, { id: 'b', visual: '2️⃣', label: 'Số 2' }, { id: 'c', visual: '3️⃣', label: 'Số 3' }], answer: 'b', feedback: 'Chuẩn luôn! Tiếp theo là số 2.' },
      { prompt: 'Câu 8:  🍓 🍉 🍇 🍓 🍉 ❓', speak: 'Dâu tây, dưa hấu, nho... Dâu tây, dưa hấu... Tiếp theo là quả gì?', options: [{ id: 'a', visual: '🍓', label: 'Dâu tây' }, { id: 'b', visual: '🍉', label: 'Dưa hấu' }, { id: 'c', visual: '🍇', label: 'Chùm nho' }], answer: 'c', feedback: 'Tuyệt vời! Bé đã chinh phục Ga Quy Luật xuất sắc!' }
    ]
  },
  {
    id: 'wb-09',
    workbookNumber: 9,
    character: 'Cô Mây',
    characterIcon: '☁️',
    title: 'Tập 9: Cánh Cửa Bí Mật',
    subtitle: '8 vòng kính lúp loại trừ manh mối, tìm hình khác nhóm/màu',
    icon: '🚪',
    type: 'spot-hidden',
    stars: 3,
    parentTip: 'Hỏi bé: "Vì sao hình này lại khác với các hình xung quanh?" để rèn khả năng diễn đạt tư duy.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    rounds: [
      { prompt: 'Cánh cửa 1: Tìm 1 hình KHÔNG PHẢI là con vật!', speak: 'Tìm một hình không phải là con vật nhé!', targetVisual: '🚗', targetCount: 1, grid: ['🐶', '🐱', '🐰', '🐼', '🚗', '🦊', '🦁', '🐸', '🐯'] },
      { prompt: 'Cánh cửa 2: Tìm 1 hình KHÁC MÀU với tất cả các hình còn lại!', speak: 'Tìm một hình tròn khác màu với tất cả các hình còn lại!', targetVisual: '🟢', targetCount: 1, grid: ['🔴', '🔴', '🔴', '🔴', '🔴', '🔴', '🔴', '🟢', '🔴'] },
      { prompt: 'Cánh cửa 3: Tìm 1 món KHÔNG PHẢI là hoa quả!', speak: 'Tìm một món không phải là hoa quả nhé!', targetVisual: '👟', targetCount: 1, grid: ['🍎', '🍌', '🍇', '👟', '🍉', '🍓', '🍊', '🍒', '🍍'] },
      { prompt: 'Cánh cửa 4: Tìm 1 hình KHÔNG PHẢI là phương tiện giao thông!', speak: 'Tìm một hình không phải phương tiện giao thông!', targetVisual: '🍎', targetCount: 1, grid: ['🚗', '🚌', '✈️', '🚢', '🚲', '🍎', '🚂', '🚒', '🚁'] },
      { prompt: 'Cánh cửa 5: Tìm 1 hình KHÁC HÌNH DẠNG với các hình vuông!', speak: 'Tìm một hình không phải hình vuông nhé!', targetVisual: '🔺', targetCount: 1, grid: ['🟦', '🟦', '🟦', '🟦', '🟦', '🔺', '🟦', '🟦', '🟦'] },
      { prompt: 'Cánh cửa 6: Tìm 1 đồ vật KHÔNG PHẢI đồ dùng học tập!', speak: 'Tìm một hình không phải đồ dùng học tập nhé!', targetVisual: '🍔', targetCount: 1, grid: ['✏️', '📖', '📏', '🎒', '📚', '🖍️', '🍔', '✂️', '📐'] },
      { prompt: 'Cánh cửa 7: Tìm 1 bạn KHÔNG SỐNG DƯỚI NƯỚC!', speak: 'Tìm một bạn không sống dưới nước nhé!', targetVisual: '🐘', targetCount: 1, grid: ['🐟', '🐙', '🐬', '🐳', '🦀', '🐢', '🐘', '🦈', '🐠'] },
      { prompt: 'Cánh cửa 8: Tìm 1 hình KHÁC SỐ với tất cả số 5!', speak: 'Cánh cửa cuối cùng! Tìm một chữ số khác với số năm nhé!', targetVisual: '8️⃣', targetCount: 1, grid: ['5️⃣', '5️⃣', '5️⃣', '5️⃣', '8️⃣', '5️⃣', '5️⃣', '5️⃣', '5️⃣'] }
    ]
  },
  {
    id: 'wb-10',
    workbookNumber: 10,
    character: 'Cô Mây',
    characterIcon: '☁️',
    title: 'Tập 10: Cô Mây và Mê Cung Cầu Vồng',
    subtitle: '8 màn Mê cung tương tác từ workbook_10.json (Tránh vật cản • Chìa khóa • 4 Viên đá)',
    icon: '🌈',
    type: 'maze-grid',
    stars: 3,
    badge: 'Đủ dữ liệu PDF',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    levels: [
      {
        pageRef: 'Trang 2', title: 'Từ điểm bắt đầu đến đích',
        task: 'Dẫn Cô Mây ☁️ đi từ điểm bắt đầu đến ngôi nhà 🏠.',
        speak: 'Bé hãy dẫn Cô Mây đi từ điểm bắt đầu đến ngôi nhà nhé!',
        parentTip: 'Cho bé chỉ điểm bắt đầu và đích đến trước khi lần theo đường.',
        player: '☁️', goal: '🏠', wallIcon: '🌲',
        map: [['S','0','1','1','1'],['1','0','0','0','1'],['1','1','1','0','1'],['1','0','0','0','1'],['1','0','1','0','G']]
      },
      {
        pageRef: 'Trang 4', title: 'Giúp Thỏ tìm cà rốt',
        task: 'Giúp bạn Thỏ 🐰 tìm đường đến giỏ cà rốt 🥕.',
        speak: 'Bé hãy giúp bạn thỏ tìm đường đến giỏ cà rốt ngon lành nhé!',
        parentTip: 'Khi đến chỗ rẽ, hãy dừng lại và hỏi bé nên đi đường nào.',
        player: '🐰', goal: '🥕', wallIcon: '🌿',
        map: [['S','0','0','1','1'],['1','1','0','0','1'],['1','0','0','1','1'],['1','0','1','0','G'],['1','0','0','0','1']]
      },
      {
        pageRef: 'Trang 5', title: 'Giúp Mèo tìm cuộn len',
        task: 'Giúp bạn Mèo 🐱 tìm đường đến cuộn len 🧶.',
        speak: 'Bé hãy giúp bạn mèo tìm đường đến cuộn len nhé!',
        parentTip: 'Nhắc bé bắt đầu từ chỗ mèo, không bắt đầu từ cuộn len.',
        player: '🐱', goal: '🧶', wallIcon: '📦',
        map: [['S','1','0','0','G'],['0','1','0','1','1'],['0','0','0','1','1'],['1','1','0','0','1'],['1','1','1','0','1']]
      },
      {
        pageRef: 'Trang 7', title: 'Tránh vũng nước',
        task: 'Giúp Cô Mây ☁️ đến đôi ủng 🥾 mà không chạm vũng nước 💧.',
        speak: 'Cẩn thận vũng nước nhé! Dẫn Cô Mây đến đôi ủng mà không đi qua vũng nước!',
        parentTip: 'Hỏi bé: Đường này có chạm vào vũng nước không?',
        player: '☁️', goal: '🥾', wallIcon: '💧',
        map: [['S','1','0','0','0'],['0','0','0','1','0'],['1','1','0','1','0'],['0','0','0','1','G'],['0','1','1','1','1']]
      },
      {
        pageRef: 'Trang 9', title: 'Ô tô tránh đường đang sửa',
        task: 'Giúp Ô tô 🚗 đi về đích 🏁 mà không vào đường đang sửa 🚧.',
        speak: 'Bíp bíp! Lái ô tô về gara và tránh các đoạn đường đang sửa nhé!',
        parentTip: 'Nhắc bé quan sát biển báo đường đang sửa trước khi rẽ.',
        player: '🚗', goal: '🏁', wallIcon: '🚧',
        map: [['S','0','0','0','1'],['1','1','1','0','1'],['1','0','0','0','1'],['1','0','1','1','1'],['1','0','0','0','G']]
      },
      {
        pageRef: 'Trang 10', title: 'Giúp Cá tránh chiếc lưới',
        task: 'Giúp bạn Cá 🐟 bơi đến rạn san hô 🪸 và tránh chiếc lưới 🕸️.',
        speak: 'Bé hãy giúp bạn cá bơi đến rạn san hô an toàn và tránh chiếc lưới nhé!',
        parentTip: 'Nhắc bé nhìn trước 2 ô để không bơi vào ngõ cụt.',
        player: '🐟', goal: '🪸', wallIcon: '🕸️',
        map: [['S','0','1','0','0'],['1','0','1','0','1'],['1','0','0','0','1'],['1','1','1','0','0'],['1','1','1','1','G']]
      },
      {
        pageRef: 'Trang 18', title: 'Chìa khóa trước, cánh cửa sau',
        task: 'Đi qua chiếc chìa khóa 🔑 trước, sau đó mới đến mở cánh cửa 🚪!',
        speak: 'Bé nhớ lấy chiếc chìa khóa vàng trước rồi mới đến mở cánh cửa nhé!',
        parentTip: 'Nhắc bé kiểm tra xem đã lấy chìa khóa chưa trước khi tới cửa.',
        player: '☁️', goal: '🚪', wallIcon: '🧱', itemIcon: '🔑', itemLabel: 'chìa khóa',
        map: [['S','0','I','1','G'],['1','0','1','1','0'],['1','0','0','0','0'],['1','1','1','0','1'],['1','1','1','0','1']]
      },
      {
        pageRef: 'Trang 23', title: 'Thu thập bốn viên đá cầu vồng',
        task: 'Tìm đường thu thập đủ 4 viên đá cầu vồng 💎 rồi đến tòa tháp 🏰!',
        speak: 'Thử thách cuối cùng! Thu thập đủ bốn viên đá cầu vồng rồi đến tòa tháp nhé!',
        parentTip: 'Cùng bé đếm từng viên đá đã nhặt: 1, 2, 3, 4 rồi mới về tòa tháp.',
        player: '☁️', goal: '🏰', wallIcon: '🪨', itemIcon: '💎', itemLabel: 'viên đá cầu vồng',
        map: [['S','I','0','1','G'],['1','1','0','1','0'],['I','0','0','I','0'],['0','1','1','1','0'],['0','0','I','0','0']]
      }
    ]
  }
];
