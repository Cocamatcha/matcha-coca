// Bộ 9 Đề Toán Cuối Học Kì 1 – Lớp 2 (Đề 7 → Đề 15) trích nguyên văn từ file "15 đề toán cuối hk1.pdf" (Cô Phương IQ)
// Gộp cùng Đề 1–6 sẵn có để bé luyện trọn bộ 15/15 Đề sát đề thi thực tế

export const extraMathExams7To15 = [
  {
    id: 'm-hk1-07',
    title: 'Đề 7: Toán Cuối HK1 (Chuẩn Đề 7 Cô Phương IQ)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Số liền sau của số tròn chục nhỏ nhất là:', options: ['9', '10', '11', '12'], answerIndex: 2, explanation: 'Số tròn chục nhỏ nhất có 2 chữ số là 10 → số liền sau là 11.' },
      { prompt: 'Dãy số được viết theo thứ tự tăng dần là:', options: ['91; 57; 58; 73; 24', '57; 58; 91; 73; 24', '57; 58; 24; 73; 91', '24; 57; 58; 73; 91'], answerIndex: 3, explanation: '24 < 57 < 58 < 73 < 91 (tăng dần từ bé đến lớn).' },
      { prompt: 'Cho dãy số: 2; 7; 12; 17; 22; ... Hai số tiếp theo trong dãy là:', options: ['27; 32', '18; 20', '17; 20', '17; 21'], answerIndex: 0, explanation: 'Mỗi số tăng thêm 5 đơn vị → 22 + 5 = 27; 27 + 5 = 32.' },
      { prompt: 'Ngày 4 tháng 10 là ngày Chủ nhật. Sinh nhật Tùng vào ngày 6 tháng 10. Hỏi sinh nhật Tùng vào ngày thứ mấy?', options: ['Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm'], answerIndex: 1, explanation: 'Ngày 4 (Chủ nhật) → Ngày 5 (Thứ hai) → Ngày 6 (Thứ ba).' },
      { prompt: 'Tổng của 35 và 25 là:', options: ['60', '50', '70', '10'], answerIndex: 0, explanation: '35 + 25 = 60.' },
      { prompt: 'Hình bên có mấy hình tứ giác?', diagram: { kind: 'two-quads' }, options: ['1 hình tứ giác', '2 hình tứ giác', '3 hình tứ giác', '4 hình tứ giác'], answerIndex: 2, explanation: 'Có 2 mảnh nhỏ (hình 1, hình 2) và 1 hình lớn ghép (1+2) → 3 hình tứ giác.' },
      { prompt: 'Hiệu của 65 và 29 là:', options: ['94', '45', '55', '36'], answerIndex: 3, explanation: '65 − 29 = 36.' },
      { prompt: 'Đồng hồ buổi tối dưới đây chỉ mấy giờ?', diagram: { kind: 'clock', hour: 7, minute: 15, period: 'buổi tối' }, options: ['7 giờ 3 phút', '3 giờ 7 phút', '19 giờ 15 phút', '7 giờ 30 phút'], answerIndex: 2, explanation: 'Kim ngắn qua số 7, kim dài chỉ số 3 (15 phút), buổi tối là 7 + 12 = 19 giờ 15 phút.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 45 + 16 = ?', answer: '61' },
      { type: 'calc', label: 'Đặt tính rồi tính: 23 + 38 = ?', answer: '61' },
      { type: 'calc', label: 'Đặt tính rồi tính: 58 − 29 = ?', answer: '29' },
      { type: 'calc', label: 'Đặt tính rồi tính: 32 − 14 = ?', answer: '18' },
      {
        type: 'word_problem',
        label: 'Bình xăng của một ô tô còn 15 l xăng, người lái xe mua thêm 31 l xăng nữa thì đầy bình. Hỏi bình xăng của xe đó chứa được bao nhiêu lít xăng khi đầy bình?',
        answer: '46',
        unit: 'lít',
        solution: 'Khi đầy bình, bình xăng của xe đó chứa được số lít xăng là:\n15 + 31 = 46 (lít)\nĐáp số: 46 lít xăng.'
      }
    ]
  },
  {
    id: 'm-hk1-08',
    title: 'Đề 8: Toán Cuối HK1 (Chuẩn Đề 8 Cô Phương IQ)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Số bị trừ là 84, số trừ là 58. Vậy hiệu là:', options: ['36', '26', '18', '34'], answerIndex: 1, explanation: '84 − 58 = 26.' },
      { prompt: 'Trong phép tính 65 − 47 = 18, số 47 được gọi là:', options: ['Hiệu', 'Số trừ', 'Số bị trừ', 'Tổng'], answerIndex: 1, explanation: 'Số đứng sau dấu trừ (47) gọi là Số trừ.' },
      { prompt: 'Dấu thích hợp điền vào chỗ chấm: 45 + 7 ... 62 là:', options: ['>', '<', '=', 'Không có'], answerIndex: 1, explanation: '45 + 7 = 52; vì 52 < 62 nên điền dấu <.' },
      { prompt: 'Bố đi công tác 1 tuần. Bố đi vào thứ Bảy ngày 13 tháng 11 và trở về vào:', options: ['Thứ Sáu, ngày 19 tháng 11', 'Thứ Hai, ngày 22 tháng 11', 'Chủ nhật, ngày 21 tháng 11', 'Thứ Bảy, ngày 20 tháng 11'], answerIndex: 3, explanation: '1 tuần = 7 ngày → 13 + 7 = 20 tháng 11 (đúng thứ Bảy).' },
      { prompt: 'Bây giờ là 8 giờ 30 phút. Kim dài chỉ vào số:', diagram: { kind: 'clock', hour: 8, minute: 30, period: 'buổi sáng' }, options: ['8', '3', '6', '12'], answerIndex: 2, explanation: '30 phút tương ứng kim dài chỉ đúng số 6.' },
      { prompt: 'Hình bên có mấy hình tứ giác?', diagram: { kind: 'two-quads' }, options: ['1 hình tứ giác', '2 hình tứ giác', '3 hình tứ giác', '4 hình tứ giác'], answerIndex: 2, explanation: '2 mảnh nhỏ + 1 hình ghép lớn = 3 hình tứ giác.' },
      { prompt: 'Thùng cam nặng 25 kg, thùng táo nặng hơn thùng cam 17 kg. Cân nặng của thùng táo là:', options: ['40 kg', '8 kg', '42 kg', '35 kg'], answerIndex: 2, explanation: '25 + 17 = 42 (kg).' },
      { prompt: 'Một ngày có bao nhiêu giờ?', options: ['6 giờ', '12 giờ', '24 giờ', '60 giờ'], answerIndex: 2, explanation: 'Một ngày có 24 giờ.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 35 + 27 = ?', answer: '62' },
      { type: 'calc', label: 'Đặt tính rồi tính: 71 − 45 = ?', answer: '26' },
      { type: 'calc', label: 'Đặt tính rồi tính: 62 − 57 = ?', answer: '5' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 64 = ?', answer: '36' },
      {
        type: 'word_problem',
        label: 'Bác Huệ mang ra chợ bán 74 quả trứng, buổi sáng bán được 58 quả. Hỏi bác Huệ còn lại bao nhiêu quả trứng?',
        answer: '16',
        unit: 'quả',
        solution: 'Bác Huệ còn lại số quả trứng là:\n74 − 58 = 16 (quả)\nĐáp số: 16 quả trứng.'
      },
      {
        type: 'word_problem',
        label: 'Tìm tổng của số lớn nhất có một chữ số và số nhỏ nhất có hai chữ số giống nhau.',
        answer: '20',
        unit: '',
        solution: 'Số lớn nhất có 1 chữ số là 9.\nSố nhỏ nhất có 2 chữ số giống nhau là 11.\nTổng là: 9 + 11 = 20.'
      }
    ]
  },
  {
    id: 'm-hk1-09',
    title: 'Đề 9: Toán Cuối HK1 (Đoạn thẳng, Lịch tháng 12)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Trong phép tính 63 − 28 = 35, số 28 được gọi là:', options: ['Hiệu', 'Số trừ', 'Số bị trừ', 'Số hạng'], answerIndex: 1, explanation: 'Số đứng sau dấu trừ (28) là Số trừ.' },
      { prompt: 'Cho dãy số: 54, 11, 47, 12, 85. Số chẵn bé nhất là:', options: ['11', '47', '54', '12'], answerIndex: 3, explanation: 'Các số chẵn là 54 và 12 → bé nhất là 12.' },
      { prompt: 'Hình đoạn thẳng A—B—C—D bên dưới có bao nhiêu đoạn thẳng?', diagram: { kind: 'segments', points: ['A', 'B', 'C', 'D'] }, options: ['3', '4', '5', '6'], answerIndex: 3, explanation: 'Gồm 3 đoạn đơn (AB, BC, CD) + 2 đoạn ghép đôi (AC, BD) + 1 đoạn dài (AD) = 6 đoạn thẳng.' },
      { prompt: 'Kết quả của phép tính 45 kg + 18 kg = ... là:', options: ['53 kg', '63 kg', '52 kg', '62 kg'], answerIndex: 1, explanation: '45 + 18 = 63 (kg).' },
      { prompt: 'Đồng hồ bên chỉ mấy giờ?', diagram: { kind: 'clock', hour: 8, minute: 15, period: 'buổi sáng' }, options: ['8 giờ 3 phút', '8 giờ 15 phút', '9 giờ 15 phút', '9 giờ 3 phút'], answerIndex: 1, explanation: 'Kim ngắn qua số 8, kim dài chỉ số 3 là 8 giờ 15 phút.' },
      { prompt: 'Hôm nay là thứ Hai ngày 12 tháng 12. Hỏi thứ Hai tuần sau là ngày mấy?', options: ['Ngày 18', 'Ngày 19', 'Ngày 20', 'Ngày 21'], answerIndex: 1, explanation: '12 + 7 = 19 → Ngày 19 tháng 12.' },
      { prompt: 'Phép tính nào dưới đây có kết quả LỚN NHẤT?', options: ['36 + 15', '80 − 25', '92 − 38', '29 + 22'], answerIndex: 1, explanation: '36+15=51; 80−25=55; 92−38=54; 29+22=51 → Lớn nhất là 80 − 25 = 55.' },
      { prompt: 'Số cần điền vào chỗ chấm: 27 + 35 < ... < 80 − 16 là:', options: ['62', '63', '64', '65'], answerIndex: 1, explanation: '27 + 35 = 62; 80 − 16 = 64 → Số ở giữa 62 và 64 là 63.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 47 = ?', answer: '53' },
      { type: 'calc', label: 'Đặt tính rồi tính: 47 + 25 = ?', answer: '72' },
      { type: 'calc', label: 'Đặt tính rồi tính: 93 − 28 = ?', answer: '65' },
      { type: 'calc', label: 'Đặt tính rồi tính: 56 + 34 = ?', answer: '90' },
      {
        type: 'word_problem',
        label: 'Tính độ dài đường gấp khúc MNPQ biết MN = 4 cm, NP = 5 cm, PQ = 6 cm.',
        diagram: { kind: 'polyline', points: ['M', 'N', 'P', 'Q'], lengths: ['4 cm', '5 cm', '6 cm'] },
        answer: '15',
        unit: 'cm',
        solution: 'Độ dài đường gấp khúc MNPQ là:\n4 + 5 + 6 = 15 (cm)\nĐáp số: 15 cm.'
      },
      {
        type: 'word_problem',
        label: 'Một cửa hàng có 85 chiếc xe đạp, đã bán được 27 chiếc xe đạp. Hỏi cửa hàng còn lại bao nhiêu chiếc xe đạp?',
        answer: '58',
        unit: 'chiếc',
        solution: 'Cửa hàng còn lại số chiếc xe đạp là:\n85 − 27 = 58 (chiếc)\nĐáp số: 58 chiếc xe đạp.'
      }
    ]
  },
  {
    id: 'm-hk1-10',
    title: 'Đề 10: Toán Cuối HK1 (Đơn vị đo & Tìm thành phần)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Số nhỏ nhất có hai chữ số mà tổng hai chữ số bằng 5 là:', options: ['50', '23', '14', '41'], answerIndex: 2, explanation: '1 + 4 = 5 và 14 là số bé nhất trong 14, 23, 32, 41, 50.' },
      { prompt: 'Hiệu của số tròn chục lớn nhất có hai chữ số và số nhỏ nhất có một chữ số là:', options: ['90', '89', '81', '91'], answerIndex: 0, explanation: 'Số tròn chục lớn nhất có 2 chữ số là 90; số nhỏ nhất có 1 chữ số là 0 → 90 − 0 = 90.' },
      { prompt: 'Hình chữ nhật có 1 đường chéo bên dưới có mấy hình tam giác?', diagram: { kind: 'rect-diag' }, options: ['1 hình tam giác', '2 hình tam giác', '3 hình tam giác', '4 hình tam giác'], answerIndex: 1, explanation: 'Đường chéo chia hình chữ nhật thành 2 hình tam giác.' },
      { prompt: 'Trong phép tính 45 + 23 = 68, số 68 được gọi là:', options: ['Số hạng', 'Tổng', 'Hiệu', 'Số trừ'], answerIndex: 1, explanation: 'Kết quả của phép cộng gọi là Tổng.' },
      { prompt: 'Đơn vị đo được dùng để đo cân nặng là:', options: ['Ki-lô-gam (kg)', 'Lít (l)', 'Đề-xi-mét (dm)', 'Xăng-ti-mét (cm)'], answerIndex: 0, explanation: 'Ki-lô-gam (kg) dùng để đo cân nặng.' },
      { prompt: 'Số bị trừ là 53, hiệu là 18. Vậy số trừ là:', options: ['45', '35', '71', '36'], answerIndex: 1, explanation: 'Số trừ = 53 − 18 = 35.' },
      { prompt: 'Phép tính: 26 + 19 = ... − 24. Số điền vào chỗ chấm là:', options: ['71', '69', '60', '75'], answerIndex: 1, explanation: '26 + 19 = 45 → 45 + 24 = 69.' },
      { prompt: 'Nếu hôm nay là thứ Sáu ngày 14 tháng 10 thì thứ Sáu tuần sau là ngày mấy tháng 10?', options: ['Ngày 20', 'Ngày 22', 'Ngày 7', 'Ngày 21'], answerIndex: 3, explanation: '14 + 7 = 21 → Ngày 21 tháng 10.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 35 + 57 = ?', answer: '92' },
      { type: 'calc', label: 'Đặt tính rồi tính: 72 − 29 = ?', answer: '43' },
      { type: 'calc', label: 'Đặt tính rồi tính: 24 + 58 = ?', answer: '82' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 55 = ?', answer: '45' },
      {
        type: 'word_problem',
        label: 'Mẹ cân nặng 58 kg, Minh nhẹ hơn mẹ 29 kg. Hỏi Minh cân nặng bao nhiêu ki-lô-gam?',
        answer: '29',
        unit: 'kg',
        solution: 'Minh cân nặng số ki-lô-gam là:\n58 − 29 = 29 (kg)\nĐáp số: 29 kg.'
      },
      {
        type: 'word_problem',
        label: 'Hiệu của 100 và số lớn nhất có một chữ số là bao nhiêu?',
        answer: '91',
        unit: '',
        solution: 'Số lớn nhất có một chữ số là 9.\nHiệu là: 100 − 9 = 91.'
      }
    ]
  },
  {
    id: 'm-hk1-11',
    title: 'Đề 11: Toán Cuối HK1 (So sánh > < = & Ghép thẻ số)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Các số: 68, 92, 45, 19 được viết theo thứ tự từ bé đến lớn là:', options: ['92, 68, 45, 19', '19, 45, 92, 68', '19, 45, 68, 92', '45, 19, 68, 92'], answerIndex: 2, explanation: '19 < 45 < 68 < 92.' },
      { prompt: 'Một cửa hàng có 65 lít dầu, buổi sáng bán được 25 lít dầu. Hỏi cửa hàng còn lại bao nhiêu lít dầu?', options: ['90 lít', '40 lít', '30 lít', '45 lít'], answerIndex: 1, explanation: '65 − 25 = 40 (lít).' },
      { prompt: 'Đồng hồ bên chỉ mấy giờ?', diagram: { kind: 'clock', hour: 9, minute: 0, period: 'buổi sáng' }, options: ['9 giờ 12 phút', '12 giờ 9 phút', '9 giờ', '12 giờ'], answerIndex: 2, explanation: 'Kim ngắn chỉ số 9, kim dài chỉ số 12 là 9 giờ đúng.' },
      { prompt: 'Điền vào chỗ chấm: 35 kg + 25 kg + 10 kg = ...', options: ['60 kg', '70', '70 kg', '80 kg'], answerIndex: 2, explanation: '35 + 25 + 10 = 70, nhớ kèm đơn vị kg → 70 kg.' },
      { prompt: 'Số bị trừ là số tròn chục lớn nhất có hai chữ số, số trừ là 40. Hiệu là:', options: ['50', '40', '60', '30'], answerIndex: 0, explanation: '90 − 40 = 50.' },
      { prompt: 'Xô thứ nhất đựng 8 l nước, xô thứ hai đựng 7 l nước. Cả hai xô đựng được bao nhiêu lít nước?', options: ['3 l', '13 l', '11 l', '15 l'], answerIndex: 3, explanation: '8 + 7 = 15 (l).' },
      { prompt: 'Hôm nay là Thứ Tư ngày 12. Đúng một tuần nữa là sinh nhật Lan. Sinh nhật Lan vào:', options: ['Thứ Tư ngày 19', 'Thứ Năm ngày 20', 'Thứ Ba ngày 18', 'Thứ Tư ngày 15'], answerIndex: 0, explanation: '12 + 7 = 19 (Thứ Tư ngày 19).' },
      { prompt: 'Số thích hợp điền vào dấu ? trong: 40 − 5 < 28 + ? < 50 + 4 là:', options: ['6', '9', '29', '1'], answerIndex: 1, explanation: '40 − 5 = 35; 50 + 4 = 54. Với ? = 9: 28 + 9 = 37 (35 < 37 < 54).' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 46 + 35 = ?', answer: '81' },
      { type: 'calc', label: 'Đặt tính rồi tính: 62 − 27 = ?', answer: '35' },
      { type: 'calc', label: 'Đặt tính rồi tính: 54 + 16 = ?', answer: '70' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 78 = ?', answer: '22' },
      { type: 'compare', left: '36 + 16', right: '72 − 14', answer: '<', explanation: '36 + 16 = 52; 72 − 14 = 58 → 52 < 58.' },
      { type: 'compare', left: '73 − 68', right: '93 − 57', answer: '<', explanation: '73 − 68 = 5; 93 − 57 = 36 → 5 < 36.' },
      { type: 'compare', left: '58 + 15', right: '94 − 18', answer: '<', explanation: '58 + 15 = 73; 94 − 18 = 76 → 73 < 76.' },
      { type: 'compare', left: '64 − 27', right: '25 + 35', answer: '<', explanation: '64 − 27 = 37; 25 + 35 = 60 → 37 < 60.' },
      {
        type: 'word_problem',
        label: 'Cửa hàng có bao gạo tẻ cân nặng 62 kg, bao gạo nếp nhẹ hơn bao gạo tẻ 17 kg. Hỏi cửa hàng có bao nhiêu ki-lô-gam gạo nếp?',
        answer: '45',
        unit: 'kg',
        solution: 'Cửa hàng có số ki-lô-gam gạo nếp là:\n62 − 17 = 45 (kg)\nĐáp số: 45 kg gạo nếp.'
      },
      {
        type: 'word_problem',
        label: 'Cho ba thẻ số 4; 9; 0. Tìm hiệu của số lớn nhất có 2 chữ số và số bé nhất có 2 chữ số ghép được từ ba thẻ trên.',
        answer: '54',
        unit: '',
        solution: 'Các số có 2 chữ số ghép được: 40, 49, 90, 94.\nSố lớn nhất là 94, số bé nhất là 40.\nHiệu là: 94 − 40 = 54.'
      }
    ]
  },
  {
    id: 'm-hk1-12',
    title: 'Đề 12: Toán Cuối HK1 (Giờ 24h, Đoạn thẳng & Dãy số)',
    durationMin: 40,
    mcQuestions: [
      { prompt: '22 giờ còn được gọi là:', options: ['8 giờ sáng', '10 giờ đêm', '2 giờ chiều', '8 giờ tối'], answerIndex: 1, explanation: '22 − 12 = 10 giờ đêm.' },
      { prompt: 'Trong phép tính 45 + 23 = 68, số 68 được gọi là:', options: ['Tổng', 'Hiệu', 'Số hạng', 'Số trừ'], answerIndex: 0, explanation: 'Kết quả phép cộng là Tổng.' },
      { prompt: 'Các số 34, 82, 57, 19 được xếp theo thứ tự từ bé đến lớn là:', options: ['82, 57, 34, 19', '19, 34, 57, 82', '19, 34, 82, 57', '34, 19, 57, 82'], answerIndex: 1, explanation: '19 < 34 < 57 < 82.' },
      { prompt: 'Năm nay bố 42 tuổi, con 10 tuổi. Hỏi bố hơn con bao nhiêu tuổi?', options: ['52 tuổi', '40 tuổi', '32 tuổi', '30 tuổi'], answerIndex: 2, explanation: '42 − 10 = 32 (tuổi).' },
      { prompt: 'Trong hình A—B—C—D dưới đây có mấy đoạn thẳng?', diagram: { kind: 'segments', points: ['A', 'B', 'C', 'D'] }, options: ['3', '4', '5', '6'], answerIndex: 3, explanation: 'AB, BC, CD, AC, BD, AD → 6 đoạn thẳng.' },
      { prompt: 'Cho dãy số: 2, 5, 8, 11, ..., ... Hai số tiếp theo trong dãy là:', options: ['13, 15', '14, 16', '12, 14', '14, 17'], answerIndex: 3, explanation: 'Mỗi số tăng thêm 3 đơn vị → 11+3=14; 14+3=17.' },
      { prompt: 'Kết quả của phép tính nào lớn hơn 46?', options: ['100 − 55', '24 + 26', '82 − 37', '18 + 22'], answerIndex: 1, explanation: '100−55=45; 24+26=50; 82−37=45; 18+22=40 → 24 + 26 = 50 > 46.' },
      { prompt: 'Mẹ Tùng đi đến công ty lúc 7 giờ sáng và về nhà lúc 3 giờ chiều. Số giờ mẹ Tùng ở công ty là:', options: ['4 giờ', '10 giờ', '8 giờ', '9 giờ'], answerIndex: 2, explanation: '3 giờ chiều = 15 giờ → 15 − 7 = 8 (giờ).' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 49 + 22 = ?', answer: '71' },
      { type: 'calc', label: 'Đặt tính rồi tính: 53 − 18 = ?', answer: '35' },
      { type: 'calc', label: 'Đặt tính rồi tính: 45 + 55 = ?', answer: '100' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 38 = ?', answer: '62' },
      {
        type: 'word_problem',
        label: 'Chú Độ nuôi 65 con gà, chú đã bán đi 28 con. Hỏi chú Độ còn lại bao nhiêu con gà?',
        answer: '37',
        unit: 'con gà',
        solution: 'Chú Độ còn lại số con gà là:\n65 − 28 = 37 (con gà)\nĐáp số: 37 con gà.'
      }
    ]
  },
  {
    id: 'm-hk1-13',
    title: 'Đề 13: Toán Cuối HK1 (Tứ giác, Giờ chiều & Bài toán 2 bước)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Số bị trừ là 52, số trừ là 18. Vậy hiệu là:', options: ['44', '34', '70', '60'], answerIndex: 1, explanation: '52 − 18 = 34.' },
      { prompt: 'Điền dấu thích hợp vào chỗ chấm: 35 + 28 ... 63', options: ['>', '<', '=', 'Không có'], answerIndex: 2, explanation: '35 + 28 = 63 → điền dấu =.' },
      { prompt: 'Số liền trước của số 30 là:', options: ['31', '28', '29', '20'], answerIndex: 2, explanation: '30 − 1 = 29.' },
      { prompt: 'Hình nào dưới đây KHÔNG PHẢI hình tứ giác?', diagram: { kind: 'quad-compare' }, options: ['Hình 1', 'Hình 2', 'Hình 3', 'Hình 4'], answerIndex: 1, explanation: 'Hình 2 là hình tam giác (chỉ có 3 cạnh), không phải hình tứ giác (4 cạnh).' },
      { prompt: 'Đội Một trồng được 42 cây, Đội Hai trồng được 38 cây. Số cây cả hai đội trồng được là:', options: ['70 cây', '80 cây', '75 cây', '14 cây'], answerIndex: 1, explanation: '42 + 38 = 80 (cây).' },
      { prompt: 'Đồng hồ buổi chiều bên dưới chỉ mấy giờ?', diagram: { kind: 'clock', hour: 1, minute: 30, period: 'buổi chiều' }, options: ['1 giờ 6 phút', '6 giờ 2 phút', '13 giờ 30 phút', '2 giờ 30 phút'], answerIndex: 2, explanation: '1 giờ 30 phút chiều = 13 giờ 30 phút.' },
      { prompt: 'Tổng của số lớn nhất có một chữ số với số liền trước của nó là:', options: ['18', '19', '17', '16'], answerIndex: 2, explanation: 'Số lớn nhất có 1 chữ số là 9; liền trước là 8 → 9 + 8 = 17.' },
      { prompt: 'Mẹ đi công tác 1 tuần. Hôm mẹ đi là thứ Ba ngày 14, vậy mẹ sẽ trở về nhà vào:', options: ['Thứ Ba, ngày 21', 'Thứ Hai, ngày 20', 'Thứ Tư, ngày 21', 'Chủ nhật, ngày 19'], answerIndex: 0, explanation: '14 + 7 = 21 (Thứ Ba, ngày 21).' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 36 + 48 = ?', answer: '84' },
      { type: 'calc', label: 'Đặt tính rồi tính: 82 − 65 = ?', answer: '17' },
      { type: 'calc', label: 'Đặt tính rồi tính: 72 + 28 = ?', answer: '100' },
      { type: 'calc', label: 'Đặt tính rồi tính: 80 − 27 = ?', answer: '53' },
      {
        type: 'word_problem',
        label: 'Cửa hàng có 100 lít dầu. Buổi sáng bán được 35 lít dầu. Buổi chiều bán được 25 lít dầu. Hỏi cửa hàng còn lại bao nhiêu lít dầu?',
        answer: '40',
        unit: 'lít',
        solution: 'Cả hai buổi bán được: 35 + 25 = 60 (lít)\nCửa hàng còn lại số lít dầu là:\n100 − 60 = 40 (lít)\nĐáp số: 40 lít dầu.'
      }
    ]
  },
  {
    id: 'm-hk1-14',
    title: 'Đề 14: Toán Cuối HK1 (Số chẵn, Điền dấu > < = & Lịch tháng 1)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Anh nặng 18 kg, em nặng 12 kg. Vậy em nhẹ hơn anh bao nhiêu ki-lô-gam?', options: ['4 kg', '5 kg', '6 kg', '7 kg'], answerIndex: 2, explanation: '18 − 12 = 6 (kg).' },
      { prompt: 'Thứ Hai tuần này là ngày 9 tháng 5. Vậy thứ Năm tuần này là ngày bao nhiêu?', options: ['Ngày 10', 'Ngày 11', 'Ngày 12', 'Ngày 13'], answerIndex: 2, explanation: 'T2 (9) → T3 (10) → T4 (11) → T5 (12).' },
      { prompt: 'Hình ghép 2 tứ giác bên có mấy hình tứ giác?', diagram: { kind: 'two-quads' }, options: ['3 hình', '4 hình', '5 hình', '6 hình'], answerIndex: 0, explanation: '2 mảnh nhỏ + 1 hình ghép lớn = 3 hình tứ giác.' },
      { prompt: 'Số chẵn lớn nhất trong các số 35; 72; 85; 18 là:', options: ['35', '72', '85', '18'], answerIndex: 1, explanation: 'Số chẵn là 72 và 18 → lớn nhất là 72.' },
      { prompt: 'Cả lớp hẹn nhau lúc 8 giờ sáng. Tùng đến lúc 8 giờ 15 phút. Hỏi Tùng đến muộn bao nhiêu phút?', diagram: { kind: 'clock', hour: 8, minute: 15, period: 'buổi sáng' }, options: ['5 phút', '15 phút', '30 phút', '45 phút'], answerIndex: 1, explanation: 'Từ 8 giờ đến 8 giờ 15 phút là muộn 15 phút.' },
      { prompt: 'Phép tính có kết quả là số liền sau của 65 là:', options: ['37 + 28', '47 + 17', '28 + 28', '57 + 9'], answerIndex: 3, explanation: 'Liền sau 65 là 66; 57 + 9 = 66.' },
      { prompt: 'Tổng của số 44 và số liền trước của nó là:', options: ['80', '85', '87', '89'], answerIndex: 2, explanation: 'Liền trước 44 là 43 → 44 + 43 = 87.' },
      { prompt: 'Số bị trừ là số liền sau của 60, số trừ là 32. Hiệu là:', options: ['92', '29', '93', '28'], answerIndex: 1, explanation: 'Liền sau 60 là 61 → 61 − 32 = 29.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 48 + 33 = ?', answer: '81' },
      { type: 'calc', label: 'Đặt tính rồi tính: 67 − 29 = ?', answer: '38' },
      { type: 'calc', label: 'Đặt tính rồi tính: 59 + 41 = ?', answer: '100' },
      { type: 'calc', label: 'Đặt tính rồi tính: 82 − 29 = ?', answer: '53' },
      { type: 'compare', left: '72 + 18', right: '99 − 16', answer: '>', explanation: '72 + 18 = 90; 99 − 16 = 83 → 90 > 83.' },
      { type: 'compare', left: '83 − 27', right: '62', answer: '<', explanation: '83 − 27 = 56 → 56 < 62.' },
      { type: 'compare', left: '54 − 23', right: '21 + 10', answer: '=', explanation: '54 − 23 = 31; 21 + 10 = 31 → 31 = 31.' },
      { type: 'compare', left: '63 + 19', right: '93 − 11', answer: '=', explanation: '63 + 19 = 82; 93 − 11 = 82 → 82 = 82.' },
      {
        type: 'word_problem',
        label: 'Mai hái được 98 quả dâu tây. Mai xếp 59 quả dâu tây vào hộp, số dâu tây còn lại để trong rổ. Hỏi trong rổ có bao nhiêu quả dâu tây?',
        answer: '39',
        unit: 'quả',
        solution: 'Trong rổ có số quả dâu tây là:\n98 − 59 = 39 (quả)\nĐáp số: 39 quả dâu tây.'
      }
    ]
  },
  {
    id: 'm-hk1-15',
    title: 'Đề 15: Toán Cuối HK1 (Đề tổng kết Cô Phương IQ)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Số gồm 8 chục và 3 đơn vị là:', options: ['38', '83', '82', '80'], answerIndex: 1, explanation: '8 chục và 3 đơn vị viết là 83.' },
      { prompt: 'Đồng hồ sau chỉ mấy giờ?', diagram: { kind: 'clock', hour: 1, minute: 30, period: 'buổi sáng' }, options: ['1 giờ 6 phút', '1 giờ 30 phút', '2 giờ 6 phút', '2 giờ 30 phút'], answerIndex: 1, explanation: 'Kim ngắn giữa số 1 và 2, kim dài chỉ số 6 là 1 giờ 30 phút.' },
      { prompt: 'Trong phép tính 82 − 28 = 54, số 82 được gọi là:', options: ['Hiệu', 'Số trừ', 'Số bị trừ', 'Số hạng'], answerIndex: 2, explanation: 'Số đứng trước dấu trừ (82) là Số bị trừ.' },
      { prompt: 'Một đĩa cân có chú mèo, đĩa kia có hai quả cân 2 kg và 1 kg (cân thăng bằng). Chú mèo nặng mấy kg?', options: ['2 kg', '3 kg', '4 kg', '5 kg'], answerIndex: 1, explanation: '2 kg + 1 kg = 3 kg.' },
      { prompt: 'Thứ Tư tuần này là ngày 15 tháng 12. Vậy thứ Tư tuần sau là ngày nào?', options: ['Ngày 22', 'Ngày 21', 'Ngày 23', 'Ngày 27'], answerIndex: 0, explanation: '15 + 7 = 22 → Ngày 22 tháng 12.' },
      { prompt: 'Hình ghép bên có mấy hình tứ giác?', diagram: { kind: 'two-quads' }, options: ['3 hình', '4 hình', '5 hình', '6 hình'], answerIndex: 0, explanation: 'Gồm 2 mảnh nhỏ + 1 hình ghép lớn = 3 hình tứ giác.' },
      { prompt: '92 bằng tổng của hai số nào trong các cặp số sau đây?', options: ['32 và 52', '55 và 47', '37 và 55', '39 và 63'], answerIndex: 2, explanation: '37 + 55 = 92.' },
      { prompt: 'Chuông reo vào học lúc 7 giờ. Bạn An đến trường lúc 8 giờ. Vậy An đi học muộn bao nhiêu phút?', options: ['10 phút', '30 phút', '40 phút', '60 phút'], answerIndex: 3, explanation: '8 − 7 = 1 giờ = 60 phút.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 26 + 35 = ?', answer: '61' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 55 = ?', answer: '45' },
      { type: 'calc', label: 'Đặt tính rồi tính: 49 + 37 = ?', answer: '86' },
      { type: 'calc', label: 'Đặt tính rồi tính: 71 − 16 = ?', answer: '55' },
      {
        type: 'word_problem',
        label: 'Tính độ dài đường gấp khúc TVUX biết TV = 6 cm, VU = 5 cm, UX = 4 cm.',
        diagram: { kind: 'polyline', points: ['T', 'V', 'U', 'X'], lengths: ['6 cm', '5 cm', '4 cm'] },
        answer: '15',
        unit: 'cm',
        solution: 'Độ dài đường gấp khúc TVUX là:\n6 + 5 + 4 = 15 (cm)\nĐáp số: 15 cm.'
      },
      {
        type: 'word_problem',
        label: 'Một cửa hàng buổi sáng bán được 92 kg gạo. Buổi chiều bán ít hơn buổi sáng 24 kg. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?',
        answer: '68',
        unit: 'kg',
        solution: 'Buổi chiều cửa hàng bán được số ki-lô-gam gạo là:\n92 − 24 = 68 (kg)\nĐáp số: 68 kg gạo.'
      },
      { type: 'compare', left: '72 + 18', right: '99 − 16', answer: '>', explanation: '72 + 18 = 90; 99 − 16 = 83 → 90 > 83.' },
      { type: 'compare', left: '83 − 27', right: '62', answer: '<', explanation: '83 − 27 = 56 → 56 < 62.' },
      { type: 'compare', left: '54 − 23', right: '21 + 10', answer: '=', explanation: '54 − 23 = 31; 21 + 10 = 31 → 31 = 31.' },
      { type: 'compare', left: '63 + 19', right: '93 − 11', answer: '=', explanation: '63 + 19 = 82; 93 − 11 = 82 → 82 = 82.' }
    ]
  }
];
