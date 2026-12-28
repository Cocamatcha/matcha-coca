// Bộ đề Ôn thi Cuối Học Kì 1 – Lớp 2 bổ sung từ TikTok (@phuongle_ha17, năm học 2026–2027)
// Gồm 4 đề Toán mới (Đề 16–19, giữ nguyên 15 đề cũ; đã bỏ qua Đề 9 vì trùng m-hk1-09)
// và 3 đề Tiếng Việt mới (Đề 7–9, giữ nguyên 6 đề cũ)

export const tiktokMathExams16To19 = [
  {
    id: 'm-hk1-16',
    title: 'Đề 16: Toán Cuối HK1 (TikTok Đề 5 – 2026–2027)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Số liền sau của số lớn nhất có hai chữ số là:', options: ['99', '100', '98', '101'], answerIndex: 1, explanation: 'Số lớn nhất có hai chữ số là 99 → số liền sau là 100.' },
      { prompt: 'Kết quả tính 50 + 20 − 7 là:', options: ['43', '53', '63', '73'], answerIndex: 2, explanation: '50 + 20 = 70; 70 − 7 = 63.' },
      {
        prompt: 'Trong đồng hồ đang chỉ 3 giờ 15 phút dưới đây, khi kim dài chạy qua số 4, số 5 đến số 6 thì lúc này đồng hồ chỉ:',
        diagram: { kind: 'clock', hour: 3, minute: 15, period: '3 giờ 15 phút' },
        options: ['3 giờ 15 phút', '4 giờ 20 phút', '4 giờ 30 phút', '3 giờ 30 phút'],
        answerIndex: 3,
        explanation: 'Kim ngắn vẫn ở khoảng giữa số 3 và số 4, kim dài tới số 6 là 30 phút → 3 giờ 30 phút.'
      },
      { prompt: 'Tìm số ở nhị hoa theo quy luật: Hoa 1 (cánh 25, 15, 20 → nhị 60); Hoa 2 (cánh 43, 10, 27 → nhị 80); Hoa 3 (cánh 9, 30, 11 → nhị ?):', options: ['50', '51', '10', '40'], answerIndex: 0, explanation: 'Số ở nhị hoa bằng tổng 3 cánh: 9 + 30 + 11 = 50.' },
      { prompt: '21 giờ còn được gọi là:', options: ['9 giờ sáng', '4 giờ chiều', '3 giờ chiều', '9 giờ tối'], answerIndex: 3, explanation: '21 − 12 = 9 → 21 giờ là 9 giờ tối.' },
      { prompt: 'Số lớn nhất trong dãy số: 66; 67; 68; 69 là số:', options: ['68', '67', '69', '66'], answerIndex: 2, explanation: '66 < 67 < 68 < 69 nên số lớn nhất là 69.' },
      { prompt: 'Phép tính có kết quả là số liền sau của 65 là:', options: ['57 + 9', '28 + 28', '47 + 17', '60 + 5'], answerIndex: 0, explanation: 'Số liền sau của 65 là 66. Ta có 57 + 9 = 66.' },
      { prompt: 'Một cây bút chì đặt thẳng trên thước kẻ từ vạch 0 cm đến đúng vạch số 7 cm. Chiều dài cây bút chì là:', options: ['6 cm', '5 cm', '7 cm', '8 cm'], answerIndex: 2, explanation: 'Từ vạch 0 cm đến vạch 7 cm có chiều dài là 7 cm.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 47 + 25 = ?', answer: '72' },
      { type: 'calc', label: 'Đặt tính rồi tính: 62 − 38 = ?', answer: '24' },
      { type: 'calc', label: 'Đặt tính rồi tính: 28 + 48 = ?', answer: '76' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 13 = ?', answer: '87' },
      {
        type: 'word_problem',
        label: 'Bút chì A dài 13 cm, bút chì B ngắn hơn bút chì A là 5 cm. Hỏi bút chì B dài bao nhiêu xăng-ti-mét?',
        answer: '8',
        unit: 'cm',
        solution: 'Chiều dài bút chì B là:\n13 − 5 = 8 (cm)\nĐáp số: 8 cm.'
      },
      {
        type: 'word_problem',
        label: 'Năm nay bố 31 tuổi, con 8 tuổi. Hỏi bố hơn con bao nhiêu tuổi?',
        answer: '23',
        unit: 'tuổi',
        solution: 'Bố hơn con số tuổi là:\n31 − 8 = 23 (tuổi)\nĐáp số: 23 tuổi.'
      },
      {
        type: 'word_problem',
        label: 'Từ các chữ số 1, 2, 3 (có thể lặp lại chữ số) lập được bao nhiêu số có hai chữ số lớn hơn 10 và nhỏ hơn 32?',
        answer: '7',
        unit: 'số',
        solution: 'Các số thỏa mãn là: 11, 12, 13, 21, 22, 23, 31.\nĐáp số: 7 số.'
      }
    ]
  },
  {
    id: 'm-hk1-17',
    title: 'Đề 17: Toán Cuối HK1 (TikTok Đề 11 – 2026–2027)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Trong phép tính 74 − 36 = 38, số 36 được gọi là:', options: ['Số bị trừ', 'Hiệu', 'Số trừ', 'Số hạng'], answerIndex: 2, explanation: 'Số đứng sau dấu trừ (36) gọi là Số trừ.' },
      { prompt: 'Số liền trước của kết quả phép tính 78 − 6 là:', options: ['71', '72', '73', '70'], answerIndex: 0, explanation: '78 − 6 = 72; số liền trước của 72 là 71.' },
      { prompt: 'Dấu thích hợp điền vào chỗ chấm: 46 + 7 ... 56 là:', options: ['>', '<', '=', 'Không có'], answerIndex: 1, explanation: '46 + 7 = 53; vì 53 < 56 nên điền dấu <.' },
      { prompt: 'Kết quả của phép tính 37 − 9 + 6 là:', options: ['28', '32', '42', '34'], answerIndex: 3, explanation: '37 − 9 = 28; 28 + 6 = 34.' },
      { prompt: 'Hai xô đựng được 7 l và 9 l nước. Hỏi cả hai xô đựng được tất cả bao nhiêu lít nước?', options: ['2 l', '16 l', '9 l', '7 l'], answerIndex: 1, explanation: '7 + 9 = 16 (lít).' },
      {
        prompt: 'Đồng hồ buổi sáng bên dưới chỉ mấy giờ?',
        diagram: { kind: 'clock', hour: 8, minute: 15, period: 'buổi sáng' },
        options: ['8 giờ 30 phút', '3 giờ 15 phút', '9 giờ 15 phút', '8 giờ 15 phút'],
        answerIndex: 3,
        explanation: 'Kim ngắn qua số 8, kim dài chỉ số 3 (15 phút) → 8 giờ 15 phút.'
      },
      { prompt: 'Một hình thang được chia bởi 2 nét thẳng thành 1 tứ giác ở giữa và 2 hình tam giác ở hai bên. Hỏi có tất cả mấy hình tam giác nhỏ?', options: ['1 hình tam giác', '2 hình tam giác', '3 hình tam giác', '4 hình tam giác'], answerIndex: 1, explanation: 'Hai bên hình chữ nhật/tứ giác là 2 hình tam giác.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 47 + 36 = ?', answer: '83' },
      { type: 'calc', label: 'Đặt tính rồi tính: 28 + 55 = ?', answer: '83' },
      { type: 'calc', label: 'Đặt tính rồi tính: 91 − 6 = ?', answer: '85' },
      { type: 'calc', label: 'Đặt tính rồi tính: 73 − 46 = ?', answer: '27' },
      {
        type: 'word_problem',
        label: 'Đường gấp khúc MNPQ dài 65 cm, biết MN = 18 cm và NP = 27 cm. Tính độ dài đoạn thẳng PQ.',
        diagram: { kind: 'polyline', points: ['M', 'N', 'P', 'Q'], labels: ['18 cm', '27 cm', '? cm'] },
        answer: '20',
        unit: 'cm',
        solution: 'Độ dài đoạn MN và NP là: 18 + 27 = 45 (cm).\nĐộ dài đoạn PQ là: 65 − 45 = 20 (cm).\nĐáp số: 20 cm.'
      },
      {
        type: 'word_problem',
        label: 'Thứ Hai tuần này là ngày 7 tháng 12. Hội thi vẽ tranh diễn ra vào thứ Hai của hai tuần sau. Hỏi hội thi diễn ra vào ngày nào của tháng 12?',
        answer: '21',
        unit: 'tháng 12',
        solution: '2 tuần = 14 ngày.\nNgày diễn ra hội thi là: 7 + 14 = 21 (ngày 21 tháng 12).'
      },
      {
        type: 'word_problem',
        label: 'Lan đọc một quyển truyện từ trang 24 đến hết trang 46. Hỏi Lan đã đọc tất cả bao nhiêu trang?',
        answer: '23',
        unit: 'trang',
        solution: 'Số trang Lan đã đọc là:\n46 − 24 + 1 = 23 (trang)\nĐáp số: 23 trang.'
      },
      {
        type: 'word_problem',
        label: 'Tính bằng cách thuận tiện: 7 + 18 + 6 + 12 + 13 + 14 = ?',
        answer: '70',
        unit: '',
        solution: 'Nhóm các cặp tròn chục:\n(7 + 13) + (18 + 12) + (6 + 14)\n= 20 + 30 + 20 = 70.'
      }
    ]
  },
  {
    id: 'm-hk1-18',
    title: 'Đề 18: Toán Cuối HK1 (TikTok Đề 15 – 2026–2027)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Số gồm 8 chục và 3 đơn vị là:', options: ['38', '83', '82', '80'], answerIndex: 1, explanation: '8 chục là 80, thêm 3 đơn vị là 83.' },
      {
        prompt: 'Đồng hồ sau chỉ mấy giờ?',
        diagram: { kind: 'clock', hour: 1, minute: 30, period: '1 giờ 30 phút' },
        options: ['1 giờ 6 phút', '1 giờ 30 phút', '2 giờ 6 phút', '2 giờ 30 phút'],
        answerIndex: 1,
        explanation: 'Kim ngắn ở giữa số 1 và 2, kim dài chỉ số 6 (30 phút) → 1 giờ 30 phút.'
      },
      { prompt: 'Trong phép tính 82 − 28 = 54, số 82 được gọi là:', options: ['Hiệu', 'Số trừ', 'Số bị trừ', 'Số hạng'], answerIndex: 2, explanation: 'Số đứng trước dấu trừ (82) gọi là Số bị trừ.' },
      { prompt: 'Trên cân thăng bằng, đĩa trái đặt quả cân 1 kg và 3 kg, đĩa phải là chú mèo. Hỏi chú mèo nặng mấy kg?', options: ['2 kg', '3 kg', '4 kg', '5 kg'], answerIndex: 2, explanation: '1 kg + 3 kg = 4 kg.' },
      { prompt: 'Thứ Tư tuần này là ngày 15 tháng 12. Vậy thứ Tư tuần sau là ngày nào?', options: ['Ngày 22', 'Ngày 21', 'Ngày 23', 'Ngày 27'], answerIndex: 0, explanation: '15 + 7 = 22 → Ngày 22 tháng 12.' },
      { prompt: '92 bằng tổng của hai số nào trong các cặp số sau đây?', options: ['45 và 38', '64 và 29', '58 và 34', '37 và 46'], answerIndex: 2, explanation: '58 + 34 = 92.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 48 + 35 = ?', answer: '83' },
      { type: 'calc', label: 'Đặt tính rồi tính: 26 + 39 = ?', answer: '65' },
      { type: 'calc', label: 'Đặt tính rồi tính: 73 − 29 = ?', answer: '44' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 47 = ?', answer: '53' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 45 + 27 ... 27 + 45', answer: '=' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 72 − 17 ... 72 − 24', answer: '>' },
      {
        type: 'word_problem',
        label: 'Vườn nhà Tùng có 36 cây cam. Vườn nhà Chi có ít hơn vườn nhà Tùng 2 chục cây cam. Hỏi vườn nhà Chi có bao nhiêu cây cam?',
        answer: '16',
        unit: 'cây',
        solution: '2 chục cây cam = 20 cây cam.\nVườn nhà Chi có số cây cam là: 36 − 20 = 16 (cây).\nĐáp số: 16 cây cam.'
      },
      {
        type: 'word_problem',
        label: 'Tìm một số biết rằng lấy số đó trừ đi 27 thì được 63.',
        answer: '90',
        unit: '',
        solution: 'Số bị trừ = Hiệu + Số trừ = 63 + 27 = 90.\nĐáp số: 90.'
      }
    ]
  },
  {
    id: 'm-hk1-19',
    title: 'Đề 19: Toán Cuối HK1 (TikTok Đề 1 & Đề 26 – 2026–2027)',
    durationMin: 40,
    mcQuestions: [
      { prompt: 'Kết quả của phép tính 45 + 7 − 20 là:', options: ['22', '42', '32', '52'], answerIndex: 2, explanation: '45 + 7 = 52; 52 − 20 = 32.' },
      { prompt: 'Kết quả của phép tính 26 kg + 35 kg là:', options: ['61', '51 kg', '51', '61 kg'], answerIndex: 3, explanation: '26 + 35 = 61, nhớ ghi đúng đơn vị kg → 61 kg.' },
      { prompt: 'Nam đi đá bóng lúc 4 giờ 30 phút chiều. Đồng hồ điện tử nào chỉ đúng giờ đó?', options: ['14:30', '16:30', '14:15', '16:15'], answerIndex: 1, explanation: '4 giờ 30 phút chiều = 4 + 12 = 16 giờ 30 phút (16:30).' },
      { prompt: 'Tổng hai số bằng 13. Nếu giảm số hạng thứ nhất 2 đơn vị và tăng số hạng thứ hai 5 đơn vị thì tổng mới bằng:', options: ['11', '20', '18', '16'], answerIndex: 3, explanation: 'Tổng mới = 13 − 2 + 5 = 16.' },
      { prompt: 'Số gồm 6 chục và 9 đơn vị là:', options: ['96', '60', '69', '99'], answerIndex: 2, explanation: '6 chục = 60, thêm 9 đơn vị là 69.' },
      { prompt: 'Kết quả của phép tính 57 + 8 là:', options: ['65', '55', '75', '64'], answerIndex: 0, explanation: '57 + 8 = 65.' },
      { prompt: 'Trên cân thăng bằng, đĩa trái có bao gạo, đĩa phải có quả cân 2 kg và 3 kg. Bao gạo nặng:', options: ['2 kg', '3 kg', '4 kg', '5 kg'], answerIndex: 3, explanation: '2 kg + 3 kg = 5 kg.' },
      {
        prompt: 'Đồng hồ buổi sáng dưới đây chỉ mấy giờ?',
        diagram: { kind: 'clock', hour: 8, minute: 30, period: 'buổi sáng' },
        options: ['8 giờ 30 phút', '6 giờ 30 phút', '8 giờ 15 phút', '9 giờ 30 phút'],
        answerIndex: 0,
        explanation: 'Kim ngắn giữa 8 và 9, kim dài chỉ số 6 → 8 giờ 30 phút.'
      },
      { prompt: 'Kết quả của phép tính 56 − 28 + 17 là:', options: ['35', '45', '55', '39'], answerIndex: 1, explanation: '56 − 28 = 28; 28 + 17 = 45.' },
      { prompt: 'Thứ Tư tuần này là ngày 9 tháng 12. Thứ Tư tuần sau là ngày nào?', options: ['15/12', '17/12', '16/12', '18/12'], answerIndex: 2, explanation: '9 + 7 = 16 → Ngày 16/12.' }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 38 + 25 = ?', answer: '63' },
      { type: 'calc', label: 'Đặt tính rồi tính: 27 + 46 = ?', answer: '73' },
      { type: 'calc', label: 'Đặt tính rồi tính: 83 − 47 = ?', answer: '36' },
      { type: 'calc', label: 'Đặt tính rồi tính: 80 − 56 = ?', answer: '24' },
      {
        type: 'word_problem',
        label: 'Tính độ dài đường gấp khúc bậc thang ABCDE biết: AB = 12 cm, BC = 8 cm, CD = 12 cm, DE = 8 cm.',
        answer: '40',
        unit: 'cm',
        solution: 'Độ dài đường gấp khúc ABCDE là:\n12 + 8 + 12 + 8 = 40 (cm)\nĐáp số: 40 cm.'
      },
      {
        type: 'word_problem',
        label: 'Bảng cân nặng: An 23 kg, Bình 27 kg, Chi 21 kg. Hỏi bạn nặng nhất nặng hơn bạn nhẹ nhất bao nhiêu ki-lô-gam?',
        answer: '6',
        unit: 'kg',
        solution: 'Bạn nặng nhất là Bình (27 kg), nhẹ nhất là Chi (21 kg).\nHiệu cân nặng là: 27 − 21 = 6 (kg).'
      },
      {
        type: 'word_problem',
        label: 'An cân nặng 24 kg. Bình nặng hơn An 3 kg. An nhẹ hơn Chi 5 kg. Hỏi bạn nặng nhất (Chi) nặng hơn bạn nhẹ nhất (An) bao nhiêu kg?',
        answer: '5',
        unit: 'kg',
        solution: 'Bình nặng: 24 + 3 = 27 (kg).\nChi nặng: 24 + 5 = 29 (kg).\nChi nặng nhất (29 kg), An nhẹ nhất (24 kg) → hơn nhau 29 − 24 = 5 (kg).'
      },
      {
        type: 'word_problem',
        label: 'Tính bằng cách thuận tiện: 17 + 26 + 23 + 34 = ?',
        answer: '100',
        unit: '',
        solution: 'Nhóm các cặp tròn chục:\n(17 + 23) + (26 + 34) = 40 + 60 = 100.'
      }
    ]
  }
];

export const tiktokVietExams7To9 = [
  {
    id: 'tv-hk1-29',
    title: 'Đề 7 (TikTok Đề 7): Thư ông Trái Đất gửi các bạn nhỏ',
    author: 'Đề ôn tập HK1 – Năm học 2026–2027',
    passage: 'Các bạn nhỏ yêu quý! Ta là ông Trái Đất đây. Dạo này ta bị sốt rất cao, cơ thể nóng lên, hạn hán và lũ lụt xảy ra nhiều hơn. Tất cả là vì con người xả rác bừa bãi, chặt cây phá rừng, lãng phí nguồn nước và săn bắn động vật hoang dã. Ta mong các bạn nhỏ hãy giúp ta khỏe mạnh và xanh tươi trở lại bằng những việc nhỏ hằng ngày như khóa vòi nước khi không dùng, tắt bớt bóng đèn khi ra khỏi phòng và không vứt rác bừa bãi nhé!',
    questions: [
      { prompt: 'Bức thư của ai gửi tới các bạn nhỏ?', options: ['Ông Mặt Trời.', 'Ông Trái Đất.', 'Thần gió.'], answerIndex: 1, explanation: 'Trong bài có câu mở đầu: "Ta là ông Trái Đất đây."' },
      { prompt: 'Việc nào của con người khiến Trái Đất yếu dần?', options: ['Trồng cây xanh.', 'Tiết kiệm nước.', 'Chặt cây phá rừng.'], answerIndex: 2, explanation: 'Xả rác, chặt cây phá rừng, lãng phí nước làm Trái Đất yếu đi.' },
      { prompt: 'Trong thư, việc Trái Đất “bị sốt rất cao” nói đến điều gì?', options: ['Trái Đất nóng lên.', 'Trái Đất lạnh đi.', 'Trái Đất vui vẻ.'], answerIndex: 0, explanation: 'Từ "sốt rất cao" ví von với hiện tượng Trái Đất nóng lên.' },
      { prompt: 'Vì sao ông Trái Đất muốn các bạn nhỏ giúp mình?', options: ['Để có thêm nhiều đồ chơi.', 'Để được khỏe mạnh và xanh tươi.', 'Để các bạn được nghỉ học.'], answerIndex: 1, explanation: 'Ông Trái Đất mong được khỏe mạnh và xanh tươi trở lại.' },
      { prompt: 'Dòng nào gồm toàn từ ngữ chỉ đặc điểm?', options: ['Nguồn nước, vui vẻ, xanh tươi.', 'Xả rác, chặt cây, săn bắn.', 'Vui vẻ, khỏe mạnh, xanh tươi.'], answerIndex: 2, explanation: '"Vui vẻ, khỏe mạnh, xanh tươi" đều là các từ chỉ đặc điểm.' }
    ],
    spelling: {
      rule: 'Điền l / n và dấu câu (? / !) thích hợp:',
      items: [
        { prompt: '......á cây xanh tươi', options: ['l', 'n'], answer: 'l' },
        { prompt: '......guồn nước sạch', options: ['l', 'n'], answer: 'n' },
        { prompt: 'Bác có khỏe không [ ]', options: ['?', '!'], answer: '?' },
        { prompt: 'Ôi, cây đẹp quá [ ]', options: ['?', '!'], answer: '!' }
      ]
    },
    writing: {
      dictation: 'Câu hỏi suy nghĩ: Nếu thấy vòi nước ở trường vẫn chảy mà không có ai dùng, em sẽ khóa vòi lại để tiết kiệm nước giúp ông Trái Đất.',
      topic: 'Viết 3–4 câu kể việc em có thể làm để bảo vệ Trái Đất xanh sạch đẹp.',
      hints: [
        'Em sẽ làm những việc nhỏ nào ở nhà và ở trường?',
        'Em tiết kiệm điện, nước và bỏ rác như thế nào?',
        'Em mong muốn điều gì cho môi trường quanh mình?'
      ],
      sample: 'Để bảo vệ Trái Đất, em luôn bỏ rác đúng nơi quy định và không xả rác ra đường. Khi ra khỏi phòng, em nhớ tắt đèn và tắt quạt để tiết kiệm điện. Nếu thấy vòi nước chảy lãng phí, em sẽ khóa lại ngay. Em mong Trái Đất luôn xanh tươi và khỏe mạnh.'
    }
  },
  {
    id: 'tv-hk1-30',
    title: 'Đề 8 (TikTok Đề 8): Tôi là học sinh lớp Hai',
    author: 'Đề ôn tập HK1 – Năm học 2026–2027',
    passage: 'Ngày khai trường đã đến. Sáng sớm, tôi vùng dậy thật nhanh, đánh răng rửa mặt rồi chuẩn bị cặp sách để kịp đến lớp sớm nhất. Vừa tới cổng trường, tôi đã thấy các bạn cùng lớp ríu rít nói cười ở sân. Nhìn mấy em học sinh lớp Một đứng rụt rè bên cạnh bố mẹ, tôi bỗng thấy mình lớn bổng lên. Giờ tôi đã là học sinh lớp Hai rồi!',
    questions: [
      { prompt: 'Chi tiết bạn nhỏ vùng dậy, chuẩn bị nhanh cho thấy điều gì?', options: ['Bạn nhỏ còn rất buồn ngủ.', 'Bạn nhỏ rất háo hức đến trường.', 'Bạn nhỏ sợ đến lớp muộn.'], answerIndex: 1, explanation: 'Dậy sớm và chuẩn bị nhanh vì muốn đến lớp sớm nhất thể hiện sự háo hức.' },
      { prompt: 'Khi đến cổng trường, bạn nhỏ nhìn thấy gì?', options: ['Các bạn đang tưới cây.', 'Các bạn đang quét sân.', 'Các bạn đang ríu rít nói cười ở sân.'], answerIndex: 2, explanation: 'Trong bài: "tôi đã thấy các bạn cùng lớp ríu rít nói cười ở sân."' },
      { prompt: 'Nhìn các em lớp Một rụt rè, bạn nhỏ cảm thấy thế nào?', options: ['Thấy mình lớn bổng lên.', 'Thấy mình rất buồn ngủ.', 'Muốn quay về nhà ngay.'], answerIndex: 0, explanation: 'Bạn nhỏ thấy mình đã lớn bổng lên vì nay là anh chị lớp Hai.' },
      { prompt: 'Từ nào sau đây chỉ hoạt động?', options: ['rụt rè', 'chuẩn bị', 'nhanh nhẹn'], answerIndex: 1, explanation: '"Chuẩn bị" là từ chỉ hoạt động; "rụt rè, nhanh nhẹn" chỉ đặc điểm.' }
    ],
    spelling: {
      rule: 'Điền ch / tr hoặc r / d / gi thích hợp:',
      items: [
        { prompt: 'khai .....ường', options: ['ch', 'tr'], answer: 'tr' },
        { prompt: '.....uẩn bị sách vở', options: ['ch', 'tr'], answer: 'ch' },
        { prompt: '.....íu rít nói cười', options: ['r', 'd', 'gi'], answer: 'r' }
      ]
    },
    writing: {
      dictation: 'Luyện nghe – viết đoạn: "Ngày khai trường đã đến... Giờ tôi đã là học sinh lớp Hai rồi!"',
      topic: 'Viết 3–4 câu kể về cảm xúc của em trong ngày khai trường lớp Hai.',
      hints: [
        'Buổi sáng ngày khai trường em chuẩn bị những gì?',
        'Đến trường em gặp lại thầy cô và bạn bè như thế nào?',
        'Em tự nhủ sẽ cố gắng học tập ra sao khi lên lớp Hai?'
      ],
      sample: 'Sáng ngày khai trường, em dậy thật sớm để mặc bộ đồng phục mới tinh. Đến sân trường, em vui mừng chạy lại chào cô giáo và ríu rít trò chuyện cùng bạn bè. Em thấy mình thật lớn khi đã là học sinh lớp Hai. Em hứa sẽ chăm ngoan và học giỏi hơn nữa.'
    }
  },
  {
    id: 'tv-hk1-31',
    title: 'Đề 9 (TikTok Tổng hợp): Sự tích hoa tỉ muội',
    author: 'Đề ôn tập HK1 – Năm học 2026–2027',
    passage: 'Ngày xưa, có hai chị em Nết và Na mồ côi cha mẹ từ nhỏ, đêm đông rét buốt hai chị em ôm nhau ngủ để sưởi ấm cho nhau. Một năm nọ, nước lũ dâng cao, Nết cõng em chạy theo dân làng lên núi tránh lũ. Đường đá gập ghềnh làm hai bàn chân Nết rớm máu. Thương hai chị em hiếu thảo và yêu thương nhau, Bụt hiện lên phẩy chiếc quạt thần làm lành hẳn vết thương. Kì lạ thay, nơi bàn chân Nết đi qua mọc lên những khóm hoa đỏ thắm — bông hoa lớn luôn che chở cho nụ hoa bé nhỏ. Dân làng đặt tên là hoa tỉ muội.',
    questions: [
      { prompt: 'Hai chị em trong câu chuyện tên là gì?', options: ['Tấm và Cám.', 'Nết và Na.', 'Lan và Mai.'], answerIndex: 1, explanation: 'Hai chị em trong bài tên là Nết và Na.' },
      { prompt: 'Khi nước lũ dâng cao, chị Nết đã làm gì?', options: ['Cõng em chạy theo dân làng.', 'Ở lại trong nhà một mình.', 'Đi tìm đồ chơi ngoài sân.'], answerIndex: 0, explanation: 'Chị Nết cõng em chạy theo dân làng lên núi tránh lũ.' },
      { prompt: 'Ai đã phẩy chiếc quạt thần chữa lành bàn chân cho chị Nết?', options: ['Thần gió.', 'Ông Trái Đất.', 'Bụt.'], answerIndex: 2, explanation: 'Bụt thương hai chị em nên đã phẩy quạt thần làm lành vết thương.' },
      { prompt: 'Vì sao dân làng gọi loài hoa đỏ thắm là hoa tỉ muội?', options: ['Vì bông hoa lớn luôn che chở cho nụ hoa bé nhỏ.', 'Vì hoa chỉ nở vào mùa hè.', 'Vì hoa mọc dưới mặt nước.'], answerIndex: 0, explanation: 'Hoa tượng trưng cho tình chị em Nết và Na luôn đùm bọc, che chở nhau.' }
    ],
    spelling: {
      rule: 'Chọn tiếng viết đúng chính tả (l / n và s / x):',
      items: [
        { prompt: '.....ước lũ dâng cao', options: ['l', 'n'], answer: 'n' },
        { prompt: 'làm .....ành vết thương', options: ['l', 'n'], answer: 'l' },
        { prompt: '.....ưởi ấm cho em', options: ['s', 'x'], answer: 's' }
      ]
    },
    writing: {
      dictation: 'Chính tả (Nghe – viết, 15 phút): Tớ nhớ cậu (SGK Tiếng Việt 2 Tập 1 trang 83).',
      topic: 'Viết 3 đến 4 câu tả một đồ chơi của em.',
      hints: [
        'Em chọn tả đồ chơi nào?',
        'Nó có đặc điểm gì? (hình dạng, màu sắc, hoạt động...)',
        'Em thường chơi đồ chơi đó vào những lúc nào?',
        'Tình cảm của em với đồ chơi đó như thế nào?'
      ],
      sample: 'Em rất thích chú gấu bông màu nâu mà mẹ tặng dịp sinh nhật. Chú có bộ lông mềm mịn, đôi mắt tròn xoe đen láy và chiếc nơ đỏ thật xinh ở cổ. Mỗi buổi tối học bài xong, em thường ôm chú gấu bông kể chuyện rồi mới đi ngủ. Em luôn giữ gìn chú thật sạch sẽ vì chú là người bạn đồ chơi thân thiết nhất của em.'
    }
  }
];
