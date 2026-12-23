// Kho dữ liệu Ôn thi Cuối Học Kì 1 - Lớp 2 (Năm học 2026 - 2027)
// Chắt lọc trực tiếp từ bộ đề Toán (Cô Phương IQ / KNTT / 37 đề), 6 đề Tiếng Việt & Đề cương Tiếng Anh 2

export const grade2Hk1Data = {
  meta: {
    title: 'Ôn Thi Cuối Học Kì 1 – Lớp 2',
    schoolYear: '2026 – 2027',
    noteTv12: 'File 12 đề Tiếng Việt (Gv: Hồng Nhung TH Lê Lợi) hiện là 41 trang ảnh scan chưa có text; 6 đề Tiếng Việt đầy đủ (Đề 23–28) đã được tích hợp nguyên văn.'
  },

  // ===================== 1. MÔN TOÁN (6 ĐỀ THI THỬ CHUẨN HK1) =====================
  mathExams: [
    {
      id: 'm-hk1-01',
      title: 'Đề 1: Toán Cuối HK1 (Chuẩn Đề 1 Cô Phương IQ)',
      durationMin: 40,
      mcQuestions: [
        { prompt: '52 là tổng của hai số nào?', options: ['28 và 24', '61 và 9', '13 và 49', '70 và 18'], answerIndex: 0, explanation: '28 + 24 = 52.' },
        { prompt: 'Trong các phép tính dưới đây, phép tính có kết quả BÉ NHẤT là:', options: ['45 − 26', '54 − 28', '32 − 15', '73 − 37'], answerIndex: 2, explanation: '45−26=19; 54−28=26; 32−15=17; 73−37=36 → Bé nhất là 32 − 15 = 17.' },
        { prompt: 'Hôm nay là thứ Tư ngày 19 tháng 5 thì thứ Năm tuần sau là ngày nào?', options: ['26 tháng 5', '27 tháng 5', '28 tháng 5', '29 tháng 5'], answerIndex: 1, explanation: 'Thứ Tư tuần sau là 19 + 7 = 26 tháng 5 → Thứ Năm tuần sau là 27 tháng 5.' },
        { prompt: 'Trong phép tính 55 − 9 = 46, số 55 được gọi là:', options: ['Số trừ', 'Số bị trừ', 'Số hạng', 'Hiệu'], answerIndex: 1, explanation: 'Trong phép trừ, số đứng trước dấu trừ (55) là Số bị trừ.' },
        { prompt: 'Chi nặng 15 kg, anh Tùng nặng hơn Chi 9 kg. Cân nặng của anh Tùng là:', options: ['6 kg', '26 kg', '24 kg', '28 kg'], answerIndex: 2, explanation: '15 + 9 = 24 (kg).' },
        { prompt: 'Phép tính có tổng là số tròn chục là:', options: ['23 + 8', '12 + 9', '23 + 3', '34 + 16'], answerIndex: 3, explanation: '34 + 16 = 50 (là số tròn chục).' },
        { prompt: 'Số liền sau của số 39 là:', options: ['38', '39', '40', '41'], answerIndex: 2, explanation: '39 + 1 = 40.' },
        { prompt: 'Số lớn nhất có hai chữ số khác nhau là:', options: ['90', '98', '99', '89'], answerIndex: 1, explanation: 'Hai chữ số khác nhau lớn nhất là 9 và 8 → 98.' }
      ],
      writtenTasks: [
        { type: 'calc', label: 'Đặt tính rồi tính: 45 + 37 = ?', answer: '82' },
        { type: 'calc', label: 'Đặt tính rồi tính: 82 − 28 = ?', answer: '54' },
        { type: 'calc', label: 'Đặt tính rồi tính: 28 + 49 = ?', answer: '77' },
        { type: 'calc', label: 'Đặt tính rồi tính: 100 − 65 = ?', answer: '35' },
        {
          type: 'word_problem',
          label: 'Một sợi dây thừng dài 90 cm. Người ta cắt đi một đoạn dài 35 cm. Hỏi đoạn dây thừng còn lại dài bao nhiêu xăng-ti-mét?',
          answer: '55',
          unit: 'cm',
          solution: 'Đoạn dây thừng còn lại dài là:\n90 − 35 = 55 (cm)\nĐáp số: 55 cm.'
        }
      ]
    },
    {
      id: 'm-hk1-02',
      title: 'Đề 2: Toán Cuối HK1 (Đường gấp khúc, Lít, Giờ)',
      durationMin: 40,
      mcQuestions: [
        { prompt: 'Điền dấu thích hợp: 11 − 5  ...  12 − 8', options: ['>', '<', '=', 'Không so sánh được'], answerIndex: 0, explanation: '11 − 5 = 6; 12 − 8 = 4 → 6 > 4.' },
        { prompt: 'Độ dài đường gấp khúc ABCD gồm các đoạn 5 cm, 4 cm và 6 cm là:', options: ['12 cm', '13 cm', '14 cm', '15 cm'], answerIndex: 3, explanation: '5 + 4 + 6 = 15 (cm).' },
        { prompt: '27 l + 34 l = ... l. Số cần điền là:', options: ['62 l', '63 l', '81 l', '61 l'], answerIndex: 3, explanation: '27 + 34 = 61 (l).' },
        { prompt: 'Khoảng thời gian từ 7 giờ sáng đến 10 giờ tối là:', options: ['3 giờ', '15 giờ', '17 giờ', '8 giờ'], answerIndex: 1, explanation: '10 giờ tối = 22 giờ. 22 − 7 = 15 (giờ).' },
        { prompt: 'Chuyến tàu có 4 toa chở lần lượt 10 kg, 20 kg, 10 kg và 15 kg. Tổng số kg hàng là:', options: ['53 kg', '54 kg', '55 kg', '56 kg'], answerIndex: 2, explanation: '10 + 20 + 10 + 15 = 55 (kg).' },
        { prompt: 'Trong phép tính 69 − 53 = 16, số 16 được gọi là:', options: ['Số hạng', 'Tổng', 'Hiệu', 'Số trừ'], answerIndex: 2, explanation: 'Kết quả phép trừ gọi là Hiệu.' },
        { prompt: 'Số liền trước của số nhỏ nhất có hai chữ số là:', options: ['9', '10', '11', '98'], answerIndex: 0, explanation: 'Số nhỏ nhất có 2 chữ số là 10 → liền trước là 9.' },
        { prompt: 'Bố đi công tác 1 tuần và 6 ngày. Hỏi bố đi công tác bao nhiêu ngày?', options: ['7 ngày', '5 ngày', '16 ngày', '13 ngày'], answerIndex: 3, explanation: '1 tuần = 7 ngày → 7 + 6 = 13 (ngày).' }
      ],
      writtenTasks: [
        { type: 'calc', label: 'Đặt tính rồi tính: 56 + 27 = ?', answer: '83' },
        { type: 'calc', label: 'Đặt tính rồi tính: 18 + 36 = ?', answer: '54' },
        { type: 'calc', label: 'Đặt tính rồi tính: 60 − 26 = ?', answer: '34' },
        { type: 'calc', label: 'Đặt tính rồi tính: 85 − 39 = ?', answer: '46' },
        {
          type: 'word_problem',
          label: 'Cây bưởi nhà Lan có 5 chục quả. Sau khi mẹ hái đi một số quả bưởi thì còn lại 36 quả. Hỏi mẹ đã hái bao nhiêu quả bưởi?',
          answer: '14',
          unit: 'quả',
          solution: 'Đổi 5 chục quả = 50 quả.\nSố quả bưởi mẹ đã hái là:\n50 − 36 = 14 (quả)\nĐáp số: 14 quả bưởi.'
        }
      ]
    },
    {
      id: 'm-hk1-03',
      title: 'Đề 3: Toán Cuối HK1 (Dãy số, Lịch, Tìm thành phần)',
      durationMin: 40,
      mcQuestions: [
        { prompt: 'Số liền sau của 89 là:', options: ['100', '88', '90', '91'], answerIndex: 2, explanation: '89 + 1 = 90.' },
        { prompt: 'Kết quả phép tính 81 − 33 − 10 là:', options: ['38', '48', '58', '28'], answerIndex: 0, explanation: '81 − 33 = 48; 48 − 10 = 38.' },
        { prompt: 'Cho dãy số: 41; 36; 31; 26; 21; ... Số tiếp theo là:', options: ['20', '16', '15', '17'], answerIndex: 1, explanation: 'Mỗi số giảm đi 5 đơn vị → 21 − 5 = 16.' },
        { prompt: '... + 32 = 46 + 4. Số cần điền vào chỗ chấm là:', options: ['82', '20', '81', '18'], answerIndex: 3, explanation: '46 + 4 = 50 → 50 − 32 = 18.' },
        { prompt: 'Ngày 26 tháng 10 là thứ Tư. Sinh nhật Nam vào ngày 30 tháng 10 là thứ mấy?', options: ['Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], answerIndex: 2, explanation: '26 (T4) → 27 (T5) → 28 (T6) → 29 (T7) → 30 (Chủ nhật).' },
        { prompt: 'Phép tính có tổng là số liền trước của 16 là:', options: ['9 + 7', '8 + 9', '7 + 8', '8 + 6'], answerIndex: 2, explanation: 'Số liền trước của 16 là 15; 7 + 8 = 15.' },
        { prompt: '21 giờ còn được gọi là:', options: ['9 giờ sáng', '4 giờ chiều', '3 giờ chiều', '9 giờ tối'], answerIndex: 3, explanation: '21 − 12 = 9 giờ tối.' },
        { prompt: 'An đến trường lúc 7 giờ sáng và về nhà lúc 5 giờ chiều. Số giờ An ở trường là:', options: ['2 giờ', '12 giờ', '10 giờ', '6 giờ'], answerIndex: 2, explanation: '5 giờ chiều = 17 giờ; 17 − 7 = 10 (giờ).' }
      ],
      writtenTasks: [
        { type: 'calc', label: 'Đặt tính rồi tính: 49 + 12 = ?', answer: '61' },
        { type: 'calc', label: 'Đặt tính rồi tính: 74 − 38 = ?', answer: '36' },
        { type: 'calc', label: 'Đặt tính rồi tính: 100 − 73 = ?', answer: '27' },
        {
          type: 'word_problem',
          label: 'Trong rổ đỏ có 37 con tôm, trong rổ xanh có 65 con tôm. Hỏi trong rổ đỏ ít hơn trong rổ xanh mấy con tôm?',
          answer: '28',
          unit: 'con tôm',
          solution: 'Trong rổ đỏ ít hơn trong rổ xanh số con tôm là:\n65 − 37 = 28 (con tôm)\nĐáp số: 28 con tôm.'
        }
      ]
    },
    {
      id: 'm-hk1-04',
      title: 'Đề 4: Toán Cuối HK1 (Kết Nối Tri Thức – Tổng hợp)',
      durationMin: 40,
      mcQuestions: [
        { prompt: 'Phép tính nào dưới đây có kết quả là 100?', options: ['55 + 35', '23 + 76', '69 + 31', '69 + 41'], answerIndex: 2, explanation: '69 + 31 = 100.' },
        { prompt: 'Kết quả 13 − 3 − 4 bằng kết quả phép trừ nào?', options: ['12 − 8', '12 − 6', '12 − 7', '13 − 1'], answerIndex: 1, explanation: '13 − 3 − 4 = 6; và 12 − 6 = 6.' },
        { prompt: 'Số liền sau số lớn nhất có 2 chữ số là:', options: ['99', '98', '100', '90'], answerIndex: 2, explanation: 'Số lớn nhất có 2 chữ số là 99 → liền sau là 100.' },
        { prompt: 'Số 73 đọc là:', options: ['Ba mươi bảy', 'Bảy ba', 'Bảy mươi', 'Bảy mươi ba'], answerIndex: 3, explanation: '73 đọc là Bảy mươi ba.' },
        { prompt: '92 bằng tổng của hai số nào?', options: ['32 và 50', '55 và 47', '37 và 55', '39 và 63'], answerIndex: 2, explanation: '37 + 55 = 92.' },
        { prompt: 'Số bị trừ là 84, số trừ là 58. Vậy hiệu là:', options: ['36', '26', '18', '34'], answerIndex: 1, explanation: '84 − 58 = 26.' },
        { prompt: 'Bây giờ là 8 giờ 30 phút. Kim dài chỉ vào số mấy?', options: ['Số 8', 'Số 3', 'Số 6', 'Số 12'], answerIndex: 2, explanation: '30 phút tương ứng kim dài chỉ số 6.' },
        { prompt: 'Chuông reo vào học lúc 7 giờ. Bạn An đến lúc 8 giờ. An đi học muộn bao nhiêu phút?', options: ['10 phút', '30 phút', '40 phút', '60 phút'], answerIndex: 3, explanation: 'Từ 7 giờ đến 8 giờ là 1 giờ = 60 phút.' }
      ],
      writtenTasks: [
        { type: 'calc', label: 'Đặt tính rồi tính: 60 − 32 = ?', answer: '28' },
        { type: 'calc', label: 'Đặt tính rồi tính: 26 + 39 = ?', answer: '65' },
        { type: 'calc', label: 'Đặt tính rồi tính: 100 − 58 = ?', answer: '42' },
        {
          type: 'word_problem',
          label: 'Một khu vườn có 100 cây đào, sau khi bán đi một số cây đào thì còn lại 37 cây đào. Hỏi đã bán bao nhiêu cây đào?',
          answer: '63',
          unit: 'cây đào',
          solution: 'Số cây đào đã bán là:\n100 − 37 = 63 (cây đào)\nĐáp số: 63 cây đào.'
        }
      ]
    },
    {
      id: 'm-hk1-05',
      title: 'Đề 5: Toán Cuối HK1 (Tư duy & Đổi đơn vị dm – cm)',
      durationMin: 40,
      mcQuestions: [
        { prompt: 'Số thích hợp điền vào chỗ chấm: 53 cm − 4 dm = ... cm', options: ['49', '50', '13', '19'], answerIndex: 2, explanation: 'Đổi 4 dm = 40 cm → 53 − 40 = 13 (cm).' },
        { prompt: 'Số nhỏ nhất có hai chữ số mà tổng hai chữ số bằng 5 là:', options: ['50', '23', '14', '41'], answerIndex: 2, explanation: '1 + 4 = 5 và 14 < 23 < 41 < 50.' },
        { prompt: 'Số bị trừ là 53, hiệu là 18. Vậy số trừ là:', options: ['45', '35', '71', '36'], answerIndex: 1, explanation: 'Số trừ = Số bị trừ − Hiệu = 53 − 18 = 35.' },
        { prompt: '26 + 19 = ... − 24. Số cần điền là:', options: ['71', '69', '60', '75'], answerIndex: 1, explanation: '26 + 19 = 45 → Số cần tìm = 45 + 24 = 69.' },
        { prompt: '22 giờ còn được gọi là:', options: ['8 giờ sáng', '10 giờ đêm', '2 giờ chiều', '8 giờ tối'], answerIndex: 1, explanation: '22 − 12 = 10 giờ đêm.' },
        { prompt: 'Cho dãy số: 2, 5, 8, 11, ..., ... Hai số tiếp theo là:', options: ['13, 15', '14, 16', '12, 14', '14, 17'], answerIndex: 3, explanation: 'Mỗi số tăng thêm 3 đơn vị → 11+3=14; 14+3=17.' },
        { prompt: 'Số bị trừ là số liền sau của 60, số trừ là 32. Hiệu là:', options: ['92', '29', '93', '28'], answerIndex: 1, explanation: 'Liền sau 60 là 61 → 61 − 32 = 29.' },
        { prompt: 'Quy tắc nào ĐÚNG?', options: ['Tìm số trừ lấy hiệu trừ số bị trừ', 'Tìm số trừ lấy hiệu cộng số bị trừ', 'Tìm số trừ lấy số bị trừ trừ đi hiệu', 'Tìm số trừ lấy số bị trừ cộng hiệu'], answerIndex: 2, explanation: 'Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu.' }
      ],
      writtenTasks: [
        { type: 'calc', label: 'Đặt tính rồi tính: 35 + 57 = ?', answer: '92' },
        { type: 'calc', label: 'Đặt tính rồi tính: 72 − 29 = ?', answer: '43' },
        { type: 'calc', label: 'Đặt tính rồi tính: 100 − 55 = ?', answer: '45' },
        {
          type: 'word_problem',
          label: 'Mẹ cân nặng 58 kg, Minh nhẹ hơn mẹ 29 kg. Hỏi Minh cân nặng bao nhiêu ki-lô-gam?',
          answer: '29',
          unit: 'kg',
          solution: 'Minh cân nặng số ki-lô-gam là:\n58 − 29 = 29 (kg)\nĐáp số: 29 kg.'
        }
      ]
    },
    {
      id: 'm-hk1-06',
      title: 'Đề 6: Toán Cuối HK1 (Luyện đề nâng cao tổng hợp)',
      durationMin: 40,
      mcQuestions: [
        { prompt: 'Số 65 đọc là:', options: ['Sáu lăm', 'Sáu mươi năm', 'Sáu mươi lăm', 'Sáu năm'], answerIndex: 2, explanation: 'Chữ số 5 ở hàng đơn vị khi hàng chục > 0 đọc là "lăm" → Sáu mươi lăm.' },
        { prompt: 'Lan cho Thu 12 viên phấn thì Lan còn lại ba chục viên phấn. Lúc đầu Lan có:', options: ['15 viên', '18 viên', '52 viên', '42 viên'], answerIndex: 3, explanation: '3 chục = 30. Lúc đầu Lan có: 30 + 12 = 42 (viên).' },
        { prompt: 'Một cửa hàng mở cửa từ 8 giờ sáng đến 9 giờ tối. Cửa hàng mở cửa mấy giờ mỗi ngày?', options: ['8 giờ', '9 giờ', '12 giờ', '13 giờ'], answerIndex: 3, explanation: '9 giờ tối = 21 giờ; 21 − 8 = 13 (giờ).' },
        { prompt: 'Biết số liền trước của a là 20, hỏi số liền sau của a là:', options: ['19', '21', '22', '18'], answerIndex: 2, explanation: 'Liền trước của a là 20 nên a = 21 → liền sau của a là 22.' },
        { prompt: 'Bố hơn con 27 tuổi. Hỏi 5 năm về trước bố hơn con bao nhiêu tuổi?', options: ['32 tuổi', '22 tuổi', '27 tuổi', '30 tuổi'], answerIndex: 2, explanation: 'Hiệu số tuổi không bao giờ thay đổi theo thời gian → vẫn là 27 tuổi.' },
        { prompt: 'Có một băng giấy cần cắt ra làm 3 đoạn thì cần cắt mấy lần?', options: ['1 lần', '2 lần', '3 lần', '4 lần'], answerIndex: 1, explanation: 'Cắt 2 lần sẽ tạo thành 3 đoạn băng giấy.' },
        { prompt: 'Để ghi tên cho đường gấp khúc có 3 đoạn thẳng cần ghi mấy chữ cái?', options: ['2 chữ', '3 chữ', '4 chữ', '5 chữ'], answerIndex: 2, explanation: 'Ví dụ đường gấp khúc ABCD (3 đoạn AB, BC, CD) cần 4 chữ cái.' },
        { prompt: 'Tính nhanh: 10 − 9 + 8 − 7 + 6 − 5 + 4 − 3 + 2 − 1 = ?', options: ['4', '5', '6', '10'], answerIndex: 1, explanation: 'Ghép 5 cặp: (10−9)+(8−7)+(6−5)+(4−3)+(2−1) = 1+1+1+1+1 = 5.' }
      ],
      writtenTasks: [
        { type: 'calc', label: 'Đặt tính rồi tính: 48 + 33 = ?', answer: '81' },
        { type: 'calc', label: 'Đặt tính rồi tính: 67 − 29 = ?', answer: '38' },
        { type: 'calc', label: 'Đặt tính rồi tính: 92 − 24 = ?', answer: '68' },
        {
          type: 'word_problem',
          label: 'Một cửa hàng buổi sáng bán được 92 kg gạo. Buổi chiều bán ít hơn buổi sáng 24 kg. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?',
          answer: '68',
          unit: 'kg',
          solution: 'Buổi chiều cửa hàng bán được số ki-lô-gam gạo là:\n92 − 24 = 68 (kg)\nĐáp số: 68 kg gạo.'
        }
      ]
    }
  ],

  // ===================== 2. MÔN TIẾNG VIỆT (NGUYÊN VĂN 6 ĐỀ THI HK1) =====================
  vietnameseExams: [
    {
      id: 'tv-hk1-23',
      title: 'Đề 1 (Đề 23): Cánh đồng của bố',
      author: 'Theo Nguyễn Ngọc Thuần',
      passage: 'Bố tôi vẫn nhớ mãi cái ngày tôi khóc, tức cái ngày tôi chào đời. Khi nghe tiếng tôi khóc, bố thốt lên sung sướng “Trời ơi, con tôi!". Nói rồi ông áp tai vào cạnh cái miệng đang khóc của tôi, bố tôi nói chưa bao giờ thấy tôi xinh đẹp như vậy. Bố còn bảo ẵm một đứa bé mệt hơn cày một đám ruộng. Buổi tối, bố phải đi nhẹ chân. Đó là một nỗi khổ của bố. Bố tôi to khoẻ lắm. Với bố, đi nhẹ là một việc cực kì khó khăn. Nhưng vì tôi, bố đã tập dần. Bố nói, giấc ngủ của đứa bé đẹp hơn một cánh đồng. Đêm, bố thức để được nhìn thấy tôi ngủ - cánh đồng của bố.',
      questions: [
        { prompt: 'Bố vẫn nhớ mãi ngày nào?', options: ['Ngày bạn nhỏ trong đoạn văn khóc.', 'Ngày bạn nhỏ chào đời.', 'Cả 2 đáp án trên đều đúng.'], answerIndex: 2, explanation: 'Trong bài có câu: "Bố tôi vẫn nhớ mãi cái ngày tôi khóc, tức cái ngày tôi chào đời."' },
        { prompt: 'Ban đêm người bố đã thức để làm gì?', options: ['Làm ruộng.', 'Để bế bạn nhỏ ngủ.', 'Để được nhìn thấy bạn nhỏ ngủ.'], answerIndex: 2, explanation: 'Câu cuối: "Đêm, bố thức để được nhìn thấy tôi ngủ - cánh đồng của bố."' },
        { prompt: 'Câu “Bố tôi to khoẻ lắm.” được viết theo mẫu câu nào?', options: ['Câu nêu đặc điểm.', 'Câu nêu hoạt động.', 'Câu giới thiệu.'], answerIndex: 0, explanation: '"To khoẻ" là từ chỉ đặc điểm nên đây là Câu nêu đặc điểm.' }
      ],
      spelling: {
        rule: 'Điền r / d / gi vào chỗ chấm:',
        items: [
          { prompt: '.....a vào', options: ['ra', 'da', 'gia'], answer: 'ra' },
          { prompt: '.....a đình', options: ['ra', 'da', 'gia'], answer: 'gia' },
          { prompt: '.....ành dụm', options: ['rành', 'dành', 'giành'], answer: 'dành' }
        ]
      },
      writing: {
        dictation: 'Nghe - viết: Cây xấu hổ (SGK TV2 Tập 1 trang 31, từ "Nhưng những cây cỏ" đến "vội bay đi").',
        topic: 'Viết đoạn văn từ 3–4 câu tả đồ dùng học tập của em.',
        hints: [
          'Em chọn tả đồ dùng học tập nào? (hộp bút, thước kẻ, cặp sách...)',
          'Nó có đặc điểm gì về hình dáng, màu sắc?',
          'Nó giúp ích gì cho em trong học tập?',
          'Em có nhận xét hay tình cảm gì với đồ dùng học tập đó?'
        ],
        sample: 'Em rất thích chiếc hộp bút màu xanh da trời mà mẹ tặng đầu năm học. Hộp bút hình chữ nhật, trên nắp có in hình chú mèo máy Đô-rê-mon rất ngộ nghĩnh. Hằng ngày, chiếc hộp bút giúp em cất giữ bút chì, cục tẩy và thước kẻ thật gọn gàng. Em luôn giữ gìn hộp bút sạch đẹp như người bạn thân của mình.'
      }
    },
    {
      id: 'tv-hk1-24',
      title: 'Đề 2 (Đề 24): Thần đồng Lương Thế Vinh',
      author: 'Theo Chuyện hay nhớ mãi',
      passage: 'Lương Thế Vinh từ nhỏ đã nổi tiếng thông minh. Có lần, cậu đang chơi bên gốc đa cùng các bạn thì thấy một bà gánh bưởi đi qua. Đến gần gốc đa, bà bán bưởi vấp ngã, bưởi lăn tung tóe dưới đất. Có mấy trái lăn xuống một cái hố sâu bên đường. Bà bán bưởi chưa biết làm cách nào lấy bưởi lên thì Lương Thế Vinh đã bảo các bạn lấy nước đổ vào hố. Nước dâng đến đâu, bưởi nổi lên đến đó. Mới 23 tuổi, Lương Thế Vinh đã đỗ Trạng nguyên. Ông được gọi là "Trạng Lường" vì rất giỏi tính toán.',
      questions: [
        { prompt: 'Lương Thế Vinh từ nhỏ đã thế nào?', options: ['Rất ngoan.', 'Rất nghịch.', 'Nổi tiếng thông minh.'], answerIndex: 2, explanation: 'Câu mở đầu: "Lương Thế Vinh từ nhỏ đã nổi tiếng thông minh."' },
        { prompt: 'Cậu bé Vinh đã thể hiện trí thông minh như thế nào?', options: ['Nhặt bưởi trên đường trả bà bán bưởi.', 'Đổ nước vào hố để bưởi nổi lên.', 'Nghĩ ra một trò chơi hay.'], answerIndex: 1, explanation: 'Cậu bảo các bạn đổ nước vào hố để nước dâng đến đâu, bưởi nổi lên đến đó.' },
        { prompt: 'Dòng nào dưới đây chỉ gồm các từ ngữ chỉ hoạt động?', options: ['nước, dâng, lăn, nổi lên', 'thông minh, dâng, nổi lên, lăn', 'chơi, dâng, lăn, nổi lên'], answerIndex: 2, explanation: '"nước" là sự vật, "thông minh" là đặc điểm → chỉ có dòng C toàn từ chỉ hoạt động.' }
      ],
      spelling: {
        rule: 'Điền l hoặc n thích hợp vào chỗ chấm:',
        items: [
          { prompt: '.....ết na', options: ['l', 'n'], answer: 'n' },
          { prompt: '.....iềm vui', options: ['l', 'n'], answer: 'n' },
          { prompt: 'náo .....ức', options: ['l', 'n'], answer: 'n' },
          { prompt: '.....ung linh', options: ['l', 'n'], answer: 'l' }
        ]
      },
      writing: {
        dictation: 'Nghe - viết: Sự tích hoa tỉ muội (SGK TV2 Tập 1 trang 109, từ "Kì lạ thay" đến "Nết và Na").',
        topic: 'Viết đoạn văn từ 3–4 câu kể một việc người thân đã làm cho em.',
        hints: [
          'Người thân em muốn kể là ai?',
          'Người thân của em đã làm việc gì cho em?',
          'Em có suy nghĩ và tình cảm gì về việc người thân đã làm?'
        ],
        sample: 'Người em muốn kể là mẹ của em. Tối hôm qua, khi em bị sốt nhẹ, mẹ đã thức rất khuya để chườm khăn ấm và nấu cháo nóng cho em ăn. Nhờ bàn tay chăm sóc dịu dàng của mẹ mà sáng nay em đã khỏe lại. Em rất yêu thương và biết ơn mẹ.'
      }
    },
    {
      id: 'tv-hk1-25',
      title: 'Đề 3 (Đề 25): Lòng mẹ',
      author: 'H.T',
      passage: 'Đêm đã khuya. Mẹ Thắng vẫn ngồi cặm cụi làm việc. Chiều nay, trời trở rét. Mẹ cố may cho xong tấm áo để ngày mai Thắng có thêm áo ấm đi học. Chốc chốc, Thắng trở mình, mẹ dừng mũi kim, đắp lại chăn cho Thắng ngủ ngon. Nhìn khuôn mặt sáng sủa, bầu bĩnh của Thắng, mẹ thấy vui trong lòng. Tay mẹ đưa mũi kim nhanh hơn. Bên ngoài, tiếng gió bắc rào rào trong vườn chuối.',
      questions: [
        { prompt: 'Mẹ Thắng ngồi làm việc vào lúc nào?', options: ['Vào sớm mùa đông lạnh.', 'Vào một đêm khuya.', 'Vào một buổi chiều trời trở rét.'], answerIndex: 1, explanation: 'Câu mở đầu: "Đêm đã khuya. Mẹ Thắng vẫn ngồi cặm cụi làm việc."' },
        { prompt: 'Mẹ Thắng làm gì?', options: ['Mẹ cặm cụi vá lại chiếc áo cũ.', 'Mẹ đan lại những chỗ bị tuột của chiếc áo len.', 'Mẹ cố may xong tấm áo ấm cho Thắng.'], answerIndex: 2, explanation: '"Mẹ cố may cho xong tấm áo để ngày mai Thắng có thêm áo ấm đi học."' },
        { prompt: 'Câu “Tay mẹ đưa mũi kim nhanh hơn” được viết theo mẫu câu nào?', options: ['Câu giới thiệu.', 'Câu nêu hoạt động.', 'Câu nêu đặc điểm.'], answerIndex: 1, explanation: 'Nêu hoạt động "đưa mũi kim" của đôi tay mẹ → Câu nêu hoạt động.' }
      ],
      spelling: {
        rule: 'Điền c hoặc k thích hợp vào chỗ chấm:',
        items: [
          { prompt: '.....ết quả', options: ['c', 'k'], answer: 'k' },
          { prompt: '.....on kiến', options: ['c', 'k'], answer: 'c' },
          { prompt: '.....ết thúc', options: ['c', 'k'], answer: 'k' },
          { prompt: 'trẻ .....on', options: ['c', 'k'], answer: 'c' }
        ]
      },
      writing: {
        dictation: 'Nghe - viết: Cầu thủ dự bị (SGK TV2 Tập 1 trang 34, từ "Hằng ngày" đến "giỏi hơn").',
        topic: 'Viết đoạn văn từ 3–4 câu tả một đồ chơi của em.',
        hints: [
          'Em chọn tả đồ chơi nào?',
          'Nó có đặc điểm gì (hình dạng, màu sắc, hoạt động)?',
          'Em thường chơi nó vào những lúc nào?',
          'Tình cảm của em với đồ chơi đó ra sao?'
        ],
        sample: 'Vào dịp sinh nhật, bố tặng em một chú rô-bốt đồ chơi màu đỏ trắng rất oai phong. Chú cao bằng một gang tay, đôi mắt có thể phát sáng lấp lánh mỗi khi bật công tắc. Sau khi làm xong bài tập, em thường lắp ghép và chơi cùng chú rô-bốt. Em rất quý món đồ chơi này.'
      }
    },
    {
      id: 'tv-hk1-26',
      title: 'Đề 4 (Đề 26): Đồng hồ báo thức',
      author: 'Võ Thị Xuân Hà',
      passage: 'Tôi là một chiếc đồng hồ báo thức. Họ hàng tôi có nhiều kiểu dáng. Tôi thì có hình tròn. Trong thân tôi có bốn chiếc kim. Kim giờ màu đỏ, chạy chậm rãi theo từng giờ. Kim phút màu xanh, chạy nhanh theo nhịp phút. Kim giây màu vàng, hối hả cho kịp từng giây lướt qua. Chiếc kim còn lại là kim hẹn giờ. Gương mặt cũng chính là thân tôi. Thân tôi được bảo vệ bằng một tấm kính trong suốt, nhìn rõ từng chiếc kim đang chạy. Mỗi khi tôi reo lên, bạn nhớ thức dậy nhé!',
      questions: [
        { prompt: 'Bạn đồng hồ báo thức trong đoạn văn có hình gì?', options: ['Bạn ấy có nhiều kiểu dáng khác nhau.', 'Bạn ấy hình tròn.', 'Bạn ấy hình vuông.'], answerIndex: 1, explanation: 'Trong bài nói rõ: "Tôi thì có hình tròn."' },
        { prompt: 'Chiếc kim màu vàng trong đồng hồ báo thức là chiếc kim chỉ gì?', options: ['Kim phút', 'Kim giây', 'Kim giờ'], answerIndex: 1, explanation: '"Kim giây màu vàng, hối hả cho kịp từng giây lướt qua."' },
        { prompt: 'Từ chỉ đặc điểm trong câu: “Kim phút màu xanh, chạy nhanh theo nhịp phút.”', options: ['Kim phút, xanh', 'nhanh, nhịp', 'xanh, nhanh'], answerIndex: 2, explanation: '"xanh" (màu sắc) và "nhanh" (tốc độ) là các từ chỉ đặc điểm.' }
      ],
      spelling: {
        rule: 'Điền s hoặc x thích hợp vào đoạn văn:',
        items: [
          { prompt: 'Ngay .....át dưới chân đồi', options: ['s', 'x'], answer: 's' },
          { prompt: 'con .....ông Vạn', options: ['s', 'x'], answer: 's' },
          { prompt: 'nước .....anh ngắt', options: ['s', 'x'], answer: 'x' },
          { prompt: 'người .....uống quảy nước', options: ['s', 'x'], answer: 'x' }
        ]
      },
      writing: {
        dictation: 'Nghe - viết: Tớ nhớ cậu (SGK TV2 Tập 1 trang 82, từ "Kiến là bạn thân của sóc" đến "Sóc gật đầu nhận lời").',
        topic: 'Viết đoạn văn từ 3–4 câu tả đồ chơi em yêu thích.',
        hints: ['Tên đồ chơi', 'Hình dáng, màu sắc', 'Thời gian chơi', 'Tình cảm của em'],
        sample: 'Em có một chú gấu bông màu nâu nhạt rất mềm mại. Đôi mắt chú tròn xoe đen láy, trên cổ còn thắt một chiếc nơ màu đỏ xinh xắn. Tối nào em cũng ôm chú gấu bông đi ngủ. Em rất yêu quý người bạn nhỏ này.'
      }
    },
    {
      id: 'tv-hk1-27',
      title: 'Đề 5 (Đề 27): Chuột Típ đến thăm ông bà',
      author: 'Theo Bộ truyện về Chuột Típ',
      passage: 'Bố mẹ gửi Chuột Típ đến nhà ông bà ngoại. Chuột Típ nhất định không chịu. Đến nhà ông bà, chú khóc suốt. Bà ngoại nhẹ nhàng ôm chú vào lòng và dỗ dành. Bà làm thật nhiều món ăn ngon cho đứa cháu yêu quý. Chú ta thích lắm và nín khóc. Đến tối, ông ngoại kể chuyện cổ tích cho Chuột Típ nghe, chú ngủ thiếp đi lúc nào không biết. Sáng hôm sau, bà dẫn Chuột Típ đi thăm các bé Gà và cho các bé ăn, rồi tưới hoa, làm vườn… Ông thì dạy chú lái máy kéo, cắt cỏ,… Chú được yêu chiều hết mực và học được bao nhiêu điều mới. Chuột Típ thích ở nhà ông bà lắm.',
      questions: [
        { prompt: 'Thấy Chuột Típ khóc, bà ngoại đã làm gì?', options: ['Nhẹ nhàng ôm Chuột Típ vào lòng, dỗ dành và nấu thật nhiều món ăn ngon.', 'Bà nhờ ông dỗ Chuột Típ.', 'Gọi bố mẹ Chuột Típ về đưa chú đi theo.'], answerIndex: 0, explanation: 'Bà ngoại nhẹ nhàng ôm chú vào lòng, dỗ dành và làm nhiều món ăn ngon.' },
        { prompt: 'Vì sao Chuột Típ thích ở nhà ông bà ngoại?', options: ['Vì ở nhà ông bà ngoại có vườn rất rộng.', 'Vì ở nhà ông bà ngoại chú được yêu chiều và học được nhiều điều mới.', 'Vì ở nhà ông bà ngoại chú không phải học bài.'], answerIndex: 1, explanation: '"Chú được yêu chiều hết mực và học được bao nhiêu điều mới."' },
        { prompt: 'Dòng nào dưới đây chỉ gồm các từ ngữ chỉ hoạt động?', options: ['múa, ôm, giáo viên, màu trắng', 'cầu vồng, mập mạp, đáng yêu, chạy', 'tưới hoa, làm vườn, cắt cỏ, khóc'], answerIndex: 2, explanation: 'Cả 4 từ "tưới hoa, làm vườn, cắt cỏ, khóc" đều là từ chỉ hoạt động.' }
      ],
      spelling: {
        rule: 'Điền l hoặc n thích hợp vào chỗ chấm:',
        items: [
          { prompt: 'ánh .....ắng', options: ['l', 'n'], answer: 'n' },
          { prompt: '.....ắn nót', options: ['l', 'n'], answer: 'n' },
          { prompt: '.....eo trèo', options: ['l', 'n'], answer: 'l' },
          { prompt: 'kẹo .....ạc', options: ['l', 'n'], answer: 'l' }
        ]
      },
      writing: {
        dictation: 'Nghe - viết: Rồng rắn lên mây (SGK TV2 Tập 1 trang 102, từ "Bạn làm đầu dang tay" đến "Trò chơi cứ thế tiếp tục").',
        topic: 'Viết đoạn văn từ 3–4 câu kể về một giờ ra chơi ở trường em.',
        hints: ['Chơi ở đâu?', 'Chơi những trò gì?', 'Em thích trò nào nhất?', 'Cảm xúc sau giờ ra chơi?'],
        sample: 'Khi tiếng trống báo giờ ra chơi vang lên, sân trường em trở nên rộn ràng hẳn lên. Các bạn nam thích đá cầu và đuổi bắt, còn nhóm em lại chơi nhảy dây dưới gốc cây phượng. Em thích nhất trò nhảy dây vì vừa vui vừa rèn luyện sức khỏe. Sau mỗi giờ ra chơi, em thấy thật sảng khoái để bước vào tiết học mới.'
      }
    },
    {
      id: 'tv-hk1-28',
      title: 'Đề 6 (Đề 28): Cò và Vạc',
      author: 'Truyện cổ Việt Nam',
      passage: 'Cò và Vạc là hai anh em, nhưng tính nết rất khác nhau. Cò ngoan ngoãn, chăm chỉ học tập, được thầy yêu bạn mến. Còn Vạc thì lười biếng, không chịu học hành, suốt ngày chỉ rụt đầu trong cánh mà ngủ. Cò khuyên bảo em nhiều lần nhưng Vạc chẳng nghe. Nhờ siêng năng nên Cò học giỏi nhất lớp. Còn Vạc thì chịu dốt. Sợ chúng bạn chê cười, đêm đến, Vạc mới dám bay đi kiếm ăn. Ngày nay, lật cánh Cò lên, vẫn thấy một dúm lông màu vàng nhạt. Người ta bảo đấy là quyển sách của Cò. Cò chăm học nên lúc nào cũng mang sách bên mình.',
      questions: [
        { prompt: 'Cò là một học sinh như thế nào?', options: ['Lười biếng.', 'Chăm làm.', 'Ngoan ngoãn, chăm chỉ.'], answerIndex: 2, explanation: '"Cò ngoan ngoãn, chăm chỉ học tập, được thầy yêu bạn mến."' },
        { prompt: 'Vì sao Vạc không dám bay đi kiếm ăn vào ban ngày?', options: ['Sợ ánh nắng.', 'Sợ bạn chê cười.', 'Thích cảnh đêm.'], answerIndex: 1, explanation: '"Sợ chúng bạn chê cười, đêm đến, Vạc mới dám bay đi kiếm ăn."' },
        { prompt: 'Câu nào dưới đây là câu nêu hoạt động?', options: ['Cò và Vạc là hai anh em.', 'Cò ngoan ngoãn, chăm chỉ học tập, được thầy yêu bạn mến.', 'Cò khuyên bảo em nhiều lần nhưng Vạc chẳng nghe.'], answerIndex: 2, explanation: '"khuyên bảo", "chẳng nghe" là các hoạt động → Câu nêu hoạt động.' }
      ],
      spelling: {
        rule: 'Điền ch hoặc tr thích hợp vào chỗ chấm:',
        items: [
          { prompt: 'tập .....ung', options: ['ch', 'tr'], answer: 'tr' },
          { prompt: '.....ung sức', options: ['ch', 'tr'], answer: 'ch' },
          { prompt: '.....ú ý', options: ['ch', 'tr'], answer: 'ch' },
          { prompt: '.....ú mưa', options: ['ch', 'tr'], answer: 'tr' }
        ]
      },
      writing: {
        dictation: 'Nghe - viết: Nhím nâu kết bạn (SGK TV2 Tập 1 trang 90, từ "Nghĩ thế" đến "mùa đông lạnh giá").',
        topic: 'Viết đoạn văn từ 3–4 câu kể về những việc em thường làm trước khi đi học.',
        hints: ['Thức dậy lúc mấy giờ?', 'Trước tiên làm gì? Tiếp theo? Sau đó?', 'Cảm nghĩ của em?'],
        sample: 'Hằng ngày, em thường thức dậy lúc 6 giờ 30 phút. Trước tiên, em tự gấp chăn màn gọn gàng rồi đánh răng, rửa mặt thật sạch sẽ. Tiếp theo, em thay đồng phục, ăn sáng cùng bố mẹ và kiểm tra lại sách vở trong cặp. Chuẩn bị chu đáo giúp em luôn đến lớp đúng giờ và rất tự tin.'
      }
    }
  ],

  // ===================== 3. MÔN TIẾNG ANH (ĐỀ CƯƠNG HK1 LỚP 2: UNIT 1 -> UNIT 8) =====================
  englishOutline: {
    title: 'Đề Cương Ôn Tập Cuối HK1 – Tiếng Anh 2 (2026–2027)',
    units: [
      {
        unit: 1, title: 'Unit 1: At my birthday party',
        vocab: [
          { en: 'pasta', ipa: '/ˈpæstə/', read: 'pát-tơ', vi: 'mì ống', icon: '🍝' },
          { en: 'popcorn', ipa: '/ˈpɒpkɔːn/', read: 'póp-con', vi: 'bắp rang', icon: '🍿' },
          { en: 'pizza', ipa: '/ˈpiːtsə/', read: 'pít-zơ', vi: 'bánh pizza', icon: '🍕' },
          { en: 'birthday', ipa: '/ˈbɜːθdeɪ/', read: 'bớt-đây', vi: 'sinh nhật', icon: '🎂' },
          { en: 'party', ipa: '/ˈpɑːti/', read: 'pa-ti', vi: 'bữa tiệc', icon: '🎉' }
        ],
        structures: ['The pizza is yummy.', 'I like pasta.', "It's my birthday party."]
      },
      {
        unit: 2, title: 'Unit 2: In the backyard',
        vocab: [
          { en: 'kite', ipa: '/kaɪt/', read: 'kai-t', vi: 'diều', icon: '🪁' },
          { en: 'bike', ipa: '/baɪk/', read: 'baik', vi: 'xe đạp', icon: '🚲' },
          { en: 'kitten', ipa: '/ˈkɪtn/', read: 'kít-tần', vi: 'mèo con', icon: '🐱' },
          { en: 'backyard', ipa: '/ˌbækˈjɑːd/', read: 'béc-dát', vi: 'sân sau', icon: '🏡' }
        ],
        structures: ['Is she flying a kite? → Yes, she is.', "Is he riding a bike? → No, he isn't.", 'He is playing with a kitten.']
      },
      {
        unit: 3, title: 'Unit 3: At the seaside',
        vocab: [
          { en: 'sail', ipa: '/seɪl/', read: 'xây-l', vi: 'cánh buồm', icon: '⛵' },
          { en: 'sand', ipa: '/sænd/', read: 'xen-đ', vi: 'cát', icon: '🏖️' },
          { en: 'sea', ipa: '/siː/', read: 'xi', vi: 'biển', icon: '🌊' },
          { en: 'seaside', ipa: '/ˈsiːsaɪd/', read: 'xi-xai-đ', vi: 'bờ biển', icon: '🏝️' }
        ],
        structures: ["Let's look at the sand.", 'I can see the sea.', "We're at the seaside."]
      },
      {
        unit: 4, title: 'Unit 4: In the countryside',
        vocab: [
          { en: 'rainbow', ipa: '/ˈreɪnbəʊ/', read: 'rên-bâu', vi: 'cầu vồng', icon: '🌈' },
          { en: 'river', ipa: '/ˈrɪvə/', read: 'ri-vơ', vi: 'sông', icon: '🏞️' },
          { en: 'road', ipa: '/rəʊd/', read: 'râu-đ', vi: 'con đường', icon: '🛣️' },
          { en: 'countryside', ipa: '/ˈkʌntrisaɪd/', read: 'căn-tri-xai-đ', vi: 'vùng nông thôn', icon: '🌾' }
        ],
        structures: ['What can you see? → I can see a rainbow.', "Let's look at the river."]
      },
      {
        unit: 5, title: 'Unit 5: In the classroom',
        vocab: [
          { en: 'question', ipa: '/ˈkwestʃən/', read: 'quét-chần', vi: 'câu hỏi', icon: '❓' },
          { en: 'square', ipa: '/skweə/', read: 'x-que-ơ', vi: 'hình vuông', icon: '🟦' },
          { en: 'quiz', ipa: '/kwɪz/', read: 'quít-z', vi: 'bài đố', icon: '📝' },
          { en: 'classroom', ipa: '/ˈklɑːsruːm/', read: 'clát-rum', vi: 'lớp học', icon: '🏫' }
        ],
        structures: ["What's he doing? → He's doing a quiz.", "He's colouring a square.", "She's answering a question."]
      },
      {
        unit: 6, title: 'Unit 6: On the farm',
        vocab: [
          { en: 'fox', ipa: '/fɒks/', read: 'phóc-x', vi: 'con cáo', icon: '🦊' },
          { en: 'ox', ipa: '/ɒks/', read: 'óc-x', vi: 'bò đực', icon: '🐂' },
          { en: 'box', ipa: '/bɒks/', read: 'bóc-x', vi: 'cái hộp', icon: '📦' },
          { en: 'farm', ipa: '/fɑːm/', read: 'pham', vi: 'nông trại', icon: '🚜' }
        ],
        structures: ['Is there a fox? → Yes, there is. / No, there isn’t.', 'There is a fox.', 'This is a farm.']
      },
      {
        unit: 7, title: 'Unit 7: In the kitchen',
        vocab: [
          { en: 'juice', ipa: '/dʒuːs/', read: 'du-x', vi: 'nước ép', icon: '🧃' },
          { en: 'jelly', ipa: '/ˈdʒeli/', read: 'de-li', vi: 'thạch', icon: '🍮' },
          { en: 'jam', ipa: '/dʒæm/', read: 'dem', vi: 'mứt', icon: '🍓' },
          { en: 'kitchen', ipa: '/ˈkɪtʃɪn/', read: 'kít-chần', vi: 'nhà bếp', icon: '🍳' }
        ],
        structures: ['Pass me the jam, please.', 'Here you are.', 'I like juice.']
      },
      {
        unit: 8, title: 'Unit 8: In the village',
        vocab: [
          { en: 'village', ipa: '/ˈvɪlɪdʒ/', read: 'vi-lịt-j', vi: 'ngôi làng', icon: '🏘️' },
          { en: 'van', ipa: '/væn/', read: 'ven', vi: 'xe tải nhỏ', icon: '🚐' },
          { en: 'volleyball', ipa: '/ˈvɒlibɔːl/', read: 'vo-li-bôl', vi: 'bóng chuyền', icon: '🏐' }
        ],
        structures: ["Can you draw a village? → Yes, I can. / No, I can't.", 'This is a van.']
      }
    ],
    oddOneOut: [
      { prompt: 'Chọn từ khác loại (Odd one out):', options: ['kite', 'kitten', 'grapes', 'kid'], answerIndex: 2, explanation: 'kite, kitten, kid đều bắt đầu bằng âm /k/ (chữ k); grapes là hoa quả bắt đầu bằng g.' },
      { prompt: 'Chọn từ khác loại:', options: ['village', 'fox', 'cat', 'kitten'], answerIndex: 0, explanation: 'fox, cat, kitten là động vật; village là nơi chốn (ngôi làng).' },
      { prompt: 'Chọn từ khác loại:', options: ['cake', 'grapes', 'volleyball', 'popcorn'], answerIndex: 2, explanation: 'cake, grapes, popcorn là đồ ăn; volleyball là môn thể thao.' },
      { prompt: 'Chọn từ khác loại:', options: ['van', 'village', 'volleyball', 'fox'], answerIndex: 3, explanation: 'van, village, volleyball bắt đầu bằng chữ v; fox bắt đầu bằng f.' },
      { prompt: 'Chọn từ khác loại:', options: ['pizza', 'sail', 'sea', 'sand'], answerIndex: 0, explanation: 'sail, sea, sand thuộc chủ đề biển (bắt đầu bằng s); pizza là đồ ăn.' },
      { prompt: 'Chọn từ khác loại:', options: ['pasta', 'pizza', 'popcorn', 'kite'], answerIndex: 3, explanation: 'pasta, pizza, popcorn là đồ ăn (bắt đầu bằng p); kite là đồ chơi.' },
      { prompt: 'Chọn từ khác loại:', options: ['question', 'square', 'quiz', 'fox'], answerIndex: 3, explanation: 'question, square, quiz thuộc Unit 5 (âm qu); fox thuộc Unit 6.' },
      { prompt: 'Chọn từ khác loại:', options: ['juice', 'jelly', 'jam', 'van'], answerIndex: 3, explanation: 'juice, jelly, jam là đồ ăn/uống (bắt đầu bằng j); van là xe tải nhỏ.' },
      { prompt: 'Chọn từ khác loại:', options: ['road', 'river', 'rainbow', 'sand'], answerIndex: 3, explanation: 'road, river, rainbow bắt đầu bằng chữ r (Unit 4); sand ở bãi biển.' },
      { prompt: 'Chọn từ khác loại:', options: ['sea', 'sand', 'van', 'sail'], answerIndex: 2, explanation: 'sea, sand, sail thuộc Unit 3 (biển); van là xe tải nhỏ.' }
    ],
    bestAnswer: [
      { prompt: 'The pizza is ____.', options: ['yummy', 'kite', 'red', 'farm'], answerIndex: 0, explanation: '"The pizza is yummy." (Bánh pizza thật ngon.)' },
      { prompt: 'Is she flying a kite? – Yes, she ____.', options: ['is', 'are', 'can', 'does'], answerIndex: 0, explanation: 'Câu hỏi bắt đầu bằng "Is she..." → trả lời "Yes, she is."' },
      { prompt: "Let's look at the ____.", options: ['sea', 'quiz', 'jam', 'zoo'], answerIndex: 0, explanation: 'Mẫu câu Unit 3: "Let\'s look at the sea."' },
      { prompt: 'What can you see? – I can see a ____.', options: ['rainbow', 'cake', 'shirt', 'fox'], answerIndex: 0, explanation: 'Mẫu câu Unit 4: "I can see a rainbow."' },
      { prompt: "What's he doing? – He's doing a ____.", options: ['quiz', 'river', 'van', 'teapot'], answerIndex: 0, explanation: 'Mẫu câu Unit 5: "He\'s doing a quiz."' },
      { prompt: 'Is there a fox? – Yes, there ____.', options: ['is', 'are', 'can', 'does'], answerIndex: 0, explanation: 'Hỏi "Is there..." → trả lời "Yes, there is."' },
      { prompt: 'Pass me the jam, ____.', options: ['please', 'yummy', 'there', 'near'], answerIndex: 0, explanation: 'Mẫu câu lịch sự Unit 7: "Pass me the jam, please."' }
    ],
    missingLetters: [
      { masked: 'p _ z z a', answer: 'i', full: 'pizza', ipa: '/ˈpiːtsə/', read: 'pít-zơ', vi: 'bánh pizza', icon: '🍕' },
      { masked: 'k _ t e', answer: 'i', full: 'kite', ipa: '/kaɪt/', read: 'kai-t', vi: 'cánh diều', icon: '🪁' },
      { masked: 's _ a', answer: 'e', full: 'sea', ipa: '/siː/', read: 'xi', vi: 'biển', icon: '🌊' },
      { masked: 'r _ v e r', answer: 'i', full: 'river', ipa: '/ˈrɪvə/', read: 'ri-vơ', vi: 'dòng sông', icon: '🏞️' },
      { masked: 'q u _ z', answer: 'i', full: 'quiz', ipa: '/kwɪz/', read: 'quít-z', vi: 'bài đố', icon: '📝' },
      { masked: 'f _ x', answer: 'o', full: 'fox', ipa: '/fɒks/', read: 'phóc-x', vi: 'con cáo', icon: '🦊' },
      { masked: 'j _ l l y', answer: 'e', full: 'jelly', ipa: '/ˈdʒeli/', read: 'de-li', vi: 'thạch', icon: '🍮' },
      { masked: 'v _ n', answer: 'a', full: 'van', ipa: '/væn/', read: 'ven', vi: 'xe tải nhỏ', icon: '🚐' },
      { masked: 's _ n d', answer: 'a', full: 'sand', ipa: '/sænd/', read: 'xen-đ', vi: 'cát', icon: '🏖️' },
      { masked: 'p a s _ a', answer: 't', full: 'pasta', ipa: '/ˈpæstə/', read: 'pát-tơ', vi: 'mì ống', icon: '🍝' }
    ],
    reorderSentences: [
      { words: ['kite', 'flying', 'is', 'a', 'She', '.'], answer: 'She is flying a kite .' },
      { words: ['look', "Let's", 'the', 'at', 'sea!'], answer: "Let's look at the sea!" },
      { words: ['me', 'jam,', 'Pass', 'please.', 'the'], answer: 'Pass me the jam, please.' },
      { words: ['yummy', 'is', 'The', 'pizza', '.'], answer: 'The pizza is yummy .' },
      { words: ['see', 'I', 'rainbow', 'a', 'can', '.'], answer: 'I can see a rainbow .' },
      { words: ["He's", 'quiz.', 'a', 'doing'], answer: "He's doing a quiz." },
      { words: ['I', 'road.', 'see', 'a', 'can'], answer: 'I can see a road.' },
      { words: ['there', 'Is', 'ox', 'an', '?'], answer: 'Is there an ox ?' }
    ],
    // PART A: LISTENING (Task 1 Listen & Circle + Task 2 Listen & Tick từ Đề cương Anh 2 - 26-27)
    listening: [
      { kind: 'circle', prompt: 'Task 1 (Câu 1): Nghe âm và khoanh chữ cái đúng (k / r):', speak: 'k, k, kite, kitten', options: [{ label: 'k', icon: '🪁' }, { label: 'r', icon: '🌈' }], answerIndex: 0, explanation: 'Âm /k/ trong kite, kitten ứng với chữ k.' },
      { kind: 'circle', prompt: 'Task 1 (Câu 2): Nghe âm và khoanh chữ cái đúng (x / s):', speak: 's, s, sea, sand, sail', options: [{ label: 'x', icon: '🦊' }, { label: 's', icon: '🌊' }], answerIndex: 1, explanation: 'Âm /s/ trong sea, sand, sail ứng với chữ s.' },
      { kind: 'circle', prompt: 'Task 1 (Câu 3): Nghe âm và khoanh chữ cái đúng (p / j):', speak: 'p, p, pizza, pasta, popcorn', options: [{ label: 'p', icon: '🍕' }, { label: 'j', icon: '🧃' }], answerIndex: 0, explanation: 'Âm /p/ trong pizza, pasta, popcorn ứng với chữ p.' },
      { kind: 'circle', prompt: 'Task 1 (Câu 4): Nghe âm và khoanh chữ cái đúng (q / v):', speak: 'v, v, van, village, volleyball', options: [{ label: 'q', icon: '🟦' }, { label: 'v', icon: '🚐' }], answerIndex: 1, explanation: 'Âm /v/ trong van, village, volleyball ứng với chữ v.' },
      { kind: 'tick', prompt: 'Task 2 (Câu 1): Listen and tick (Nghe và chọn tranh đúng):', speak: 'I like pasta.', options: [{ label: 'a. pizza', icon: '🍕' }, { label: 'b. pasta', icon: '🍝' }, { label: 'c. popcorn', icon: '🍿' }], answerIndex: 1, explanation: '"I like pasta." = Tớ thích mì ống.' },
      { kind: 'tick', prompt: 'Task 2 (Câu 2): Listen and tick (Nghe và chọn tranh đúng):', speak: 'Is she flying a kite? Yes, she is.', options: [{ label: 'a. kite', icon: '🪁' }, { label: 'b. bike', icon: '🚲' }, { label: 'c. kitten', icon: '🐱' }], answerIndex: 0, explanation: '"flying a kite" = đang thả diều.' },
      { kind: 'tick', prompt: 'Task 2 (Câu 3): Listen and tick (Nghe và chọn tranh đúng):', speak: 'Pass me the jelly, please.', options: [{ label: 'a. juice', icon: '🧃' }, { label: 'b. jam', icon: '🍓' }, { label: 'c. jelly', icon: '🍮' }], answerIndex: 2, explanation: '"Pass me the jelly, please." = Đưa giúp tớ đĩa thạch nhé.' },
      { kind: 'tick', prompt: 'Task 2 (Câu 4): Listen and tick (Nghe và chọn tranh đúng):', speak: 'I can see a rainbow.', options: [{ label: 'a. river', icon: '🏞️' }, { label: 'b. rainbow', icon: '🌈' }, { label: 'c. road', icon: '🛣️' }], answerIndex: 1, explanation: '"I can see a rainbow." = Tớ có thể thấy một chiếc cầu vồng.' }
    ],
    // PART B - Task 2: Look and choose A, B, C or D (Nguyên văn 5 câu từ Đề cương)
    lookAndChoose: [
      { prompt: 'Look and choose (Câu 1): Đây là gì?', icon: '🏐', options: ['village', 'volleyball', 'jam', 'juice'], answerIndex: 1, explanation: 'Quả bóng chuyền = volleyball.' },
      { prompt: 'Look and choose (Câu 2): Đây là gì?', icon: '🚐', options: ['car', 'van', 'taxi', 'bus'], answerIndex: 1, explanation: 'Xe tải nhỏ = van.' },
      { prompt: 'Look and choose (Câu 3): Đây là gì?', icon: '🍮', options: ['jelly', 'cake', 'jam', 'pizza'], answerIndex: 0, explanation: 'Món thạch = jelly.' },
      { prompt: 'Look and choose (Câu 4): Đây là gì?', icon: '🪁', options: ['kite', 'cake', 'grapes', 'van'], answerIndex: 0, explanation: 'Cánh diều = kite.' },
      { prompt: 'Look and choose (Câu 5): Đây là gì?', icon: '🌈', options: ['rainbow', 'sea', 'box', 'sand'], answerIndex: 0, explanation: 'Cầu vồng = rainbow.' }
    ],
    // PART B - Task 3, Task 4 & Task 5: Read and Match / Read and Tick (Nguyên văn 14 câu từ Đề cương)
    readAndMatch: [
      { prompt: 'Task 3 (Câu 1): "I want some grapes." — Chọn tranh đúng:', options: [{ label: 'grapes', icon: '🍇' }, { label: 'pizza', icon: '🍕' }, { label: 'cake', icon: '🎂' }], answerIndex: 0, explanation: 'grapes = chùm nho.' },
      { prompt: 'Task 3 (Câu 2): "I can see a van." — Chọn tranh đúng:', options: [{ label: 'kite', icon: '🪁' }, { label: 'van', icon: '🚐' }, { label: 'bike', icon: '🚲' }], answerIndex: 1, explanation: 'van = xe tải nhỏ.' },
      { prompt: 'Task 3 (Câu 3): "Do you like volleyball?" — Chọn tranh đúng:', options: [{ label: 'volleyball', icon: '🏐' }, { label: 'popcorn', icon: '🍿' }, { label: 'pasta', icon: '🍝' }], answerIndex: 0, explanation: 'volleyball = bóng chuyền.' },
      { prompt: 'Task 3 (Câu 4): "The pizza is yummy." — Chọn tranh đúng:', options: [{ label: 'jelly', icon: '🍮' }, { label: 'pizza', icon: '🍕' }, { label: 'juice', icon: '🧃' }], answerIndex: 1, explanation: 'pizza = bánh pizza.' },
      { prompt: 'Task 3 (Câu 5): "There is a cake on the table." — Chọn tranh đúng:', options: [{ label: 'cake', icon: '🎂' }, { label: 'box', icon: '📦' }, { label: 'fox', icon: '🦊' }], answerIndex: 0, explanation: 'cake = bánh kem.' },
      { prompt: 'Task 4 (Câu 1): "The popcorn is yummy." — Tick tranh đúng:', options: [{ label: 'pasta', icon: '🍝' }, { label: 'popcorn', icon: '🍿' }, { label: 'pizza', icon: '🍕' }], answerIndex: 1, explanation: 'popcorn = bắp rang bơ.' },
      { prompt: 'Task 4 (Câu 2): "A: Is there a fox? — B: No, there isn\'t. There\'s a box."', options: [{ label: 'fox', icon: '🦊' }, { label: 'ox', icon: '🐂' }, { label: 'box', icon: '📦' }], answerIndex: 2, explanation: 'There\'s a box = Có một cái hộp (không phải con cáo).' },
      { prompt: 'Task 4 (Câu 3): "A: Pass me the jelly, please. — B: Here you are."', options: [{ label: 'jelly', icon: '🍮' }, { label: 'jam', icon: '🍓' }, { label: 'juice', icon: '🧃' }], answerIndex: 0, explanation: 'jelly = thạch.' },
      { prompt: 'Task 4 (Câu 4): "A: What can you see? — B: I can see a road."', options: [{ label: 'river', icon: '🏞️' }, { label: 'rainbow', icon: '🌈' }, { label: 'road', icon: '🛣️' }], answerIndex: 2, explanation: 'road = con đường.' },
      { prompt: 'Task 5 (Câu 1): "Can you draw a van?" — Ghép tranh đúng:', options: [{ label: 'van', icon: '🚐' }, { label: 'river', icon: '🏞️' }, { label: 'square', icon: '🟦' }], answerIndex: 0, explanation: 'van = xe tải nhỏ.' },
      { prompt: 'Task 5 (Câu 2): "She\'s colouring a square." — Ghép tranh đúng:', options: [{ label: 'fox', icon: '🦊' }, { label: 'square', icon: '🟦' }, { label: 'popcorn', icon: '🍿' }], answerIndex: 1, explanation: 'colouring a square = đang tô màu hình vuông.' },
      { prompt: 'Task 5 (Câu 3): "I can see a river." — Ghép tranh đúng:', options: [{ label: 'river', icon: '🏞️' }, { label: 'road', icon: '🛣️' }, { label: 'sea', icon: '🌊' }], answerIndex: 0, explanation: 'river = dòng sông.' },
      { prompt: 'Task 5 (Câu 4): "Is there a fox?" — Ghép tranh đúng:', options: [{ label: 'ox', icon: '🐂' }, { label: 'fox', icon: '🦊' }, { label: 'kitten', icon: '🐱' }], answerIndex: 1, explanation: 'fox = con cáo.' }
    ],
    // PART C - Task 1: Look and write (Nguyên văn 8 câu từ Đề cương)
    lookAndWrite: [
      { prompt: "1. Let's look at the _______________.", icon: '🌊', hint: 'biển (s _ _)', answer: 'sea', explanation: "Let's look at the sea." },
      { prompt: '2. Pass me the _________________.', icon: '🍓', hint: 'mứt (j _ _)', answer: 'jam', explanation: 'Pass me the jam.' },
      { prompt: '3. I want some _________________.', icon: '🍇', hint: 'nho (g r _ _ _ _)', answer: 'grapes', explanation: 'I want some grapes.' },
      { prompt: '4. We are at the _________________.', icon: '🏝️', hint: 'bờ biển (s e a _ _ _ _)', answer: 'seaside', explanation: 'We are at the seaside.' },
      { prompt: '5. There is a _______ on the table.', icon: '🎂', hint: 'bánh kem (c _ _ _)', answer: 'cake', explanation: 'There is a cake on the table.' },
      { prompt: '6. The ____________ is yummy.', icon: '🍿', hint: 'bắp rang (p o p _ _ _ _)', answer: 'popcorn', explanation: 'The popcorn is yummy.' },
      { prompt: "7. He's flying a ____________.", icon: '🪁', hint: 'cánh diều (k _ _ _)', answer: 'kite', explanation: "He's flying a kite." },
      { prompt: '8. I can see a _________________.', icon: '🌈', hint: 'cầu vồng (r a i n _ _ _)', answer: 'rainbow', explanation: 'I can see a rainbow.' }
    ]
  }
};
