// Bộ 20 Tập Tư Duy Mầm Non — Phần 2: Tập 11 -> Tập 20 (Cô Mây, Thầy Cú Khoa & Cô Hiệu trưởng Hạt Dẻ)
// Đã mở rộng đầy đủ 8–10 câu / màn / thẻ cho mỗi tập

export const cocaWorkbooksPart2 = [
  {
    id: 'wb-11',
    workbookNumber: 11,
    character: 'Cô Mây',
    characterIcon: '☁️',
    title: 'Tập 11: Cô Mây và Xưởng Sửa Hình Kỳ Diệu',
    subtitle: '8 màn nhận diện khuôn hình và ghép mảnh hoàn chỉnh đồ vật',
    icon: '🔧',
    type: 'shadow-match',
    stars: 3,
    parentTip: 'Cho bé quan sát kỹ hình dáng tổng thể để tìm khuôn mảnh ghép vừa khớp nhất.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    rounds: [
      { prompt: 'Màn 1: Tìm khuôn hình để sửa NGÔI SAO 5 CÁNH!', speak: 'Bé hãy chọn đúng khuôn hình để sửa ngôi sao năm cánh nhé!', targetVisual: '⭐', targetLabel: 'Ngôi sao 5 cánh', options: [{ id: 'a', visual: '⭐', label: 'Khuôn A' }, { id: 'b', visual: '🍎', label: 'Khuôn B' }, { id: 'c', visual: '🔺', label: 'Khuôn C' }], answer: 'a', feedback: 'Đúng rồi! Khuôn A khớp hoàn hảo với ngôi sao!' },
      { prompt: 'Màn 2: Tìm khuôn hình cho CHIẾC Ô TÔ ĐỎ!', speak: 'Khuôn nào khớp với chiếc ô tô?', targetVisual: '🚗', targetLabel: 'Ô tô', options: [{ id: 'a', visual: '✈️', label: 'Khuôn A' }, { id: 'b', visual: '🚗', label: 'Khuôn B' }, { id: 'c', visual: '🚢', label: 'Khuôn C' }], answer: 'b', feedback: 'Giỏi lắm! Chiếc ô tô đã được sửa xong!' },
      { prompt: 'Màn 3: Tìm khuôn hình cho QUẢ TÁO ĐỎ!', speak: 'Khuôn nào là của quả táo?', targetVisual: '🍎', targetLabel: 'Quả táo', options: [{ id: 'a', visual: '🍌', label: 'Khuôn A' }, { id: 'b', visual: '🍉', label: 'Khuôn B' }, { id: 'c', visual: '🍎', label: 'Khuôn C' }], answer: 'c', feedback: 'Chính xác! Quả táo tròn xinh!' },
      { prompt: 'Màn 4: Tìm khuôn hình cho CHÚ CHÓ CON!', speak: 'Bé hãy tìm khuôn của chú chó con nhé!', targetVisual: '🐶', targetLabel: 'Chú chó', options: [{ id: 'a', visual: '🐶', label: 'Khuôn A' }, { id: 'b', visual: '🐘', label: 'Khuôn B' }, { id: 'c', visual: '🦒', label: 'Khuôn C' }], answer: 'a', feedback: 'Đúng rồi! Chú chó con đáng yêu!' },
      { prompt: 'Màn 5: Tìm khuôn hình cho CHIẾC TÀU THỦY!', speak: 'Khuôn nào khớp với chiếc tàu thủy?', targetVisual: '🚢', targetLabel: 'Tàu thủy', options: [{ id: 'a', visual: '🚗', label: 'Khuôn A' }, { id: 'b', visual: '🚢', label: 'Khuôn B' }, { id: 'c', visual: '✈️', label: 'Khuôn C' }], answer: 'b', feedback: 'Chuẩn luôn! Tàu thủy sẵn sàng ra khơi!' },
      { prompt: 'Màn 6: Tìm khuôn hình cho QUẢ DÂU TÂY!', speak: 'Tìm khuôn hình cho quả dâu tây nhé!', targetVisual: '🍓', targetLabel: 'Dâu tây', options: [{ id: 'a', visual: '🍇', label: 'Khuôn A' }, { id: 'b', visual: '🍌', label: 'Khuôn B' }, { id: 'c', visual: '🍓', label: 'Khuôn C' }], answer: 'c', feedback: 'Tuyệt vời! Quả dâu tây đỏ mọng!' },
      { prompt: 'Màn 7: Tìm khuôn hình cho CHIẾC CẶP SÁCH!', speak: 'Khuôn nào là của chiếc cặp sách?', targetVisual: '🎒', targetLabel: 'Cặp sách', options: [{ id: 'a', visual: '🎒', label: 'Khuôn A' }, { id: 'b', visual: '✏️', label: 'Khuôn B' }, { id: 'c', visual: '⚽', label: 'Khuôn C' }], answer: 'a', feedback: 'Giỏi quá! Cặp sách gọn gàng đã sửa xong!' },
      { prompt: 'Màn 8: Tìm khuôn hình cho CHÚ MÈO CON!', speak: 'Màn cuối cùng! Tìm khuôn cho chú mèo con nhé!', targetVisual: '🐱', targetLabel: 'Chú mèo', options: [{ id: 'a', visual: '🐭', label: 'Khuôn A' }, { id: 'b', visual: '🐱', label: 'Khuôn B' }, { id: 'c', visual: '🦆', label: 'Khuôn C' }], answer: 'b', feedback: 'Hoan hô! Thợ sửa hình nhí xuất sắc hoàn thành 8 màn!' }
    ]
  },
  {
    id: 'wb-12',
    workbookNumber: 12,
    character: 'Cô Mây',
    characterIcon: '☁️',
    title: 'Tập 12: Cô Mây và Chiếc Đồng Hồ Kỳ Diệu',
    subtitle: '8 câu nhận biết Sáng – Trưa – Tối, trình tự thời gian & xem giờ chẵn',
    icon: '⏰',
    type: 'image-choice',
    stars: 3,
    parentTip: 'Gắn các mốc thời gian với sinh hoạt hằng ngày của bé như thức dậy, ăn trưa, đi ngủ.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Câu 1: Khi Mặt Trời mới mọc và gà trống gáy là buổi nào?', speak: 'Khi mặt trời mới mọc và gà trống gáy là buổi nào trong ngày?', options: [{ id: 'a', visual: '☀️', label: 'Buổi sáng' }, { id: 'b', visual: '🌙', label: 'Buổi tối' }], answer: 'a', feedback: 'Chính xác! Buổi sáng thức dậy thật vui vẻ.' },
      { prompt: 'Câu 2: Kim ngắn chỉ số 9, kim dài chỉ số 12 là mấy giờ?', speak: 'Kim ngắn chỉ số chín, kim dài chỉ số mười hai là mấy giờ?', options: [{ id: 'a', visual: '9️⃣', label: '9 giờ đúng' }, { id: 'b', visual: '6️⃣', label: '6 giờ đúng' }, { id: 'c', visual: '3️⃣', label: '3 giờ đúng' }], answer: 'a', feedback: 'Đúng rồi! 9 giờ đúng nhé!' },
      { prompt: 'Câu 3: Việc nào diễn ra TRƯỚC khi bé đi ngủ buổi tối?', speak: 'Trước khi đi ngủ buổi tối, bé cần làm việc gì nào?', options: [{ id: 'a', visual: '🪥', label: 'Đánh răng sạch sẽ' }, { id: 'b', visual: '🎒', label: 'Đeo cặp đi học' }], answer: 'a', feedback: 'Rất ngoan! Đánh răng sạch sẽ trước khi đi ngủ.' },
      { prompt: 'Câu 4: Khi nào trên bầu trời xuất hiện Mặt Trăng và các Ngôi sao?', speak: 'Mặt trăng và ngôi sao xuất hiện vào buổi nào?', options: [{ id: 'a', visual: '🌙', label: 'Ban đêm' }, { id: 'b', visual: '☀️', label: 'Buổi trưa' }], answer: 'a', feedback: 'Đúng rồi! Ban đêm trời tối có trăng và sao sáng.' },
      { prompt: 'Câu 5: Kim ngắn chỉ số 6, kim dài chỉ số 12 là mấy giờ?', speak: 'Kim ngắn chỉ số sáu, kim dài chỉ số mười hai là mấy giờ?', options: [{ id: 'a', visual: '6️⃣', label: '6 giờ đúng' }, { id: 'b', visual: '3️⃣', label: '3 giờ đúng' }, { id: 'c', visual: '9️⃣', label: '9 giờ đúng' }], answer: 'a', feedback: 'Chính xác! 6 giờ đúng!' },
      { prompt: 'Câu 6: Sau khi ngủ dậy buổi sáng, bé làm gì TRƯỚC khi ăn sáng?', speak: 'Ngủ dậy buổi sáng, bé nên làm gì trước khi ăn sáng?', options: [{ id: 'a', visual: '🧼', label: 'Rửa mặt, đánh răng' }, { id: 'b', visual: '⚽', label: 'Đi đá bóng ngay' }], answer: 'a', feedback: 'Rất ngoan! Vệ sinh cá nhân sạch sẽ trước khi ăn sáng.' },
      { prompt: 'Câu 7: Kim ngắn chỉ số 3, kim dài chỉ số 12 là mấy giờ?', speak: 'Kim ngắn chỉ số ba, kim dài chỉ số mười hai là mấy giờ?', options: [{ id: 'a', visual: '3️⃣', label: '3 giờ đúng' }, { id: 'b', visual: '5️⃣', label: '5 giờ đúng' }, { id: 'c', visual: '8️⃣', label: '8 giờ đúng' }], answer: 'a', feedback: 'Giỏi lắm! 3 giờ đúng!' },
      { prompt: 'Câu 8: Thứ mấy là ngày cuối tuần bé được nghỉ ở nhà cùng bố mẹ?', speak: 'Ngày cuối tuần bé được nghỉ học ở nhà cùng bố mẹ là ngày nào?', options: [{ id: 'a', visual: '⭐', label: 'Chủ Nhật' }, { id: 'b', visual: '🎒', label: 'Thứ Hai' }], answer: 'a', feedback: 'Tuyệt vời! Chủ Nhật là ngày nghỉ cuối tuần thật vui.' }
    ]
  },
  {
    id: 'wb-13',
    workbookNumber: 13,
    character: 'Cô Mây',
    characterIcon: '☁️',
    title: 'Tập 13: Cô Mây và Kho Báu Những Con Số',
    subtitle: '8 câu đếm số lượng kho báu, so sánh nhiều – ít & nhận biết chữ số',
    icon: '💰',
    type: 'image-choice',
    stars: 3,
    parentTip: 'Khuyến khích bé chạm tay đếm từng món đồ từ trái sang phải để không đếm nhầm.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Câu 1: Đếm xem có bao nhiêu ngôi sao vàng?  ⭐⭐⭐⭐⭐⭐', speak: 'Bé hãy đếm xem có mấy ngôi sao vàng nhé!', options: [{ id: 'a', visual: '5️⃣', label: '5 ngôi sao' }, { id: 'b', visual: '6️⃣', label: '6 ngôi sao' }, { id: 'c', visual: '7️⃣', label: '7 ngôi sao' }], answer: 'b', feedback: '1, 2, 3, 4, 5, 6 — Đúng 6 ngôi sao!' },
      { prompt: 'Câu 2: Rương nào có NHIỀU quả táo hơn?', speak: 'Rương nào có nhiều quả táo hơn?', options: [{ id: 'a', visual: '🍎🍎🍎🍎🍎🍎🍎', label: '7 quả táo' }, { id: 'b', visual: '🍎🍎🍎🍎', label: '4 quả táo' }], answer: 'a', feedback: 'Chuẩn luôn! 7 quả táo nhiều hơn 4 quả táo.' },
      { prompt: 'Câu 3: Số nào đứng liền sau số 8?  6, 7, 8, ❓', speak: 'Sáu, bảy, tám... Tiếp theo là số mấy?', options: [{ id: 'a', visual: '7️⃣', label: 'Số 7' }, { id: 'b', visual: '9️⃣', label: 'Số 9' }, { id: 'c', visual: '🔟', label: 'Số 10' }], answer: 'b', feedback: 'Tuyệt vời! 6, 7, 8, 9!' },
      { prompt: 'Câu 4: Đếm số quả dâu tây:  🍓🍓🍓🍓🍓', speak: 'Có tất cả mấy quả dâu tây ở đây?', options: [{ id: 'a', visual: '4️⃣', label: '4 quả' }, { id: 'b', visual: '5️⃣', label: '5 quả' }, { id: 'c', visual: '6️⃣', label: '6 quả' }], answer: 'b', feedback: 'Đúng rồi! Có đúng 5 quả dâu tây.' },
      { prompt: 'Câu 5: Số nào BÉ HƠN giữa số 3 và số 8?', speak: 'Giữa số ba và số tám, số nào bé hơn?', options: [{ id: 'a', visual: '3️⃣', label: 'Số 3' }, { id: 'b', visual: '8️⃣', label: 'Số 8' }], answer: 'a', feedback: 'Chính xác! Số 3 bé hơn số 8.' },
      { prompt: 'Câu 6: Có 2 quả chuối 🍌🍌, thêm 2 quả nữa 🍌🍌 là mấy quả?', speak: 'Hai quả chuối thêm hai quả chuối nữa là mấy quả?', options: [{ id: 'a', visual: '3️⃣', label: '3 quả' }, { id: 'b', visual: '4️⃣', label: '4 quả' }, { id: 'c', visual: '5️⃣', label: '5 quả' }], answer: 'b', feedback: 'Giỏi lắm! 2 + 2 = 4 quả chuối!' },
      { prompt: 'Câu 7: Số nào đứng liền trước số 5?  ❓, 5, 6', speak: 'Số nào đứng ngay trước số năm?', options: [{ id: 'a', visual: '3️⃣', label: 'Số 3' }, { id: 'b', visual: '4️⃣', label: 'Số 4' }, { id: 'c', visual: '6️⃣', label: 'Số 6' }], answer: 'b', feedback: 'Đúng rồi! 4 đứng ngay trước 5.' },
      { prompt: 'Câu 8: Đếm số chú chó con:  🐶🐶🐶🐶🐶🐶🐶🐶', speak: 'Câu cuối cùng! Đếm thật kỹ xem có mấy chú chó con nhé!', options: [{ id: 'a', visual: '7️⃣', label: '7 chú chó' }, { id: 'b', visual: '8️⃣', label: '8 chú chó' }, { id: 'c', visual: '9️⃣', label: '9 chú chó' }], answer: 'b', feedback: 'Xuất sắc! Mở khóa Kho Báu Những Con Số thành công!' }
    ]
  },
  {
    id: 'wb-14',
    workbookNumber: 14,
    character: 'Thầy Cú Khoa',
    characterIcon: '🦉',
    title: 'Tập 14: Thầy Cú Khoa và Những Cặp Đôi Kỳ Diệu',
    subtitle: '6 cặp đôi liên kết tư duy logic (12 thẻ)',
    icon: '🔗',
    type: 'memory-match',
    stars: 3,
    instruction: 'Ghép đúng 6 cặp đôi luôn đi cùng nhau nhé! (Thỏ–Cà rốt, Ong–Mật, Mưa–Ô, Khóa–Chìa, Mèo–Cá, Bút–Sách)',
    speak: 'Bé hãy lật thẻ để ghép đúng sáu cặp đôi kỳ diệu luôn đi cùng nhau nhé!',
    parentTip: 'Khi bé ghép được 1 cặp, hãy hỏi bé: "Vì sao hai hình này lại là một cặp đôi?"',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    pairs: [
      { id: 'cp1', a: '🐰', b: '🥕', label: 'Thỏ & Cà rốt' },
      { id: 'cp2', a: '🐝', b: '🍯', label: 'Ong & Mật ong' },
      { id: 'cp3', a: '🌧️', b: '☂️', label: 'Mưa & Cây dù' },
      { id: 'cp4', a: '🔒', b: '🔑', label: 'Ổ khóa & Chìa khóa' },
      { id: 'cp5', a: '🐱', b: '🐟', label: 'Mèo & Cá' },
      { id: 'cp6', a: '✏️', b: '📖', label: 'Bút chì & Sách' }
    ]
  },
  {
    id: 'wb-15',
    workbookNumber: 15,
    character: 'Thầy Cú Khoa',
    characterIcon: '🦉',
    title: 'Tập 15: Phòng Thí Nghiệm Không Gian',
    subtitle: '40 câu định hướng 3D: Trái–Phải, Trên–Dưới, Trong–Ngoài, Trước–Sau & Mũi tên',
    icon: '🧪',
    type: 'image-choice',
    stars: 3,
    parentTip: 'Ba mẹ cho bé giơ tay phải và tay trái lên trước khi trả lời các câu hỏi phương hướng.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Câu 1: Mũi tên nào đang chỉ sang BÊN PHẢI?', speak: 'Bé hãy chọn mũi tên đang chỉ sang bên phải nhé!', options: [{ id: 'a', visual: '⬅️', label: 'Bên trái' }, { id: 'b', visual: '➡️', label: 'Bên phải' }, { id: 'c', visual: '⬆️', label: 'Lên trên' }], answer: 'b', feedback: 'Đúng rồi! Mũi tên chỉ sang bên phải.' },
      { prompt: 'Câu 2: Mũi tên nào đang chỉ LÊN TRÊN?', speak: 'Mũi tên nào chỉ hướng lên trên?', options: [{ id: 'a', visual: '⬆️', label: 'Lên trên' }, { id: 'b', visual: '⬇️', label: 'Xuống dưới' }, { id: 'c', visual: '⬅️', label: 'Sang trái' }], answer: 'a', feedback: 'Chính xác! Mũi tên hướng lên trên.' },
      { prompt: 'Câu 3: Nhìn hàng xếp — Bạn nào đứng Ở GIỮA?', speak: 'Bạn chó, bạn mèo và bạn thỏ xếp hàng. Bạn nào đứng ở giữa?', scene: { kind: 'row-3', hideLabels: true, items: ['🐶', '🐱', '🐰'] }, options: [{ id: 'a', visual: '🐶', label: 'Bạn chó' }, { id: 'b', visual: '🐱', label: 'Bạn mèo' }, { id: 'c', visual: '🐰', label: 'Bạn thỏ' }], answer: 'b', feedback: 'Đúng rồi! Bạn mèo đứng ngay ở giữa.' },
      { prompt: 'Câu 4: Mũi tên nào chỉ sang BÊN TRÁI?', speak: 'Chọn mũi tên chỉ sang bên trái nhé!', options: [{ id: 'a', visual: '➡️', label: 'Sang phải' }, { id: 'b', visual: '⬅️', label: 'Sang trái' }, { id: 'c', visual: '⬇️', label: 'Xuống dưới' }], answer: 'b', feedback: 'Giỏi lắm! Mũi tên sang trái.' },
      { prompt: 'Câu 5: Nhìn hàng xếp — Phương tiện nào ở CUỐI HÀNG (bên phải)?', speak: 'Ô tô, máy bay và tàu thủy. Phương tiện nào ở cuối hàng bên phải?', scene: { kind: 'row-3', hideLabels: true, items: ['🚗', '✈️', '🚢'] }, options: [{ id: 'a', visual: '🚗', label: 'Ô tô' }, { id: 'b', visual: '✈️', label: 'Máy bay' }, { id: 'c', visual: '🚢', label: 'Tàu thủy' }], answer: 'c', feedback: 'Chuẩn luôn! Tàu thủy ở cuối hàng bên phải.' },
      { prompt: 'Câu 6: Nhìn chiếc hộp — Vật nào đang đặt ở BÊN NGOÀI hộp?', speak: 'Nhìn chiếc hộp nhé! Đồ vật nào đang đặt ở bên ngoài hộp?', scene: { kind: 'in-out', insideItem: '🤖', outsideItem: '⚽' }, options: [{ id: 'a', visual: '🤖', label: 'Robot' }, { id: 'b', visual: '⚽', label: 'Quả bóng' }], answer: 'b', feedback: 'Đúng rồi! Quả bóng đặt ở bên ngoài hộp.' },
      { prompt: 'Câu 7: Nhìn 2 bên — Vật nào đang nằm ở BÊN TRÁI?', speak: 'Nhìn tranh xem quả táo và hộp quà, vật nào nằm ở bên trái?', scene: { kind: 'left-right', leftItem: '🍎', rightItem: '🎁' }, options: [{ id: 'a', visual: '🍎', label: 'Quả táo' }, { id: 'b', visual: '🎁', label: 'Hộp quà' }], answer: 'a', feedback: 'Chính xác! Quả táo nằm ở bên trái.' },
      { prompt: 'Câu 8: Nhìn hàng rào — Bạn nào đang trốn ở PHÍA SAU hàng rào?', speak: 'Nhìn hàng rào gỗ nhé! Bạn nào đang nấp ở phía sau hàng rào?', scene: { kind: 'front-behind', frontItem: '🐰', behindItem: '🐻' }, options: [{ id: 'a', visual: '🐰', label: 'Chú thỏ' }, { id: 'b', visual: '🐻', label: 'Chú gấu' }], answer: 'b', feedback: 'Crow khen bé định hướng không gian siêu chuẩn!' }
    ]
  },
  {
    id: 'wb-16',
    workbookNumber: 16,
    character: 'Cô Hiệu trưởng Hạt Dẻ',
    characterIcon: '🌰',
    title: 'Tập 16: Học Viện Ký Ức',
    subtitle: '6 cặp lật thẻ rèn trí nhớ ngắn hạn (12 thẻ Học Viện Hạt Dẻ)',
    icon: '🧠',
    type: 'memory-match',
    stars: 3,
    instruction: 'Chào mừng bé đến Học Viện Ký Ức! Hãy ghi nhớ vị trí và tìm đủ 6 cặp hình giống nhau nhé!',
    speak: 'Bé hãy tập trung ghi nhớ vị trí các tấm thẻ để tìm đủ sáu cặp hình giống nhau nhé!',
    parentTip: 'Khuyến khích bé đọc to tên hình mỗi khi lật thẻ để kích hoạt cả trí nhớ hình ảnh và âm thanh.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    pairs: [
      { id: 'mem1', a: '🦉', b: '🦉', label: 'Cú mèo' },
      { id: 'mem2', a: '🐻', b: '🐻', label: 'Chú gấu' },
      { id: 'mem3', a: '🌈', b: '🌈', label: 'Cầu vồng' },
      { id: 'mem4', a: '🤖', b: '🤖', label: 'Robot' },
      { id: 'mem5', a: '⭐', b: '⭐', label: 'Ngôi sao' },
      { id: 'mem6', a: '🎁', b: '🎁', label: 'Hộp quà' }
    ]
  },
  {
    id: 'wb-17',
    workbookNumber: 17,
    character: 'Cô Hiệu trưởng Hạt Dẻ',
    characterIcon: '🌰',
    title: 'Tập 17: Phòng Phân Loại Ba Dấu Hiệu',
    subtitle: '10 thẻ phân loại môi trường sống: Trên trời (Biết bay) & Dưới nước (Bơi lội)',
    icon: '🗂️',
    type: 'drag-classify',
    stars: 3,
    instruction: 'Phân loại đủ 10 bạn vào 2 nhóm: Nhóm Biết Bay (trên trời) & Nhóm Bơi Lội (dưới nước)!',
    speak: 'Bé hãy phân loại mười bạn vào đúng nhóm biết bay trên trời và nhóm bơi lội dưới nước nhé!',
    parentTip: 'Hỏi bé thêm về màu sắc và kích thước của từng con vật khi bé xếp xong.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    bins: [
      { id: 'fly', label: 'Biết bay (Trên trời)', icon: '☁️', color: '#42A5F5' },
      { id: 'swim', label: 'Bơi lội (Dưới nước)', icon: '🌊', color: '#26A69A' }
    ],
    items: [
      { id: 's1', visual: '🦅', label: 'Đại bàng', bin: 'fly' },
      { id: 's2', visual: '🐬', label: 'Cá heo', bin: 'swim' },
      { id: 's3', visual: '🦋', label: 'Bươm bướm', bin: 'fly' },
      { id: 's4', visual: '🐢', label: 'Rùa biển', bin: 'swim' },
      { id: 's5', visual: '🐝', label: 'Ong mật', bin: 'fly' },
      { id: 's6', visual: '🦀', label: 'Cua biển', bin: 'swim' },
      { id: 's7', visual: '🦉', label: 'Cú mèo', bin: 'fly' },
      { id: 's8', visual: '🐙', label: 'Bạch tuộc', bin: 'swim' },
      { id: 's9', visual: '✈️', label: 'Máy bay', bin: 'fly' },
      { id: 's10', visual: '🚢', label: 'Tàu thủy', bin: 'swim' }
    ]
  },
  {
    id: 'wb-18',
    workbookNumber: 18,
    character: 'Cô Hiệu trưởng Hạt Dẻ',
    characterIcon: '🌰',
    title: 'Tập 18: Phòng Hồ Sơ Ba Manh Mối',
    subtitle: '8 câu đọc 3 manh mối và suy luận loại trừ tìm đúng nhân vật bí ẩn',
    icon: '📋',
    type: 'image-choice',
    stars: 3,
    parentTip: 'Đọc chậm từng manh mối (1, 2, 3) để bé loại dần các đáp án không phù hợp.',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Hồ sơ 1: (1) Là hoa quả • (2) Màu vàng • (3) Hình cong dài. Đó là gì?', speak: 'Là hoa quả, màu vàng và hình cong dài. Đố bé là quả gì?', options: [{ id: 'a', visual: '🍎', label: 'Quả táo đỏ' }, { id: 'b', visual: '🍌', label: 'Quả chuối' }, { id: 'c', visual: '🍉', label: 'Dưa hấu' }], answer: 'b', feedback: 'Suy luận siêu đỉnh! Quả chuối khớp đủ cả 3 manh mối!' },
      { prompt: 'Hồ sơ 2: (1) Là phương tiện • (2) Có 2 cánh lớn • (3) Bay trên bầu trời.', speak: 'Là phương tiện, có hai cánh lớn và bay trên bầu trời. Đó là gì?', options: [{ id: 'a', visual: '🚗', label: 'Ô tô' }, { id: 'b', visual: '✈️', label: 'Máy bay' }, { id: 'c', visual: '🚢', label: 'Tàu thủy' }], answer: 'b', feedback: 'Chính xác! Đó chính là chiếc Máy bay!' },
      { prompt: 'Hồ sơ 3: (1) Là con vật • (2) Có tai rất dài • (3) Thích ăn cà rốt.', speak: 'Là con vật, có đôi tai rất dài và thích ăn cà rốt. Bạn nào thế?', options: [{ id: 'a', visual: '🐱', label: 'Chú mèo' }, { id: 'b', visual: '🐰', label: 'Chú thỏ' }, { id: 'c', visual: '🐘', label: 'Chú voi' }], answer: 'b', feedback: 'Chuẩn luôn! Hồ sơ bí ẩn chính là bạn Thỏ!' },
      { prompt: 'Hồ sơ 4: (1) Là con vật rất to • (2) Có chiếc vòi dài • (3) Đôi tai to như chiếc quạt.', speak: 'Con vật rất to, có vòi dài và tai to như chiếc quạt là bạn nào?', options: [{ id: 'a', visual: '🐘', label: 'Chú voi' }, { id: 'b', visual: '🐭', label: 'Chú chuột' }, { id: 'c', visual: '🦆', label: 'Chú vịt' }], answer: 'a', feedback: 'Đúng rồi! Chính là Chú voi!' },
      { prompt: 'Hồ sơ 5: (1) Là đồ dùng học tập • (2) Đeo trên vai • (3) Đựng sách vở đi học.', speak: 'Đồ dùng học tập đeo trên vai để đựng sách vở là gì?', options: [{ id: 'a', visual: '🎒', label: 'Cặp sách' }, { id: 'b', visual: '✏️', label: 'Bút chì' }, { id: 'c', visual: '⚽', label: 'Quả bóng' }], answer: 'a', feedback: 'Tuyệt vời! Đó là chiếc Cặp sách!' },
      { prompt: 'Hồ sơ 6: (1) Là hoa quả • (2) Vỏ xanh ruột đỏ • (3) Ăn rất mát vào mùa hè.', speak: 'Quả gì vỏ xanh ruột đỏ, ăn rất mát vào mùa hè?', options: [{ id: 'a', visual: '🍉', label: 'Dưa hấu' }, { id: 'b', visual: '🍌', label: 'Chuối' }, { id: 'c', visual: '🍇', label: 'Nho tím' }], answer: 'a', feedback: 'Chính xác! Quả dưa hấu mát ngọt!' },
      { prompt: 'Hồ sơ 7: (1) Là con vật • (2) Có chiếc cổ siêu cao • (3) Ăn lá cây trên cao.', speak: 'Bạn nào có chiếc cổ cao nhất rừng và thích ăn lá trên cao?', options: [{ id: 'a', visual: '🦒', label: 'Hươu cao cổ' }, { id: 'b', visual: '🐶', label: 'Chú chó' }, { id: 'c', visual: '🐱', label: 'Chú mèo' }], answer: 'a', feedback: 'Đúng rồi! Hươu cao cổ!' },
      { prompt: 'Hồ sơ 8: (1) Là đồ chơi thể thao • (2) Hình tròn trắng đen • (3) Dùng chân để đá.', speak: 'Đồ chơi hình tròn trắng đen dùng chân để đá là gì?', options: [{ id: 'a', visual: '⚽', label: 'Quả bóng đá' }, { id: 'b', visual: '📖', label: 'Quyển sách' }, { id: 'c', visual: '🎁', label: 'Hộp quà' }], answer: 'a', feedback: 'Xuất sắc! Bé phá giải trọn bộ 8 hồ sơ ba manh mối!' }
    ]
  },
  {
    id: 'wb-19',
    workbookNumber: 19,
    character: 'Cô Hiệu trưởng Hạt Dẻ',
    characterIcon: '🌰',
    title: 'Tập 19: Xưởng Robot Theo Lệnh',
    subtitle: '6 màn Lập trình sớm: Điều khiển Robot nhặt pin & vượt chướng ngại vật',
    icon: '🤖',
    type: 'maze-grid',
    stars: 3,
    badge: 'Lập trình nhí',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    levels: [
      {
        pageRef: 'Nhiệm vụ Robot 1', title: 'Khởi động Robot đến trạm sạc',
        task: 'Bấm lệnh mũi tên điều khiển Robot 🤖 tránh thùng gỗ 📦 để đến trạm sạc ⚡!',
        speak: 'Nhiệm vụ một! Điều khiển rô bốt đến trạm sạc pin nhé!',
        parentTip: 'Cho bé nói thành tiếng từng lệnh trước khi bấm: "Sang phải, xuống dưới..."',
        player: '🤖', goal: '⚡', wallIcon: '📦',
        map: [['S','0','0','1','1'],['1','1','0','1','1'],['1','1','0','0','0'],['1','1','1','1','0'],['1','1','1','1','G']]
      },
      {
        pageRef: 'Nhiệm vụ Robot 2', title: 'Lách qua đường zích zắc',
        task: 'Điều khiển Robot 🤖 đi theo đường zích zắc tránh tường gạch 🧱 về trạm sạc ⚡!',
        speak: 'Nhiệm vụ hai! Lách qua đường zích zắc để về trạm sạc nhé!',
        parentTip: 'Nhắc bé quan sát góc cua trước khi bấm mũi tên.',
        player: '🤖', goal: '⚡', wallIcon: '🧱',
        map: [['S','0','1','0','G'],['1','0','1','0','1'],['1','0','0','0','1'],['1','1','1','0','1'],['1','1','1','0','1']]
      },
      {
        pageRef: 'Nhiệm vụ Robot 3', title: 'Nhặt 1 viên pin rồi về trạm',
        task: 'Điều khiển Robot 🤖 đi nhặt viên pin 🔋 trước rồi mới về trạm sạc ⚡!',
        speak: 'Nhiệm vụ ba! Nhặt viên pin trước rồi mới về trạm sạc nhé!',
        parentTip: 'Hỏi bé: "Robot cần lấy gì trước khi tới tia sét?"',
        player: '🤖', goal: '⚡', wallIcon: '⚙️', itemIcon: '🔋', itemLabel: 'viên pin',
        map: [['S','0','0','1','G'],['1','1','0','1','0'],['1','I','0','0','0'],['1','1','1','1','1'],['1','1','1','1','1']]
      },
      {
        pageRef: 'Nhiệm vụ Robot 4', title: 'Nhặt 2 viên pin rồi về trạm',
        task: 'Lập trình cho Robot 🤖 nhặt đủ 2 viên pin 🔋 rồi về trạm sạc ⚡!',
        speak: 'Nhiệm vụ bốn! Điều khiển rô bốt nhặt đủ hai viên pin rồi mới về trạm sạc nhé!',
        parentTip: 'Hỏi bé: "Mình nên lấy viên pin nào trước để đường đi ngắn hơn?"',
        player: '🤖', goal: '⚡', wallIcon: '⚙️', itemIcon: '🔋', itemLabel: 'viên pin',
        map: [['S','0','I','1','G'],['1','0','1','1','0'],['1','0','0','0','0'],['1','1','I','1','1'],['1','1','0','0','1']]
      },
      {
        pageRef: 'Nhiệm vụ Robot 5', title: 'Thu thập 3 ngôi sao năng lượng',
        task: 'Robot 🤖 hãy thu thập đủ 3 ngôi sao ⭐ rồi tiến về bệ phóng 🚀!',
        speak: 'Nhiệm vụ năm! Thu thập đủ ba ngôi sao năng lượng rồi đến bệ phóng tên lửa nhé!',
        parentTip: 'Cùng bé đếm 1, 2, 3 ngôi sao khi Robot đi qua.',
        player: '🤖', goal: '🚀', wallIcon: '🪨', itemIcon: '⭐', itemLabel: 'ngôi sao',
        map: [['S','I','0','1','G'],['1','1','0','1','0'],['0','0','0','I','0'],['0','1','1','1','0'],['I','0','0','0','0']]
      },
      {
        pageRef: 'Nhiệm vụ Robot 6', title: 'Siêu Robot chinh phục 4 viên pin',
        task: 'Thử thách cuối! Nhặt đủ 4 viên pin 🔋 và đưa Robot 🤖 về đích 🏆!',
        speak: 'Nhiệm vụ cuối cùng! Nhặt đủ bốn viên pin để trở thành siêu lập trình viên nhí nhé!',
        parentTip: 'Khen ngợi bé thật nhiều vì khả năng lập kế hoạch đường đi nhiều bước.',
        player: '🤖', goal: '🏆', wallIcon: '🚧', itemIcon: '🔋', itemLabel: 'viên pin',
        map: [['S','I','0','0','I'],['1','1','1','0','1'],['I','0','0','0','1'],['0','1','1','0','1'],['0','0','I','0','G']]
      }
    ]
  },
  {
    id: 'wb-20',
    workbookNumber: 20,
    character: 'Cô Hiệu trưởng Hạt Dẻ',
    characterIcon: '🌰',
    title: 'Tập 20: Đại Thử Thách Tư Duy – Học Viện Hạt Dẻ',
    subtitle: '10 câu Tổng hợp Tốt nghiệp trọn bộ 20 tập tư duy mầm non',
    icon: '🏆',
    type: 'image-choice',
    stars: 3,
    badge: 'Tốt nghiệp',
    parentTip: 'Khen ngợi bé thật nhiều vì đã hoàn thành trọn vẹn hành trình 20 tập Học Viện Hạt Dẻ!',
    selfAssessment: ['Con làm được', 'Con cần gợi ý', 'Con muốn thử lại'],
    questions: [
      { prompt: 'Thử thách 1 (Quy luật):  🐻 🦉 🐻 🦉 ❓', speak: 'Thử thách một: Gấu, cú, gấu, cú... Tiếp theo là bạn nào?', options: [{ id: 'a', visual: '🐻', label: 'Chú gấu' }, { id: 'b', visual: '🦉', label: 'Cú mèo' }, { id: 'c', visual: '🦊', label: 'Chú cáo' }], answer: 'a', feedback: 'Đúng rồi! Tiếp theo là Chú gấu!' },
      { prompt: 'Thử thách 2 (Số đếm): Có mấy ngôi sao vàng?  ⭐⭐⭐⭐⭐', speak: 'Thử thách hai: Đếm xem có mấy ngôi sao vàng?', options: [{ id: 'a', visual: '4️⃣', label: '4 ngôi sao' }, { id: 'b', visual: '5️⃣', label: '5 ngôi sao' }, { id: 'c', visual: '6️⃣', label: '6 ngôi sao' }], answer: 'b', feedback: 'Xuất sắc! 5 ngôi sao vàng!' },
      { prompt: 'Thử thách 3 (Kích thước): Bạn nào TO HƠN?', speak: 'Thử thách ba: Giữa voi và chuột, bạn nào to hơn?', options: [{ id: 'a', visual: '🐘', label: 'Chú voi', size: 'lg' }, { id: 'b', visual: '🐭', label: 'Chú chuột', size: 'sm' }], answer: 'a', feedback: 'Chuẩn luôn! Chú voi to hơn nhiều!' },
      { prompt: 'Thử thách 4 (Màu sắc): Quả táo chín 🍎 có màu gì?', speak: 'Thử thách bốn: Quả táo chín có màu gì?', options: [{ id: 'a', visual: '🔴', label: 'Màu đỏ' }, { id: 'b', visual: '🔵', label: 'Màu xanh dương' }, { id: 'c', visual: '🟣', label: 'Màu tím' }], answer: 'a', feedback: 'Đúng rồi! Màu đỏ tươi!' },
      { prompt: 'Thử thách 5 (Hình khối): Chọn HÌNH VUÔNG màu xanh!', speak: 'Thử thách năm: Bé hãy chọn hình vuông màu xanh nhé!', options: [{ id: 'a', visual: '🔴', label: 'Hình tròn' }, { id: 'b', visual: '🟦', label: 'Hình vuông' }, { id: 'c', visual: '🔺', label: 'Hình tam giác' }], answer: 'b', feedback: 'Chính xác! Hình vuông màu xanh.' },
      { prompt: 'Thử thách 6 (Hướng): Mũi tên nào chỉ sang BÊN PHẢI?', speak: 'Thử thách sáu: Mũi tên nào chỉ sang bên phải?', options: [{ id: 'a', visual: '⬅️', label: 'Sang trái' }, { id: 'b', visual: '➡️', label: 'Sang phải' }, { id: 'c', visual: '⬆️', label: 'Lên trên' }], answer: 'b', feedback: 'Giỏi lắm! Mũi tên sang phải.' },
      { prompt: 'Thử thách 7 (Khác biệt): Chọn hình KHÔNG PHẢI là hoa quả:', speak: 'Thử thách bảy: Hình nào không phải hoa quả?', options: [{ id: 'a', visual: '🍎', label: 'Táo' }, { id: 'b', visual: '🍌', label: 'Chuối' }, { id: 'c', visual: '✈️', label: 'Máy bay' }], answer: 'c', feedback: 'Đúng rồi! Máy bay là phương tiện giao thông.' },
      { prompt: 'Thử thách 8 (Vị trí): Phương tiện nào chạy trên mặt nước?', speak: 'Thử thách tám: Phương tiện nào chạy trên mặt nước?', options: [{ id: 'a', visual: '🚢', label: 'Tàu thủy' }, { id: 'b', visual: '🚗', label: 'Ô tô' }, { id: 'c', visual: '✈️', label: 'Máy bay' }], answer: 'a', feedback: 'Chính xác! Tàu thủy chạy trên nước.' },
      { prompt: 'Thử thách 9 (Suy luận): Trời đang mưa, bé ra ngoài cần mang gì?', speak: 'Thử thách chín: Trời đang mưa to, bé ra ngoài cần mang đồ vật nào?', options: [{ id: 'a', visual: '☂️', label: 'Cây dù (Ô)' }, { id: 'b', visual: '⚽', label: 'Quả bóng' }, { id: 'c', visual: '✏️', label: 'Bút chì' }], answer: 'a', feedback: 'Tuyệt vời! Mang theo ô để không bị ướt.' },
      { prompt: 'Thử thách 10 (Tốt nghiệp): 3 quả dâu 🍓🍓🍓 thêm 2 quả dâu 🍓🍓 là mấy quả?', speak: 'Thử thách cuối cùng! Ba quả dâu thêm hai quả dâu là mấy quả?', options: [{ id: 'a', visual: '4️⃣', label: '4 quả dâu' }, { id: 'b', visual: '5️⃣', label: '5 quả dâu' }, { id: 'c', visual: '6️⃣', label: '6 quả dâu' }], answer: 'b', feedback: 'CHÚC MỪNG BÉ ĐÃ TỐT NGHIỆP XUẤT SẮC TRỌN BỘ 20 TẬP TƯ DUY MẦM NON!' }
    ]
  }
];
