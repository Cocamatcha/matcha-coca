// Ngân hàng đề mô phỏng 3 kỳ thi Tiểu học chuẩn GDPT 2018 mới nhất:
// 1. Violympic Toán | 2. Trạng Nguyên Tiếng Việt | 3. IOE Tiếng Anh

export const ARENA_META = [
  {
    id: 'violympic',
    name: 'Violympic Toán',
    shortName: 'Violympic',
    icon: '🧮',
    color: '#2563EB',
    durationMin: 20,
    subtitle: 'Tư duy nhanh • Số học • Hình học • Lịch & Đơn vị đo (GDPT 2018)'
  },
  {
    id: 'trangnguyen',
    name: 'Trạng Nguyên Tiếng Việt',
    shortName: 'Trạng Nguyên TV',
    icon: '📜',
    color: '#D97706',
    durationMin: 20,
    subtitle: 'Chính tả • Từ loại • Kiểu câu • Đọc hiểu & Ca dao Việt Nam'
  },
  {
    id: 'ioe',
    name: 'IOE Tiếng Anh',
    shortName: 'IOE English',
    icon: '🇬🇧',
    color: '#0D9488',
    durationMin: 20,
    subtitle: 'Phonics • Nghe hiểu • Ngữ pháp & Mẫu câu Global Success'
  }
];

export const ARENA_BANKS = {
  // ===================== 1. VIOLYMPIC TOÁN =====================
  violympic: {
    1: [
      { id: 'v1_1', prompt: 'Tính nhanh: 15 + 4 − 7 = ?', options: ['11', '12', '13', '10'], answerIndex: 1, explanation: '15 + 4 = 19; 19 − 7 = 12.' },
      { id: 'v1_2', prompt: 'Số tròn chục lớn nhất có hai chữ số là:', options: ['10', '80', '90', '99'], answerIndex: 2, explanation: 'Số tròn chục lớn nhất có 2 chữ số là 90.' },
      { id: 'v1_3', prompt: 'Số liền trước của 40 là:', options: ['38', '39', '41', '30'], answerIndex: 1, explanation: '40 − 1 = 39.' },
      { id: 'v1_4', prompt: 'Lan có 10 bông hoa, Mai cho Lan thêm 6 bông hoa. Lan có tất cả:', options: ['14 bông', '15 bông', '16 bông', '17 bông'], answerIndex: 2, explanation: '10 + 6 = 16 (bông hoa).' },
      { id: 'v1_5', prompt: 'Điền số thích hợp: 20 + ... = 50', options: ['20', '30', '40', '10'], answerIndex: 1, explanation: '50 − 20 = 30.' },
      { id: 'v1_6', prompt: 'Một tuần lễ có mấy ngày đi học từ Thứ Hai đến Thứ Sáu?', options: ['4 ngày', '5 ngày', '6 ngày', '7 ngày'], answerIndex: 1, explanation: 'Thứ 2, 3, 4, 5, 6 là 5 ngày.' },
      { id: 'v1_7', prompt: 'Số 67 gồm:', options: ['6 chục và 7 đơn vị', '7 chục và 6 đơn vị', '6 và 7', '60 chục và 7 đơn vị'], answerIndex: 0, explanation: '67 = 60 + 7.' },
      { id: 'v1_8', prompt: 'Đoạn thẳng AB dài 8 cm, đoạn BC dài 7 cm. Cả hai đoạn dài:', options: ['14 cm', '15 cm', '16 cm', '13 cm'], answerIndex: 1, explanation: '8 + 7 = 15 cm.' },
      { id: 'v1_9', prompt: 'Trong các số 29, 71, 45, 68, số BÉ NHẤT là:', options: ['29', '71', '45', '68'], answerIndex: 0, explanation: '29 có hàng chục nhỏ nhất (2).' },
      { id: 'v1_10', prompt: 'Phép tính nào có kết quả bằng 18?', options: ['10 + 7', '12 + 6', '19 − 2', '11 + 8'], answerIndex: 1, explanation: '12 + 6 = 18.' }
    ],
    2: [
      { id: 'v2_1', prompt: 'Số bị trừ là số liền sau của 60, số trừ là 32. Hiệu là:', options: ['28', '29', '30', '31'], answerIndex: 1, explanation: 'Liền sau 60 là 61 → 61 − 32 = 29.' },
      { id: 'v2_2', prompt: 'Đổi đơn vị: 53 cm − 4 dm = ... cm', options: ['49', '13', '19', '50'], answerIndex: 1, explanation: '4 dm = 40 cm → 53 − 40 = 13 cm.' },
      { id: 'v2_3', prompt: 'Cho dãy số: 2; 7; 12; 17; 22; ... Hai số tiếp theo là:', options: ['27; 32', '26; 31', '25; 30', '28; 33'], answerIndex: 0, explanation: 'Quy luật cộng thêm 5 → 22+5=27; 27+5=32.' },
      { id: 'v2_4', prompt: 'Bố hơn con 27 tuổi. Hỏi 5 năm nữa bố hơn con bao nhiêu tuổi?', options: ['32 tuổi', '22 tuổi', '27 tuổi', '30 tuổi'], answerIndex: 2, explanation: 'Hiệu số tuổi không đổi theo thời gian → vẫn là 27 tuổi.' },
      { id: 'v2_5', prompt: '21 giờ còn được gọi là:', options: ['9 giờ sáng', '9 giờ tối', '8 giờ tối', '10 giờ tối'], answerIndex: 1, explanation: '21 − 12 = 9 giờ tối.' },
      { id: 'v2_6', prompt: 'Hôm nay là Thứ Tư ngày 19 tháng 5. Thứ Năm tuần sau là ngày:', options: ['26 tháng 5', '27 tháng 5', '25 tháng 5', '28 tháng 5'], answerIndex: 1, explanation: 'Thứ Tư tuần sau là 19+7=26 → Thứ Năm là ngày 27.' },
      { id: 'v2_7', prompt: 'Đường gấp khúc ABCD gồm AB = 5 cm, BC = 4 cm, CD = 6 cm. Độ dài đường gấp khúc là:', options: ['14 cm', '15 cm', '16 cm', '13 cm'], answerIndex: 1, explanation: '5 + 4 + 6 = 15 cm.' },
      { id: 'v2_8', prompt: 'Có một băng giấy muốn cắt thành 4 đoạn bằng nhau thì cần cắt mấy lần?', options: ['2 lần', '3 lần', '4 lần', '5 lần'], answerIndex: 1, explanation: 'Số lần cắt = số đoạn − 1 = 4 − 1 = 3 lần.' },
      { id: 'v2_9', prompt: 'Tính nhanh: 10 − 9 + 8 − 7 + 6 − 5 + 4 − 3 + 2 − 1 = ?', options: ['4', '5', '6', '10'], answerIndex: 1, explanation: '5 cặp có hiệu bằng 1 → tổng bằng 5.' },
      { id: 'v2_10', prompt: 'Số nhỏ nhất có hai chữ số mà tổng hai chữ số bằng 10 là:', options: ['19', '28', '37', '91'], answerIndex: 0, explanation: '1 + 9 = 10 và 19 là số nhỏ nhất.' },
      { id: 'v2_11', prompt: 'Tính: 47 + 28 − 19 = ?', options: ['56', '66', '46', '54'], answerIndex: 0, explanation: '47 + 28 = 75; 75 − 19 = 56.' },
      { id: 'v2_12', prompt: 'Số lớn nhất có hai chữ số khác nhau là:', options: ['99', '98', '90', '89'], answerIndex: 1, explanation: 'Hai chữ số khác nhau lớn nhất là 9 và 8 → 98.' },
      { id: 'v2_13', prompt: 'An có 18 viên bi, Bình có nhiều hơn An 9 viên bi. Cả hai bạn có tất cả:', options: ['27 viên', '36 viên', '45 viên', '35 viên'], answerIndex: 2, explanation: 'Bình có 18+9=27 → cả hai có 18+27=45 viên.' },
      { id: 'v2_14', prompt: 'Đổi đơn vị: 1 m − 35 cm = ... cm', options: ['65 cm', '75 cm', '55 cm', '45 cm'], answerIndex: 0, explanation: '1 m = 100 cm → 100 − 35 = 65 cm.' },
      { id: 'v2_15', prompt: 'Có 6 bao gạo, mỗi bao nặng 5 kg. Tất cả 6 bao nặng:', options: ['11 kg', '25 kg', '30 kg', '35 kg'], answerIndex: 2, explanation: '5 × 6 = 30 kg.' },
      { id: 'v2_16', prompt: 'Tìm y biết: 82 − y = 37', options: ['45', '55', '35', '47'], answerIndex: 0, explanation: 'y = 82 − 37 = 45.' },
      { id: 'v2_17', prompt: '16 giờ chiều còn được gọi là:', options: ['4 giờ chiều', '6 giờ chiều', '5 giờ chiều', '3 giờ chiều'], answerIndex: 0, explanation: '16 − 12 = 4 giờ chiều.' },
      { id: 'v2_18', prompt: 'Có 20 chiếc kẹo chia đều cho 2 bạn. Mỗi bạn được:', options: ['8 chiếc', '10 chiếc', '12 chiếc', '9 chiếc'], answerIndex: 1, explanation: '20 : 2 = 10 (chiếc kẹo).' },
      { id: 'v2_19', prompt: 'Hình tứ giác có 4 cạnh lần lượt dài 3 cm, 4 cm, 5 cm, 6 cm. Tổng độ dài 4 cạnh là:', options: ['16 cm', '18 cm', '20 cm', '15 cm'], answerIndex: 1, explanation: '3 + 4 + 5 + 6 = 18 cm.' },
      { id: 'v2_20', prompt: 'Hiện nay anh 11 tuổi, em 7 tuổi. Tổng số tuổi của hai anh em sau 2 năm nữa là:', options: ['18 tuổi', '20 tuổi', '22 tuổi', '24 tuổi'], answerIndex: 2, explanation: 'Hiện nay tổng là 18; sau 2 năm mỗi người tăng 2 → 18 + 4 = 22 tuổi.' }
    ],
    3: [
      { id: 'v3_1', prompt: 'Tính giá trị biểu thức: 120 − 20 × 4 = ?', options: ['400', '40', '80', '60'], answerIndex: 1, explanation: 'Nhân trước: 20 × 4 = 80; 120 − 80 = 40.' },
      { id: 'v3_2', prompt: 'Chu vi hình chữ nhật có chiều dài 12 cm, chiều rộng 8 cm là:', options: ['20 cm', '40 cm', '96 cm', '32 cm'], answerIndex: 1, explanation: '(12 + 8) × 2 = 40 cm.' },
      { id: 'v3_3', prompt: 'Gấp 15 lên 4 lần rồi bớt đi 12 ta được:', options: ['48', '58', '60', '72'], answerIndex: 0, explanation: '15 × 4 = 60; 60 − 12 = 48.' },
      { id: 'v3_4', prompt: 'Số La Mã XIV biểu diễn số nào?', options: ['14', '16', '15', '19'], answerIndex: 0, explanation: 'X = 10, IV = 4 → XIV = 14.' },
      { id: 'v3_5', prompt: '1/3 của 36 bông hoa là bao nhiêu bông hoa?', options: ['9 bông', '12 bông', '18 bông', '6 bông'], answerIndex: 1, explanation: '36 : 3 = 12 (bông hoa).' },
      { id: 'v3_6', prompt: 'Hình vuông có chu vi 36 cm thì cạnh hình vuông dài:', options: ['6 cm', '8 cm', '9 cm', '12 cm'], answerIndex: 2, explanation: 'Cạnh = 36 : 4 = 9 cm.' },
      { id: 'v3_7', prompt: 'Tìm x biết: x : 6 = 14', options: ['74', '84', '64', '94'], answerIndex: 1, explanation: 'x = 14 × 6 = 84.' },
      { id: 'v3_8', prompt: 'Diện tích hình vuông cạnh 7 cm là:', options: ['28 cm²', '49 cm²', '14 cm²', '42 cm²'], answerIndex: 1, explanation: '7 × 7 = 49 cm².' },
      { id: 'v3_9', prompt: 'Tháng 2 năm nhuận có bao nhiêu ngày?', options: ['28 ngày', '29 ngày', '30 ngày', '31 ngày'], answerIndex: 1, explanation: 'Năm nhuận tháng 2 có 29 ngày.' },
      { id: 'v3_10', prompt: 'Có 45 lít dầu rót đều vào các can 5 lít. Cần tất cả mấy can?', options: ['8 can', '9 can', '10 can', '7 can'], answerIndex: 1, explanation: '45 : 5 = 9 (can).' }
    ]
  },

  // ===================== 2. TRẠNG NGUYÊN TIẾNG VIỆT =====================
  trangnguyen: {
    1: [
      { id: 'tn1_1', prompt: 'Điền chữ c hoặc k: ...on ...iến', options: ['con kiến', 'kon ciến', 'con ciến', 'kon kiến'], answerIndex: 0, explanation: 'k đi với e, ê, i → con kiến.' },
      { id: 'tn1_2', prompt: 'Điền g hoặc gh: cái ...ế gỗ', options: ['gế', 'ghế', 'kế', 'nghế'], answerIndex: 1, explanation: 'gh đi với e, ê, i → cái ghế.' },
      { id: 'tn1_3', prompt: 'Từ nào viết ĐÚNG chính tả?', options: ['ngôi xao', 'ngôi sao', 'xân trường', 'chái tim'], answerIndex: 1, explanation: '"Ngôi sao" viết đúng.' },
      { id: 'tn1_4', prompt: 'Điền ng hoặc ngh: củ ...ệ', options: ['ngệ', 'nghệ', 'gệ', 'ghệ'], answerIndex: 1, explanation: 'ngh đi với e, ê, i → củ nghệ.' },
      { id: 'tn1_5', prompt: 'Tiếng nào chứa vần "oa"?', options: ['bông hoa', 'quả táo', 'con mèo', 'cái bàn'], answerIndex: 0, explanation: 'hoa = h + oa.' },
      { id: 'tn1_6', prompt: 'Chọn từ chỉ con vật:', options: ['bút chì', 'chú thỏ', 'cái ghế', 'quyển vở'], answerIndex: 1, explanation: 'Chú thỏ là con vật.' },
      { id: 'tn1_7', prompt: 'Điền l hoặc n: ...á cây xanh', options: ['lá', 'ná', 'lả', 'nả'], answerIndex: 0, explanation: '"lá cây" viết với âm đầu l.' },
      { id: 'tn1_8', prompt: 'Từ nào viết ĐÚNG chính tả?', options: ['con trâu', 'con châu', 'chái cây', 'con sâu sắc'], answerIndex: 0, explanation: '"Con trâu" viết đúng.' },
      { id: 'tn1_9', prompt: 'Tiếng "mẹ" có dấu thanh gì?', options: ['Dấu sắc', 'Dấu huyền', 'Dấu nặng', 'Dấu hỏi'], answerIndex: 2, explanation: 'Dấu chấm dưới chữ e là dấu nặng.' },
      { id: 'tn1_10', prompt: 'Hoàn thành câu: "Bé đi học rất ..."', options: ['chăm chỉ', 'cái bàn', 'quyển sách', 'bút mực'], answerIndex: 0, explanation: '"chăm chỉ" phù hợp ngữ nghĩa nhất.' }
    ],
    2: [
      { id: 'tn2_1', prompt: 'Câu "Bố tôi to khoẻ lắm." thuộc kiểu câu nào?', options: ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu hỏi'], answerIndex: 2, explanation: '"to khoẻ" là từ chỉ đặc điểm → Câu nêu đặc điểm.' },
      { id: 'tn2_2', prompt: 'Dòng nào chỉ gồm các từ ngữ chỉ hoạt động?', options: ['tưới hoa, làm vườn, cắt cỏ, khóc', 'múa, ôm, giáo viên, màu trắng', 'cầu vồng, mập mạp, chạy', 'thông minh, lăn, nổi lên'], answerIndex: 0, explanation: 'Cả 4 từ đều chỉ hoạt động.' },
      { id: 'tn2_3', prompt: 'Điền r / d / gi: ...a đình, ...ành dụm, ...a vào', options: ['gia – dành – ra', 'da – giành – ra', 'ra – dành – gia', 'gia – rành – da'], answerIndex: 0, explanation: 'Viết đúng: gia đình, dành dụm, ra vào.' },
      { id: 'tn2_4', prompt: 'Điền l / n: ánh ...ắng, ...ắn nót, ...eo trèo, kẹo ...ạc', options: ['n – n – l – l', 'l – n – l – n', 'n – l – n – l', 'l – l – n – n'], answerIndex: 0, explanation: 'ánh nắng, nắn nót, leo trèo, kẹo lạc.' },
      { id: 'tn2_5', prompt: 'Từ nào chỉ ĐẶC ĐIỂM trong câu: "Kim phút màu xanh, chạy nhanh theo nhịp phút"?', options: ['xanh, nhanh', 'kim phút, chạy', 'nhịp, phút', 'màu, theo'], answerIndex: 0, explanation: '"xanh" và "nhanh" là từ chỉ đặc điểm.' },
      { id: 'tn2_6', prompt: 'Điền ch / tr: tập ...ung, ...ung sức, ...ú ý, ...ú mưa', options: ['tr – ch – ch – tr', 'ch – tr – tr – ch', 'tr – tr – ch – ch', 'ch – ch – tr – tr'], answerIndex: 0, explanation: 'tập trung, chung sức, chú ý, trú mưa.' },
      { id: 'tn2_7', prompt: 'Câu "Em là học sinh lớp 2A." thuộc kiểu câu nào?', options: ['Câu giới thiệu (Ai là gì?)', 'Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu cảm'], answerIndex: 0, explanation: 'Có từ "là" giới thiệu → Câu giới thiệu.' },
      { id: 'tn2_8', prompt: 'Điền từ còn thiếu vào câu tục ngữ: "Đi một ngày đàng, học một sàng ..."', options: ['khôn', 'vui', 'hay', 'giỏi'], answerIndex: 0, explanation: '"Đi một ngày đàng, học một sàng khôn."' },
      { id: 'tn2_9', prompt: 'Cuối câu "Bạn có thích đọc sách không..." cần điền dấu câu nào?', options: ['Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm hỏi (?)', 'Dấu hai chấm (:)'], answerIndex: 2, explanation: 'Đây là câu hỏi nên kết thúc bằng dấu chấm hỏi (?).' },
      { id: 'tn2_10', prompt: 'Từ nào trái nghĩa với "chăm chỉ"?', options: ['siêng năng', 'lười biếng', 'ngoan ngoãn', 'hiền lành'], answerIndex: 1, explanation: 'Trái nghĩa với "chăm chỉ" là "lười biếng".' },
      { id: 'tn2_11', prompt: 'Điền từ còn thiếu vào câu tục ngữ: "Học thầy không tày học ..."', options: ['bạn', 'sách', 'trường', 'lớp'], answerIndex: 0, explanation: '"Học thầy không tày học bạn."' },
      { id: 'tn2_12', prompt: 'Câu "Cô giáo đang giảng bài trên bục giảng." thuộc mẫu câu nào?', options: ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu cảm'], answerIndex: 1, explanation: 'Nêu hoạt động "đang giảng bài" → Ai làm gì?' },
      { id: 'tn2_13', prompt: 'Điền c / k: ...ây ...au, ...ính ...ận', options: ['cây cau – kính cận', 'kây cau – cính cận', 'cây kau – kính kận', 'cây cau – cính cận'], answerIndex: 0, explanation: 'k đi với i, e, ê → kính cận; còn lại dùng c → cây cau.' },
      { id: 'tn2_14', prompt: 'Nhóm từ nào chỉ các thành viên trong gia đình?', options: ['ông bà, bố mẹ, anh chị', 'bút chì, thước kẻ, bảng đen', 'con mèo, con chó, con gà', 'cây bàng, hoa phượng, lá xanh'], answerIndex: 0, explanation: 'Ông bà, bố mẹ, anh chị là người thân trong gia đình.' },
      { id: 'tn2_15', prompt: 'Từ nào đồng nghĩa với "dễ thương"?', options: ['đáng yêu', 'dữ tợn', 'xấu xí', 'lạnh lùng'], answerIndex: 0, explanation: '"Đáng yêu" đồng nghĩa với "dễ thương".' },
      { id: 'tn2_16', prompt: 'Điền g / gh: con ...à, ...i chép, ...ọn ...àng', options: ['gà – ghi – gọn gàng', 'ghà – gi – gọn gàng', 'gà – gi – ghọn gàng', 'ghà – ghi – gọn ghàng'], answerIndex: 0, explanation: 'Trước i viết gh → ghi chép.' },
      { id: 'tn2_17', prompt: 'Câu nào dưới đây dùng dấu phẩy ĐÚNG?', options: ['Mùa xuân, hoa đào nở rộ.', 'Mùa, xuân hoa đào nở rộ.', 'Mùa xuân hoa, đào nở rộ.', 'Mùa xuân hoa đào nở, rộ.'], answerIndex: 0, explanation: 'Dấu phẩy ngăn cách trạng ngữ chỉ thời gian "Mùa xuân".' },
      { id: 'tn2_18', prompt: 'Từ nào trái nghĩa với "nhanh nhẹn"?', options: ['chậm chạp', 'hoạt bát', 'khỏe mạnh', 'vui vẻ'], answerIndex: 0, explanation: 'Trái nghĩa với "nhanh nhẹn" là "chậm chạp".' },
      { id: 'tn2_19', prompt: 'Trong câu "Chiếc cặp sách màu xanh rất đẹp.", từ chỉ sự vật là:', options: ['Chiếc cặp sách', 'màu xanh', 'rất đẹp', 'đẹp'], answerIndex: 0, explanation: '"Chiếc cặp sách" là đồ vật → từ chỉ sự vật.' },
      { id: 'tn2_20', prompt: 'Điền từ vào câu ca dao: "Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong ... chảy ra."', options: ['nguồn', 'biển', 'sông', 'ao'], answerIndex: 0, explanation: '"Nghĩa mẹ như nước trong nguồn chảy ra."' }
    ],
    3: [
      { id: 'tn3_1', prompt: 'Câu "Mặt trăng tròn như chiếc đĩa bạc" sử dụng biện pháp nghệ thuật nào?', options: ['So sánh', 'Nhân hóa', 'Điệp ngữ', 'Liệt kê'], answerIndex: 0, explanation: 'Từ "như" thể hiện phép so sánh.' },
      { id: 'tn3_2', prompt: 'Từ nào đồng nghĩa với "dũng cảm"?', options: ['nhút nhát', 'gan dạ', 'hiền hậu', 'lười biếng'], answerIndex: 1, explanation: '"gan dạ" đồng nghĩa với "dũng cảm".' },
      { id: 'tn3_3', prompt: 'Điền từ vào câu thành ngữ: "Có công mài sắt, có ngày nên ..."', options: ['vàng', 'kim', 'bạc', 'ngọc'], answerIndex: 1, explanation: '"Có công mài sắt, có ngày nên kim."' },
      { id: 'tn3_4', prompt: 'Câu "Ôi, cảnh đẹp quê hương thật tuyệt vời!" thuộc kiểu câu gì?', options: ['Câu kể', 'Câu hỏi', 'Câu cảm', 'Câu khiến'], answerIndex: 2, explanation: 'Bộc lộ cảm xúc trực tiếp với "Ôi...!" → Câu cảm.' },
      { id: 'tn3_5', prompt: 'Chọn từ viết ĐÚNG chính tả:', options: ['ròng sông', 'dòng sông', 'giòng sông', 'dòng xông'], answerIndex: 1, explanation: '"dòng sông" viết đúng chính tả.' },
      { id: 'tn3_6', prompt: 'Bộ phận nào trả lời câu hỏi "Làm gì?" trong câu: "Đàn chim én bay lượn trên bầu trời"?', options: ['Đàn chim én', 'bay lượn trên bầu trời', 'trên bầu trời', 'chim én'], answerIndex: 1, explanation: 'Vị ngữ chỉ hoạt động: "bay lượn trên bầu trời".' },
      { id: 'tn3_7', prompt: 'Từ nào sau đây là từ chỉ tính chất/đặc điểm?', options: ['lung linh', 'chạy bộ', 'quyển sách', 'học bài'], answerIndex: 0, explanation: '"lung linh" miêu tả vẻ đẹp ánh sáng.' },
      { id: 'tn3_8', prompt: 'Câu "Ông mặt trời mỉm cười chào ngày mới" dùng biện pháp gì?', options: ['So sánh', 'Nhân hóa', 'Hỏi tu từ', 'Liệt kê'], answerIndex: 1, explanation: 'Gọi mặt trời là "ông" và "mỉm cười" như người → Nhân hóa.' },
      { id: 'tn3_9', prompt: 'Điền s hoặc x: "Ngôi trường ...inh ...ắn giữa rừng thông ...anh."', options: ['x – x – x', 's – s – x', 'x – s – x', 's – x – s'], answerIndex: 0, explanation: 'xinh xắn, xanh.' },
      { id: 'tn3_10', prompt: 'Từ nào không cùng nhóm nghĩa với các từ còn lại?', options: ['thầy giáo', 'học sinh', 'cô giáo', 'bác sĩ'], answerIndex: 3, explanation: 'bác sĩ thuộc lĩnh vực y tế, còn lại thuộc trường học.' }
    ]
  },

  // ===================== 3. IOE TIẾNG ANH =====================
  ioe: {
    1: [
      { id: 'ioe1_1', prompt: 'Listen & choose: What word did you hear?', speak: 'apple', lang: 'en-US', options: ['apple', 'ball', 'cat', 'dog'], answerIndex: 0, explanation: 'Apple = quả táo.' },
      { id: 'ioe1_2', prompt: 'Odd one out:', options: ['red', 'blue', 'yellow', 'cat'], answerIndex: 3, explanation: 'cat là con vật, 3 từ còn lại là màu sắc.' },
      { id: 'ioe1_3', prompt: 'How many fingers on one hand? — "___"', options: ['Three', 'Four', 'Five', 'Six'], answerIndex: 2, explanation: 'One hand has five fingers.' },
      { id: 'ioe1_4', prompt: 'Complete the word: b _ o k (quyển sách)', options: ['a', 'e', 'o', 'u'], answerIndex: 2, explanation: 'b-o-o-k = book.' },
      { id: 'ioe1_5', prompt: 'Choose the right greeting in the morning:', options: ['Good morning!', 'Good night!', 'Goodbye!', 'Thank you!'], answerIndex: 0, explanation: 'Chào buổi sáng = Good morning!' },
      { id: 'ioe1_6', prompt: 'Listen & choose:', speak: 'bike', lang: 'en-US', options: ['bike', 'bag', 'bed', 'cake'], answerIndex: 0, explanation: 'Bike = xe đạp.' },
      { id: 'ioe1_7', prompt: '"This is my ___." (cặp sách)', options: ['bag', 'cup', 'hat', 'car'], answerIndex: 0, explanation: 'bag = cặp sách.' },
      { id: 'ioe1_8', prompt: 'What colour is the sun?', options: ['yellow', 'black', 'purple', 'brown'], answerIndex: 0, explanation: 'Mặt trời màu vàng (yellow).' },
      { id: 'ioe1_9', prompt: 'Odd one out:', options: ['one', 'two', 'three', 'duck'], answerIndex: 3, explanation: 'duck là con vịt, còn lại là số đếm.' },
      { id: 'ioe1_10', prompt: '"I have a ___." (quả bóng)', options: ['ball', 'desk', 'door', 'hat'], answerIndex: 0, explanation: 'ball = quả bóng.' }
    ],
    2: [
      { id: 'ioe2_1', prompt: 'Odd one out (Đề cương HK1):', options: ['pasta', 'pizza', 'popcorn', 'kite'], answerIndex: 3, explanation: 'kite là đồ chơi, còn lại là đồ ăn.' },
      { id: 'ioe2_2', prompt: 'Is she flying a kite? – Yes, she ___.', options: ['is', 'are', 'can', 'does'], answerIndex: 0, explanation: 'Yes, she is.' },
      { id: 'ioe2_3', prompt: 'Listen & choose the word:', speak: 'rainbow', lang: 'en-US', options: ['river', 'road', 'rainbow', 'sand'], answerIndex: 2, explanation: 'rainbow = cầu vồng.' },
      { id: 'ioe2_4', prompt: 'Pass me the jam, ___.', options: ['please', 'yummy', 'there', 'near'], answerIndex: 0, explanation: 'Pass me the jam, please.' },
      { id: 'ioe2_5', prompt: "What's he doing? – He's doing a ___.", options: ['quiz', 'river', 'van', 'fox'], answerIndex: 0, explanation: "He's doing a quiz." },
      { id: 'ioe2_6', prompt: 'Is there a fox? – Yes, there ___.', options: ['is', 'are', 'am', 'can'], answerIndex: 0, explanation: 'Yes, there is.' },
      { id: 'ioe2_7', prompt: 'Odd one out:', options: ['juice', 'jelly', 'jam', 'van'], answerIndex: 3, explanation: 'van là xe tải nhỏ, còn lại là đồ ăn/uống.' },
      { id: 'ioe2_8', prompt: 'Complete the missing letter: v i l l _ g e', options: ['a', 'e', 'i', 'o'], answerIndex: 0, explanation: 'village = ngôi làng.' },
      { id: 'ioe2_9', prompt: 'Can you draw a village? – Yes, I ___.', options: ['can', 'is', 'do', 'am'], answerIndex: 0, explanation: 'Hỏi "Can you..." → trả lời "Yes, I can."' },
      { id: 'ioe2_10', prompt: 'Listen & choose:', speak: 'volleyball', lang: 'en-US', options: ['volleyball', 'village', 'van', 'kitten'], answerIndex: 0, explanation: 'volleyball = bóng chuyền.' },
      { id: 'ioe2_11', prompt: 'The pasta is ___! (ngon tuyệt)', options: ['yummy', 'rainy', 'square', 'fox'], answerIndex: 0, explanation: 'yummy = ngon miệng.' },
      { id: 'ioe2_12', prompt: 'He is ___ a bike in the backyard.', options: ['riding', 'eating', 'drinking', 'passing'], answerIndex: 0, explanation: 'ride a bike → riding a bike (đạp xe).' },
      { id: 'ioe2_13', prompt: 'Listen & choose:', speak: 'seaside', lang: 'en-US', options: ['seaside', 'countryside', 'classroom', 'kitchen'], answerIndex: 0, explanation: 'seaside = bãi biển.' },
      { id: 'ioe2_14', prompt: "What's she doing? – She's colouring a ___.", options: ['square', 'sea', 'jam', 'ox'], answerIndex: 0, explanation: "She's colouring a square (tô màu hình vuông)." },
      { id: 'ioe2_15', prompt: 'Is there an ___ on the farm? (con bò đực)', options: ['ox', 'box', 'kite', 'sun'], answerIndex: 0, explanation: 'ox = con bò đực (đi với "an").' },
      { id: 'ioe2_16', prompt: 'Complete the word: k i t _ h e n (nhà bếp)', options: ['c', 'k', 's', 't'], answerIndex: 0, explanation: 'k-i-t-c-h-e-n = kitchen.' },
      { id: 'ioe2_17', prompt: 'Listen & choose:', speak: 'popcorn', lang: 'en-US', options: ['popcorn', 'pizza', 'pasta', 'peach'], answerIndex: 0, explanation: 'popcorn = bắp rang bơ.' },
      { id: 'ioe2_18', prompt: 'Let\'s look ___ the sea!', options: ['at', 'on', 'in', 'under'], answerIndex: 0, explanation: 'look at = nhìn vào.' },
      { id: 'ioe2_19', prompt: 'Odd one out:', options: ['fox', 'ox', 'kitten', 'square'], answerIndex: 3, explanation: 'square là hình vuông, 3 từ còn lại là con vật.' },
      { id: 'ioe2_20', prompt: 'Here you are! – ___', options: ['Thank you!', 'Goodbye!', 'Hello!', 'Sorry!'], answerIndex: 0, explanation: 'Khi ai đó đưa đồ ("Here you are!"), ta đáp "Thank you!"' }
    ],
    3: [
      { id: 'ioe3_1', prompt: 'Listen & choose:', speak: 'library', lang: 'en-US', options: ['library', 'playground', 'classroom', 'gym'], answerIndex: 0, explanation: 'library = thư viện.' },
      { id: 'ioe3_2', prompt: 'How old are you? – ___ eight years old.', options: ["I'm", 'My', 'You', 'She'], answerIndex: 0, explanation: "I'm eight years old." },
      { id: 'ioe3_3', prompt: 'May I ___ in, Mr Long? – Yes, you can.', options: ['come', 'go', 'sit', 'open'], answerIndex: 0, explanation: 'May I come in? = Em vào lớp được không ạ?' },
      { id: 'ioe3_4', prompt: "What's your hobby? – I like ___.", options: ['swimming', 'school bag', 'ruler', 'orange'], answerIndex: 0, explanation: 'I like swimming (sở thích bơi lội).' },
      { id: 'ioe3_5', prompt: 'What colour ___ they? – They are green.', options: ['is', 'am', 'are', 'do'], answerIndex: 2, explanation: 'Chủ ngữ số nhiều "they" đi với "are".' },
      { id: 'ioe3_6', prompt: 'Odd one out:', options: ['pen', 'ruler', 'eraser', 'badminton'], answerIndex: 3, explanation: 'badminton là môn thể thao, còn lại là đồ dùng học tập.' },
      { id: 'ioe3_7', prompt: 'I play ___ at break time.', options: ['football', 'library', 'mouth', 'pencil'], answerIndex: 0, explanation: 'play football = chơi bóng đá.' },
      { id: 'ioe3_8', prompt: 'Touch your ___! (mũi)', options: ['nose', 'ear', 'eye', 'hand'], answerIndex: 0, explanation: 'nose = mũi.' },
      { id: 'ioe3_9', prompt: 'Do you have a pencil case? – No, I ___.', options: ["don't", "isn't", "aren't", "can't"], answerIndex: 0, explanation: 'Do you...? → No, I don\'t.' },
      { id: 'ioe3_10', prompt: 'Listen & choose:', speak: 'do word puzzles', lang: 'en-US', options: ['do word puzzles', 'play chess', 'play volleyball', 'break time'], answerIndex: 0, explanation: 'do word puzzles = chơi trò chơi ô chữ.' }
    ]
  }
};
