// Bộ 18 Đề Ôn Thi Cuối Học Kì 1 – Toán Lớp 2 – KNTT (Phần 2: KNTT Đề 19–22 & Đề 24–37)
// Bỏ qua KNTT Đề 23 do trùng nội dung chính với m-hk1-16 (TikTok Đề 5)
// ID: m-hk1-38 → m-hk1-55

export const mathKnttExamsPart2 = [
  {
    id: 'm-hk1-38',
    title: 'Đề 38: Toán Cuối HK1 (KNTT Đề 19)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số gồm 8 chục và 5 đơn vị được viết thành tổng là:',
        options: ['50 + 8', '85 + 5', '80 + 5', '8 + 5'],
        answerIndex: 2,
        explanation: '85 = 80 + 5.'
      },
      {
        prompt: 'Số liền trước của kết quả phép tính 65 − 3 là:',
        options: ['61', '62', '64', '65'],
        answerIndex: 0,
        explanation: '65 − 3 = 62. Số liền trước của 62 là 61.'
      },
      {
        prompt: 'Một cửa hàng bán bánh mở cửa từ 8 giờ sáng đến 9 giờ tối. Hỏi cửa hàng mở cửa bao nhiêu giờ mỗi ngày?',
        options: ['8 giờ', '9 giờ', '12 giờ', '13 giờ'],
        answerIndex: 3,
        explanation: 'Đổi 9 giờ tối = 21 giờ. Thời gian mở cửa: 21 − 8 = 13 (giờ).'
      },
      {
        prompt: 'Điền dấu thích hợp vào chỗ chấm: 35 + 17 … 80 − 12 − 15',
        options: ['>', '<', '=', '+'],
        answerIndex: 1,
        explanation: '35 + 17 = 52; 80 − 12 − 15 = 53. Vì 52 < 53 nên điền dấu <.'
      },
      {
        prompt: 'Đổ đầy nước vào hai cái xô lần lượt chứa 8 l và 10 l thì ta được tất cả:',
        options: ['2 l', '20 l', '28 l', '18 l'],
        answerIndex: 3,
        explanation: '8 + 10 = 18 (l).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 66 − 39 = ?', answer: '27' },
      { type: 'calc', label: 'Đặt tính rồi tính: 42 − 26 = ?', answer: '16' },
      { type: 'calc', label: 'Đặt tính rồi tính: 55 + 37 = ?', answer: '92' },
      { type: 'calc', label: 'Đặt tính rồi tính: 63 − 18 = ?', answer: '45' },
      {
        type: 'word_problem',
        label: 'Một cửa hàng buổi sáng bán được 92 kg gạo. Buổi chiều bán ít hơn buổi sáng 24 kg. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?',
        answer: '68',
        unit: 'kg',
        solution: 'Buổi chiều bán được: 92 − 24 = 68 (kg).'
      },
      {
        type: 'word_problem',
        label: 'Cho đường gấp khúc ABCDE dài 95 cm. Biết AB = BC = DE = 2 dm. Hỏi đoạn thẳng CD dài bao nhiêu xăng-ti-mét?',
        answer: '35',
        unit: 'cm',
        solution: 'Đổi 2 dm = 20 cm. Tổng AB + BC + DE = 20 + 20 + 20 = 60 (cm). Vậy CD = 95 − 60 = 35 (cm).'
      }
    ]
  },
  {
    id: 'm-hk1-39',
    title: 'Đề 39: Toán Cuối HK1 (KNTT Đề 20)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Tính độ dài đường gấp khúc GHIK, biết GH = 10 cm, HI = 8 cm, IK = 10 cm:',
        diagram: { kind: 'polyline', points: ['G', 'H', 'I', 'K'], labels: ['10 cm', '8 cm', '10 cm'] },
        options: ['20 cm', '18 cm', '28 cm', '40 cm'],
        answerIndex: 2,
        explanation: '10 + 8 + 10 = 28 (cm).'
      },
      {
        prompt: 'Số liền trước của 69 là:',
        options: ['60', '68', '70', '80'],
        answerIndex: 1,
        explanation: '69 − 1 = 68.'
      },
      {
        prompt: 'Hiệu là 18, số trừ là 24. Số bị trừ là:',
        options: ['6', '42', '32', '43'],
        answerIndex: 1,
        explanation: 'Số bị trừ = 18 + 24 = 42.'
      },
      {
        prompt: 'Kết quả của phép tính 28 + 72 − 20 là:',
        options: ['60', '100', '70', '80'],
        answerIndex: 3,
        explanation: '28 + 72 = 100; 100 − 20 = 80.'
      },
      {
        prompt: 'Chuông reo vào học lúc 7 giờ. Bạn An đến trường lúc 8 giờ. An đi học muộn bao nhiêu phút?',
        options: ['10 phút', '30 phút', '40 phút', '60 phút'],
        answerIndex: 3,
        explanation: '8 giờ − 7 giờ = 1 giờ = 60 phút.'
      },
      {
        prompt: 'Mai hái những quả cà chua có kết quả bé hơn 15 trong nhóm: 22+5, 17−8, 42−35, 7+8, 26−9, 11+9. Mai hái được mấy quả?',
        options: ['4 quả', '2 quả', '3 quả', '1 quả'],
        answerIndex: 1,
        explanation: 'Kết quả: 27; 9 (<15); 7 (<15); 15 (=15); 17; 20. Chỉ có 2 quả bé hơn 15.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính: 29 + 27 = ?', answer: '56' },
      { type: 'calc', label: 'Tính: 59 + 31 = ?', answer: '90' },
      { type: 'calc', label: 'Tính: 73 − 25 = ?', answer: '48' },
      { type: 'calc', label: 'Tính: 81 − 37 = ?', answer: '44' },
      {
        type: 'word_problem',
        label: 'Mẹ hái được 38 quả bưởi. Chị hái được 16 quả bưởi. Hỏi mẹ hái nhiều hơn chị bao nhiêu quả bưởi?',
        answer: '22',
        unit: 'quả bưởi',
        solution: 'Mẹ hái nhiều hơn chị: 38 − 16 = 22 (quả bưởi).'
      }
    ]
  },
  {
    id: 'm-hk1-40',
    title: 'Đề 40: Toán Cuối HK1 (KNTT Đề 21)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Tổng của số liền sau số 86 và 11 là bao nhiêu?',
        options: ['98', '99', '96', '94'],
        answerIndex: 0,
        explanation: 'Số liền sau của 86 là 87. Tổng là: 87 + 11 = 98.'
      },
      {
        prompt: 'Dấu thích hợp điền vào chỗ chấm: 23 + 48 … 90 − 32 là:',
        options: ['<', '>', '=', '+'],
        answerIndex: 1,
        explanation: '23 + 48 = 71; 90 − 32 = 58. Vì 71 > 58 nên điền dấu >.'
      },
      {
        prompt: '4 giờ chiều hay còn gọi là mấy giờ?',
        diagram: { kind: 'clock', hour: 4, minute: 0, period: 'Buổi chiều' },
        options: ['18 giờ', '15 giờ', '16 giờ', '17 giờ'],
        answerIndex: 2,
        explanation: '4 + 12 = 16 giờ.'
      },
      {
        prompt: 'Thứ tư tuần này là ngày 13 tháng 12 thì thứ tư tuần sau là ngày nào tháng 12?',
        options: ['20', '21', '22', '23'],
        answerIndex: 0,
        explanation: '13 + 7 = 20 → ngày 20 tháng 12.'
      },
      {
        prompt: 'Một đoạn thẳng gồm có mấy điểm đầu mút?',
        options: ['1', '2', '3', '4'],
        answerIndex: 1,
        explanation: 'Mỗi đoạn thẳng được giới hạn bởi 2 điểm đầu mút.'
      },
      {
        prompt: 'Đoạn thẳng AC gồm AB = 24 dm và BC = 7 dm. Đoạn thẳng AC dài:',
        diagram: { kind: 'polyline', points: ['A', 'B', 'C'], labels: ['24 dm', '7 dm'] },
        options: ['31 dm', '30 dm', '94 dm', '31 cm'],
        answerIndex: 0,
        explanation: '24 dm + 7 dm = 31 dm.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 57 + 28 = ?', answer: '85' },
      { type: 'calc', label: 'Đặt tính rồi tính: 81 − 36 = ?', answer: '45' },
      { type: 'calc', label: 'Đặt tính rồi tính: 90 − 46 = ?', answer: '44' },
      { type: 'calc', label: 'Đặt tính rồi tính: 47 + 29 = ?', answer: '76' },
      {
        type: 'word_problem',
        label: 'Năm nay bố Lan 43 tuổi. Bố nhiều hơn Lan 29 tuổi. Hỏi năm nay Lan bao nhiêu tuổi?',
        answer: '14',
        unit: 'tuổi',
        solution: 'Tuổi Lan hiện nay là: 43 − 29 = 14 (tuổi).'
      },
      {
        type: 'word_problem',
        label: 'Một con ốc sên bò từ A đến D qua đường gấp khúc ABCD với AB = 68 cm, BC = 12 cm, CD = 20 cm. Hỏi con ốc sên phải bò quãng đường dài bao nhiêu xăng-ti-mét?',
        diagram: { kind: 'polyline', points: ['A', 'B', 'C', 'D'], labels: ['68 cm', '12 cm', '20 cm'] },
        answer: '100',
        unit: 'cm',
        solution: 'Quãng đường ốc sên bò: 68 + 12 + 20 = 100 (cm).'
      }
    ]
  },
  {
    id: 'm-hk1-41',
    title: 'Đề 41: Toán Cuối HK1 (KNTT Đề 22)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số thích hợp điền vào ô trống: 45 < [ ] + 15 < 47 là:',
        options: ['19', '31', '90', '51'],
        answerIndex: 1,
        explanation: 'Số nằm giữa 45 và 47 là 46. Ta có 31 + 15 = 46.'
      },
      {
        prompt: 'Cho dãy số: 41; 36; 31; 26; 21; … Số cần điền vào chỗ chấm là:',
        options: ['20', '16', '15', '17'],
        answerIndex: 1,
        explanation: 'Quy luật giảm 5 mỗi số: 21 − 5 = 16.'
      },
      {
        prompt: 'Kết quả phép tính 81 − 33 − 10 là:',
        options: ['38', '48', '58', '28'],
        answerIndex: 0,
        explanation: '81 − 33 = 48; 48 − 10 = 38.'
      },
      {
        prompt: 'Hai số có tổng bằng 50, biết số bé là 19. Số lớn là:',
        options: ['50', '19', '21', '31'],
        answerIndex: 3,
        explanation: 'Số lớn = 50 − 19 = 31.'
      },
      {
        prompt: 'Tham dự lễ phát động "Tết nhân ái", lớp 2A ủng hộ 27 chiếc bánh chưng, lớp 2B ủng hộ 35 chiếc. Cả hai lớp ủng hộ:',
        options: ['62 chiếc', '52 chiếc', '8 chiếc', '53 chiếc'],
        answerIndex: 0,
        explanation: '27 + 35 = 62 (chiếc bánh chưng).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 12 + 48 = ?', answer: '60' },
      { type: 'calc', label: 'Đặt tính rồi tính: 70 − 24 = ?', answer: '46' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 42 − 13 … 30', answer: '<' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 70 − 25 … 45', answer: '=' },
      {
        type: 'word_problem',
        label: 'Bao gạo cân nặng 50 kg, bao ngô nhẹ hơn bao gạo 10 kg. Hỏi bao ngô cân nặng bao nhiêu ki-lô-gam?',
        answer: '40',
        unit: 'kg',
        solution: 'Bao ngô cân nặng: 50 − 10 = 40 (kg).'
      }
    ]
  },
  {
    id: 'm-hk1-42',
    title: 'Đề 42: Toán Cuối HK1 (KNTT Đề 24)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Qua hai điểm phân biệt cho trước, ta vẽ được bao nhiêu đoạn thẳng?',
        options: ['1 đoạn thẳng', '2 đoạn thẳng', '3 đoạn thẳng', '4 đoạn thẳng'],
        answerIndex: 0,
        explanation: 'Qua 2 điểm phân biệt chỉ vẽ được duy nhất 1 đoạn thẳng nối hai điểm đó.'
      },
      {
        prompt: 'Em bắt đầu học bài lúc 8 giờ tối hay lúc mấy giờ trong ngày?',
        diagram: { kind: 'clock', hour: 8, minute: 0, period: 'Buổi tối' },
        options: ['8 giờ', '19 giờ', '20 giờ', '21 giờ'],
        answerIndex: 2,
        explanation: '8 giờ tối = 8 + 12 = 20 giờ.'
      },
      {
        prompt: 'Một số cộng với 25 thì được 100. Vậy số đó là:',
        options: ['100', '65', '75', '85'],
        answerIndex: 2,
        explanation: 'Số đó là: 100 − 25 = 75.'
      },
      {
        prompt: 'Lan cho Thu 12 viên phấn thì Lan còn lại 3 chục viên phấn. Lúc đầu Lan có:',
        options: ['15 viên', '18 viên', '52 viên', '42 viên'],
        answerIndex: 3,
        explanation: '3 chục = 30. Lúc đầu: 30 + 12 = 42 (viên phấn).'
      },
      {
        prompt: 'Cho dãy số: 92; 90; 88; 86; …; … Hai số tiếp theo là:',
        options: ['84; 82', '85; 84', '82; 84', '84; 83'],
        answerIndex: 0,
        explanation: 'Mỗi số giảm 2 đơn vị: 86 − 2 = 84; 84 − 2 = 82.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 24 + 58 = ?', answer: '82' },
      { type: 'calc', label: 'Đặt tính rồi tính: 57 − 49 = ?', answer: '8' },
      { type: 'calc', label: 'Đặt tính rồi tính: 90 − 51 = ?', answer: '39' },
      { type: 'calc', label: 'Đặt tính rồi tính: 62 − 27 = ?', answer: '35' },
      {
        type: 'word_problem',
        label: 'Lớp 2A thu gom được 27 kg rác nhựa. Lớp 2B thu gom kém lớp 2A là 19 kg. Hỏi lớp 2B thu gom được bao nhiêu ki-lô-gam rác nhựa?',
        answer: '8',
        unit: 'kg',
        solution: 'Lớp 2B thu gom được: 27 − 19 = 8 (kg).'
      },
      {
        type: 'word_problem',
        label: 'Tìm số lớn khi biết hai số có tổng và hiệu đều bằng 95.',
        answer: '95',
        unit: '',
        solution: 'Vì 95 + 0 = 95 và 95 − 0 = 95 nên hai số đó là 95 và 0. Số lớn là 95.'
      }
    ]
  },
  {
    id: 'm-hk1-43',
    title: 'Đề 43: Toán Cuối HK1 (KNTT Đề 25)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Điền dấu thích hợp: 16 + 34 … 47 + 26',
        options: ['>', '<', '=', '+'],
        answerIndex: 1,
        explanation: '16 + 34 = 50; 47 + 26 = 73. Vì 50 < 73 nên điền dấu <.'
      },
      {
        prompt: '16 kg + 37 kg = …',
        options: ['43 kg', '35 kg', '53', '53 kg'],
        answerIndex: 3,
        explanation: '16 + 37 = 53 và phải giữ đúng đơn vị kg → 53 kg.'
      },
      {
        prompt: '65 + … = 100. Số cần điền là:',
        options: ['55', '25', '35', '45'],
        answerIndex: 2,
        explanation: '100 − 65 = 35.'
      },
      {
        prompt: '3 giờ chiều hay còn gọi là mấy giờ?',
        diagram: { kind: 'clock', hour: 3, minute: 0, period: 'Buổi chiều' },
        options: ['12 giờ', '14 giờ', '17 giờ', '15 giờ'],
        answerIndex: 3,
        explanation: '3 + 12 = 15 giờ.'
      },
      {
        prompt: 'Bạn Sên xuất phát lúc 7 giờ sáng thứ Bảy và bò trong 24 giờ để đến nhà bà ngoại. Sên đến nơi lúc mấy giờ?',
        options: ['7 giờ sáng Chủ nhật', '8 giờ sáng thứ Bảy', '12 giờ trưa thứ Bảy', '9 giờ tối Chủ nhật'],
        answerIndex: 0,
        explanation: '24 giờ = đúng 1 ngày đêm, nên Sên đến nơi lúc 7 giờ sáng hôm sau (Chủ nhật).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính tổng: 55 + 35 = ?', answer: '90' },
      { type: 'calc', label: 'Tính tổng: 9 + 83 = ?', answer: '92' },
      { type: 'calc', label: 'Tính tổng: 63 + 37 = ?', answer: '100' },
      { type: 'calc', label: 'Tính tổng: 59 + 35 = ?', answer: '94' },
      {
        type: 'word_problem',
        label: 'Nhà Nga nuôi được 37 con gà, nhà Nga nuôi ít hơn nhà Hồng 15 con gà. Hỏi nhà Hồng nuôi được bao nhiêu con gà?',
        answer: '52',
        unit: 'con gà',
        solution: 'Nhà Hồng nuôi nhiều hơn nhà Nga 15 con: 37 + 15 = 52 (con gà).'
      },
      {
        type: 'word_problem',
        label: 'Có bao nhiêu số nằm giữa 10 và 32 viết được bằng các chữ số 1, 2, 3 (có thể lặp chữ số)?',
        answer: '7',
        unit: 'số',
        solution: 'Các số là: 11, 12, 13, 21, 22, 23, 31 — tất cả có 7 số.'
      }
    ]
  },
  {
    id: 'm-hk1-44',
    title: 'Đề 44: Toán Cuối HK1 (KNTT Đề 26)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: '… + 9 = 18. Số cần điền là:',
        options: ['7', '10', '9', '8'],
        answerIndex: 2,
        explanation: '18 − 9 = 9.'
      },
      {
        prompt: 'Điền dấu thích hợp: 36 + 36 … 9 + 59',
        options: ['>', '<', '=', '+'],
        answerIndex: 0,
        explanation: '36 + 36 = 72; 9 + 59 = 68. Vì 72 > 68 nên điền dấu >.'
      },
      {
        prompt: 'Có 8 bông hoa đỏ, số hoa vàng nhiều hơn hoa đỏ 7 bông. Số bông hoa vàng là:',
        options: ['13', '14', '15', '16'],
        answerIndex: 2,
        explanation: '8 + 7 = 15 (bông hoa vàng).'
      },
      {
        prompt: 'Trái tim nào ghi phép tính có kết quả lớn nhất?',
        options: ['Xanh da trời: 12 − 7', 'Vàng: 11 − 4', 'Xanh lá: 12 − 3', 'Hồng: 11 − 7'],
        answerIndex: 2,
        explanation: 'Kết quả: 5; 7; 9; 4 → lớn nhất là trái tim xanh lá (12 − 3 = 9).'
      },
      {
        prompt: 'Hai số liền tiếp nhau trên tia số hơn hoặc kém nhau bao nhiêu đơn vị?',
        options: ['5', '10', '2', '1'],
        answerIndex: 3,
        explanation: 'Hai số tự nhiên liền tiếp luôn hơn hoặc kém nhau đúng 1 đơn vị.'
      },
      {
        prompt: 'Hai hình bình hành ghép cạnh nhau tạo thành tất cả mấy hình tứ giác?',
        diagram: { kind: 'two-quads' },
        options: ['2 hình', '3 hình', '4 hình', '5 hình'],
        answerIndex: 1,
        explanation: 'Gồm 2 hình nhỏ (1), (2) và 1 hình lớn ghép lại = 3 hình tứ giác.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính: 76 − 49 = ?', answer: '27' },
      { type: 'calc', label: 'Tính: 91 − 58 = ?', answer: '33' },
      { type: 'calc', label: 'Tính: 45 − 20 + 47 = ?', answer: '72' },
      { type: 'calc', label: 'Tính: 25 + 39 − 32 = ?', answer: '32' },
      {
        type: 'word_problem',
        label: 'Dương rót được 18 lít mật ong, Hà rót ít hơn Dương 7 lít. Hỏi cả hai bạn rót được tất cả bao nhiêu lít mật ong?',
        answer: '29',
        unit: 'lít',
        solution: 'Hà rót được: 18 − 7 = 11 (lít). Cả hai bạn rót được: 18 + 11 = 29 (lít).'
      }
    ]
  },
  {
    id: 'm-hk1-45',
    title: 'Đề 45: Toán Cuối HK1 (KNTT Đề 27)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: '[ ] − 19 = 79. Số cần điền vào ô trống là:',
        options: ['98', '60', '89', '29'],
        answerIndex: 0,
        explanation: 'Số bị trừ = 79 + 19 = 98.'
      },
      {
        prompt: 'Tìm số liền sau của số bé nhất có hai chữ số mà tổng hai chữ số bằng 9:',
        options: ['18', '19', '27', '28'],
        answerIndex: 1,
        explanation: 'Số bé nhất có 2 chữ số tổng bằng 9 là 18 (1 + 8 = 9). Số liền sau của 18 là 19.'
      },
      {
        prompt: 'Cho dãy số: 41; 36; 31; 26; 21; … Số cần điền vào chỗ chấm là:',
        options: ['20', '16', '15', '17'],
        answerIndex: 1,
        explanation: 'Quy luật trừ 5: 21 − 5 = 16.'
      },
      {
        prompt: 'Số nào bớt đi 36 thì được 47?',
        options: ['70', '38', '11', '83'],
        answerIndex: 3,
        explanation: '47 + 36 = 83.'
      },
      {
        prompt: 'Số lớn là 75, số bé là 29. Hiệu của hai số là:',
        options: ['46', '64', '27', '30'],
        answerIndex: 0,
        explanation: '75 − 29 = 46.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 51 + 49 = ?', answer: '100' },
      { type: 'calc', label: 'Đặt tính rồi tính: 59 + 19 = ?', answer: '78' },
      { type: 'calc', label: 'Đặt tính rồi tính: 75 − 39 = ?', answer: '36' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 54 − 17 … 56 − 18', answer: '<' },
      {
        type: 'word_problem',
        label: 'Một mảnh vải dài 95 cm, người ta cắt đi 35 cm. Hỏi mảnh vải còn lại dài bao nhiêu xăng-ti-mét?',
        diagram: { kind: 'rope-cut', total: '95 cm', cut: '35 cm', remain: '? cm' },
        answer: '60',
        unit: 'cm',
        solution: 'Mảnh vải còn lại dài: 95 − 35 = 60 (cm).'
      }
    ]
  },
  {
    id: 'm-hk1-46',
    title: 'Đề 46: Toán Cuối HK1 (KNTT Đề 28)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Thứ năm tuần này là ngày 18 tháng 9 thì thứ năm tuần trước là ngày:',
        options: ['10', '11', '12', '13'],
        answerIndex: 1,
        explanation: '18 − 7 = 11 → ngày 11 tháng 9.'
      },
      {
        prompt: 'Điền dấu thích hợp: 96 − 58 … 72 − 23',
        options: ['>', '<', '=', '+'],
        answerIndex: 1,
        explanation: '96 − 58 = 38; 72 − 23 = 49. Vì 38 < 49 nên điền dấu <.'
      },
      {
        prompt: 'Số nào bớt 23 thì được 57?',
        options: ['70', '80', '34', '43'],
        answerIndex: 1,
        explanation: '57 + 23 = 80.'
      },
      {
        prompt: 'Bố hơn con 27 tuổi. Hỏi 5 năm về trước bố hơn con bao nhiêu tuổi?',
        options: ['32 tuổi', '22 tuổi', '27 tuổi', '30 tuổi'],
        answerIndex: 2,
        explanation: 'Hiệu số tuổi không thay đổi theo thời gian nên vẫn là 27 tuổi.'
      },
      {
        prompt: 'Kết quả của phép tính 75 cm + 5 cm − 20 cm là:',
        options: ['80 cm', '60 cm', '70 cm', '55 cm'],
        answerIndex: 1,
        explanation: '75 + 5 − 20 = 60 (cm).'
      },
      {
        prompt: 'Số cần điền vào ô trống: 91 − 21 + [ ] = 100 là:',
        options: ['10', '20', '30', '40'],
        answerIndex: 2,
        explanation: '91 − 21 = 70. Ta có 100 − 70 = 30.'
      },
      {
        prompt: 'Một băng giấy cần cắt ra làm 3 đoạn thì cần cắt mấy lần?',
        options: ['1 lần', '2 lần', '3 lần', '4 lần'],
        answerIndex: 1,
        explanation: 'Số lần cắt = Số đoạn − 1 = 3 − 1 = 2 lần.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 68 + 15 = ?', answer: '83' },
      { type: 'calc', label: 'Đặt tính rồi tính: 63 + 29 = ?', answer: '92' },
      { type: 'calc', label: 'Đặt tính rồi tính: 90 − 37 = ?', answer: '53' },
      { type: 'calc', label: 'Đặt tính rồi tính: 81 − 67 = ?', answer: '14' },
      {
        type: 'word_problem',
        label: 'Có 9 chục kg rau, nhà bếp đã dùng hết 2 chục 5 kg. Hỏi trong bếp còn lại bao nhiêu ki-lô-gam rau?',
        answer: '65',
        unit: 'kg',
        solution: '9 chục kg = 90 kg; 2 chục 5 kg = 25 kg. Còn lại: 90 − 25 = 65 (kg).'
      }
    ]
  },
  {
    id: 'm-hk1-47',
    title: 'Đề 47: Toán Cuối HK1 (KNTT Đề 29)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Em vào học lúc 7 giờ và tan lúc 10 giờ. Em học ở lớp trong bao nhiêu giờ?',
        options: ['2 giờ', '3 giờ', '4 giờ', '5 giờ'],
        answerIndex: 1,
        explanation: '10 − 7 = 3 (giờ).'
      },
      {
        prompt: 'Hôm nay thứ bảy ngày 13 thì thứ hai tuần kế tiếp là ngày:',
        options: ['12', '13', '14', '15'],
        answerIndex: 3,
        explanation: 'Thứ bảy (13) → Chủ nhật (14) → Thứ hai (15).'
      },
      {
        prompt: 'Đường gấp khúc ABCD có AB = 13 cm, BC = 30 cm, CD = 10 cm. Độ dài đường gấp khúc đó là:',
        diagram: { kind: 'polyline', points: ['A', 'B', 'C', 'D'], labels: ['13 cm', '30 cm', '10 cm'] },
        options: ['13 cm', '30 cm', '10 cm', '53 cm'],
        answerIndex: 3,
        explanation: '13 + 30 + 10 = 53 (cm).'
      },
      {
        prompt: 'Điền dấu thích hợp: 91 − 36 … 28 + 27',
        options: ['>', '<', '=', '+'],
        answerIndex: 2,
        explanation: '91 − 36 = 55; 28 + 27 = 55 → điền dấu =.'
      },
      {
        prompt: 'Anh 18 tuổi, anh hơn em 5 tuổi. Phép tính đúng để tìm tuổi em là:',
        options: ['18 + 5 = 23 (tuổi)', '18 − 5 = 13 (tuổi)', '10 + 8 = 18 (tuổi)', '18 − 13 = 5 (tuổi)'],
        answerIndex: 1,
        explanation: 'Tuổi em là: 18 − 5 = 13 (tuổi).'
      },
      {
        prompt: 'Con gà nặng 3 kg, con thỏ nặng 4 kg, con chó nặng 7 kg. Vậy con chó:',
        options: [
          'Nặng bằng con thỏ',
          'Nặng bằng con gà',
          'Nặng hơn tổng cân cả hai con',
          'Nặng bằng tổng cân cả hai con'
        ],
        answerIndex: 3,
        explanation: '3 + 4 = 7 kg, bằng đúng cân nặng con chó (7 kg).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 38 + 19 = ?', answer: '57' },
      { type: 'calc', label: 'Đặt tính rồi tính: 25 + 39 = ?', answer: '64' },
      { type: 'calc', label: 'Tính: 63 + 18 − 27 = ?', answer: '54' },
      { type: 'calc', label: 'Tính: 25 − 11 + 54 = ?', answer: '68' },
      {
        type: 'word_problem',
        label: 'Trong vườn có 38 cây ổi, số cây cam nhiều hơn số cây ổi 20 cây. Hỏi trong vườn có bao nhiêu cây cam?',
        answer: '58',
        unit: 'cây cam',
        solution: 'Số cây cam là: 38 + 20 = 58 (cây cam).'
      },
      {
        type: 'word_problem',
        label: 'Đoạn dây thứ nhất dài 86 cm, đoạn dây thứ hai ngắn hơn đoạn thứ nhất 32 cm. Hỏi đoạn dây thứ hai dài bao nhiêu xăng-ti-mét?',
        answer: '54',
        unit: 'cm',
        solution: 'Đoạn dây thứ hai dài: 86 − 32 = 54 (cm).'
      }
    ]
  },
  {
    id: 'm-hk1-48',
    title: 'Đề 48: Toán Cuối HK1 (KNTT Đề 30)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Điền dấu thích hợp: 98 − 39 … 28 + 27',
        options: ['>', '<', '=', '+'],
        answerIndex: 0,
        explanation: '98 − 39 = 59; 28 + 27 = 55. Vì 59 > 55 nên điền dấu >.'
      },
      {
        prompt: '90 cm + 5 cm = … cm. Số thích hợp điền vào chỗ chấm là:',
        options: ['90', '9', '950', '95'],
        answerIndex: 3,
        explanation: '90 + 5 = 95 (cm).'
      },
      {
        prompt: 'Hai bao ngô có tất cả 25 kg ngô. Nếu đổ 5 kg từ bao thứ nhất sang bao thứ hai thì lúc đó cả hai bao nặng:',
        options: ['27 kg', '20 kg', '15 kg', '25 kg'],
        answerIndex: 3,
        explanation: 'Tổng số kg không đổi khi chuyển từ bao này sang bao kia, vẫn là 25 kg.'
      },
      {
        prompt: 'Kết quả của phép tính 51 − 15 + 18 là:',
        options: ['36', '63', '54', '45'],
        answerIndex: 2,
        explanation: '51 − 15 = 36; 36 + 18 = 54.'
      },
      {
        prompt: 'Số nào thêm 23 thì được 57?',
        options: ['70', '80', '34', '43'],
        answerIndex: 2,
        explanation: '57 − 23 = 34.'
      },
      {
        prompt: 'Tổng của hai số hạng bằng số hạng thứ nhất. Lúc đó số hạng thứ hai là:',
        options: ['1', '0', '2', '3'],
        answerIndex: 1,
        explanation: 'Mọi số cộng với 0 đều bằng chính nó.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính: 61 − 25 + 19 = ?', answer: '55' },
      { type: 'calc', label: 'Tính: 48 + 34 − 37 = ?', answer: '45' },
      { type: 'calc', label: 'Tính: 65 − 43 − 21 = ?', answer: '1' },
      {
        type: 'word_problem',
        label: 'Việt có 15 bông hoa, Mai có nhiều hơn Việt 3 bông hoa. Hỏi Mai có bao nhiêu bông hoa?',
        answer: '18',
        unit: 'bông hoa',
        solution: 'Mai có số bông hoa là: 15 + 3 = 18 (bông hoa).'
      },
      {
        type: 'word_problem',
        label: 'Với 6 chữ số 9, 8, 7, 6, 5, 2, bạn An ghép sai phép tính 89 − 57 = 26. Nếu đổi chỗ 2 và 5 (89 − 27), kết quả đúng bằng bao nhiêu?',
        answer: '62',
        unit: '',
        solution: 'Đổi chỗ 5 và 2 (ở 57 và 26): 89 − 27 = 62 — không cần dùng thêm chữ số nào khác!'
      }
    ]
  },
  {
    id: 'm-hk1-49',
    title: 'Đề 49: Toán Cuối HK1 (KNTT Đề 31)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Tìm số liền sau của số bé nhất có hai chữ số mà tổng hai chữ số là 9:',
        options: ['19', '27', '18', '54'],
        answerIndex: 0,
        explanation: 'Số bé nhất có 2 chữ số tổng bằng 9 là 18. Số liền sau là 19.'
      },
      {
        prompt: 'Kết quả của phép tính 75 cm + 5 cm − 2 cm = … cm là:',
        options: ['78', '60', '72', '82'],
        answerIndex: 0,
        explanation: '75 + 5 − 2 = 78 (cm).'
      },
      {
        prompt: 'Kim ngắn chỉ số 6, kim dài chỉ số 12 thì lúc đó là:',
        diagram: { kind: 'clock', hour: 6, minute: 0, period: 'Xem đồng hồ' },
        options: ['12 giờ', '6 giờ', '8 giờ', '10 giờ'],
        answerIndex: 1,
        explanation: 'Đồng hồ chỉ đúng 6 giờ.'
      },
      {
        prompt: 'Một đường gấp khúc gồm 5 điểm nối tiếp nhau thì có mấy đoạn thẳng tạo thành?',
        options: ['3 đoạn', '4 đoạn', '5 đoạn', '6 đoạn'],
        answerIndex: 1,
        explanation: 'Số đoạn thẳng của đường gấp khúc = số điểm − 1 = 5 − 1 = 4 đoạn.'
      },
      {
        prompt: 'Đường gấp khúc GHIKXY (6 điểm) gồm bao nhiêu đoạn thẳng?',
        options: ['3 đoạn', '4 đoạn', '5 đoạn', '6 đoạn'],
        answerIndex: 2,
        explanation: '6 điểm nối tiếp tạo thành 6 − 1 = 5 đoạn thẳng: GH, HI, IK, KX, XY.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 26 + 64 = ?', answer: '90' },
      { type: 'calc', label: 'Đặt tính rồi tính: 55 − 45 = ?', answer: '10' },
      { type: 'calc', label: 'Đặt tính rồi tính: 85 + 37 = ?', answer: '122' },
      { type: 'calc', label: 'Đặt tính rồi tính: 95 − 67 = ?', answer: '28' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 15 m + 21 m … 49 m − 18 m', answer: '>' },
      {
        type: 'word_problem',
        label: 'Một người có 90 kg rau. Sau khi bán đi một lượng rau thì còn lại 35 kg rau. Hỏi người đó đã bán được bao nhiêu ki-lô-gam rau?',
        answer: '55',
        unit: 'kg',
        solution: 'Số rau đã bán: 90 − 35 = 55 (kg).'
      }
    ]
  },
  {
    id: 'm-hk1-50',
    title: 'Đề 50: Toán Cuối HK1 (KNTT Đề 32)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số gồm 7 chục và 8 đơn vị là:',
        options: ['87', '78', '88', '80'],
        answerIndex: 1,
        explanation: '7 chục và 8 đơn vị viết là 78.'
      },
      {
        prompt: 'Số tròn chục lớn nhất có hai chữ số là:',
        options: ['90', '98', '99', '100'],
        answerIndex: 0,
        explanation: 'Số tròn chục lớn nhất có 2 chữ số là 90.'
      },
      {
        prompt: 'Cho dãy số: 2; 12; 22; …; …; 52; 62. Hai số điền vào chỗ trống là:',
        options: ['32; 33', '32; 42', '42; 52', '22; 32'],
        answerIndex: 1,
        explanation: 'Mỗi số tăng thêm 10: 22 + 10 = 32; 32 + 10 = 42.'
      },
      {
        prompt: 'Đồng hồ kim chỉ 2 giờ 45 phút buổi chiều. Đọc theo giờ 24 là:',
        diagram: { kind: 'clock', hour: 2, minute: 45, period: 'Buổi chiều' },
        options: ['9 giờ 15 phút', '13 giờ 45 phút', '14 giờ 45 phút', '15 giờ 45 phút'],
        answerIndex: 2,
        explanation: '2 giờ 45 phút chiều = 2 + 12 = 14 giờ 45 phút.'
      },
      {
        prompt: 'Mai gấp được 18 ngôi sao. Hằng gấp được 19 ngôi sao. Cả hai bạn gấp được:',
        options: ['17 ngôi sao', '27 ngôi sao', '37 ngôi sao', '47 ngôi sao'],
        answerIndex: 2,
        explanation: '18 + 19 = 37 (ngôi sao).'
      },
      {
        prompt: 'Ngày 4 tháng 10 là Chủ nhật. Sinh nhật Heo Xinh vào ngày 6 tháng 10 là thứ mấy?',
        options: ['Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm'],
        answerIndex: 1,
        explanation: 'Chủ nhật (4) → Thứ hai (5) → Thứ ba (6).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 52 + 29 = ?', answer: '81' },
      { type: 'calc', label: 'Đặt tính rồi tính: 29 + 25 = ?', answer: '54' },
      { type: 'calc', label: 'Đặt tính rồi tính: 89 − 34 = ?', answer: '55' },
      { type: 'calc', label: 'Đặt tính rồi tính: 90 − 36 = ?', answer: '54' },
      {
        type: 'word_problem',
        label: 'Tháng 9 bạn Nhi giành được 56 cái sticker thi đua. Tháng 10 bạn giành được ít hơn tháng 9 là 8 cái sticker. Hỏi tháng 10 bạn Nhi giành được bao nhiêu cái sticker?',
        answer: '48',
        unit: 'sticker',
        solution: 'Tháng 10 bạn Nhi giành được: 56 − 8 = 48 (sticker).'
      }
    ]
  },
  {
    id: 'm-hk1-51',
    title: 'Đề 51: Toán Cuối HK1 (KNTT Đề 33)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Các số 89, 98, 57, 16 được viết theo thứ tự từ bé đến lớn là:',
        options: ['89, 98, 57, 16', '98, 89, 57, 16', '16, 57, 89, 98', '16, 57, 98, 89'],
        answerIndex: 2,
        explanation: '16 < 57 < 89 < 98.'
      },
      {
        prompt: 'Mai muốn lấy ra đúng 14 kg đậu từ 3 túi đậu. Ba túi nào sau đây có tổng đúng bằng 14 kg?',
        options: ['2 kg, 6 kg, 3 kg', '7 kg, 4 kg, 3 kg', '6 kg, 4 kg, 3 kg', '4 kg, 2 kg, 3 kg'],
        answerIndex: 1,
        explanation: '7 + 4 + 3 = 14 (kg).'
      },
      {
        prompt: 'Một đàn gà có 52 con gà, trong đó có 38 con gà mái, còn lại là gà trống. Số gà trống là:',
        options: ['90', '14', '24', '34'],
        answerIndex: 1,
        explanation: '52 − 38 = 14 (con gà trống).'
      },
      {
        prompt: 'Số nào điền vào ô trống để được 15 + [ ] = 31?',
        options: ['14', '15', '16', '17'],
        answerIndex: 2,
        explanation: '31 − 15 = 16.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 56 + 7 = ?', answer: '63' },
      { type: 'calc', label: 'Đặt tính rồi tính: 19 + 35 = ?', answer: '54' },
      { type: 'calc', label: 'Đặt tính rồi tính: 61 − 24 = ?', answer: '37' },
      { type: 'calc', label: 'Đặt tính rồi tính: 78 − 29 = ?', answer: '49' },
      {
        type: 'word_problem',
        label: 'Trong một phép tính trừ có số bị trừ bằng số trừ và đều bằng 16 thì hiệu bằng mấy?',
        answer: '0',
        unit: '',
        solution: '16 − 16 = 0.'
      }
    ]
  },
  {
    id: 'm-hk1-52',
    title: 'Đề 52: Toán Cuối HK1 (KNTT Đề 34)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số đứng liền sau số 84 là:',
        options: ['88', '85', '86', '83'],
        answerIndex: 1,
        explanation: '84 + 1 = 85.'
      },
      {
        prompt: '39 + 7 = ?',
        options: ['47', '46', '45', '48'],
        answerIndex: 1,
        explanation: '39 + 7 = 46.'
      },
      {
        prompt: 'Tính hiệu, biết số bị trừ là 41 và số trừ là 5:',
        options: ['34', '33', '35', '36'],
        answerIndex: 3,
        explanation: '41 − 5 = 36.'
      },
      {
        prompt: 'Các số 28, 36, 19, 54, 37 được viết theo thứ tự từ lớn đến bé là:',
        options: [
          '36, 54, 19, 37, 28',
          '54, 37, 36, 19, 28',
          '54, 36, 28, 19, 37',
          '54, 37, 36, 28, 19'
        ],
        answerIndex: 3,
        explanation: '54 > 37 > 36 > 28 > 19.'
      },
      {
        prompt: 'An có 22 quyển truyện tranh. Bình có ít hơn An 7 quyển. Bình có số quyển truyện tranh là:',
        options: ['16', '17', '15', '14'],
        answerIndex: 2,
        explanation: '22 − 7 = 15 (quyển).'
      },
      {
        prompt: 'Số thích hợp điền vào chỗ chấm: 53 cm − 4 dm = … cm là:',
        options: ['49', '50', '13', '19'],
        answerIndex: 2,
        explanation: 'Đổi 4 dm = 40 cm. Ta có 53 − 40 = 13 (cm).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 36 + 43 = ?', answer: '79' },
      { type: 'calc', label: 'Đặt tính rồi tính: 88 − 65 = ?', answer: '23' },
      { type: 'calc', label: 'Đặt tính rồi tính: 27 + 15 = ?', answer: '42' },
      { type: 'calc', label: 'Đặt tính rồi tính: 80 − 46 = ?', answer: '34' },
      {
        type: 'word_problem',
        label: 'Con bò cân nặng 80 kg. Con heo nhẹ hơn con bò 21 kg. Hỏi con heo cân nặng bao nhiêu ki-lô-gam?',
        answer: '59',
        unit: 'kg',
        solution: 'Con heo cân nặng: 80 − 21 = 59 (kg).'
      },
      {
        type: 'word_problem',
        label: 'Tìm một số biết rằng lấy số đó cộng với 32 thì được 58.',
        answer: '26',
        unit: '',
        solution: 'Số đó là: 58 − 32 = 26.'
      }
    ]
  },
  {
    id: 'm-hk1-53',
    title: 'Đề 53: Toán Cuối HK1 (KNTT Đề 35)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Kết quả của phép tính 76 − 38 là:',
        options: ['38', '76', '67', '48'],
        answerIndex: 0,
        explanation: '76 − 38 = 38.'
      },
      {
        prompt: 'Số liền sau của số 45 là:',
        options: ['35', '46', '47', '48'],
        answerIndex: 1,
        explanation: '45 + 1 = 46.'
      },
      {
        prompt: 'Một tuần lễ có mấy ngày?',
        options: ['5 ngày', '6 ngày', '7 ngày', '8 ngày'],
        answerIndex: 2,
        explanation: 'Một tuần có 7 ngày (từ Thứ hai đến Chủ nhật).'
      },
      {
        prompt: 'Trong một ngày, cửa hàng bán được 56 kg đường, buổi sáng bán được 27 kg. Buổi chiều bán được:',
        options: ['83 kg', '29 kg', '39 kg', '38 kg'],
        answerIndex: 1,
        explanation: '56 − 27 = 29 (kg).'
      }
    ],
    writtenTasks: [
      {
        type: 'word_problem',
        label: 'Trong can có 28 lít nước mắm. Mẹ đã rót 9 lít nước mắm vào các chai. Hỏi trong can còn lại bao nhiêu lít nước mắm?',
        answer: '19',
        unit: 'lít',
        solution: 'Trong can còn lại: 28 − 9 = 19 (lít).'
      },
      {
        type: 'word_problem',
        label: 'Đường gấp khúc ABC có độ dài AB là số lớn nhất có 1 chữ số (cm), BC là số tròn chục lớn nhất có 2 chữ số (cm). Tính độ dài đường gấp khúc ABC.',
        answer: '99',
        unit: 'cm',
        solution: 'AB = 9 cm; BC = 90 cm. Độ dài ABC là: 9 + 90 = 99 (cm).'
      },
      {
        type: 'word_problem',
        label: 'Tìm số có một chữ số sao cho khi thêm 1 chục vào số đó ta được một số lớn hơn 18.',
        answer: '9',
        unit: '',
        solution: 'Thêm 1 chục (10) được số lớn hơn 18 (tức là ≥ 19). Số có 1 chữ số duy nhất thỏa mãn là 9 (9 + 10 = 19 > 18).'
      }
    ]
  },
  {
    id: 'm-hk1-54',
    title: 'Đề 54: Toán Cuối HK1 (KNTT Đề 36)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Tính tổng, biết các số hạng là 17 và 48:',
        options: ['56', '65', '45', '48'],
        answerIndex: 1,
        explanation: '17 + 48 = 65.'
      },
      {
        prompt: 'Mẹ hái được 55 quả cam, mẹ biếu bà 20 quả. Hỏi mẹ còn lại bao nhiêu quả cam?',
        options: ['30 quả', '35 quả', '25 quả', '75 quả'],
        answerIndex: 1,
        explanation: '55 − 20 = 35 (quả cam).'
      },
      {
        prompt: 'An bắt đầu học lúc 7 giờ sáng và ra về lúc 11 giờ trưa. Thời gian An học ở trường là:',
        options: ['3 giờ', '5 giờ', '4 giờ', '7 giờ'],
        answerIndex: 2,
        explanation: '11 − 7 = 4 (giờ).'
      },
      {
        prompt: 'Hôm nay là Lễ Giáng Sinh (25 tháng 12). 3 ngày sau mẹ Lan đi lấy thuốc vào ngày:',
        options: ['26 tháng 12', '27 tháng 12', '28 tháng 12', '25 tháng 12'],
        answerIndex: 2,
        explanation: '25 + 3 = 28 → ngày 28 tháng 12.'
      },
      {
        prompt: 'Trong các phép trừ sau, phép trừ nào có hiệu bé nhất?',
        options: ['11 − 6', '15 − 9', '18 − 9', '14 − 7'],
        answerIndex: 0,
        explanation: '11 − 6 = 5; 15 − 9 = 6; 18 − 9 = 9; 14 − 7 = 7 → bé nhất là 5.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính nhẩm: 16 − 6 − 3 = ?', answer: '7' },
      { type: 'calc', label: 'Tính nhẩm: 17 − 3 − 6 = ?', answer: '8' },
      { type: 'calc', label: 'Tính nhẩm: 13 − 4 − 3 = ?', answer: '6' },
      { type: 'calc', label: 'Tính nhẩm: 70 − 20 + 5 = ?', answer: '55' },
      {
        type: 'word_problem',
        label: 'Lớp A trồng được 38 cây, lớp B trồng được 29 cây. Hỏi lớp A trồng nhiều hơn lớp B bao nhiêu cây?',
        answer: '9',
        unit: 'cây',
        solution: 'Lớp A trồng nhiều hơn lớp B: 38 − 29 = 9 (cây).'
      }
    ]
  },
  {
    id: 'm-hk1-55',
    title: 'Đề 55: Toán Cuối HK1 (KNTT Đề 37)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Kết quả của phép cộng 47 với số liền sau số 22 là:',
        options: ['50', '60', '70', '80'],
        answerIndex: 2,
        explanation: 'Số liền sau của 22 là 23. Ta có 47 + 23 = 70.'
      },
      {
        prompt: 'Số lớn nhất có hai chữ số mà tổng hai chữ số bằng 5 là:',
        options: ['50', '32', '23', '55'],
        answerIndex: 0,
        explanation: 'Chữ số hàng chục lớn nhất là 5, hàng đơn vị là 0 (5 + 0 = 5) → 50.'
      },
      {
        prompt: 'Một khu vườn có 100 cây đào, sau khi bán đi một số cây thì còn lại 37 cây. Hỏi đã bán bao nhiêu cây đào?',
        options: ['60 cây', '62 cây', '63 cây', '45 cây'],
        answerIndex: 2,
        explanation: '100 − 37 = 63 (cây đào).'
      },
      {
        prompt: 'Các số 28, 37, 46, 52 được viết theo thứ tự từ bé đến lớn là:',
        options: ['46, 37, 52, 28', '28, 37, 46, 52', '52, 46, 37, 28', '52, 37, 46, 28'],
        answerIndex: 1,
        explanation: '28 < 37 < 46 < 52.'
      },
      {
        prompt: 'Hương bắt đầu tập thể dục lúc 6 giờ và kết thúc lúc 6 giờ 15 phút. Hương đã tập trong:',
        diagram: { kind: 'clock', hour: 6, minute: 15, period: 'Buổi sáng' },
        options: ['4 giờ', '15 phút', '4 giờ 15 phút', '20 phút'],
        answerIndex: 1,
        explanation: 'Từ 6 giờ đến 6 giờ 15 phút là 15 phút.'
      }
    ],
    writtenTasks: [
      {
        type: 'word_problem',
        label: 'Mẹ Nam cần hái 95 quả xoài để biếu họ hàng, mẹ đã hái được 36 quả. Hỏi mẹ còn phải hái bao nhiêu quả xoài?',
        answer: '59',
        unit: 'quả xoài',
        solution: 'Mẹ còn phải hái: 95 − 36 = 59 (quả xoài).'
      },
      {
        type: 'word_problem',
        label: 'Đường gấp khúc ABCD gồm AB = 3 cm, BC = 4 cm, CD = 5 cm. Tính độ dài đường gấp khúc ABCD.',
        diagram: { kind: 'polyline', points: ['A', 'B', 'C', 'D'], labels: ['3 cm', '4 cm', '5 cm'] },
        answer: '12',
        unit: 'cm',
        solution: 'Độ dài đường gấp khúc ABCD là: 3 + 4 + 5 = 12 (cm).'
      }
    ]
  }
];
