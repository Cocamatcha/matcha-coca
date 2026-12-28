// Kho kiến thức Tiểu học (6 - 11 tuổi | Lớp 1 -> Lớp 5)
// Đã mở rộng 6–8 câu/bài bám sát Chương trình GDPT 2018 với lời giải chi tiết.
import { grade2Hk2Lessons } from './grade2Hk2Lessons.js';
import { grade1ExtraLessons, grade4ExtraLessons, grade5ExtraLessons } from './primaryExtraSubjects.js';

export const primaryData = {
  id: 'primary',
  title: 'Tiểu học',
  ageRange: '6 – 11 tuổi • Lớp 1 – 5',
  subtitle: 'Vững kiến thức • Mở rộng tư duy',
  mascot: '🦉',
  themeColor: '#5C6BC0',
  bgGradient: 'linear-gradient(135deg, #E8EAF6 0%, #C5CAE9 100%)',
  grades: [
    {
      grade: 1,
      title: 'Lớp 1',
      icon: '🌱',
      color: '#66BB6A',
      lessons: [
        {
          id: 'p1-math',
          title: 'Toán Lớp 1: Phép tính & Toán đố (8 câu)',
          subject: 'Toán học',
          icon: '🧮',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Tính nhẩm: 14 + 5 = ?', options: ['18', '19', '20', '17'], answerIndex: 1, explanation: '4 + 5 = 9, giữ nguyên 1 chục nên 14 + 5 = 19.' },
            { prompt: 'Lan có 12 cái kẹo, Lan cho em 4 cái kẹo. Hỏi Lan còn lại mấy cái kẹo?', options: ['6 cái kẹo', '7 cái kẹo', '8 cái kẹo', '9 cái kẹo'], answerIndex: 2, explanation: '12 − 4 = 8 (cái kẹo).' },
            { prompt: 'Số liền sau của số 29 là số nào?', options: ['28', '30', '31', '20'], answerIndex: 1, explanation: 'Số liền sau = 29 + 1 = 30.' },
            { prompt: 'Tính: 30 + 40 = ?', options: ['60', '70', '80', '50'], answerIndex: 1, explanation: '3 chục + 4 chục = 7 chục = 70.' },
            { prompt: 'Số 58 gồm mấy chục và mấy đơn vị?', options: ['5 chục và 8 đơn vị', '8 chục và 5 đơn vị', '50 chục và 8 đơn vị', '5 chục và 0 đơn vị'], answerIndex: 0, explanation: '58 = 50 + 8 nên gồm 5 chục và 8 đơn vị.' },
            { prompt: 'Tính: 18 − 6 + 3 = ?', options: ['14', '15', '16', '13'], answerIndex: 1, explanation: '18 − 6 = 12; sau đó 12 + 3 = 15.' },
            { prompt: 'Một tuần lễ có bao nhiêu ngày?', options: ['5 ngày', '6 ngày', '7 ngày', '8 ngày'], answerIndex: 2, explanation: 'Một tuần lễ gồm 7 ngày: Thứ Hai đến Chủ Nhật.' },
            { prompt: 'Trong các số 42, 19, 65, 38, số LỚN NHẤT là:', options: ['42', '19', '65', '38'], answerIndex: 2, explanation: 'So sánh hàng chục: 6 > 4 > 3 > 1 nên 65 lớn nhất.' }
          ]
        },
        {
          id: 'p1-viet',
          title: 'Tiếng Việt Lớp 1: Chính tả & Vần (6 câu)',
          subject: 'Tiếng Việt',
          icon: '📚',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Điền chữ "c" hay "k":  ...on ...iến', options: ['con ciến', 'kon kiến', 'con kiến', 'kon ciến'], answerIndex: 2, explanation: '"k" đứng trước e, ê, i (kiến); "c" đứng trước a, o, ô, ơ, u, ư (con).' },
            { prompt: 'Từ nào viết ĐÚNG chính tả?', options: ['ngôi xao', 'ngôi sao', 'ngôi xao sáng', 'xân trường'], answerIndex: 1, explanation: '"Ngôi sao" viết đúng với âm đầu "s".' },
            { prompt: 'Điền "g" hay "gh":  cái ...ế gỗ', options: ['gế', 'ghế', 'gếh', 'kế'], answerIndex: 1, explanation: '"gh" đứng trước e, ê, i → cái ghế.' },
            { prompt: 'Điền "ng" hay "ngh":  củ ...ệ vàng', options: ['ngệ', 'nghệ', 'gệ', 'kệ'], answerIndex: 1, explanation: '"ngh" đứng trước e, ê, i → củ nghệ.' },
            { prompt: 'Tiếng "bông hoa" có vần nào trong tiếng "hoa"?', options: ['vần oa', 'vần ao', 'vần ua', 'vần ia'], answerIndex: 0, explanation: 'h - oa - hoa → vần "oa".' },
            { prompt: 'Chọn từ viết ĐÚNG chính tả:', options: ['con trâu', 'con châu', 'con sâu sắc', 'chái tim'], answerIndex: 0, explanation: '"Con trâu" viết đúng với âm đầu "tr".' }
          ]
        },
        {
          id: 'p1-english',
          title: 'Tiếng Anh Lớp 1: Số đếm & Màu sắc (6 câu)',
          subject: 'Tiếng Anh',
          icon: '🇬🇧',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Từ "Five" là số mấy?', speak: 'Five', lang: 'en-US', options: ['Số 4', 'Số 5', 'Số 6', 'Số 7'], answerIndex: 1, explanation: 'One (1), Two (2), Three (3), Four (4), Five (5).' },
            { prompt: 'Từ "Green" là màu gì?', speak: 'Green', lang: 'en-US', options: ['Màu đỏ', 'Màu vàng', 'Màu xanh lá cây', 'Màu tím'], answerIndex: 2, explanation: '"Green" nghĩa là màu xanh lá cây.' },
            { prompt: 'Từ "Book" nghĩa là gì?', speak: 'Book', lang: 'en-US', options: ['Quyển sách', 'Cái bàn', 'Cây bút', 'Quả bóng'], answerIndex: 0, explanation: '"Book" là quyển sách.' },
            { prompt: 'Từ "Cat" là con vật nào?', speak: 'Cat', lang: 'en-US', options: ['Con chó', 'Con mèo', 'Con gà', 'Con vịt'], answerIndex: 1, explanation: '"Cat" là con mèo.' },
            { prompt: 'Số 10 trong tiếng Anh là:', speak: 'Ten', lang: 'en-US', options: ['Eight', 'Nine', 'Ten', 'Seven'], answerIndex: 2, explanation: 'Ten = 10.' },
            { prompt: 'Từ "Yellow" là màu nào?', speak: 'Yellow', lang: 'en-US', options: ['Màu vàng', 'Màu đen', 'Màu trắng', 'Màu cam'], answerIndex: 0, explanation: '"Yellow" là màu vàng.' }
          ]
        },
        ...grade1ExtraLessons
      ]
    },
    {
      grade: 2,
      title: 'Lớp 2',
      icon: '🌿',
      color: '#26A69A',
      lessons: [
        {
          id: 'p2-math',
          title: 'Toán HK1 – Phần 1: Số học, Tia số & Cộng trừ có nhớ (25 câu)',
          subject: 'Toán HK1',
          icon: '➕',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Số bé nhất trên tia số là số nào?', options: ['0', '1', '2', '10'], answerIndex: 0, explanation: 'Tia số bắt đầu từ gốc 0 nên số bé nhất là 0.' },
            { prompt: 'Trong phép tính 55 − 9 = 46, số 55 được gọi là:', options: ['Số trừ', 'Số bị trừ', 'Số hạng', 'Hiệu'], answerIndex: 1, explanation: 'Số đứng trước dấu trừ (55) là Số bị trừ.' },
            { prompt: 'Trong phép tính 28 + 24 = 52, số 52 được gọi là:', options: ['Số hạng', 'Hiệu', 'Tổng', 'Số bị trừ'], answerIndex: 2, explanation: 'Kết quả của phép cộng gọi là Tổng.' },
            { prompt: 'Tính: 38 + 27 = ?', options: ['55', '65', '64', '75'], answerIndex: 1, explanation: '8 + 7 = 15 (viết 5 nhớ 1); 3 + 2 + 1 = 6 → 65.' },
            { prompt: 'Tính: 72 − 35 = ?', options: ['37', '47', '33', '43'], answerIndex: 0, explanation: '12 − 5 = 7 (nhớ 1); 7 − 3 − 1 = 3 → 37.' },
            { prompt: 'Tính: 49 + 36 = ?', options: ['75', '85', '84', '95'], answerIndex: 1, explanation: '9 + 6 = 15 (viết 5 nhớ 1); 4 + 3 + 1 = 8 → 85.' },
            { prompt: 'Tính: 91 − 48 = ?', options: ['43', '53', '47', '33'], answerIndex: 0, explanation: '11 − 8 = 3 (nhớ 1); 9 − 4 − 1 = 4 → 43.' },
            { prompt: 'Tính: 100 − 65 = ?', options: ['45', '35', '25', '34'], answerIndex: 1, explanation: '10 − 5 = 5 (nhớ 1); 10 − 6 − 1 = 3 → 35.' },
            { prompt: 'Tính: 100 − 37 = ?', options: ['63', '73', '67', '53'], answerIndex: 0, explanation: '100 − 37 = 63.' },
            { prompt: 'Số liền sau của số 89 là:', options: ['88', '90', '91', '100'], answerIndex: 1, explanation: '89 + 1 = 90.' },
            { prompt: 'Số liền trước của số tròn chục lớn nhất có hai chữ số là:', options: ['89', '90', '98', '99'], answerIndex: 0, explanation: 'Số tròn chục lớn nhất có 2 chữ số là 90 → liền trước là 89.' },
            { prompt: 'Số lớn nhất có hai chữ số khác nhau là:', options: ['99', '98', '90', '89'], answerIndex: 1, explanation: 'Hai chữ số khác nhau lớn nhất là 9 và 8 → 98.' },
            { prompt: 'Số nhỏ nhất có hai chữ số mà tổng hai chữ số bằng 10 là:', options: ['19', '28', '37', '91'], answerIndex: 0, explanation: '1 + 9 = 10 và 19 là số nhỏ nhất.' },
            { prompt: 'Phép tính nào dưới đây có tổng là số tròn chục?', options: ['23 + 8', '12 + 9', '34 + 16', '27 + 5'], answerIndex: 2, explanation: '34 + 16 = 50 là số tròn chục.' },
            { prompt: 'Phép tính nào dưới đây có kết quả BÉ NHẤT?', options: ['45 − 26', '54 − 28', '32 − 15', '73 − 37'], answerIndex: 2, explanation: '45−26=19; 54−28=26; 32−15=17; 73−37=36 → Bé nhất là 17.' },
            { prompt: 'Điền số thích hợp: ... + 32 = 46 + 4', options: ['18', '20', '22', '16'], answerIndex: 0, explanation: '46 + 4 = 50 → 50 − 32 = 18.' },
            { prompt: 'Tìm x biết: x + 15 = 42', options: ['25', '27', '37', '57'], answerIndex: 1, explanation: 'x = 42 − 15 = 27.' },
            { prompt: 'Tìm x biết: 82 − x = 37', options: ['45', '55', '35', '47'], answerIndex: 0, explanation: 'x = 82 − 37 = 45.' },
            { prompt: 'Kết quả của phép tính 81 − 33 − 10 là:', options: ['38', '48', '28', '58'], answerIndex: 0, explanation: '81 − 33 = 48; 48 − 10 = 38.' },
            { prompt: 'Cho dãy số: 41; 36; 31; 26; 21; ... Số tiếp theo là:', options: ['20', '16', '15', '17'], answerIndex: 1, explanation: 'Mỗi số giảm đi 5 đơn vị → 21 − 5 = 16.' },
            { prompt: '52 là tổng của hai số nào?', options: ['28 và 24', '61 và 9', '13 và 49', '30 và 12'], answerIndex: 0, explanation: '28 + 24 = 52.' },
            { prompt: 'Điền dấu thích hợp: 11 − 5  ...  12 − 8', options: ['>', '<', '=', 'Không so sánh được'], answerIndex: 0, explanation: '11 − 5 = 6; 12 − 8 = 4 → 6 > 4.' },
            { prompt: 'Số bị trừ là 84, số trừ là 58. Hiệu là:', options: ['36', '26', '24', '34'], answerIndex: 1, explanation: '84 − 58 = 26.' },
            { prompt: 'Tính nhanh: 69 + 31 − 45 = ?', options: ['55', '65', '45', '50'], answerIndex: 0, explanation: '69 + 31 = 100; 100 − 45 = 55.' },
            { prompt: 'Số gồm 7 chục và 3 đơn vị đọc là:', options: ['Ba mươi bảy', 'Bảy mươi ba', 'Bảy ba', 'Bảy mươi'], answerIndex: 1, explanation: '73 đọc là Bảy mươi ba.' }
          ]
        },
        {
          id: 'p2-math-hk1-2',
          title: 'Toán HK1 – Phần 2: Hình học, Đơn vị (kg, lít, dm, cm), Giờ & Lịch (25 câu)',
          subject: 'Toán HK1',
          icon: '📐',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: '1 đề-xi-mét (1 dm) bằng bao nhiêu xăng-ti-mét (cm)?', options: ['5 cm', '10 cm', '100 cm', '20 cm'], answerIndex: 1, explanation: '1 dm = 10 cm.' },
            { prompt: '1 mét (1 m) bằng bao nhiêu xăng-ti-mét (cm)?', options: ['10 cm', '100 cm', '1000 cm', '50 cm'], answerIndex: 1, explanation: '1 m = 100 cm.' },
            { prompt: 'Đổi đơn vị: 53 cm − 4 dm = ... cm', options: ['49 cm', '13 cm', '19 cm', '23 cm'], answerIndex: 1, explanation: '4 dm = 40 cm → 53 − 40 = 13 cm.' },
            { prompt: 'Đổi đơn vị: 7 dm + 25 cm = ... cm', options: ['32 cm', '95 cm', '85 cm', '75 cm'], answerIndex: 1, explanation: '7 dm = 70 cm → 70 + 25 = 95 cm.' },
            { prompt: 'Độ dài đường gấp khúc ABCD gồm AB = 5 cm, BC = 4 cm, CD = 6 cm là:', options: ['12 cm', '14 cm', '15 cm', '16 cm'], answerIndex: 2, explanation: '5 + 4 + 6 = 15 (cm).' },
            { prompt: 'Đường gấp khúc gồm 3 đoạn dài 12 cm, 15 cm và 18 cm. Tổng độ dài là:', options: ['35 cm', '45 cm', '40 cm', '55 cm'], answerIndex: 1, explanation: '12 + 15 + 18 = 45 (cm).' },
            { prompt: 'Hình tứ giác có mấy cạnh và mấy đỉnh?', options: ['3 cạnh, 3 đỉnh', '4 cạnh, 4 đỉnh', '5 cạnh, 5 đỉnh', '2 cạnh, 2 đỉnh'], answerIndex: 1, explanation: 'Hình tứ giác luôn có 4 cạnh và 4 đỉnh.' },
            { prompt: 'Ba điểm A, B, C cùng nằm trên một đường thẳng gọi là:', options: ['Ba điểm thẳng hàng', 'Đường gấp khúc', 'Hình tam giác', 'Đường cong'], answerIndex: 0, explanation: 'Ba điểm cùng nằm trên một đường thẳng gọi là 3 điểm thẳng hàng.' },
            { prompt: 'Tính: 27 lít + 34 lít = ?', options: ['51 lít', '61 lít', '62 lít', '71 lít'], answerIndex: 1, explanation: '27 + 34 = 61 (lít).' },
            { prompt: 'Tính: 50 lít − 18 lít = ?', options: ['32 lít', '42 lít', '22 lít', '38 lít'], answerIndex: 0, explanation: '50 − 18 = 32 (lít).' },
            { prompt: 'Chuyến tàu có 4 toa chở 10 kg, 20 kg, 10 kg và 15 kg. Tổng số kg hàng là:', options: ['45 kg', '50 kg', '55 kg', '60 kg'], answerIndex: 2, explanation: '10 + 20 + 10 + 15 = 55 (kg).' },
            { prompt: 'Bao gạo nặng 25 kg, bao ngô nặng 19 kg. Cả hai bao nặng:', options: ['34 kg', '44 kg', '45 kg', '54 kg'], answerIndex: 1, explanation: '25 + 19 = 44 (kg).' },
            { prompt: '1 ngày đêm có bao nhiêu giờ?', options: ['12 giờ', '24 giờ', '60 giờ', '30 giờ'], answerIndex: 1, explanation: '1 ngày đêm có 24 giờ.' },
            { prompt: '21 giờ còn được gọi là:', options: ['9 giờ sáng', '9 giờ tối', '8 giờ tối', '10 giờ tối'], answerIndex: 1, explanation: '21 − 12 = 9 giờ tối.' },
            { prompt: '16 giờ còn được gọi là:', options: ['4 giờ chiều', '6 giờ chiều', '5 giờ chiều', '3 giờ chiều'], answerIndex: 0, explanation: '16 − 12 = 4 giờ chiều.' },
            { prompt: '14 giờ còn được gọi là:', options: ['2 giờ chiều', '4 giờ chiều', '2 giờ sáng', '12 giờ trưa'], answerIndex: 0, explanation: '14 − 12 = 2 giờ chiều.' },
            { prompt: 'Đồng hồ chỉ 8 giờ 30 phút (8 giờ rưỡi). Kim dài chỉ vào số mấy?', options: ['Số 3', 'Số 6', 'Số 8', 'Số 12'], answerIndex: 1, explanation: '30 phút tương ứng kim dài chỉ số 6.' },
            { prompt: 'Đồng hồ chỉ 3 giờ 15 phút. Kim dài chỉ vào số mấy?', options: ['Số 3', 'Số 6', 'Số 9', 'Số 12'], answerIndex: 0, explanation: '15 phút tương ứng kim dài chỉ số 3.' },
            { prompt: 'An đến trường lúc 7 giờ sáng và về nhà lúc 5 giờ chiều. Số giờ An ở trường là:', options: ['2 giờ', '8 giờ', '10 giờ', '12 giờ'], answerIndex: 2, explanation: '5 giờ chiều = 17 giờ → 17 − 7 = 10 giờ.' },
            { prompt: 'Khoảng thời gian từ 7 giờ sáng đến 10 giờ tối là:', options: ['3 giờ', '15 giờ', '17 giờ', '12 giờ'], answerIndex: 1, explanation: '10 giờ tối = 22 giờ → 22 − 7 = 15 giờ.' },
            { prompt: 'Hôm nay là Thứ Tư ngày 19 tháng 5. Thứ Năm tuần sau là ngày:', options: ['26 tháng 5', '27 tháng 5', '28 tháng 5', '25 tháng 5'], answerIndex: 1, explanation: 'Thứ Tư tuần sau là 19+7=26 → Thứ Năm là ngày 27.' },
            { prompt: 'Ngày 26 tháng 10 là Thứ Tư. Ngày 30 tháng 10 là thứ mấy?', options: ['Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], answerIndex: 2, explanation: '26(T4)→27(T5)→28(T6)→29(T7)→30(Chủ nhật).' },
            { prompt: 'Bố đi công tác 1 tuần và 6 ngày. Hỏi bố đi công tác bao nhiêu ngày?', options: ['7 ngày', '13 ngày', '14 ngày', '16 ngày'], answerIndex: 1, explanation: '1 tuần = 7 ngày → 7 + 6 = 13 ngày.' },
            { prompt: 'Trong một năm, những tháng nào có 31 ngày?', options: ['Tháng 1, 3, 5, 7, 8, 10, 12', 'Tháng 2, 4, 6, 9, 11', 'Chỉ tháng 1 và tháng 12', 'Tất cả các tháng'], answerIndex: 0, explanation: '7 tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12.' },
            { prompt: 'Chuông reo vào học lúc 7 giờ. Bạn An đến lúc 8 giờ. An đi muộn bao nhiêu phút?', options: ['10 phút', '30 phút', '60 phút', '45 phút'], answerIndex: 2, explanation: 'Từ 7 giờ đến 8 giờ là 1 giờ = 60 phút.' }
          ]
        },
        {
          id: 'p2-math-hk1-3',
          title: 'Toán HK1 – Phần 3: Giải toán lời văn (Nhiều hơn, Ít hơn, Tìm phần còn lại) (20 câu)',
          subject: 'Toán HK1',
          icon: '📝',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Chi nặng 15 kg, anh Tùng nặng hơn Chi 9 kg. Cân nặng của anh Tùng là:', options: ['6 kg', '24 kg', '26 kg', '25 kg'], answerIndex: 1, explanation: 'Anh Tùng nặng: 15 + 9 = 24 (kg).' },
            { prompt: 'Một sợi dây thừng dài 90 cm. Cắt đi một đoạn dài 35 cm. Đoạn dây còn lại dài:', options: ['55 cm', '65 cm', '45 cm', '50 cm'], answerIndex: 0, explanation: '90 − 35 = 55 (cm).' },
            { prompt: 'Cây bưởi nhà Lan có 5 chục quả. Sau khi mẹ hái một số quả thì còn lại 36 quả. Mẹ đã hái:', options: ['14 quả', '24 quả', '16 quả', '86 quả'], answerIndex: 0, explanation: '5 chục = 50 quả → 50 − 36 = 14 (quả).' },
            { prompt: 'Trong rổ đỏ có 37 con tôm, trong rổ xanh có 65 con tôm. Rổ đỏ ít hơn rổ xanh:', options: ['28 con', '38 con', '22 con', '32 con'], answerIndex: 0, explanation: '65 − 37 = 28 (con tôm).' },
            { prompt: 'Một khu vườn có 100 cây đào, sau khi bán đi một số cây thì còn lại 37 cây. Đã bán:', options: ['63 cây', '73 cây', '53 cây', '67 cây'], answerIndex: 0, explanation: '100 − 37 = 63 (cây đào).' },
            { prompt: 'Lan có 28 nhãn vở, Minh có nhiều hơn Lan 14 nhãn vở. Minh có số nhãn vở là:', options: ['14 nhãn vở', '32 nhãn vở', '42 nhãn vở', '44 nhãn vở'], answerIndex: 2, explanation: '28 + 14 = 42 (nhãn vở).' },
            { prompt: 'Can thứ nhất đựng 16 lít dầu, can thứ hai đựng ít hơn can thứ nhất 7 lít. Can thứ hai đựng:', options: ['23 lít', '9 lít', '8 lít', '11 lít'], answerIndex: 1, explanation: '16 − 7 = 9 (lít dầu).' },
            { prompt: 'Lớp 2A có 19 bạn nam và 17 bạn nữ. Lớp 2A có tất cả bao nhiêu học sinh?', options: ['36 bạn', '35 bạn', '26 bạn', '37 bạn'], answerIndex: 0, explanation: '19 + 17 = 36 (học sinh).' },
            { prompt: 'Thùng thứ nhất có 45 lít nước, thùng thứ hai ít hơn thùng thứ nhất 18 lít. Thùng thứ hai có:', options: ['27 lít', '37 lít', '63 lít', '23 lít'], answerIndex: 0, explanation: '45 − 18 = 27 (lít nước).' },
            { prompt: 'Bác Hùng nuôi 34 con gà mái và 28 con gà trống. Bác Hùng nuôi tất cả:', options: ['52 con', '62 con', '64 con', '58 con'], answerIndex: 1, explanation: '34 + 28 = 62 (con gà).' },
            { prompt: 'Bố hơn con 27 tuổi. Hỏi 5 năm nữa bố hơn con bao nhiêu tuổi?', options: ['32 tuổi', '22 tuổi', '27 tuổi', '30 tuổi'], answerIndex: 2, explanation: 'Hiệu số tuổi không thay đổi theo thời gian → vẫn là 27 tuổi.' },
            { prompt: 'Có một băng giấy muốn cắt thành 4 đoạn bằng nhau thì cần cắt mấy lần?', options: ['2 lần', '3 lần', '4 lần', '5 lần'], answerIndex: 1, explanation: 'Số lần cắt = số đoạn − 1 = 4 − 1 = 3 lần.' },
            { prompt: 'Mỗi hộp có 5 chiếc bánh. Hỏi 4 hộp như thế có bao nhiêu chiếc bánh?', options: ['9 chiếc', '15 chiếc', '20 chiếc', '25 chiếc'], answerIndex: 2, explanation: '5 × 4 = 20 (chiếc bánh).' },
            { prompt: 'Chia đều 15 quả cam vào 3 đĩa. Mỗi đĩa có mấy quả cam?', options: ['3 quả', '4 quả', '5 quả', '6 quả'], answerIndex: 2, explanation: '15 : 3 = 5 (quả cam).' },
            { prompt: 'Quyển sách dày 84 trang, bé Matcha đã đọc 49 trang. Còn bao nhiêu trang chưa đọc?', options: ['35 trang', '45 trang', '25 trang', '37 trang'], answerIndex: 0, explanation: '84 − 49 = 35 (trang).' },
            { prompt: 'Cửa hàng buổi sáng bán được 29 kg gạo, buổi chiều bán nhiều hơn buổi sáng 15 kg. Buổi chiều bán:', options: ['44 kg', '34 kg', '14 kg', '45 kg'], answerIndex: 0, explanation: '29 + 15 = 44 (kg).' },
            { prompt: 'Mẹ hái được 62 quả cam, mẹ biếu bà 25 quả. Mẹ còn lại bao nhiêu quả cam?', options: ['37 quả', '47 quả', '33 quả', '43 quả'], answerIndex: 0, explanation: '62 − 25 = 37 (quả).' },
            { prompt: 'Tổ 1 trồng được 26 cây, tổ 2 trồng được nhiều hơn tổ 1 là 9 cây. Tổ 2 trồng được:', options: ['35 cây', '34 cây', '17 cây', '36 cây'], answerIndex: 0, explanation: '26 + 9 = 35 (cây).' },
            { prompt: 'Sợi dây xanh dài 73 cm, sợi dây đỏ ngắn hơn sợi dây xanh 28 cm. Sợi dây đỏ dài:', options: ['45 cm', '55 cm', '47 cm', '51 cm'], answerIndex: 0, explanation: '73 − 28 = 45 (cm).' },
            { prompt: 'Hiện nay anh 11 tuổi, em 7 tuổi. Tổng số tuổi của hai anh em hiện nay là:', options: ['16 tuổi', '17 tuổi', '18 tuổi', '19 tuổi'], answerIndex: 2, explanation: '11 + 7 = 18 (tuổi).' }
          ]
        },
        {
          id: 'p2-viet',
          title: 'Tiếng Việt HK1 – Phần 1: Chính tả (l/n, r/d/gi, ch/tr, c/k/g/gh) & Từ loại (25 câu)',
          subject: 'Tiếng Việt HK1',
          icon: '📖',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Điền r / d / gi (Đề 23 Cô Phương IQ): ...a vào, ...a đình, ...ành dụm', options: ['ra – gia – dành', 'da – gia – giành', 'gia – ra – dành', 'ra – da – rành'], answerIndex: 0, explanation: 'Viết đúng: ra vào, gia đình, dành dụm.' },
            { prompt: 'Điền l / n (Đề 24 Cô Phương IQ): ...ết na, ...iềm vui, náo ...ức, ...ung linh', options: ['n – n – n – l', 'l – n – l – n', 'n – l – n – l', 'l – l – n – l'], answerIndex: 0, explanation: 'nết na, niềm vui, náo nức, lung linh.' },
            { prompt: 'Điền l / n: ánh ...ắng, ...ắn nót, ...eo trèo, kẹo ...ạc', options: ['n – n – l – l', 'l – n – l – n', 'n – l – n – l', 'l – l – n – n'], answerIndex: 0, explanation: 'ánh nắng, nắn nót, leo trèo, kẹo lạc.' },
            { prompt: 'Điền ch / tr: tập ...ung, ...ung sức, ...ú ý, ...ú mưa', options: ['tr – ch – ch – tr', 'ch – tr – tr – ch', 'tr – tr – ch – ch', 'ch – ch – tr – tr'], answerIndex: 0, explanation: 'tập trung, chung sức, chú ý, trú mưa.' },
            { prompt: 'Điền c / k: ...on ...iến đang tha mồi.', options: ['con ciến', 'kon kiến', 'con kiến', 'kon ciến'], answerIndex: 2, explanation: 'Trước i, e, ê viết "k" → con kiến.' },
            { prompt: 'Điền g / gh: Chiếc ...ế ...ỗ rất chắc chắn.', options: ['ghế gỗ', 'gế gỗ', 'ghế ghỗ', 'gế ghỗ'], answerIndex: 0, explanation: 'Trước e, ê, i viết "gh" → ghế gỗ.' },
            { prompt: 'Điền ng / ngh: Mùa hè bé được ...ỉ ...ơi.', options: ['ngỉ ngơi', 'nghỉ ngơi', 'nghỉ nghơi', 'ngỉ nghơi'], answerIndex: 1, explanation: 'Trước i, e, ê viết "ngh" → nghỉ ngơi.' },
            { prompt: 'Chọn từ viết ĐÚNG chính tả:', options: ['núa chín', 'lúa chín', 'lồi cơm', 'nên lớp'], answerIndex: 1, explanation: '"Lúa chín" viết đúng với âm đầu "l".' },
            { prompt: 'Chọn từ viết ĐÚNG chính tả ("s" hoặc "x"):', options: ['xôi nổi', 'sôi nổi', 'ngôi xao', 'xân trường'], answerIndex: 1, explanation: '"Sôi nổi" viết đúng với âm đầu "s".' },
            { prompt: 'Chọn từ viết ĐÚNG chính tả ("tr" hoặc "ch"):', options: ['con châu', 'con trâu', 'trú ý', 'cây che'], answerIndex: 1, explanation: '"Con trâu" viết đúng với âm đầu "tr".' },
            { prompt: 'Điền r / d / gi: ...òng sông, ...ó thổi, ...ương buồm', options: ['dòng – gió – giương', 'ròng – dó – dương', 'giòng – gió – rương', 'dòng – ró – giương'], answerIndex: 0, explanation: 'dòng sông, gió thổi, giương buồm.' },
            { prompt: 'Điền s / x: ...anh biếc, ...ao sáng, ...ẻ chia', options: ['xanh – sao – sẻ', 'sanh – xao – xẻ', 'xanh – xao – sẻ', 'sanh – sao – sẻ'], answerIndex: 0, explanation: 'xanh biếc, sao sáng, sẻ chia.' },
            { prompt: 'Từ nào sau đây là từ chỉ SỰ VẬT?', options: ['chạy', 'xanh biếc', 'quyển vở', 'nhảy múa'], answerIndex: 2, explanation: '"Quyển vở" là đồ vật nên là từ chỉ sự vật.' },
            { prompt: 'Từ nào sau đây là từ chỉ HOẠT ĐỘNG?', options: ['bông hoa', 'đọc sách', 'mặt trời', 'cây bàng'], answerIndex: 1, explanation: '"Đọc sách" là từ chỉ hoạt động.' },
            { prompt: 'Từ nào sau đây là từ chỉ ĐẶC ĐIỂM?', options: ['chăm chỉ', 'bác sĩ', 'bàn học', 'đá bóng'], answerIndex: 0, explanation: '"Chăm chỉ" chỉ tính nết/đặc điểm.' },
            { prompt: 'Dòng nào CHỈ GỒM các từ ngữ chỉ hoạt động?', options: ['tưới hoa, làm vườn, cắt cỏ, khóc', 'múa, ôm, giáo viên, màu trắng', 'cầu vồng, mập mạp, chạy', 'thông minh, lăn, nổi lên'], answerIndex: 0, explanation: 'Cả 4 từ đều chỉ hoạt động.' },
            { prompt: 'Nhóm từ nào toàn là từ chỉ đồ dùng học tập?', options: ['bút chì, thước kẻ, tẩy', 'bút chì, con mèo, cặp sách', 'quả táo, quyển vở, bảng đen', 'cái bàn, xe đạp, phấn trắng'], answerIndex: 0, explanation: 'Bút chì, thước kẻ, tẩy đều là đồ dùng học tập.' },
            { prompt: 'Từ nào chỉ ĐẶC ĐIỂM trong câu: "Kim phút màu xanh, chạy nhanh theo nhịp phút"?', options: ['xanh, nhanh', 'kim phút, chạy', 'nhịp, phút', 'màu, theo'], answerIndex: 0, explanation: '"xanh" và "nhanh" là từ chỉ đặc điểm.' },
            { prompt: 'Trong câu "Đàn chim hót líu lo trên cành cây.", từ chỉ hoạt động là:', options: ['Đàn chim', 'hót', 'cành cây', 'líu lo'], answerIndex: 1, explanation: '"Hót" là từ chỉ hoạt động của đàn chim.' },
            { prompt: 'Nhóm từ nào toàn là từ chỉ người thân trong gia đình?', options: ['ông bà, bố mẹ, anh chị', 'thầy giáo, cô giáo, bạn bè', 'bác sĩ, công nhân, kỹ sư', 'con mèo, con chó, con gà'], answerIndex: 0, explanation: 'Ông bà, bố mẹ, anh chị là thành viên trong gia đình.' },
            { prompt: 'Từ nào chỉ SỰ VẬT trong câu: "Chiếc cặp sách màu xanh rất đẹp."?', options: ['Chiếc cặp sách', 'màu xanh', 'rất đẹp', 'đẹp'], answerIndex: 0, explanation: '"Chiếc cặp sách" là đồ vật → từ chỉ sự vật.' },
            { prompt: 'Từ nào KHÔNG cùng nhóm với các từ còn lại?', options: ['mùa xuân', 'mùa hạ', 'mùa thu', 'quyển sách'], answerIndex: 3, explanation: 'Quyển sách là đồ dùng học tập, 3 từ còn lại là mùa trong năm.' },
            { prompt: 'Từ "hiền hậu" thuộc nhóm từ loại nào?', options: ['Từ chỉ đặc điểm', 'Từ chỉ sự vật', 'Từ chỉ hoạt động', 'Từ chỉ nghề nghiệp'], answerIndex: 0, explanation: '"Hiền hậu" miêu tả tính nết → từ chỉ đặc điểm.' },
            { prompt: 'Điền c / k: ...ây ...au, ...ính ...ận', options: ['cây cau – kính cận', 'kây cau – cính cận', 'cây kau – kính kận', 'cây cau – cính cận'], answerIndex: 0, explanation: 'k đi với i, e, ê → kính cận; còn lại viết c.' },
            { prompt: 'Điền g / gh: con ...à, ...i chép, ...ọn ...àng', options: ['gà – ghi – gọn gàng', 'ghà – gi – gọn gàng', 'gà – gi – ghọn gàng', 'ghà – ghi – gọn ghàng'], answerIndex: 0, explanation: 'Trước i viết gh → ghi chép.' }
          ]
        },
        {
          id: 'p2-viet-hk1-2',
          title: 'Tiếng Việt HK1 – Phần 2: Kiểu câu, Dấu câu, Từ trái nghĩa & Sắp xếp câu (20 câu)',
          subject: 'Tiếng Việt HK1',
          icon: '✍️',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Câu "Mẹ em là bác sĩ." thuộc mẫu câu nào?', options: ['Ai là gì? (Câu giới thiệu)', 'Ai làm gì? (Câu nêu hoạt động)', 'Ai thế nào? (Câu nêu đặc điểm)', 'Câu hỏi'], answerIndex: 0, explanation: 'Có từ "là" giới thiệu nghề nghiệp → mẫu câu Ai là gì?' },
            { prompt: 'Câu "Em là học sinh lớp 2A." thuộc kiểu câu nào?', options: ['Câu giới thiệu (Ai là gì?)', 'Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu cảm'], answerIndex: 0, explanation: 'Có từ "là" giới thiệu → Câu giới thiệu.' },
            { prompt: 'Câu "Bé Matcha đang ôn bài." thuộc mẫu câu nào?', options: ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu cảm'], answerIndex: 1, explanation: 'Nêu hoạt động "đang ôn bài" → mẫu câu Ai làm gì?' },
            { prompt: 'Câu "Cô giáo đang giảng bài trên bục giảng." thuộc mẫu câu nào?', options: ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu cảm'], answerIndex: 1, explanation: 'Nêu hoạt động "đang giảng bài" → Ai làm gì?' },
            { prompt: 'Câu "Bố tôi to khoẻ lắm." thuộc kiểu câu nào?', options: ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm (Ai thế nào?)', 'Câu hỏi'], answerIndex: 2, explanation: '"to khoẻ" là từ chỉ đặc điểm → Câu nêu đặc điểm.' },
            { prompt: 'Câu "Bông hoa hồng rất thơm." thuộc mẫu câu nào?', options: ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu khiến'], answerIndex: 2, explanation: 'Nêu đặc điểm "rất thơm" → mẫu câu Ai thế nào?' },
            { prompt: 'Cuối câu hỏi ta luôn đặt dấu câu nào?', options: ['Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm hỏi (?)', 'Dấu hai chấm (:)'], answerIndex: 2, explanation: 'Cuối câu hỏi luôn đặt dấu chấm hỏi (?).' },
            { prompt: 'Cuối câu "Bạn có thích đọc sách không..." cần điền dấu nào?', options: ['Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm hỏi (?)', 'Dấu chấm than (!)'], answerIndex: 2, explanation: 'Đây là câu hỏi nên kết thúc bằng dấu chấm hỏi (?).' },
            { prompt: 'Câu nào dưới đây là câu cảm (bộc lộ cảm xúc)?', options: ['Hôm nay trời nắng đẹp.', 'Bạn đi học chưa?', 'Ôi, chú cún dễ thương quá!', 'Em hãy đóng cửa lại.'], answerIndex: 2, explanation: 'Có từ "Ôi", "quá" và dấu chấm than (!) → Câu cảm.' },
            { prompt: 'Dấu phẩy (,) trong câu "Em thích ăn táo, cam, nho." dùng để làm gì?', options: ['Kết thúc câu', 'Ngăn cách các từ cùng chỉ sự vật liệt kê', 'Đặt câu hỏi', 'Bộc lộ cảm xúc'], answerIndex: 1, explanation: 'Dấu phẩy ngăn cách các sự vật liệt kê trong câu.' },
            { prompt: 'Câu nào dùng dấu phẩy ĐÚNG?', options: ['Mùa xuân, hoa đào nở rộ.', 'Mùa, xuân hoa đào nở rộ.', 'Mùa xuân hoa, đào nở rộ.', 'Mùa xuân hoa đào nở, rộ.'], answerIndex: 0, explanation: 'Dấu phẩy ngăn cách bộ phận chỉ thời gian "Mùa xuân".' },
            { prompt: 'Từ nào trái nghĩa với "cao"?', options: ['dài', 'thấp', 'to', 'rộng'], answerIndex: 1, explanation: 'Trái nghĩa với "cao" là "thấp".' },
            { prompt: 'Từ nào trái nghĩa với "chăm chỉ"?', options: ['siêng năng', 'lười biếng', 'ngoan ngoãn', 'hiền lành'], answerIndex: 1, explanation: 'Trái nghĩa với "chăm chỉ" là "lười biếng".' },
            { prompt: 'Từ nào trái nghĩa với "nhanh nhẹn"?', options: ['chậm chạp', 'hoạt bát', 'khỏe mạnh', 'vui vẻ'], answerIndex: 0, explanation: 'Trái nghĩa với "nhanh nhẹn" là "chậm chạp".' },
            { prompt: 'Từ nào cùng nghĩa với "siêng năng"?', options: ['chăm chỉ', 'chậm chạp', 'buồn bã', 'ồn ào'], answerIndex: 0, explanation: '"Siêng năng" và "chăm chỉ" là hai từ cùng nghĩa.' },
            { prompt: 'Từ nào đồng nghĩa với "dễ thương"?', options: ['đáng yêu', 'dữ tợn', 'xấu xí', 'lạnh lùng'], answerIndex: 0, explanation: '"Đáng yêu" đồng nghĩa với "dễ thương".' },
            { prompt: 'Sắp xếp thành câu đúng: "học / em / lớp 2 / rất / thích"', options: ['Em rất thích học lớp 2.', 'Học lớp 2 em thích rất.', 'Lớp 2 rất em thích học.', 'Thích học lớp 2 em rất.'], answerIndex: 0, explanation: 'Câu đúng: "Em rất thích học lớp 2."' },
            { prompt: 'Điền từ vào câu tục ngữ: "Đi một ngày đàng, học một sàng ..."', options: ['khôn', 'vui', 'hay', 'giỏi'], answerIndex: 0, explanation: '"Đi một ngày đàng, học một sàng khôn."' },
            { prompt: 'Điền từ vào câu tục ngữ: "Học thầy không tày học ..."', options: ['bạn', 'sách', 'trường', 'lớp'], answerIndex: 0, explanation: '"Học thầy không tày học bạn."' },
            { prompt: 'Khi viết đoạn văn tả đồ dùng học tập (3–4 câu), em KHÔNG cần nêu ý nào sau đây?', options: ['Giá tiền chính xác từng đồng ở siêu thị', 'Tên đồ dùng học tập là gì', 'Hình dáng, màu sắc đặc điểm của nó', 'Ích lợi và tình cảm của em với đồ dùng đó'], answerIndex: 0, explanation: 'Đoạn văn tả đồ dùng học tập nêu tên, đặc điểm, ích lợi và tình cảm của em.' }
          ]
        },
        {
          id: 'p2-en-hk1',
          title: 'Tiếng Anh HK1 – Ôn Đề cương 2026–2027 (Unit 1–8: Vocab, Structures & Phonics) (25 câu)',
          subject: 'Tiếng Anh HK1',
          icon: '🇬🇧',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Unit 1: "The ___ is yummy!" (bánh pizza)', speak: 'The pizza is yummy!', lang: 'en-US', options: ['pizza', 'kite', 'fox', 'van'], answerIndex: 0, explanation: 'pizza = bánh pizza.' },
            { prompt: 'Unit 1: Odd one out (Tìm từ khác loại):', options: ['pasta', 'pizza', 'popcorn', 'kite'], answerIndex: 3, explanation: 'kite (cánh diều) là đồ chơi; 3 từ còn lại là đồ ăn.' },
            { prompt: 'Unit 1: "It\'s my birthday ___." (bữa tiệc sinh nhật)', speak: "It's my birthday party.", lang: 'en-US', options: ['party', 'farm', 'river', 'box'], answerIndex: 0, explanation: 'birthday party = bữa tiệc sinh nhật.' },
            { prompt: 'Unit 2: "Is she flying a kite?" – "Yes, she ___."', speak: 'Is she flying a kite? Yes, she is.', lang: 'en-US', options: ['is', 'are', 'am', 'can'], answerIndex: 0, explanation: 'Câu hỏi "Is she...?" → trả lời "Yes, she is."' },
            { prompt: 'Unit 2: "He is riding a ___ in the backyard." (xe đạp)', speak: 'He is riding a bike in the backyard.', lang: 'en-US', options: ['bike', 'sea', 'jam', 'quiz'], answerIndex: 0, explanation: 'ride a bike = đạp xe đạp.' },
            { prompt: 'Unit 2: "He is playing with a ___." (mèo con)', speak: 'He is playing with a kitten.', lang: 'en-US', options: ['kitten', 'ox', 'sand', 'sail'], answerIndex: 0, explanation: 'kitten = mèo con.' },
            { prompt: 'Unit 3: "Let\'s look at the ___!" (biển)', speak: "Let's look at the sea!", lang: 'en-US', options: ['sea', 'square', 'fox', 'pasta'], answerIndex: 0, explanation: 'sea = biển.' },
            { prompt: 'Unit 3: "We\'re at the ___." (bờ biển)', speak: "We're at the seaside.", lang: 'en-US', options: ['seaside', 'kitchen', 'classroom', 'farm'], answerIndex: 0, explanation: 'seaside = bờ biển.' },
            { prompt: 'Unit 3: Nghĩa tiếng Việt của từ "sail" là gì?', speak: 'sail', lang: 'en-US', options: ['cánh buồm', 'cát biển', 'con đường', 'ngôi làng'], answerIndex: 0, explanation: 'sail = cánh buồm.' },
            { prompt: 'Unit 4: "What can you see?" – "I can see a ___." (cầu vồng)', speak: 'I can see a rainbow.', lang: 'en-US', options: ['rainbow', 'jelly', 'quiz', 'box'], answerIndex: 0, explanation: 'rainbow = cầu vồng.' },
            { prompt: 'Unit 4: "Let\'s look at the ___." (dòng sông)', speak: "Let's look at the river.", lang: 'en-US', options: ['river', 'pizza', 'kitten', 'jam'], answerIndex: 0, explanation: 'river = dòng sông.' },
            { prompt: 'Unit 4: Odd one out:', options: ['rainbow', 'river', 'road', 'juice'], answerIndex: 3, explanation: 'juice (nước ép) là đồ uống; 3 từ còn lại thuộc chủ đề nông thôn (Unit 4).' },
            { prompt: 'Unit 5: "What\'s he doing?" – "He\'s doing a ___." (bài đố)', speak: "He's doing a quiz.", lang: 'en-US', options: ['quiz', 'sail', 'van', 'ox'], answerIndex: 0, explanation: 'do a quiz = làm bài đố.' },
            { prompt: 'Unit 5: "She\'s colouring a ___." (hình vuông)', speak: "She's colouring a square.", lang: 'en-US', options: ['square', 'sea', 'jam', 'fox'], answerIndex: 0, explanation: 'square = hình vuông.' },
            { prompt: 'Unit 5: "She\'s answering a ___." (câu hỏi)', speak: "She's answering a question.", lang: 'en-US', options: ['question', 'popcorn', 'kitten', 'sand'], answerIndex: 0, explanation: 'answer a question = trả lời câu hỏi.' },
            { prompt: 'Unit 6: "Is there a fox?" – "Yes, there ___."', speak: 'Is there a fox? Yes, there is.', lang: 'en-US', options: ['is', 'are', 'am', 'do'], answerIndex: 0, explanation: 'Câu hỏi "Is there...?" → trả lời "Yes, there is."' },
            { prompt: 'Unit 6: Nghĩa tiếng Việt của từ "ox" là gì?', speak: 'ox', lang: 'en-US', options: ['con bò đực', 'con cáo', 'cái hộp', 'nông trại'], answerIndex: 0, explanation: 'ox = con bò đực.' },
            { prompt: 'Unit 6: Complete the word: f _ r m (nông trại)', options: ['a', 'e', 'i', 'o'], answerIndex: 0, explanation: 'f-a-r-m = farm.' },
            { prompt: 'Unit 7: "Pass me the jam, ___."', speak: 'Pass me the jam, please.', lang: 'en-US', options: ['please', 'yummy', 'there', 'near'], answerIndex: 0, explanation: 'Pass me the jam, please = Làm ơn đưa cho tớ lọ mứt.' },
            { prompt: 'Unit 7: "Here you are!" – Đáp lại lịch sự là:', speak: 'Here you are! Thank you!', lang: 'en-US', options: ['Thank you!', 'Goodbye!', 'No, it isn\'t.', 'I\'m seven.'], answerIndex: 0, explanation: 'Khi ai đó đưa đồ, ta nói "Thank you!"' },
            { prompt: 'Unit 7: Odd one out:', options: ['juice', 'jelly', 'jam', 'van'], answerIndex: 3, explanation: 'van là xe tải nhỏ; 3 từ còn lại là đồ ăn/uống trong nhà bếp.' },
            { prompt: 'Unit 8: "Can you draw a ___?" (ngôi làng)', speak: 'Can you draw a village?', lang: 'en-US', options: ['village', 'pasta', 'sail', 'ox'], answerIndex: 0, explanation: 'village = ngôi làng.' },
            { prompt: 'Unit 8: "Can you draw a van?" – "Yes, I ___."', speak: 'Can you draw a van? Yes, I can.', lang: 'en-US', options: ['can', 'is', 'am', 'do'], answerIndex: 0, explanation: 'Hỏi "Can you...?" → trả lời "Yes, I can."' },
            { prompt: 'Unit 8: Listen & choose:', speak: 'volleyball', lang: 'en-US', options: ['volleyball', 'village', 'van', 'violin'], answerIndex: 0, explanation: 'volleyball = bóng chuyền.' },
            { prompt: 'Reorder words: "a / can / I / rainbow / see / ."', options: ['I can see a rainbow.', 'Can I see rainbow a.', 'I see can a rainbow.', 'Rainbow a can see I.'], answerIndex: 0, explanation: 'Câu đúng: "I can see a rainbow."' }
          ]
        },
        {
          id: 'p2-tnxh',
          title: 'Tự nhiên & Xã hội Lớp 2: Khám phá quanh ta (12 câu)',
          subject: 'TN & XH',
          icon: '🌍',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Cơ quan nào giúp cơ thể chúng ta hô hấp (hít thở)?', options: ['Dạ dày', 'Phổi', 'Xương tay', 'Tai'], answerIndex: 1, explanation: 'Phổi là cơ quan chính của hệ hô hấp.' },
            { prompt: 'Mặt Trời mọc ở hướng nào vào buổi sáng?', options: ['Hướng Tây', 'Hướng Đông', 'Hướng Bắc', 'Hướng Nam'], answerIndex: 1, explanation: 'Mặt Trời mọc ở hướng Đông và lặn ở hướng Tây.' },
            { prompt: 'Cơ quan nào giúp tiêu hóa thức ăn?', options: ['Dạ dày và ruột', 'Tim', 'Phổi', 'Mắt'], answerIndex: 0, explanation: 'Dạ dày và ruột thuộc hệ tiêu hóa.' },
            { prompt: 'Một năm có mấy mùa ở miền Bắc Việt Nam?', options: ['2 mùa', '3 mùa', '4 mùa (Xuân, Hạ, Thu, Đông)', '5 mùa'], answerIndex: 2, explanation: 'Miền Bắc có 4 mùa rõ rệt: Xuân, Hạ, Thu, Đông.' },
            { prompt: 'Cây xanh cần gì để sống và phát triển?', options: ['Nước, ánh sáng, không khí và đất', 'Chỉ cần bóng tối', 'Chỉ cần cát khô', 'Không cần nước'], answerIndex: 0, explanation: 'Cây xanh cần nước, ánh sáng mặt trời, không khí và chất dinh dưỡng từ đất.' },
            { prompt: 'Khi đi xe máy cùng bố mẹ, em cần làm gì để an toàn?', options: ['Đội mũ bảo hiểm cài quai chắc chắn', 'Đứng lên trên yên xe', 'Không cần bám vào bố mẹ', 'Thò tay ra ngoài đường'], answerIndex: 0, explanation: 'Đội mũ bảo hiểm cài quai đúng quy cách giúp bảo vệ an toàn.' },
            { prompt: 'Cơ quan vận động của cơ thể gồm những bộ phận nào?', options: ['Bộ xương và hệ cơ', 'Tim và phổi', 'Mắt và tai', 'Dạ dày và gan'], answerIndex: 0, explanation: 'Bộ xương và hệ cơ phối hợp giúp cơ thể vận động.' },
            { prompt: 'Để bảo vệ cột sống không bị cong vẹo, khi ngồi học em cần:', options: ['Ngồi thẳng lưng, không tì ngực vào bàn', 'Nằm bò ra bàn viết', 'Ngồi nghiêng sang một bên', 'Cúi sát mặt xuống vở'], answerIndex: 0, explanation: 'Ngồi đúng tư thế giúp bảo vệ cột sống và đôi mắt.' },
            { prompt: 'Khi thấy đèn tín hiệu giao thông chuyển sang MÀU ĐỎ, người đi đường phải:', options: ['Dừng lại trước vạch dừng', 'Đi thật nhanh qua ngã tư', 'Rẽ trái ngay', 'Bấm còi liên tục'], answerIndex: 0, explanation: 'Đèn đỏ là tín hiệu bắt buộc dừng lại.' },
            { prompt: 'Con vật nào sau đây sống chủ yếu ở dưới nước?', options: ['Cá chép và tôm', 'Gà và vịt', 'Chó và mèo', 'Hươu và voi'], answerIndex: 0, explanation: 'Cá chép và tôm sống và hô hấp dưới nước.' },
            { prompt: 'Việc làm nào giúp bảo vệ môi trường xanh – sạch – đẹp?', options: ['Bỏ rác đúng nơi quy định và trồng cây xanh', 'Vứt vỏ bánh ra sân trường', 'Bẻ cành cây công viên', 'Xả rác xuống sông'], answerIndex: 0, explanation: 'Bỏ rác đúng chỗ và trồng cây giúp môi trường luôn sạch đẹp.' },
            { prompt: 'Khi ở nhà một mình, việc nào KHÔNG an toàn tuyệt đối không được làm?', options: ['Chơi nghịch ổ điện và bật bếp gas', 'Đọc sách trong phòng', 'Xếp gọn đồ chơi', 'Vẽ tranh trên bàn'], answerIndex: 0, explanation: 'Ổ điện và bếp gas rất nguy hiểm, trẻ nhỏ tuyệt đối không tự ý nghịch.' }
          ]
        },
        ...grade2Hk2Lessons
      ]
    },
    {
      grade: 3,
      title: 'Lớp 3',
      icon: '🌳',
      color: '#42A5F5',
      lessons: [
        {
          id: 'p3-math',
          title: 'Toán Lớp 3: Chu vi, Diện tích & Biểu thức (8 câu)',
          subject: 'Toán học',
          icon: '📐',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Tính giá trị biểu thức: 12 + 8 × 5 = ?', options: ['100', '52', '48', '60'], answerIndex: 1, explanation: 'Nhân chia trước, cộng trừ sau: 8 × 5 = 40; 12 + 40 = 52.' },
            { prompt: 'Một hình vuông có cạnh dài 6 cm. Chu vi hình vuông đó là:', options: ['12 cm', '24 cm', '36 cm', '18 cm'], answerIndex: 1, explanation: 'Chu vi hình vuông = cạnh × 4 = 6 × 4 = 24 cm.' },
            { prompt: 'Gấp 7 lên 6 lần rồi bớt đi 10, ta được:', options: ['32', '42', '22', '52'], answerIndex: 0, explanation: '7 × 6 = 42; 42 − 10 = 32.' },
            { prompt: 'Diện tích hình chữ nhật có chiều dài 8 cm, chiều rộng 5 cm là:', options: ['13 cm²', '26 cm²', '40 cm²', '35 cm²'], answerIndex: 2, explanation: 'Diện tích HCN = dài × rộng = 8 × 5 = 40 cm².' },
            { prompt: 'Tính: 124 × 3 = ?', options: ['362', '372', '382', '352'], answerIndex: 1, explanation: '124 × 3 = 372.' },
            { prompt: '1 giờ bằng bao nhiêu phút?', options: ['30 phút', '60 phút', '100 phút', '24 phút'], answerIndex: 1, explanation: '1 giờ = 60 phút.' },
            { prompt: 'Số La Mã "IX" biểu diễn số nào?', options: ['4', '9', '11', '6'], answerIndex: 1, explanation: 'X = 10, I đứng trước X nên IX = 10 − 1 = 9.' },
            { prompt: 'Tính: (25 + 15) : 4 = ?', options: ['10', '20', '8', '15'], answerIndex: 0, explanation: 'Trong ngoặc trước: 25 + 15 = 40; 40 : 4 = 10.' }
          ]
        },
        {
          id: 'p3-viet',
          title: 'Tiếng Việt Lớp 3: So sánh & Chính tả (6 câu)',
          subject: 'Tiếng Việt',
          icon: '✍️',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Câu "Mặt trăng tròn như chiếc đĩa bạc" dùng biện pháp nào?', options: ['So sánh', 'Đặt câu hỏi', 'Liệt kê', 'Cảm thán'], answerIndex: 0, explanation: 'Từ "như" dùng để so sánh mặt trăng với chiếc đĩa bạc.' },
            { prompt: 'Điền "tr" hay "ch":  ...ăn ...âu ngoài đồng', options: ['trăn trâu', 'chăn trâu', 'trăn châu', 'chăn châu'], answerIndex: 1, explanation: 'Viết đúng là "chăn trâu".' },
            { prompt: 'Từ nào cùng nghĩa với "siêng năng"?', options: ['lười biếng', 'chăm chỉ', 'nhút nhát', 'vội vàng'], answerIndex: 1, explanation: '"Chăm chỉ" đồng nghĩa với "siêng năng".' },
            { prompt: 'Câu "Ôi, bông hoa đẹp quá!" thuộc kiểu câu nào?', options: ['Câu kể', 'Câu hỏi', 'Câu cảm', 'Câu khiến'], answerIndex: 2, explanation: 'Có từ "Ôi", "quá" và dấu chấm than (!) → Câu cảm.' },
            { prompt: 'Chọn từ viết ĐÚNG chính tả:', options: ['ròng sông', 'dòng sông', 'giòng sông', 'dòng xông'], answerIndex: 1, explanation: '"Dòng sông" viết đúng với âm đầu "d" và "s".' },
            { prompt: 'Bộ phận trả lời câu hỏi "Ai?" trong câu "Bạn Lan đang vẽ tranh":', options: ['Bạn Lan', 'đang vẽ', 'vẽ tranh', 'tranh'], answerIndex: 0, explanation: 'Chủ ngữ trả lời câu hỏi "Ai?" là "Bạn Lan".' }
          ]
        },
        {
          id: 'p3-english',
          title: 'Tiếng Anh Lớp 3: Giao tiếp & Từ vựng (6 câu)',
          subject: 'Tiếng Anh',
          icon: '🇬🇧',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Chọn câu trả lời đúng: "How old are you?"', speak: 'How old are you?', lang: 'en-US', options: ['I am fine, thank you.', 'I am eight years old.', 'My name is Minh.', 'It is a book.'], answerIndex: 1, explanation: '"How old are you?" hỏi tuổi → "I am eight years old."' },
            { prompt: 'Từ nào là đồ dùng học tập?', options: ['Elephant', 'Pencil case', 'Kitchen', 'Sunny'], answerIndex: 1, explanation: '"Pencil case" là hộp bút.' },
            { prompt: '"What is your hobby?" — Chọn câu trả lời đúng:', options: ['I like swimming.', 'It is a ruler.', 'My name is Mai.', 'Yes, it is.'], answerIndex: 0, explanation: '"Hobby" là sở thích → "I like swimming."' },
            { prompt: '"May I come in?" dùng khi nào?', options: ['Xin phép vào lớp', 'Hỏi màu sắc', 'Hỏi tuổi', 'Chào tạm biệt'], answerIndex: 0, explanation: '"May I come in?" = Em vào lớp được không ạ?' },
            { prompt: 'Nơi nào có nhiều sách ở trường học?', options: ['Playground', 'Library', 'Gym', 'Music room'], answerIndex: 1, explanation: '"Library" = thư viện.' },
            { prompt: '"I play football at break time." — "break time" là gì?', options: ['Giờ ra chơi', 'Giờ đi ngủ', 'Bữa tối', 'Ngày nghỉ hè'], answerIndex: 0, explanation: '"Break time" = giờ ra chơi.' }
          ]
        }
      ]
    },
    {
      grade: 4,
      title: 'Lớp 4',
      icon: '🚀',
      color: '#5C6BC0',
      lessons: [
        {
          id: 'p4-math',
          title: 'Toán Lớp 4: Phân số, Dấu hiệu chia hết & TBC (8 câu)',
          subject: 'Toán học',
          icon: '🍕',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Tìm số trung bình cộng của 3 số: 12, 18 và 24.', options: ['16', '18', '20', '27'], answerIndex: 1, explanation: '(12 + 18 + 24) : 3 = 54 : 3 = 18.' },
            { prompt: 'Rút gọn phân số 12/18 thành phân số tối giản:', options: ['6/9', '4/6', '2/3', '3/4'], answerIndex: 2, explanation: 'Chia cả tử và mẫu cho 6 → 2/3.' },
            { prompt: 'Số nào chia hết cho cả 2 và 5?', options: ['125', '234', '450', '305'], answerIndex: 2, explanation: 'Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0 → 450.' },
            { prompt: 'Số nào chia hết cho 9?', options: ['124', '234', '316', '412'], answerIndex: 1, explanation: 'Tổng các chữ số của 234 là 2 + 3 + 4 = 9, chia hết cho 9.' },
            { prompt: 'Tính: 2/5 + 1/5 = ?', options: ['3/10', '3/5', '2/10', '1/5'], answerIndex: 1, explanation: 'Cùng mẫu số, cộng tử số: (2 + 1)/5 = 3/5.' },
            { prompt: '2 tấn 50 kg bằng bao nhiêu kg?', options: ['250 kg', '2050 kg', '2500 kg', '2005 kg'], answerIndex: 1, explanation: '1 tấn = 1000 kg → 2 tấn 50 kg = 2050 kg.' },
            { prompt: 'Tổng hai số là 50, hiệu hai số là 10. Số lớn là:', options: ['20', '30', '35', '40'], answerIndex: 1, explanation: 'Số lớn = (Tổng + Hiệu) : 2 = (50 + 10) : 2 = 30.' },
            { prompt: 'Góc vuông có số đo bằng bao nhiêu độ?', options: ['45°', '60°', '90°', '180°'], answerIndex: 2, explanation: 'Góc vuông luôn bằng 90°.' }
          ]
        },
        {
          id: 'p4-viet',
          title: 'Tiếng Việt Lớp 4: Luyện từ & Câu (6 câu)',
          subject: 'Tiếng Việt',
          icon: '✍️',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Trong câu "Chú chim hót líu lo trên cành cây", từ "hót" thuộc từ loại nào?', options: ['Danh từ', 'Động từ', 'Tính từ', 'Đại từ'], answerIndex: 1, explanation: '"Hót" chỉ hoạt động nên là Động từ.' },
            { prompt: 'Từ nào trái nghĩa với "dũng cảm"?', options: ['Gan dạ', 'Anh hùng', 'Nhút nhát', 'Mạnh mẽ'], answerIndex: 2, explanation: 'Trái nghĩa với "dũng cảm" là "nhút nhát".' },
            { prompt: 'Từ nào là Tính từ?', options: ['long lanh', 'chạy nhảy', 'học sinh', 'ngôi nhà'], answerIndex: 0, explanation: '"Long lanh" miêu tả tính chất/vẻ đẹp → Tính từ.' },
            { prompt: 'Câu "Ông mặt trời thức dậy sau lũy tre làng" dùng biện pháp nào?', options: ['Nhân hóa', 'Liệt kê', 'Điệp ngữ', 'Hỏi tu từ'], answerIndex: 0, explanation: 'Gọi mặt trời là "ông" và "thức dậy" như con người → Nhân hóa.' },
            { prompt: 'Từ "xinh xắn" thuộc loại từ nào?', options: ['Từ đơn', 'Từ láy', 'Từ ghép đẳng lập', 'Số từ'], answerIndex: 1, explanation: '"Xinh xắn" có âm đầu "x" lặp lại → Từ láy.' },
            { prompt: 'Thành ngữ "Có công mài sắt, có ngày nên kim" khuyên chúng ta điều gì?', options: ['Kiên trì, nhẫn nại sẽ thành công', 'Làm việc thật nhanh', 'Chỉ cần may mắn', 'Không cần cố gắng'], answerIndex: 0, explanation: 'Khuyên con người kiên trì, bền bỉ sẽ đạt được thành công.' }
          ]
        },
        {
          id: 'p4-lsdl',
          title: 'Lịch sử & Địa lý Lớp 4: Việt Nam quê hương em (6 câu)',
          subject: 'Lịch sử & Địa lý',
          icon: '🗺️',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Thủ đô của nước Việt Nam là thành phố nào?', options: ['TP. Hồ Chí Minh', 'Đà Nẵng', 'Hà Nội', 'Huế'], answerIndex: 2, explanation: 'Hà Nội là Thủ đô của nước CHXHCN Việt Nam.' },
            { prompt: 'Đỉnh Phan-xi-păng ("Nóc nhà Đông Dương") thuộc dãy núi nào?', options: ['Trường Sơn', 'Hoàng Liên Sơn', 'Bạch Mã', 'Tam Đảo'], answerIndex: 1, explanation: 'Đỉnh Phan-xi-păng (3.143 m) thuộc dãy Hoàng Liên Sơn.' },
            { prompt: 'Đồng bằng lớn nhất nước ta là đồng bằng nào?', options: ['Đồng bằng Bắc Bộ', 'Đồng bằng Nam Bộ', 'Đồng bằng duyên hải miền Trung', 'Tây Nguyên'], answerIndex: 1, explanation: 'Đồng bằng Nam Bộ là đồng bằng lớn nhất nước ta, vựa lúa số 1.' },
            { prompt: 'Ai là vị vua dời đô từ Hoa Lư về Thăng Long năm 1010?', options: ['Đinh Bộ Lĩnh', 'Lý Công Uẩn (Lý Thái Tổ)', 'Ngô Quyền', 'Lê Lợi'], answerIndex: 1, explanation: 'Năm 1010, vua Lý Thái Tổ ban Chiếu dời đô về thành Đại La và đổi tên là Thăng Long.' },
            { prompt: 'Chiến thắng Bạch Đằng năm 938 gắn với tên tuổi vị anh hùng nào?', options: ['Ngô Quyền', 'Quang Trung', 'Hai Bà Trưng', 'Bà Triệu'], answerIndex: 0, explanation: 'Ngô Quyền lãnh đạo chiến thắng Bạch Đằng năm 938, chấm dứt hơn 1000 năm Bắc thuộc.' },
            { prompt: 'Vịnh Hạ Long nằm ở tỉnh nào?', options: ['Hải Phòng', 'Quảng Ninh', 'Khánh Hòa', 'Thanh Hóa'], answerIndex: 1, explanation: 'Vịnh Hạ Long (Di sản thiên nhiên thế giới) thuộc tỉnh Quảng Ninh.' }
          ]
        },
        ...grade4ExtraLessons
      ]
    },
    {
      grade: 5,
      title: 'Lớp 5',
      icon: '🏆',
      color: '#AB47BC',
      lessons: [
        {
          id: 'p5-math',
          title: 'Toán Lớp 5: Thập phân, Tỉ số % & Chuyển động (8 câu)',
          subject: 'Toán học',
          icon: '⚡',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Lớp có 40 học sinh, 25% là học sinh giỏi Toán. Số học sinh giỏi Toán là:', options: ['8 học sinh', '10 học sinh', '12 học sinh', '15 học sinh'], answerIndex: 1, explanation: '40 × 25 : 100 = 10 (học sinh).' },
            { prompt: 'Ô tô đi vận tốc 50 km/giờ trong 2,5 giờ. Quãng đường đi được là:', options: ['100 km', '125 km', '150 km', '120 km'], answerIndex: 1, explanation: 'S = v × t = 50 × 2,5 = 125 km.' },
            { prompt: 'Diện tích tam giác có đáy 10 cm và chiều cao 6 cm là:', options: ['60 cm²', '30 cm²', '16 cm²', '20 cm²'], answerIndex: 1, explanation: 'S = (10 × 6) : 2 = 30 cm².' },
            { prompt: 'Viết phân số 3/4 dưới dạng số thập phân:', options: ['0,25', '0,5', '0,75', '0,34'], answerIndex: 2, explanation: '3 : 4 = 0,75.' },
            { prompt: 'Chu vi hình tròn có bán kính r = 5 cm là (lấy π = 3,14):', options: ['15,7 cm', '31,4 cm', '78,5 cm', '25 cm'], answerIndex: 1, explanation: 'C = r × 2 × 3,14 = 5 × 2 × 3,14 = 31,4 cm.' },
            { prompt: 'Thể tích hình lập phương có cạnh 4 cm là:', options: ['16 cm³', '48 cm³', '64 cm³', '32 cm³'], answerIndex: 2, explanation: 'V = 4 × 4 × 4 = 64 cm³.' },
            { prompt: 'Tính: 12,5 + 7,75 = ?', options: ['19,25', '20,25', '20,15', '19,85'], answerIndex: 1, explanation: '12,50 + 7,75 = 20,25.' },
            { prompt: 'Một người đi quãng đường 90 km hết 2 giờ. Vận tốc của người đó là:', options: ['40 km/giờ', '45 km/giờ', '50 km/giờ', '180 km/giờ'], answerIndex: 1, explanation: 'v = S : t = 90 : 2 = 45 km/giờ.' }
          ]
        },
        {
          id: 'p5-science',
          title: 'Khoa học & Lịch sử Lớp 5 (6 câu)',
          subject: 'Khoa học',
          icon: '🔬',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Nước tồn tại ở những thể nào trong tự nhiên?', options: ['Chỉ thể lỏng', 'Lỏng và rắn', 'Lỏng, rắn và khí', 'Khí và rắn'], answerIndex: 2, explanation: 'Nước có 3 thể: Lỏng, Rắn (nước đá) và Khí (hơi nước).' },
            { prompt: 'Nguồn năng lượng nào là năng lượng tái tạo (sạch)?', options: ['Than đá', 'Dầu mỏ', 'Năng lượng mặt trời và gió', 'Khí đốt'], answerIndex: 2, explanation: 'Năng lượng mặt trời và gió sạch và có thể tái tạo.' },
            { prompt: 'Vật nào sau đây dẫn điện tốt?', options: ['Nhựa', 'Gỗ khô', 'Đồng và nhôm', 'Cao su'], answerIndex: 2, explanation: 'Kim loại như đồng, nhôm dẫn điện tốt.' },
            { prompt: 'Chiến thắng Điện Biên Phủ lừng lẫy năm châu diễn ra vào năm nào?', options: ['1945', '1954', '1975', '1968'], answerIndex: 1, explanation: 'Chiến thắng Điện Biên Phủ ngày 7/5/1954.' },
            { prompt: 'Quá trình cây xanh dùng ánh sáng mặt trời tạo ra chất hữu cơ và khí ô-xi gọi là gì?', options: ['Quang hợp', 'Bay hơi', 'Đông đặc', 'Ngưng tụ'], answerIndex: 0, explanation: 'Quang hợp giúp cây tạo dinh dưỡng và nhả khí O₂.' },
            { prompt: 'Ngày 2/9/1945 gắn với sự kiện trọng đại nào?', options: ['Bác Hồ đọc Tuyên ngôn Độc lập khai sinh nước VNDCCH', 'Giải phóng miền Nam', 'Chiến thắng Bạch Đằng', 'Dời đô về Thăng Long'], answerIndex: 0, explanation: 'Ngày 2/9/1945 tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập.' }
          ]
        },
        {
          id: 'p5-english',
          title: 'Tiếng Anh Lớp 5: Ngữ pháp & Giao tiếp (6 câu)',
          subject: 'Tiếng Anh',
          icon: '🇬🇧',
          type: 'quiz',
          stars: 3,
          questions: [
            { prompt: 'Điền từ đúng: "She ___ to school by bike every day."', options: ['go', 'goes', 'going', 'went'], answerIndex: 1, explanation: 'Ngôi thứ 3 số ít "She" ở hiện tại đơn → goes.' },
            { prompt: '"I would like to be a ___." (bác sĩ)', options: ['teacher', 'pilot', 'doctor', 'architect'], answerIndex: 2, explanation: '"Doctor" = bác sĩ.' },
            { prompt: 'Chọn thì quá khứ đúng: "Yesterday, I ___ to the zoo."', options: ['go', 'goes', 'went', 'going'], answerIndex: 2, explanation: 'Yesterday (hôm qua) dùng quá khứ đơn của go là went.' },
            { prompt: '"How often do you read English books?" — Chọn câu trả lời phù hợp:', options: ['Twice a week.', 'In the library.', 'By bus.', 'It is sunny.'], answerIndex: 0, explanation: '"How often" hỏi tần suất → "Twice a week." (2 lần/tuần).' },
            { prompt: '"What will the weather be like tomorrow?" — "It will be ___." (có nắng)', options: ['sunny', 'rainy', 'windy', 'cloudy'], answerIndex: 0, explanation: '"Sunny" = có nắng.' },
            { prompt: 'Từ nào chỉ mùa xuân?', options: ['Summer', 'Autumn', 'Winter', 'Spring'], answerIndex: 3, explanation: '"Spring" = mùa xuân.' }
          ]
        },
        ...grade5ExtraLessons
      ]
    }
  ]
};
