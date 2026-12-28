// Bộ 18 Đề Ôn Thi Cuối Học Kì 1 – Toán Lớp 2 – KNTT (Phần 1: KNTT Đề 1 → Đề 18)
// ID: m-hk1-20 → m-hk1-37
// Đã rà soát kỹ từng số liệu, sơ đồ và đáp án số học từ "37_ĐỀ_ÔN_TOÁN_2_HK1.pdf"

export const mathKnttExamsPart1 = [
  {
    id: 'm-hk1-20',
    title: 'Đề 20: Toán Cuối HK1 (KNTT Đề 1)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số bé nhất trên tia số là số nào?',
        options: ['0', '1', '2', '3'],
        answerIndex: 0,
        explanation: 'Trên tia số tự nhiên, số bắt đầu (bên trái nhất, bé nhất) là số 0.'
      },
      {
        prompt: 'Trong một hình tam giác khi kẻ một đoạn thẳng song song với đáy cắt hai cạnh bên, phần phía dưới tạo thành mấy hình tứ giác?',
        options: ['1', '2', '3', '4'],
        answerIndex: 0,
        explanation: 'Phần phía trên là 1 hình tam giác nhỏ, phần phía dưới tạo thành đúng 1 hình tứ giác (hình thang).'
      },
      {
        prompt: 'Giá trị của chữ số 4 trong số 43 là:',
        options: ['40', '43', '30', '14'],
        answerIndex: 0,
        explanation: 'Chữ số 4 nằm ở hàng chục nên có giá trị là 4 chục = 40.'
      },
      {
        prompt: 'Độ dài một gang tay của mẹ khoảng:',
        options: ['20 dm', '2 cm', '200 cm', '20 cm'],
        answerIndex: 3,
        explanation: 'Một gang tay của người lớn dài khoảng 20 cm (tức 2 dm).'
      },
      {
        prompt: 'Các số 19; 22; 15; 17 được xếp theo thứ tự từ lớn đến bé là:',
        options: ['19; 17; 22; 15', '22; 15; 17; 19', '22; 19; 17; 15', '15; 17; 19; 22'],
        answerIndex: 2,
        explanation: 'So sánh các số: 22 > 19 > 17 > 15.'
      },
      {
        prompt: 'Cho phép tính: 85 − 22 = 63. Câu nào dưới đây đúng?',
        options: ['85 là số trừ', '22 là số bị trừ', '63 là số trừ', '85 − 22 là hiệu'],
        answerIndex: 3,
        explanation: 'Trong phép trừ 85 − 22 = 63: 85 là số bị trừ, 22 là số trừ, 63 và (85 − 22) đều gọi là hiệu.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính nhẩm: 50 + 20 = ?', answer: '70' },
      { type: 'calc', label: 'Đặt tính rồi tính: 12 + 36 = ?', answer: '48' },
      { type: 'calc', label: 'Đặt tính rồi tính: 47 − 12 = ?', answer: '35' },
      { type: 'calc', label: 'Đặt tính rồi tính: 58 − 25 = ?', answer: '33' },
      {
        type: 'word_problem',
        label: 'Bố Nam cân nặng 63 kg, còn Nam cân nặng 25 kg. Hỏi cả hai bố con cân nặng bao nhiêu ki-lô-gam?',
        answer: '88',
        unit: 'kg',
        solution: 'Cả hai bố con cân nặng: 63 + 25 = 88 (kg).'
      },
      {
        type: 'word_problem',
        label: 'Tính tổng của số nhỏ nhất có hai chữ số và 9.',
        answer: '19',
        unit: '',
        solution: 'Số nhỏ nhất có hai chữ số là 10. Tổng là: 10 + 9 = 19.'
      }
    ]
  },
  {
    id: 'm-hk1-21',
    title: 'Đề 21: Toán Cuối HK1 (KNTT Đề 2)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Để ghi tên cho đường gấp khúc có 3 đoạn thẳng (MNPQ) cần ghi mấy chữ cái?',
        options: ['2 chữ cái', '3 chữ cái', '4 chữ cái', '5 chữ cái'],
        answerIndex: 2,
        explanation: 'Đường gấp khúc gồm 3 đoạn thẳng có 4 điểm nối nhau (M, N, P, Q) nên cần 4 chữ cái.'
      },
      {
        prompt: 'Kết quả của phép tính: 18 − 17 + 14 là:',
        options: ['10', '15', '17', '18'],
        answerIndex: 1,
        explanation: 'Tính từ trái sang phải: 18 − 17 = 1; 1 + 14 = 15.'
      },
      {
        prompt: 'Một số cộng với số tròn chục bé nhất có hai chữ số thì tổng là 68. Số đó là:',
        options: ['10', '48', '58', '78'],
        answerIndex: 2,
        explanation: 'Số tròn chục bé nhất có hai chữ số là 10. Số đó là: 68 − 10 = 58.'
      },
      {
        prompt: 'Năm nay bác Hồng 48 tuổi, cô Hoa kém bác Hồng 14 tuổi. Hỏi năm nay cô Hoa bao nhiêu tuổi?',
        options: ['52 tuổi', '34 tuổi', '24 tuổi', '62 tuổi'],
        answerIndex: 1,
        explanation: 'Tuổi cô Hoa là: 48 − 14 = 34 (tuổi).'
      },
      {
        prompt: 'Số thích hợp điền vào chỗ trống: 12 + … < 28 − 15 là:',
        options: ['0', '1', '2', '3'],
        answerIndex: 0,
        explanation: '28 − 15 = 13. Ta cần 12 + … < 13, nên chỉ có số 0 thỏa mãn (12 + 0 = 12 < 13).'
      },
      {
        prompt: 'Số lớn là 75, số bé là 29. Hiệu của hai số là:',
        options: ['46', '64', '27', '30'],
        answerIndex: 0,
        explanation: 'Hiệu hai số là: 75 − 29 = 46.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính: 61 − 25 + 19 = ?', answer: '55' },
      { type: 'calc', label: 'Tính: 48 + 34 − 37 = ?', answer: '45' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 15 cm + 21 cm … 49 cm − 18 cm', answer: '>' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 35 kg … 20 kg + 15 kg', answer: '=' },
      {
        type: 'word_problem',
        label: 'Nhà Nam nuôi một đàn thỏ có 17 con, bố bán cho bác Bình 4 con thỏ. Hỏi nhà Nam còn lại mấy con thỏ?',
        answer: '13',
        unit: 'con thỏ',
        solution: 'Số thỏ còn lại: 17 − 4 = 13 (con thỏ).'
      },
      {
        type: 'word_problem',
        label: 'Tính độ dài của đường gấp khúc MNPQ biết MN = 4 cm, NP = 2 cm, PQ = 3 cm.',
        diagram: { kind: 'polyline', points: ['M', 'N', 'P', 'Q'], labels: ['4 cm', '2 cm', '3 cm'] },
        answer: '9',
        unit: 'cm',
        solution: 'Độ dài đường gấp khúc MNPQ là: 4 + 2 + 3 = 9 (cm).'
      }
    ]
  },
  {
    id: 'm-hk1-22',
    title: 'Đề 22: Toán Cuối HK1 (KNTT Đề 3)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Hiệu là số lớn nhất có một chữ số, số trừ là 24. Số bị trừ là:',
        options: ['15', '33', '38', '18'],
        answerIndex: 1,
        explanation: 'Số lớn nhất có một chữ số là 9. Số bị trừ = Hiệu + Số trừ = 9 + 24 = 33.'
      },
      {
        prompt: '5 giờ chiều hay còn gọi là mấy giờ?',
        diagram: { kind: 'clock', hour: 5, minute: 0, period: 'Buổi chiều' },
        options: ['17 giờ', '18 giờ', '16 giờ', '5 giờ'],
        answerIndex: 0,
        explanation: '5 + 12 = 17 giờ.'
      },
      {
        prompt: '… − 26 = 13. Số thích hợp điền vào chỗ trống là:',
        options: ['13', '26', '29', '39'],
        answerIndex: 3,
        explanation: 'Số bị trừ = 13 + 26 = 39.'
      },
      {
        prompt: 'Số gồm "8 chục, 9 đơn vị" được viết là:',
        options: ['98', '80', '88', '89'],
        answerIndex: 3,
        explanation: '8 chục = 80, thêm 9 đơn vị = 89.'
      },
      {
        prompt: 'Phép tính nào dưới đây có kết quả lớn hơn 19?',
        options: ['17 − 15', '18 + 4', '60 − 50', '17 − 9'],
        answerIndex: 1,
        explanation: '18 + 4 = 22 > 19 (các phép còn lại: 2; 10; 8 đều bé hơn 19).'
      },
      {
        prompt: 'Thứ ba tuần này là ngày 16 tháng 11 thì thứ ba tuần sau là ngày:',
        options: ['27', '19', '23', '33'],
        answerIndex: 2,
        explanation: '1 tuần có 7 ngày: 16 + 7 = 23 (ngày 23 tháng 11).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 65 + 26 = ?', answer: '91' },
      { type: 'calc', label: 'Đặt tính rồi tính: 46 + 54 = ?', answer: '100' },
      { type: 'calc', label: 'Đặt tính rồi tính: 93 − 37 = ?', answer: '56' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 28 = ?', answer: '72' },
      {
        type: 'word_problem',
        label: 'Nhà bác An nuôi tất cả 32 con gà và 45 con vịt. Hỏi cả gà và vịt nhà bác An nuôi bao nhiêu con?',
        answer: '77',
        unit: 'con',
        solution: 'Tổng số gà và vịt: 32 + 45 = 77 (con).'
      },
      {
        type: 'word_problem',
        label: 'Một cửa hàng ngày thứ nhất bán được 24 quyển vở, ngày thứ hai bán nhiều hơn ngày thứ nhất 15 quyển vở. Hỏi ngày thứ hai bán được bao nhiêu quyển vở?',
        answer: '39',
        unit: 'quyển vở',
        solution: 'Ngày thứ hai bán được: 24 + 15 = 39 (quyển vở).'
      }
    ]
  },
  {
    id: 'm-hk1-23',
    title: 'Đề 23: Toán Cuối HK1 (KNTT Đề 4)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số lớn nhất trong các số 81, 59, 24, 77 là:',
        options: ['77', '24', '59', '81'],
        answerIndex: 3,
        explanation: 'So sánh hàng chục: 8 > 7 > 5 > 2 nên 81 là số lớn nhất.'
      },
      {
        prompt: 'Kết quả của 30 + 40 + 10 là:',
        options: ['30', '40', '70', '80'],
        answerIndex: 3,
        explanation: '30 + 40 = 70; 70 + 10 = 80.'
      },
      {
        prompt: 'Điền dấu thích hợp vào chỗ trống: 38 − 35 … 29 − 25',
        options: ['>', '<', '=', '+'],
        answerIndex: 1,
        explanation: '38 − 35 = 3; 29 − 25 = 4. Vì 3 < 4 nên điền dấu <.'
      },
      {
        prompt: 'Có mấy số tự nhiên lớn hơn 15 và bé hơn 20?',
        options: ['5 số', '4 số', '3 số', '1 số'],
        answerIndex: 1,
        explanation: 'Đó là các số: 16, 17, 18, 19 — có tất cả 4 số.'
      },
      {
        prompt: '34 − … = 4. Số cần điền ở chỗ trống là:',
        options: ['26', '15', '30', '34'],
        answerIndex: 2,
        explanation: 'Số trừ = 34 − 4 = 30.'
      },
      {
        prompt: 'Đồng hồ bên chỉ mấy giờ?',
        diagram: { kind: 'clock', hour: 3, minute: 15, period: 'Xem đồng hồ' },
        options: ['3 giờ 30 phút', '5 giờ 15 phút', '6 giờ 15 phút', '3 giờ 15 phút'],
        answerIndex: 3,
        explanation: 'Kim ngắn chỉ qua số 3, kim dài chỉ số 3 (15 phút) nên là 3 giờ 15 phút.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 71 + 25 = ?', answer: '96' },
      { type: 'calc', label: 'Đặt tính rồi tính: 42 + 34 = ?', answer: '76' },
      { type: 'calc', label: 'Đặt tính rồi tính: 74 − 52 = ?', answer: '22' },
      { type: 'calc', label: 'Đặt tính rồi tính: 67 − 14 = ?', answer: '53' },
      {
        type: 'word_problem',
        label: 'Lớp 2A có 18 học sinh nữ và 17 học sinh nam. Hỏi lớp 2A có tất cả bao nhiêu bạn?',
        answer: '35',
        unit: 'bạn',
        solution: 'Lớp 2A có tất cả: 18 + 17 = 35 (bạn).'
      }
    ]
  },
  {
    id: 'm-hk1-24',
    title: 'Đề 24: Toán Cuối HK1 (KNTT Đề 5)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số liền trước số lớn nhất có 2 chữ số là:',
        options: ['99', '98', '100', '97'],
        answerIndex: 1,
        explanation: 'Số lớn nhất có 2 chữ số là 99. Số liền trước của 99 là 98.'
      },
      {
        prompt: 'Kết quả của phép tính: 65 + 13 − 27 là:',
        options: ['50', '51', '49', '48'],
        answerIndex: 1,
        explanation: '65 + 13 = 78; 78 − 27 = 51.'
      },
      {
        prompt: 'Tổng của 15 và số liền trước nó là:',
        options: ['26', '27', '28', '29'],
        answerIndex: 3,
        explanation: 'Số liền trước của 15 là 14. Tổng là: 15 + 14 = 29.'
      },
      {
        prompt: 'Phép tính có kết quả bằng 32 là:',
        options: ['46 + 53', '67 − 35', '9 + 53', '80 − 60'],
        answerIndex: 1,
        explanation: '67 − 35 = 32.'
      },
      {
        prompt: 'Trong các khẳng định sau, khẳng định nào ĐÚNG?',
        options: ['Tháng 2 có 30 ngày', '43 + 16 > 60', 'Tháng 2 có 28 hoặc 29 ngày', '43 + 16 = 60'],
        answerIndex: 2,
        explanation: 'Tháng 2 có 28 ngày (hoặc 29 ngày vào năm nhuận). 43 + 16 = 59 < 60.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính: 84 kg − 49 kg + 17 kg = ? (chỉ ghi số)', answer: '52' },
      { type: 'calc', label: 'Tính: 17 l + 25 l − 8 l = ? (chỉ ghi số)', answer: '34' },
      { type: 'calc', label: 'Đặt tính rồi tính: 38 + 20 = ?', answer: '58' },
      { type: 'calc', label: 'Đặt tính rồi tính: 78 − 62 = ?', answer: '16' },
      {
        type: 'word_problem',
        label: 'Nhà bạn Hùng nuôi 46 con gà. Mẹ vừa mua thêm 23 con gà nữa. Hỏi nhà Hùng có tất cả bao nhiêu con gà?',
        answer: '69',
        unit: 'con gà',
        solution: 'Nhà Hùng có tất cả: 46 + 23 = 69 (con gà).'
      }
    ]
  },
  {
    id: 'm-hk1-25',
    title: 'Đề 25: Toán Cuối HK1 (KNTT Đề 6)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Cho dãy số: 2; 7; 12; 17; 22; … Hai số tiếp theo trong dãy là:',
        options: ['27; 32', '18; 20', '17; 20', '17; 21'],
        answerIndex: 0,
        explanation: 'Quy luật cộng thêm 5 mỗi số: 22 + 5 = 27; 27 + 5 = 32.'
      },
      {
        prompt: 'Người ta dùng đơn vị đo nào chỉ mức độ nặng hay nhẹ của các vật?',
        options: ['Lít', 'Nhiệt độ', 'Ki-lô-gam', 'Đề-xi-mét'],
        answerIndex: 2,
        explanation: 'Đơn vị đo khối lượng (nặng hay nhẹ) đã học ở lớp 2 là ki-lô-gam (kg).'
      },
      {
        prompt: '1 ngày có bao nhiêu giờ?',
        options: ['21 giờ', '22 giờ', '23 giờ', '24 giờ'],
        answerIndex: 3,
        explanation: 'Một ngày đêm có đúng 24 giờ.'
      },
      {
        prompt: 'Trong phép cộng có tổng bằng 19, số hạng thứ nhất bằng 9. Số hạng thứ hai là:',
        options: ['7', '8', '9', '10'],
        answerIndex: 3,
        explanation: 'Số hạng thứ hai = 19 − 9 = 10.'
      },
      {
        prompt: 'Trên xe buýt có 9 hành khách. Đến trạm dừng có thêm 7 người lên và 2 người xuống. Lúc này trên xe có:',
        options: ['15 hành khách', '14 hành khách', '16 hành khách', '18 hành khách'],
        answerIndex: 1,
        explanation: 'Số hành khách trên xe là: 9 + 7 − 2 = 14 (hành khách).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 42 + 37 = ?', answer: '79' },
      { type: 'calc', label: 'Đặt tính rồi tính: 55 − 24 = ?', answer: '31' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 29 + 7 … 27 + 9', answer: '=' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 36 + 4 … 47 − 6', answer: '<' },
      {
        type: 'word_problem',
        label: 'Một sợi dây dài 87 cm, đã cắt đi 18 cm. Hỏi sợi dây còn lại dài bao nhiêu xăng-ti-mét?',
        diagram: { kind: 'rope-cut', total: '87 cm', cut: '18 cm', remain: '? cm' },
        answer: '69',
        unit: 'cm',
        solution: 'Sợi dây còn lại dài: 87 − 18 = 69 (cm).'
      },
      {
        type: 'word_problem',
        label: 'Trong vườn nhà Thắng có 56 cây ổi và 33 cây na. Hỏi vườn nhà Thắng có tất cả bao nhiêu cây?',
        answer: '89',
        unit: 'cây',
        solution: 'Vườn nhà Thắng có tất cả: 56 + 33 = 89 (cây).'
      }
    ]
  },
  {
    id: 'm-hk1-26',
    title: 'Đề 26: Toán Cuối HK1 (KNTT Đề 7)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Hiệu của 43 − 12 là:',
        options: ['43', '31', '29', '12'],
        answerIndex: 1,
        explanation: '43 − 12 = 31.'
      },
      {
        prompt: 'Thứ ba tuần này là ngày 18 tháng 8. Thứ ba tuần sau là ngày:',
        options: ['25 tháng 8', '26 tháng 8', '11 tháng 8', '10 tháng 8'],
        answerIndex: 0,
        explanation: '18 + 7 = 25 → ngày 25 tháng 8.'
      },
      {
        prompt: 'Số liền trước số lớn nhất có hai chữ số là:',
        options: ['96', '97', '98', '99'],
        answerIndex: 2,
        explanation: 'Số lớn nhất có hai chữ số là 99; số liền trước của 99 là 98.'
      },
      {
        prompt: 'Trên một đường thẳng có 4 điểm liên tiếp nhau (A, B, C, D) thì tạo ra tất cả bao nhiêu đoạn thẳng?',
        diagram: { kind: 'segments', points: ['A', 'B', 'C', 'D'] },
        options: ['5', '4', '6', '8'],
        answerIndex: 2,
        explanation: 'Có 3 đoạn đơn (AB, BC, CD) + 2 đoạn ghép đôi (AC, BD) + 1 đoạn dài (AD) = 6 đoạn thẳng.'
      },
      {
        prompt: 'Số thích hợp điền vào chỗ chấm: 53 cm − 4 dm = … cm là:',
        options: ['49', '50', '13', '19'],
        answerIndex: 2,
        explanation: 'Đổi 4 dm = 40 cm. Ta có 53 cm − 40 cm = 13 cm.'
      }
    ],
    writtenTasks: [
      { type: 'compare', label: 'Điền dấu (<, >, =): 7 + 4 … 12', answer: '<' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 6 + 8 … 14', answer: '=' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 9 + 7 … 15', answer: '>' },
      {
        type: 'word_problem',
        label: 'Tính độ dài cây cầu (đường gấp khúc) ABCD, biết AB = CD = 6 cm và BC = 24 cm.',
        diagram: { kind: 'polyline', points: ['A', 'B', 'C', 'D'], labels: ['6 cm', '24 cm', '6 cm'] },
        answer: '36',
        unit: 'cm',
        solution: 'Độ dài cây cầu ABCD là: 6 + 24 + 6 = 36 (cm).'
      },
      {
        type: 'word_problem',
        label: 'Trong một bến xe có 47 xe ô tô, sau đó 18 chiếc ô tô rời bến. Hỏi bến xe còn lại bao nhiêu ô tô?',
        answer: '29',
        unit: 'ô tô',
        solution: 'Số ô tô còn lại: 47 − 18 = 29 (ô tô).'
      }
    ]
  },
  {
    id: 'm-hk1-27',
    title: 'Đề 27: Toán Cuối HK1 (KNTT Đề 8)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số liền sau của số nhỏ nhất có hai chữ số là:',
        options: ['9', '10', '11', '12'],
        answerIndex: 2,
        explanation: 'Số nhỏ nhất có hai chữ số là 10. Số liền sau của 10 là 11.'
      },
      {
        prompt: 'Kết quả của 48 + 14 − 32 là:',
        options: ['30', '31', '32', '33'],
        answerIndex: 0,
        explanation: '48 + 14 = 62; 62 − 32 = 30.'
      },
      {
        prompt: 'Phép tính nào dưới đây có kết quả KHÔNG bằng 100?',
        options: ['25 + 75', '46 + 53', '22 + 78', '46 + 54'],
        answerIndex: 1,
        explanation: '46 + 53 = 99 (không bằng 100). Ba phép còn lại đều bằng 100.'
      },
      {
        prompt: 'Chuông reo vào học lúc 7 giờ. Bạn An đến trường lúc 8 giờ. Vậy An đi học muộn bao nhiêu phút?',
        options: ['10 phút', '30 phút', '40 phút', '60 phút'],
        answerIndex: 3,
        explanation: 'Từ 7 giờ đến 8 giờ là 1 giờ = 60 phút.'
      },
      {
        prompt: 'Xe ben dài 8 cm. Xe cứu hỏa dài hơn xe ben 6 cm. Vậy xe cứu hỏa dài:',
        options: ['14 cm', '17 cm', '12 cm', '15 cm'],
        answerIndex: 0,
        explanation: '8 + 6 = 14 (cm).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 37 + 29 = ?', answer: '66' },
      { type: 'calc', label: 'Đặt tính rồi tính: 68 + 18 = ?', answer: '86' },
      { type: 'calc', label: 'Đặt tính rồi tính: 67 − 38 = ?', answer: '29' },
      { type: 'calc', label: 'Đặt tính rồi tính: 71 − 39 = ?', answer: '32' },
      {
        type: 'word_problem',
        label: 'Cửa hàng buổi sáng bán được 45 hộp kẹo, buổi chiều bán được 28 hộp kẹo. Hỏi cả hai buổi cửa hàng bán được bao nhiêu hộp kẹo?',
        answer: '73',
        unit: 'hộp kẹo',
        solution: 'Cả hai buổi bán được: 45 + 28 = 73 (hộp kẹo).'
      }
    ]
  },
  {
    id: 'm-hk1-28',
    title: 'Đề 28: Toán Cuối HK1 (KNTT Đề 9)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Trong phép trừ 67 − 25 = 42, số 42 được gọi là:',
        options: ['Số hạng', 'Hiệu', 'Số bị trừ', 'Tổng'],
        answerIndex: 1,
        explanation: 'Kết quả của phép trừ được gọi là Hiệu.'
      },
      {
        prompt: 'Quả bóng đá có dạng hình khối nào?',
        options: ['Khối trụ', 'Khối lập phương', 'Khối cầu', 'Khối hộp chữ nhật'],
        answerIndex: 2,
        explanation: 'Quả bóng tròn đều có dạng khối cầu.'
      },
      {
        prompt: 'Cho dãy số: 7; 11; 15; 19; … Số tiếp theo cần điền là:',
        options: ['22', '23', '33', '34'],
        answerIndex: 1,
        explanation: 'Quy luật cộng thêm 4: 19 + 4 = 23.'
      },
      {
        prompt: 'Mẹ có 15 hộp mứt, mẹ mua thêm 14 hộp. Vậy mẹ có tất cả số hộp mứt là:',
        options: ['21', '25', '24', '29'],
        answerIndex: 3,
        explanation: '15 + 14 = 29 (hộp mứt).'
      },
      {
        prompt: 'Nếu thứ sáu tuần này là ngày 26 thì thứ năm tuần trước là ngày:',
        options: ['17', '18', '19', '20'],
        answerIndex: 1,
        explanation: 'Thứ sáu tuần trước là 26 − 7 = 19. Vậy thứ năm tuần trước là 19 − 1 = 18.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 55 + 39 = ?', answer: '94' },
      { type: 'calc', label: 'Đặt tính rồi tính: 67 − 18 = ?', answer: '49' },
      { type: 'calc', label: 'Đặt tính rồi tính: 98 − 49 = ?', answer: '49' },
      { type: 'calc', label: 'Đặt tính rồi tính: 29 + 38 = ?', answer: '67' },
      {
        type: 'word_problem',
        label: 'Mảnh vải màu xanh dài 89 dm. Hỏi sau khi cắt đi 39 dm thì mảnh vải màu xanh còn lại dài bao nhiêu đề-xi-mét?',
        diagram: { kind: 'rope-cut', total: '89 dm', cut: '39 dm', remain: '? dm' },
        answer: '50',
        unit: 'dm',
        solution: 'Mảnh vải còn lại dài: 89 − 39 = 50 (dm).'
      },
      {
        type: 'word_problem',
        label: 'Tìm tổng của số liền sau và số liền trước số 18.',
        answer: '36',
        unit: '',
        solution: 'Số liền sau 18 là 19; số liền trước 18 là 17. Tổng là: 19 + 17 = 36.'
      }
    ]
  },
  {
    id: 'm-hk1-29',
    title: 'Đề 29: Toán Cuối HK1 (KNTT Đề 10)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: '21 giờ còn được gọi là:',
        diagram: { kind: 'clock', hour: 9, minute: 0, period: '21 giờ' },
        options: ['9 giờ sáng', '4 giờ chiều', '3 giờ chiều', '9 giờ tối'],
        answerIndex: 3,
        explanation: '21 − 12 = 9 giờ tối.'
      },
      {
        prompt: 'Bàn học của em dài khoảng bao nhiêu đề-xi-mét?',
        options: ['11 dm', '30 dm', '2 dm', '100 dm'],
        answerIndex: 0,
        explanation: 'Bàn học sinh dài khoảng 11 dm (tức 110 cm).'
      },
      {
        prompt: 'Mẹ vắt được 67 lít sữa bò, chị vắt được 33 lít sữa bò. Cả hai người vắt được:',
        options: ['34 lít', '100 lít', '44 lít', '90 lít'],
        answerIndex: 1,
        explanation: '67 + 33 = 100 (lít).'
      },
      {
        prompt: 'Ngày 27 tháng 12 là thứ hai. Ngày 22 tháng 12 là thứ mấy?',
        options: ['Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu'],
        answerIndex: 1,
        explanation: '27 − 22 = 5 ngày. Lùi 5 ngày từ thứ hai: CN (26) → Bảy (25) → Sáu (24) → Năm (23) → Tư (22).'
      },
      {
        prompt: 'Biết: Quả dưa hấu = 7; Quả dưa hấu = Bánh mì − 3. Vậy Bánh mì bằng bao nhiêu?',
        options: ['4', '7', '10', '11'],
        answerIndex: 2,
        explanation: '7 = Bánh mì − 3 ⇒ Bánh mì = 7 + 3 = 10.'
      },
      {
        prompt: 'Kết quả của phép tính: 18 + 39 − 17 là:',
        options: ['47', '48', '49', '40'],
        answerIndex: 3,
        explanation: '18 + 39 = 57; 57 − 17 = 40.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 63 − 29 = ?', answer: '34' },
      { type: 'calc', label: 'Đặt tính rồi tính: 45 + 26 = ?', answer: '71' },
      { type: 'calc', label: 'Đặt tính rồi tính: 34 + 27 = ?', answer: '61' },
      { type: 'calc', label: 'Đặt tính rồi tính: 45 − 26 = ?', answer: '19' },
      {
        type: 'word_problem',
        label: 'Nhà bác An nuôi lợn, bán cân con thứ nhất được 46 kg, con thứ hai được 37 kg. Hỏi hai con lợn cân nặng tất cả bao nhiêu ki-lô-gam?',
        answer: '83',
        unit: 'kg',
        solution: 'Hai con lợn cân nặng: 46 + 37 = 83 (kg).'
      }
    ]
  },
  {
    id: 'm-hk1-30',
    title: 'Đề 30: Toán Cuối HK1 (KNTT Đề 11)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: '92 bằng tổng của hai số nào trong các cặp số sau đây?',
        options: ['32 và 50', '55 và 47', '37 và 55', '35 và 47'],
        answerIndex: 2,
        explanation: '37 + 55 = 92.'
      },
      {
        prompt: 'Số liền trước của số lớn nhất có hai chữ số là:',
        options: ['97', '98', '69', '70'],
        answerIndex: 1,
        explanation: 'Số lớn nhất có hai chữ số là 99, số liền trước là 98.'
      },
      {
        prompt: 'Ngày 24 tháng 12 năm 2019 là thứ Ba. Ngày đầu tiên của năm 2020 (1/1/2020) là thứ mấy?',
        options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'],
        answerIndex: 2,
        explanation: 'Tháng 12 có 31 ngày. Từ 24/12 đến 1/1 là 8 ngày. 24 + 7 = 31 (thứ Ba), nên 1/1 là thứ Tư.'
      },
      {
        prompt: 'Điền số thích hợp vào chỗ trống: 31 − … > 30',
        options: ['31', '30', '0', '1'],
        answerIndex: 2,
        explanation: '31 − 0 = 31 > 30 (các số còn lại đều cho kết quả ≤ 30).'
      },
      {
        prompt: 'Trên cân thăng bằng, đĩa trái có 1 con gà, đĩa phải có 1 quả cân 2 kg và 1 quả cân 1 kg. Con gà nặng:',
        options: ['3 kg', '2 kg', '1 kg', '4 kg'],
        answerIndex: 0,
        explanation: '2 kg + 1 kg = 3 kg.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 43 + 29 = ?', answer: '72' },
      { type: 'calc', label: 'Đặt tính rồi tính: 57 + 36 = ?', answer: '93' },
      { type: 'calc', label: 'Đặt tính rồi tính: 79 − 25 = ?', answer: '54' },
      { type: 'calc', label: 'Đặt tính rồi tính: 87 − 49 = ?', answer: '38' },
      {
        type: 'word_problem',
        label: 'Một cửa hàng buổi sáng bán được 74 kg đường, buổi chiều bán ít hơn buổi sáng 14 kg đường. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam đường?',
        answer: '60',
        unit: 'kg',
        solution: 'Buổi chiều bán được: 74 − 14 = 60 (kg).'
      },
      {
        type: 'word_problem',
        label: 'Tính độ dài đường gấp khúc ABCDE biết AB = 24 dm, BC = 12 dm, CD = 3 m (= 30 dm), DE = 14 dm (đơn vị: dm).',
        answer: '80',
        unit: 'dm',
        solution: 'Đổi 3 m = 30 dm. Độ dài đường gấp khúc ABCDE là: 24 + 12 + 30 + 14 = 80 (dm).'
      }
    ]
  },
  {
    id: 'm-hk1-31',
    title: 'Đề 31: Toán Cuối HK1 (KNTT Đề 12)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số gồm 8 chục và 6 đơn vị là:',
        options: ['68', '88', '86', '62'],
        answerIndex: 2,
        explanation: '8 chục + 6 đơn vị = 86.'
      },
      {
        prompt: 'Số liền trước của số tròn chục lớn nhất có hai chữ số là:',
        options: ['90', '89', '91', '99'],
        answerIndex: 1,
        explanation: 'Số tròn chục lớn nhất có 2 chữ số là 90. Số liền trước của 90 là 89.'
      },
      {
        prompt: 'Số lớn nhất trong dãy số 46, 75, 52, 68 là:',
        options: ['46', '75', '52', '68'],
        answerIndex: 1,
        explanation: '75 có chữ số hàng chục lớn nhất (7).'
      },
      {
        prompt: '33 dm + 57 dm = … dm',
        options: ['90', '80', '91', '89'],
        answerIndex: 0,
        explanation: '33 + 57 = 90 (dm).'
      },
      {
        prompt: 'Bác Hà mang 75 quả trứng ra chợ bán, trong đó có 18 quả trứng vịt, còn lại là trứng gà. Số trứng gà là:',
        options: ['93 quả', '57 quả', '67 quả', '66 quả'],
        answerIndex: 1,
        explanation: '75 − 18 = 57 (quả trứng gà).'
      },
      {
        prompt: '18 giờ còn được gọi là:',
        diagram: { kind: 'clock', hour: 6, minute: 0, period: '18 giờ' },
        options: ['4 giờ chiều', '6 giờ chiều', '5 giờ chiều', '7 giờ tối'],
        answerIndex: 1,
        explanation: '18 − 12 = 6 giờ chiều.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 54 + 17 = ?', answer: '71' },
      { type: 'calc', label: 'Đặt tính rồi tính: 39 + 55 = ?', answer: '94' },
      { type: 'calc', label: 'Đặt tính rồi tính: 81 − 23 = ?', answer: '58' },
      { type: 'calc', label: 'Đặt tính rồi tính: 94 − 36 = ?', answer: '58' },
      {
        type: 'word_problem',
        label: 'Bắt đầu từ số 88: trừ đi 59, cộng thêm 26, rồi trừ đi 17. Kết quả cuối cùng là số nào?',
        answer: '38',
        unit: '',
        solution: '88 − 59 = 29; 29 + 26 = 55; 55 − 17 = 38.'
      },
      {
        type: 'word_problem',
        label: 'Buổi sáng cửa hàng bán được 46 m vải. Buổi chiều bán nhiều hơn buổi sáng 17 m vải. Hỏi buổi chiều bán được bao nhiêu mét vải?',
        answer: '63',
        unit: 'm',
        solution: 'Buổi chiều bán được: 46 + 17 = 63 (m).'
      }
    ]
  },
  {
    id: 'm-hk1-32',
    title: 'Đề 32: Toán Cuối HK1 (KNTT Đề 13)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số liền trước của số 87 là:',
        options: ['88', '89', '86', '85'],
        answerIndex: 2,
        explanation: '87 − 1 = 86.'
      },
      {
        prompt: 'Các số 79, 87, 68, 59 được viết theo thứ tự từ bé đến lớn là:',
        options: ['59; 79; 68; 87', '87; 79; 68; 59', '68; 59; 79; 87', '59; 68; 79; 87'],
        answerIndex: 3,
        explanation: '59 < 68 < 79 < 87.'
      },
      {
        prompt: 'Cho dãy số: 2; 7; 12; 17; 22; … Hai số tiếp theo trong dãy là:',
        options: ['27; 32', '24; 28', '26; 30', '25; 30'],
        answerIndex: 0,
        explanation: 'Mỗi số tăng thêm 5: 22 + 5 = 27; 27 + 5 = 32.'
      },
      {
        prompt: 'Mạnh có 64 viên bi. Huy có ít hơn Mạnh 27 viên bi. Huy có số viên bi là:',
        options: ['44 viên', '47 viên', '54 viên', '37 viên'],
        answerIndex: 3,
        explanation: '64 − 27 = 37 (viên bi).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính: 57 + 23 − 16 = ?', answer: '64' },
      { type: 'calc', label: 'Tính: 82 − 14 − 35 = ?', answer: '33' },
      { type: 'calc', label: 'Đặt tính rồi tính: 39 + 46 = ?', answer: '85' },
      { type: 'calc', label: 'Đặt tính rồi tính: 92 − 57 = ?', answer: '35' },
      {
        type: 'word_problem',
        label: 'Quyển truyện có 95 trang. Mai đã đọc 68 trang. Hỏi Mai còn phải đọc bao nhiêu trang nữa thì hết quyển truyện?',
        answer: '27',
        unit: 'trang',
        solution: 'Mai còn phải đọc: 95 − 68 = 27 (trang).'
      },
      {
        type: 'word_problem',
        label: 'Hiệu hai số bằng 74. Nếu giữ nguyên số trừ và bớt số bị trừ đi 9 đơn vị thì hiệu mới bằng bao nhiêu?',
        answer: '65',
        unit: '',
        solution: 'Bớt số bị trừ 9 đơn vị thì hiệu cũng giảm đi 9: 74 − 9 = 65.'
      }
    ]
  },
  {
    id: 'm-hk1-33',
    title: 'Đề 33: Toán Cuối HK1 (KNTT Đề 14)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số liền trước của số 78 là:',
        options: ['87', '77', '79', '86'],
        answerIndex: 1,
        explanation: '78 − 1 = 77.'
      },
      {
        prompt: 'Phép tính nào dưới đây có hiệu lớn nhất?',
        options: ['15 − 8', '18 − 9', '12 − 4', '12 − 6'],
        answerIndex: 1,
        explanation: '15 − 8 = 7; 18 − 9 = 9; 12 − 4 = 8; 12 − 6 = 6. Lớn nhất là 9.'
      },
      {
        prompt: 'Trên cân thăng bằng: đĩa trái có túi đường và quả cân 2 kg; đĩa phải có quả cân 1 kg và 5 kg. Túi đường nặng:',
        options: ['4 kg', '7 kg', '6 kg', '5 kg'],
        answerIndex: 0,
        explanation: 'Đĩa phải: 1 + 5 = 6 kg. Túi đường nặng: 6 − 2 = 4 kg.'
      },
      {
        prompt: 'Lan cho Thu 12 viên phấn thì Lan còn lại 3 chục viên phấn. Lúc đầu Lan có số viên phấn là:',
        options: ['15 viên', '18 viên', '52 viên', '42 viên'],
        answerIndex: 3,
        explanation: '3 chục = 30. Lúc đầu Lan có: 30 + 12 = 42 (viên phấn).'
      },
      {
        prompt: '5 dm + 37 cm = …',
        options: ['87', '42 cm', '42 dm', '87 cm'],
        answerIndex: 3,
        explanation: 'Đổi 5 dm = 50 cm. 50 cm + 37 cm = 87 cm.'
      },
      {
        prompt: '23 giờ còn được gọi là:',
        diagram: { kind: 'clock', hour: 11, minute: 0, period: '23 giờ' },
        options: ['10 giờ đêm', '11 giờ đêm', '11 giờ trưa', '10 giờ sáng'],
        answerIndex: 1,
        explanation: '23 − 12 = 11 giờ đêm.'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 27 + 34 = ?', answer: '61' },
      { type: 'calc', label: 'Đặt tính rồi tính: 29 + 48 = ?', answer: '77' },
      { type: 'calc', label: 'Đặt tính rồi tính: 71 − 25 = ?', answer: '46' },
      { type: 'calc', label: 'Đặt tính rồi tính: 100 − 73 = ?', answer: '27' },
      {
        type: 'word_problem',
        label: 'Mẹ cân nặng 58 kg, Minh nhẹ hơn mẹ 29 kg. Hỏi Minh cân nặng bao nhiêu ki-lô-gam?',
        answer: '29',
        unit: 'kg',
        solution: 'Minh cân nặng: 58 − 29 = 29 (kg).'
      }
    ]
  },
  {
    id: 'm-hk1-34',
    title: 'Đề 34: Toán Cuối HK1 (KNTT Đề 15)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số gồm 7 chục và 6 đơn vị là:',
        options: ['67', '70', '76', '66'],
        answerIndex: 2,
        explanation: '7 chục và 6 đơn vị viết là 76.'
      },
      {
        prompt: 'Số lớn nhất có hai chữ số khác nhau là:',
        options: ['100', '98', '99', '90'],
        answerIndex: 1,
        explanation: 'Chữ số hàng chục là 9, hàng đơn vị khác 9 lớn nhất là 8 → 98.'
      },
      {
        prompt: 'Các hiệu 13 − 8, 17 − 8, 16 − 6, 17 − 9 được sắp xếp từ bé đến lớn là:',
        options: [
          '13 − 8, 17 − 8, 16 − 6, 17 − 9',
          '17 − 8, 13 − 8, 17 − 9, 16 − 6',
          '13 − 8, 17 − 9, 17 − 8, 16 − 6',
          '16 − 6, 17 − 8, 17 − 9, 13 − 8'
        ],
        answerIndex: 2,
        explanation: 'Kết quả lần lượt: 5 < 8 < 9 < 10 nên thứ tự đúng là 13 − 8, 17 − 9, 17 − 8, 16 − 6.'
      },
      {
        prompt: 'Tổ 1 trồng được 48 cây xanh, tổ 2 trồng được 37 cây xanh. Cả hai tổ trồng được:',
        options: ['85 cây', '75 cây', '11 cây', '84 cây'],
        answerIndex: 0,
        explanation: '48 + 37 = 85 (cây xanh).'
      },
      {
        prompt: 'Đoạn thẳng AD dài 31 cm, gồm AB = 13 cm, BC = 10 cm và CD. Độ dài đoạn thẳng CD là:',
        diagram: { kind: 'polyline', points: ['A', 'B', 'C', 'D'], labels: ['13 cm', '10 cm', '? cm'] },
        options: ['11 cm', '9 cm', '10 cm', '8 cm'],
        answerIndex: 3,
        explanation: 'CD = 31 − 13 − 10 = 8 (cm).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 14 + 65 = ?', answer: '79' },
      { type: 'calc', label: 'Đặt tính rồi tính: 70 − 48 = ?', answer: '22' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 15 − 8 … 16 − 9', answer: '=' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 17 − 9 … 15 − 8', answer: '>' },
      {
        type: 'word_problem',
        label: 'Một cửa hàng có 85 chiếc xe đạp, đã bán được 27 chiếc xe đạp. Hỏi cửa hàng còn lại bao nhiêu chiếc xe đạp?',
        answer: '58',
        unit: 'chiếc xe đạp',
        solution: 'Cửa hàng còn lại: 85 − 27 = 58 (chiếc xe đạp).'
      }
    ]
  },
  {
    id: 'm-hk1-35',
    title: 'Đề 35: Toán Cuối HK1 (KNTT Đề 16)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số tròn chục lớn nhất có hai chữ số là:',
        options: ['90', '98', '99', '100'],
        answerIndex: 0,
        explanation: 'Các số tròn chục có hai chữ số là 10, 20, …, 90 → lớn nhất là 90.'
      },
      {
        prompt: 'Độ dài đường gấp khúc ABCD với AB = 3 cm, BC = 2 cm, CD = 5 cm là:',
        diagram: { kind: 'polyline', points: ['A', 'B', 'C', 'D'], labels: ['3 cm', '2 cm', '5 cm'] },
        options: ['7 cm', '8 cm', '9 cm', '10 cm'],
        answerIndex: 3,
        explanation: '3 + 2 + 5 = 10 (cm).'
      },
      {
        prompt: 'Kết quả của phép tính 82 − 28 + 15 là:',
        options: ['79', '68', '69', '59'],
        answerIndex: 2,
        explanation: '82 − 28 = 54; 54 + 15 = 69.'
      },
      {
        prompt: 'Cho phép tính: 42 + 18 = [A] = 36 + [B]. Hai số thích hợp điền vào [A] và [B] là:',
        options: ['50 và 14', '60 và 24', '50 và 24', '60 và 34'],
        answerIndex: 1,
        explanation: '42 + 18 = 60. Vậy [A] = 60 và [B] = 60 − 36 = 24.'
      },
      {
        prompt: 'Ngày thứ nhất cửa hàng bán được 18 bao gạo. Ngày thứ hai bán nhiều hơn ngày thứ nhất 24 bao gạo. Ngày thứ hai bán được:',
        options: ['32 bao gạo', '42 bao gạo', '16 bao gạo', '43 bao gạo'],
        answerIndex: 1,
        explanation: '18 + 24 = 42 (bao gạo).'
      }
    ],
    writtenTasks: [
      { type: 'compare', label: 'Điền dấu (<, >, =): 19 + 15 … 33', answer: '>' },
      { type: 'compare', label: 'Điền dấu (<, >, =): 56 − 37 … 19', answer: '=' },
      { type: 'calc', label: 'Đặt tính rồi tính: 25 + 48 = ?', answer: '73' },
      { type: 'calc', label: 'Đặt tính rồi tính: 80 − 36 = ?', answer: '44' },
      {
        type: 'word_problem',
        label: 'Một cửa hàng có 83 cái áo, đã bán 27 cái áo. Hỏi cửa hàng còn lại bao nhiêu cái áo?',
        answer: '56',
        unit: 'cái áo',
        solution: 'Còn lại: 83 − 27 = 56 (cái áo).'
      },
      {
        type: 'word_problem',
        label: 'Đoạn thẳng AC dài 1 dm, điểm B nằm trên AC sao cho AB = 3 cm. Hỏi đoạn thẳng BC dài bao nhiêu xăng-ti-mét?',
        answer: '7',
        unit: 'cm',
        solution: 'Đổi 1 dm = 10 cm. Đoạn BC dài: 10 − 3 = 7 (cm).'
      }
    ]
  },
  {
    id: 'm-hk1-36',
    title: 'Đề 36: Toán Cuối HK1 (KNTT Đề 17)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số gồm 5 đơn vị và 6 chục là:',
        options: ['56', '60', '65', '650'],
        answerIndex: 2,
        explanation: 'Chú ý thứ tự: 6 chục (hàng chục) và 5 đơn vị (hàng đơn vị) → 65.'
      },
      {
        prompt: 'Hôm nay là thứ Ba, hỏi 16 ngày nữa là thứ mấy?',
        options: ['Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'],
        answerIndex: 2,
        explanation: '14 ngày = 2 tuần (lại là thứ Ba). Thêm 2 ngày nữa: thứ Tư (15), thứ Năm (16).'
      },
      {
        prompt: 'Kết quả của phép tính 52 + 25 là:',
        options: ['65', '67', '75', '77'],
        answerIndex: 3,
        explanation: '52 + 25 = 77.'
      },
      {
        prompt: 'Điền dấu thích hợp vào chỗ chấm: 50 + 24 … 20 + 56',
        options: ['<', '>', '=', '+'],
        answerIndex: 0,
        explanation: '50 + 24 = 74; 20 + 56 = 76. Vì 74 < 76 nên điền dấu <.'
      },
      {
        prompt: 'Nam có 40 viên bi, Việt có ít hơn Nam 12 viên bi. Việt có số viên bi là:',
        options: ['28 viên', '38 viên', '52 viên', '42 viên'],
        answerIndex: 0,
        explanation: '40 − 12 = 28 (viên bi).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Tính: 45 − 39 + 10 = ?', answer: '16' },
      { type: 'calc', label: 'Tính: 63 − 28 − 10 = ?', answer: '25' },
      { type: 'calc', label: 'Tính: 70 − 26 − 15 = ?', answer: '29' },
      { type: 'calc', label: 'Tính: 27 + 14 + 8 = ?', answer: '49' },
      {
        type: 'word_problem',
        label: 'Một bến xe có 65 ô tô. Sau khi một số ô tô rời bến, trong bến còn lại 37 ô tô. Hỏi có bao nhiêu ô tô đã rời bến?',
        answer: '28',
        unit: 'ô tô',
        solution: 'Số ô tô đã rời bến: 65 − 37 = 28 (ô tô).'
      },
      {
        type: 'word_problem',
        label: 'Tìm hiệu của số lớn nhất có hai chữ số với số 11.',
        answer: '88',
        unit: '',
        solution: 'Số lớn nhất có hai chữ số là 99. Hiệu là: 99 − 11 = 88.'
      }
    ]
  },
  {
    id: 'm-hk1-37',
    title: 'Đề 37: Toán Cuối HK1 (KNTT Đề 18)',
    durationMin: 40,
    mcQuestions: [
      {
        prompt: 'Số liền sau của kết quả 78 − 65 là:',
        options: ['14', '16', '13', '15'],
        answerIndex: 0,
        explanation: '78 − 65 = 13. Số liền sau của 13 là 14.'
      },
      {
        prompt: 'Số thích hợp điền vào chỗ chấm: 24 kg + 5 kg + 26 kg = … kg là:',
        options: ['50 kg', '45 kg', '55 kg', '60 kg'],
        answerIndex: 2,
        explanation: '24 + 5 + 26 = (24 + 26) + 5 = 50 + 5 = 55 (kg).'
      },
      {
        prompt: 'Tính tổng, biết các số hạng là 48 và 17:',
        options: ['31', '65', '41', '55'],
        answerIndex: 1,
        explanation: '48 + 17 = 65.'
      },
      {
        prompt: '21 giờ 15 phút còn được gọi là:',
        diagram: { kind: 'clock', hour: 9, minute: 15, period: '21 giờ 15 phút' },
        options: ['9 giờ 15 phút sáng', '9 giờ 15 phút tối', '8 giờ 15 phút tối', '10 giờ 15 phút tối'],
        answerIndex: 1,
        explanation: '21 − 12 = 9, giữ nguyên 15 phút → 9 giờ 15 phút tối.'
      },
      {
        prompt: 'Mẹ vắt được 67 lít sữa bò, chị vắt được 33 lít sữa bò. Hỏi cả hai người vắt được bao nhiêu lít sữa bò?',
        options: ['34 lít', '100 lít', '44 lít', '90 lít'],
        answerIndex: 1,
        explanation: '67 + 33 = 100 (lít).'
      }
    ],
    writtenTasks: [
      { type: 'calc', label: 'Đặt tính rồi tính: 46 + 45 = ?', answer: '91' },
      { type: 'calc', label: 'Đặt tính rồi tính: 26 + 29 = ?', answer: '55' },
      { type: 'calc', label: 'Đặt tính rồi tính: 75 − 57 = ?', answer: '18' },
      { type: 'calc', label: 'Đặt tính rồi tính: 60 − 43 = ?', answer: '17' },
      {
        type: 'word_problem',
        label: 'Bao gạo cân nặng 45 kg, bao gạo nhẹ hơn bao ngô 8 kg. Hỏi bao ngô cân nặng bao nhiêu ki-lô-gam?',
        answer: '53',
        unit: 'kg',
        solution: 'Bao ngô nặng hơn bao gạo 8 kg: 45 + 8 = 53 (kg).'
      }
    ]
  }
];
