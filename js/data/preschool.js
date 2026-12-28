// Kho kiến thức Mầm non (3 - 5 tuổi) — Đã mở rộng 8-10 câu/bài để bé luyện tập sâu
import { preschoolStorySafetyCategory } from './preschoolStoriesSafety.js';
export const preschoolData = {
  id: 'preschool',
  title: 'Mầm non',
  ageRange: '3 – 5 tuổi',
  subtitle: 'Vừa học vừa chơi • Phát triển tư duy',
  mascot: '🧸',
  themeColor: '#FF7A59',
  bgGradient: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
  categories: [
    {
      id: 'mn-sieu-tri-tue',
      title: '🏆 Siêu Trí Tuệ Nhí (Trường Mầm Non Mậu Lương)',
      badge: '27 câu chính thức',
      icon: '🏆',
      color: '#EF4444',
      description: 'Bộ 27 câu hỏi Cuộc thi "Siêu Trí Tuệ" (2025–2026) kèm hình vẽ trực quan & giọng đọc giúp bé nhớ sâu',
      lessons: [
        {
          id: 'mn-stt-mauluong-27',
          title: 'Cuộc thi Siêu Trí Tuệ Nhí — Trọn bộ 27 câu có hình minh họa',
          icon: '🏆',
          type: 'image-choice',
          keepExact: true,
          stars: 3,
          parentTip: 'Bộ 27 câu hỏi chuẩn cuộc thi Siêu Trí Tuệ Trường Mầm Non Mậu Lương. Ba mẹ cho bé nghe câu hỏi và tự bấm chọn đáp án để luyện phản xạ tự tin trên sân khấu nhé!',
          questions: [
            {
              prompt: 'Câu 1: Các con đang tham gia cuộc thi gì?',
              speak: 'Câu 1: Các con đang tham gia cuộc thi gì nào?',
              options: [
                { id: 'a', visual: '🏃', label: '1. Runs Kid' },
                { id: 'b', visual: '⚽', label: '2. Ngày Hội Thể Thao' },
                { id: 'c', visual: '🏆', label: '3. Siêu Trí Tuệ' }
              ],
              answer: 'c',
              feedback: 'Chính xác! Chúng mình đang tham gia cuộc thi Siêu Trí Tuệ!'
            },
            {
              prompt: 'Câu 2: Những hoạt động: Thức dậy, thể dục, đi học... diễn ra vào thời điểm nào trong ngày?',
              speak: 'Câu 2: Những hoạt động sau đây: Thức dậy, thể dục, đi học, nói về thời điểm nào diễn ra trong ngày?',
              options: [
                { id: 'a', visual: '☀️', label: '1. Buổi sáng' },
                { id: 'b', visual: '⛅', label: '2. Buổi chiều' },
                { id: 'c', visual: '🌙', label: '3. Buổi tối' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Thức dậy, tập thể dục và đi học là vào buổi sáng!'
            },
            {
              prompt: 'Câu 3: Khi tham gia giao thông, hành động nào sau đây là KHÔNG AN TOÀN?',
              speak: 'Câu 3: Khi tham gia giao thông, hành động nào sau đây là không an toàn?',
              options: [
                { id: 'a', visual: '⚠️', label: '1. Không đội mũ bảo hiểm' },
                { id: 'b', visual: '🚶‍♂️', label: '2. Mẹ dắt tay đi qua đường' },
                { id: 'c', visual: '🧢', label: '3. Đội mũ bảo hiểm' }
              ],
              answer: 'a',
              feedback: 'Giỏi lắm! Không đội mũ bảo hiểm khi đi xe máy là rất không an toàn.'
            },
            {
              prompt: 'Câu 4: Vitamin A có tác dụng chính trên bộ phận nào trên cơ thể?',
              speak: 'Câu 4: Vitamin A có tác dụng chính trên bộ phận nào trên cơ thể?',
              options: [
                { id: 'a', visual: '👀', label: '1. Mắt' },
                { id: 'b', visual: '👄', label: '2. Miệng' },
                { id: 'c', visual: '👃', label: '3. Mũi' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Vitamin A giúp đôi mắt của con luôn sáng khỏe!'
            },
            {
              prompt: 'Câu 5: Khi đi tắm biển con nên đi cùng ai?',
              speak: 'Câu 5: Khi đi tắm biển con nên đi cùng ai?',
              options: [
                { id: 'a', visual: '👶', label: '1. Đi một mình' },
                { id: 'b', visual: '👨‍👩‍👧', label: '2. Đi cùng bố mẹ hoặc người lớn' },
                { id: 'c', visual: '👫', label: '3. Đi cùng bạn nhỏ' }
              ],
              answer: 'b',
              feedback: 'Rất ngoan! Đi tắm biển luôn phải đi cùng bố mẹ hoặc người lớn để đảm bảo an toàn.'
            },
            {
              prompt: 'Câu 6: Điều gì giúp cơ thể khỏe mạnh và cao lớn hơn?',
              speak: 'Câu 6: Điều gì giúp cơ thể khỏe mạnh và cao lớn hơn?',
              options: [
                { id: 'a', visual: '🧁', label: '1. Chỉ ăn bánh kẹo' },
                { id: 'b', visual: '🍎', label: '2. Ăn uống đủ chất' },
                { id: 'c', visual: '🌙', label: '3. Thức khuya mỗi ngày' }
              ],
              answer: 'b',
              feedback: 'Tuyệt vời! Ăn uống đủ chất giúp cơ thể con khỏe mạnh và mau cao lớn!'
            },
            {
              prompt: 'Câu 7: Nghe câu đố: "Không phải gừng / Mà rất cay / Bằng ngón tay / Mặc áo đỏ" — Là quả gì?',
              speak: 'Câu 7: Bé hãy nghe câu đố sau: Không phải gừng, mà rất cay, bằng ngón tay, mặc áo đỏ. Đố bé là quả gì?',
              options: [
                { id: 'a', visual: '🌶️', label: '1. Quả ớt' },
                { id: 'b', visual: '⚽', label: '2. Quả bóng' },
                { id: 'c', visual: '🍅', label: '3. Quả gấc' }
              ],
              answer: 'a',
              feedback: 'Chuẩn luôn! Quả ớt nhỏ bằng ngón tay, màu đỏ và rất cay!'
            },
            {
              prompt: 'Câu 8: Hình gì có 3 cạnh, 3 góc giống như mái nhà?',
              speak: 'Câu 8: Hình gì có ba cạnh, ba góc giống như mái nhà?',
              options: [
                { id: 'a', visual: '🔺', label: '1. Hình tam giác' },
                { id: 'b', visual: '🔴', label: '2. Hình tròn' },
                { id: 'c', visual: '🟦', label: '3. Hình vuông' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Hình tam giác có 3 cạnh và 3 góc giống hệt mái nhà!'
            },
            {
              prompt: 'Câu 9: Trong hình ảnh sau đây có tất cả bao nhiêu con vật?',
              speak: 'Câu 9: Con hãy chỉ tay đếm xem trong hình ảnh dưới đây có tất cả bao nhiêu con vật nhé!',
              scene: { kind: 'count-animals', items: ['🐶', '🐱', '🐰', '🐘', '🦒', '🦆', '🐻'] },
              options: [
                { id: 'a', visual: '6️⃣', label: '1. 6 con vật' },
                { id: 'b', visual: '5️⃣', label: '2. 5 con vật' },
                { id: 'c', visual: '7️⃣', label: '3. 7 con vật' }
              ],
              answer: 'c',
              feedback: 'Đếm giỏi quá! Trong tranh có tất cả 7 con vật: chó, mèo, thỏ, voi, hươu, vịt và gấu!'
            },
            {
              prompt: 'Câu 10: Hình ảnh nào sau đây là Quốc kỳ của nước Việt Nam?',
              speak: 'Câu 10: Hình ảnh nào sau đây là Quốc kỳ của nước Việt Nam?',
              options: [
                { id: 'a', visual: '🇻🇳', label: '1. Lá cờ Việt Nam' },
                { id: 'b', visual: '🇺🇸', label: '2. Lá cờ nước Mỹ' },
                { id: 'c', visual: '🇫🇷', label: '3. Lá cờ nước Pháp' }
              ],
              answer: 'a',
              feedback: 'Tự hào quá! Quốc kỳ nước Việt Nam là lá cờ đỏ sao vàng năm cánh!'
            },
            {
              prompt: 'Câu 11: Đồ vật nào dùng để chở đồ và người đi lại trên đường?',
              speak: 'Câu 11: Đồ vật nào dùng để chở đồ và người đi lại trên đường?',
              options: [
                { id: 'a', visual: '🚗', label: '1. Xe cộ' },
                { id: 'b', visual: '🪥', label: '2. Bàn chải đánh răng' },
                { id: 'c', visual: '🤖', label: '3. Đồ chơi' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Xe cộ dùng để chở người và hàng hóa đi lại trên đường.'
            },
            {
              prompt: 'Câu 12: Đồ vật nào TAN ĐƯỢC trong nước?',
              speak: 'Câu 12: Đồ vật nào tan được trong nước?',
              options: [
                { id: 'a', visual: '🧊', label: '1. Đường' },
                { id: 'b', visual: '🪨', label: '2. Sỏi' },
                { id: 'c', visual: '🏖️', label: '3. Cát' }
              ],
              answer: 'a',
              feedback: 'Rất thông minh! Đường tan được trong nước, còn sỏi và cát thì không tan.'
            },
            {
              prompt: 'Câu 13: Con có 3 quả táo, ăn một quả thì còn mấy quả táo?',
              speak: 'Câu 13: Con có ba quả táo, ăn một quả thì còn mấy quả táo?',
              scene: { kind: 'apple-subtract', total: 3, eaten: 1 },
              options: [
                { id: 'a', visual: '2️⃣', label: '1. 2 quả táo' },
                { id: 'b', visual: '3️⃣', label: '2. 3 quả táo' },
                { id: 'c', visual: '1️⃣', label: '3. 1 quả táo' }
              ],
              answer: 'a',
              feedback: 'Giỏi lắm! 3 quả táo ăn đi 1 quả thì còn lại 2 quả táo!'
            },
            {
              prompt: 'Câu 14: Hình nào KHÔNG có cạnh?',
              speak: 'Câu 14: Hình nào không có cạnh?',
              options: [
                { id: 'a', visual: '🔴', label: '1. Hình tròn' },
                { id: 'b', visual: '🟦', label: '2. Hình vuông' },
                { id: 'c', visual: '🔺', label: '3. Hình tam giác' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Hình tròn lăn được vì không có cạnh và không có góc!'
            },
            {
              prompt: 'Câu 15: Trang phục truyền thống của người Việt Nam, thường mặc vào dịp Tết, lễ hội là gì?',
              speak: 'Câu 15: Trang phục truyền thống của người Việt Nam, thường mặc vào dịp Tết, lễ hội là gì?',
              options: [
                { id: 'a', visual: '👕', label: '1. Quần áo' },
                { id: 'b', visual: '👗', label: '2. Váy' },
                { id: 'c', visual: '👘', label: '3. Áo dài' }
              ],
              answer: 'c',
              feedback: 'Đúng rồi! Áo dài là trang phục truyền thống tuyệt đẹp của người Việt Nam!'
            },
            {
              prompt: 'Câu 16: Khi có nhiều khói trong phòng, con nên đi như thế nào?',
              speak: 'Câu 16: Khi có nhiều khói trong phòng, con nên đi như thế nào?',
              options: [
                { id: 'a', visual: '🙇', label: '1. Cúi thấp người và đi men sát tường' },
                { id: 'b', visual: '⚠️', label: '2. Chen lấn xô đẩy' },
                { id: 'c', visual: '🚶‍♂️', label: '3. Đi từ từ theo hàng' }
              ],
              answer: 'a',
              feedback: 'Kỹ năng thoát hiểm rất chuẩn! Khói bay lên cao nên phải cúi thấp người và đi men sát tường.'
            },
            {
              prompt: 'Câu 17: Con vật nào thường xuất hiện trong truyện cổ tích với tính cách tham lam, độc ác và hay bắt nạt các bạn nhỏ?',
              speak: 'Câu 17: Con vật nào thường xuất hiện trong các câu chuyện cổ tích với tính cách tham lam, độc ác và hay bắt nạt các bạn nhỏ?',
              options: [
                { id: 'a', visual: '🐺', label: '1. Con sói' },
                { id: 'b', visual: '🐱', label: '2. Con mèo' },
                { id: 'c', visual: '🐥', label: '3. Con gà' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Trong truyện Cô bé quàng khăn đỏ hay Ba chú heo con, con sói rất gian ác và tham lam.'
            },
            {
              prompt: 'Câu 18: Đâu KHÔNG PHẢI là hình ảnh bảo vệ môi trường?',
              speak: 'Câu 18: Đâu không phải là hành động bảo vệ môi trường?',
              options: [
                { id: 'a', visual: '⚠️', label: '1. Vứt rác vào gốc cây' },
                { id: 'b', visual: '🌳', label: '2. Trồng nhiều cây xanh' },
                { id: 'c', visual: '🗑️', label: '3. Bỏ rác vào thùng' }
              ],
              answer: 'a',
              feedback: 'Rất chuẩn! Vứt rác vào gốc cây làm bẩn môi trường; con luôn nhớ bỏ rác đúng thùng nhé!'
            },
            {
              prompt: 'Câu 19: Trong các biển báo sau, biển báo nào dành cho NGƯỜI ĐI BỘ?',
              speak: 'Câu 19: Trong các biển báo dưới đây, biển báo nào dành cho người đi bộ?',
              options: [
                { id: 'a', visual: '🚶‍♂️', label: '1. Hình 1 (Người đi bộ)' },
                { id: 'b', visual: '⛔', label: '2. Hình 2 (Cấm đi ngược chiều)' },
                { id: 'c', visual: '⚠️', label: '3. Hình 3 (Cảnh báo nguy hiểm)' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Biển báo màu xanh dương có hình người đang bước đi là biển dành cho người đi bộ!'
            },
            {
              prompt: 'Câu 20: Kĩ năng kiểm soát hành động của bản thân nào KHÔNG ĐÚNG?',
              speak: 'Câu 20: Kĩ năng kiểm soát hành động của bản thân nào sau đây là không đúng?',
              options: [
                { id: 'a', visual: '😭', label: '1. Hét to, khóc nhè' },
                { id: 'b', visual: '😊', label: '2. Cười' },
                { id: 'c', visual: '👫', label: '3. Chơi đoàn kết với bạn' }
              ],
              answer: 'a',
              feedback: 'Ngoan lắm! Khi chưa vừa ý, con hít thở sâu và nói nhẹ nhàng, không hét to hay khóc nhè nhé!'
            },
            {
              prompt: 'Câu 21: Thành phố nào là thủ đô của Việt Nam?',
              speak: 'Câu 21: Thành phố nào là thủ đô của Việt Nam?',
              options: [
                { id: 'a', visual: '🇻🇳', label: '1. Thành phố Hà Nội' },
                { id: 'b', visual: '🏙️', label: '2. Thành phố Hồ Chí Minh' },
                { id: 'c', visual: '🚢', label: '3. Thành phố Hải Phòng' }
              ],
              answer: 'a',
              feedback: 'Xuất sắc! Thủ đô của nước Việt Nam mình là Thành phố Hà Nội!'
            },
            {
              prompt: 'Câu 22: Câu thơ dưới đây có trong bài thơ nào?',
              speak: 'Câu 22: Nghỉ hè với bố, bé ra biển chơi, tưởng rằng biển nhỏ, mà to bằng trời. Câu thơ đó có trong bài thơ nào?',
              scene: { kind: 'poem-card', lines: ['Nghỉ hè với bố / Bé ra biển chơi', 'Tưởng rằng biển nhỏ / Mà to bằng trời...'] },
              options: [
                { id: 'a', visual: '🌊', label: '1. Bài thơ: Bé nhìn biển' },
                { id: 'b', visual: '🏖️', label: '2. Bài thơ: Bãi biển quê em' },
                { id: 'c', visual: '🏝️', label: '3. Bài thơ: Sóng biển' }
              ],
              answer: 'a',
              feedback: 'Thuộc thơ giỏi quá! Đó là bài thơ nổi tiếng "Bé nhìn biển" của nhà thơ Trần Mạnh Hảo!'
            },
            {
              prompt: 'Câu 23: Có 6 quả táo, cô tách làm 2 phần bằng nhau như hình vẽ. Hỏi mỗi phần có bao nhiêu quả táo?',
              speak: 'Câu 23: Có sáu quả táo, cô tách làm hai phần bằng nhau như trên hình vẽ. Hỏi mỗi phần sẽ có bao nhiêu quả táo?',
              scene: { kind: 'apple-split', perGroup: 3 },
              options: [
                { id: 'a', visual: '3️⃣', label: '1. 3 quả' },
                { id: 'b', visual: '2️⃣', label: '2. 2 quả' },
                { id: 'c', visual: '4️⃣', label: '3. 4 quả' }
              ],
              answer: 'a',
              feedback: 'Chuẩn luôn! 6 quả táo tách đều thành 2 phần thì mỗi phần có đúng 3 quả táo!'
            },
            {
              prompt: 'Câu 24: "Elephant" là con vật nào?',
              speak: 'Câu 24: Từ tiếng Anh Elephant là con vật nào?',
              options: [
                { id: 'a', visual: '🐶', label: '1. Con chó' },
                { id: 'b', visual: '🐟', label: '2. Con cá' },
                { id: 'c', visual: '🐘', label: '3. Con voi' }
              ],
              answer: 'c',
              feedback: 'Giỏi tiếng Anh quá! Elephant (/ˈelɪfənt/) là Con voi!'
            },
            {
              prompt: 'Câu 25: Số nào đứng SAU số 4?',
              speak: 'Câu 25: Số nào đứng ngay sau số bốn?',
              options: [
                { id: 'a', visual: '3️⃣', label: '1. Số 3' },
                { id: 'b', visual: '5️⃣', label: '2. Số 5' },
                { id: 'c', visual: '2️⃣', label: '3. Số 2' }
              ],
              answer: 'b',
              feedback: 'Chính xác! 1, 2, 3, 4 rồi đến số 5!'
            },
            {
              prompt: 'Câu 26: Trong câu chuyện "Giọt nước tí xíu", Bạn Tí Xíu đã biến thành gì để bay lên trời?',
              speak: 'Câu 26: Trong câu chuyện Giọt nước tí xíu, bạn Tí Xíu đã biến thành gì để bay lên trời?',
              options: [
                { id: 'a', visual: '🐦', label: '1. Biến thành con chim và bay lên trời' },
                { id: 'b', visual: '🚀', label: '2. Biến thành siêu nhân và bay lên trời' },
                { id: 'c', visual: '☁️', label: '3. Biến thành hơi nước và bay lên trời' }
              ],
              answer: 'c',
              feedback: 'Nhớ chuyện siêu quá! Được ông Mặt Trời chiếu nắng ấm, Tí Xíu biến thành hơi nước bay lên tạo thành đám mây!'
            },
            {
              prompt: 'Câu 27: Đây là hình ảnh của trò chơi dân gian nào?',
              speak: 'Câu 27: Nhìn tranh nhé! Đây là hình ảnh của trò chơi dân gian nào?',
              scene: { kind: 'folk-game' },
              options: [
                { id: 'a', visual: '🙈', label: '1. Bịt mắt bắt dê' },
                { id: 'b', visual: '👏', label: '2. Nu na nu nống' },
                { id: 'c', visual: '🐱', label: '3. Mèo đuổi chuột' }
              ],
              answer: 'a',
              feedback: 'Hoan hô Siêu Trí Tuệ Nhí! Đó chính là trò chơi dân gian Bịt mắt bắt dê!'
            }
          ]
        }
      ]
    },
    {
      id: 'mn-thinking',
      title: 'Phát triển tư duy nền tảng',
      badge: '8–10 câu / bài',
      icon: '🧠',
      color: '#FF7A59',
      description: 'So sánh, phân loại, tìm quy luật và rèn trí nhớ hình ảnh',
      lessons: [
        {
          id: 'mn-compare',
          title: 'So sánh To – Nhỏ, Cao – Thấp, Nhiều – Ít (10 câu)',
          icon: '🐘',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Con vật nào TO HƠN?',
              speak: 'Bé hãy chọn xem con vật nào to hơn nhé!',
              options: [
                { id: 'a', visual: '🐘', label: 'Con voi', size: 'lg' },
                { id: 'b', visual: '🐭', label: 'Con chuột', size: 'sm' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Con voi to hơn con chuột rất nhiều!'
            },
            {
              prompt: 'Bên nào có NHIỀU QUẢ TÁO HƠN?',
              speak: 'Bé hãy đếm xem bên nào có nhiều quả táo hơn nào!',
              options: [
                { id: 'a', visual: '🍎🍎', label: '2 quả táo' },
                { id: 'b', visual: '🍎🍎🍎🍎🍎', label: '5 quả táo' }
              ],
              answer: 'b',
              feedback: 'Giỏi lắm! 5 quả táo nhiều hơn 2 quả táo.'
            },
            {
              prompt: 'Quả nào NHỎ HƠN?',
              speak: 'Quả dưa hấu và quả dâu tây, quả nào nhỏ hơn?',
              options: [
                { id: 'a', visual: '🍉', label: 'Dưa hấu', size: 'lg' },
                { id: 'b', visual: '🍓', label: 'Dâu tây', size: 'sm' }
              ],
              answer: 'b',
              feedback: 'Chính xác! Quả dâu tây nhỏ xinh hơn quả dưa hấu.'
            },
            {
              prompt: 'Vật nào CAO HƠN?',
              speak: 'Giữa cây cổ thụ và bông hoa nhỏ, vật nào cao hơn?',
              options: [
                { id: 'a', visual: '🌳', label: 'Cây to', size: 'lg' },
                { id: 'b', visual: '🌼', label: 'Bông hoa', size: 'sm' }
              ],
              answer: 'a',
              feedback: 'Tuyệt vời! Cây to vươn cao hơn bông hoa nhiều lắm.'
            },
            {
              prompt: 'Bên nào có ÍT NGÔI SAO HƠN?',
              speak: 'Bé nhìn kỹ nhé, bên nào có ít ngôi sao hơn?',
              options: [
                { id: 'a', visual: '⭐', label: '1 ngôi sao' },
                { id: 'b', visual: '⭐⭐⭐⭐', label: '4 ngôi sao' }
              ],
              answer: 'a',
              feedback: 'Chuẩn luôn! 1 ngôi sao ít hơn 4 ngôi sao.'
            },
            {
              prompt: 'Phương tiện nào DÀI HƠN?',
              speak: 'Giữa đoàn tàu hỏa và xe đạp, phương tiện nào dài hơn?',
              options: [
                { id: 'a', visual: '🚂🚃🚃🚃', label: 'Đoàn tàu hỏa' },
                { id: 'b', visual: '🚲', label: 'Xe đạp' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Đoàn tàu hỏa có nhiều toa nên rất dài.'
            },
            {
              prompt: 'Con vật nào CHẠY NHANH HƠN?',
              speak: 'Giữa bạn báo đốm và bạn ốc sên, bạn nào chạy nhanh hơn?',
              options: [
                { id: 'a', visual: '🐆', label: 'Báo đốm' },
                { id: 'b', visual: '🐌', label: 'Ốc sên' }
              ],
              answer: 'a',
              feedback: 'Xuất sắc! Báo đốm chạy siêu nhanh, còn ốc sên bò chậm.'
            },
            {
              prompt: 'Đồ vật nào NẶNG HƠN?',
              speak: 'Giữa chiếc ô tô và chiếc lông vũ, vật nào nặng hơn?',
              options: [
                { id: 'a', visual: '🚗', label: 'Chiếc ô tô' },
                { id: 'b', visual: '🪶', label: 'Chiếc lông vũ' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Chiếc ô tô rất nặng, còn lông vũ nhẹ bẫng.'
            },
            {
              prompt: 'Món nào LẠNH HƠN?',
              speak: 'Giữa que kem và bát súp nóng, món nào lạnh hơn?',
              options: [
                { id: 'a', visual: '🍦', label: 'Que kem mát lạnh' },
                { id: 'b', visual: '🍲', label: 'Bát súp nóng' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Que kem mát lạnh hơn bát súp nóng.'
            },
            {
              prompt: 'Bạn nào THẤP HƠN?',
              speak: 'Giữa bạn hươu cao cổ và bạn thỏ, bạn nào thấp hơn?',
              options: [
                { id: 'a', visual: '🦒', label: 'Hươu cao cổ', size: 'lg' },
                { id: 'b', visual: '🐰', label: 'Bạn thỏ', size: 'sm' }
              ],
              answer: 'b',
              feedback: 'Hoan hô! Bé đã hoàn thành xuất sắc 10 câu so sánh!'
            }
          ]
        },
        {
          id: 'mn-classify',
          title: 'Phân loại: Con vật & Hoa quả (8 thẻ)',
          icon: '🧺',
          type: 'drag-classify',
          stars: 3,
          instruction: 'Bé hãy xếp tất cả 8 hình vào đúng 2 giỏ: Con vật và Hoa quả nhé!',
          speak: 'Bé hãy kéo hoặc chạm để xếp tám hình vào đúng giỏ con vật và giỏ hoa quả nhé!',
          bins: [
            { id: 'animal', label: 'Con vật', icon: '🐾', color: '#FFB74D' },
            { id: 'fruit', label: 'Hoa quả', icon: '🍎', color: '#81C784' }
          ],
          items: [
            { id: 'i1', visual: '🐶', label: 'Chú chó', bin: 'animal' },
            { id: 'i2', visual: '🍌', label: 'Quả chuối', bin: 'fruit' },
            { id: 'i3', visual: '🐱', label: 'Chú mèo', bin: 'animal' },
            { id: 'i4', visual: '🍇', label: 'Chùm nho', bin: 'fruit' },
            { id: 'i5', visual: '🐰', label: 'Chú thỏ', bin: 'animal' },
            { id: 'i6', visual: '🍊', label: 'Quả cam', bin: 'fruit' },
            { id: 'i7', visual: '🐘', label: 'Chú voi', bin: 'animal' },
            { id: 'i8', visual: '🍉', label: 'Dưa hấu', bin: 'fruit' }
          ]
        },
        {
          id: 'mn-pattern',
          title: 'Tìm quy luật & Hình khác biệt (8 câu)',
          icon: '🧩',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Hình tiếp theo là gì?  🔴 🔵 🔴 🔵 ❓',
              speak: 'Đỏ, xanh, đỏ, xanh... Tiếp theo là hình tròn màu gì bé nhỉ?',
              options: [
                { id: 'a', visual: '🔴', label: 'Tròn đỏ' },
                { id: 'b', visual: '🔵', label: 'Tròn xanh' },
                { id: 'c', visual: '🟡', label: 'Tròn vàng' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Quy luật xen kẽ Đỏ – Xanh – Đỏ!'
            },
            {
              prompt: 'Con vật tiếp theo là gì?  🐶 🐱 🐶 🐱 ❓',
              speak: 'Chó, mèo, chó, mèo... Tiếp theo là bạn nào?',
              options: [
                { id: 'a', visual: '🐸', label: 'Chú ếch' },
                { id: 'b', visual: '🐶', label: 'Chú chó' },
                { id: 'c', visual: '🐱', label: 'Chú mèo' }
              ],
              answer: 'b',
              feedback: 'Xuất sắc! Tiếp theo là bạn Chó nhé!'
            },
            {
              prompt: 'Chọn hình KHÁC BIỆT với các hình còn lại:',
              speak: 'Trong 4 hình dưới đây, hình nào không giống các hình còn lại?',
              options: [
                { id: 'a', visual: '🍎', label: 'Táo' },
                { id: 'b', visual: '🍌', label: 'Chuối' },
                { id: 'c', visual: '🚗', label: 'Ô tô' },
                { id: 'd', visual: '🍇', label: 'Nho' }
              ],
              answer: 'c',
              feedback: 'Chuẩn luôn! Ô tô là phương tiện giao thông, còn lại đều là hoa quả.'
            },
            {
              prompt: 'Hình tiếp theo là gì?  ⭐ 🌙 ⭐ 🌙 ❓',
              speak: 'Sao, trăng, sao, trăng... Tiếp theo là gì?',
              options: [
                { id: 'a', visual: '⭐', label: 'Ngôi sao' },
                { id: 'b', visual: '🌙', label: 'Mặt trăng' },
                { id: 'c', visual: '☀️', label: 'Mặt trời' }
              ],
              answer: 'a',
              feedback: 'Giỏi quá! Tiếp theo là Ngôi sao!'
            },
            {
              prompt: 'Quy luật AAB:  🌸 🌸 🍃 🌸 🌸 ❓',
              speak: 'Hai bông hoa, một chiếc lá, hai bông hoa... Tiếp theo là gì?',
              options: [
                { id: 'a', visual: '🌸', label: 'Bông hoa' },
                { id: 'b', visual: '🍃', label: 'Chiếc lá' },
                { id: 'c', visual: '🍄', label: 'Cây nấm' }
              ],
              answer: 'b',
              feedback: 'Đúng rồi! Hai hoa đến một chiếc lá!'
            },
            {
              prompt: 'Tìm 1 đồ vật KHÔNG PHẢI quần áo:',
              speak: 'Hình nào không phải là quần áo để mặc?',
              options: [
                { id: 'a', visual: '👕', label: 'Áo phông' },
                { id: 'b', visual: '👖', label: 'Quần dài' },
                { id: 'c', visual: '👗', label: 'Chiếc váy' },
                { id: 'd', visual: '🍉', label: 'Dưa hấu' }
              ],
              answer: 'd',
              feedback: 'Chính xác! Dưa hấu là trái cây để ăn.'
            },
            {
              prompt: 'Quy luật 3 hình:  🔺 🟡 🟦 🔺 🟡 ❓',
              speak: 'Tam giác đỏ, tròn vàng, vuông xanh... Tiếp theo là hình gì?',
              options: [
                { id: 'a', visual: '🟦', label: 'Vuông xanh' },
                { id: 'b', visual: '🔺', label: 'Tam giác đỏ' },
                { id: 'c', visual: '🟡', label: 'Tròn vàng' }
              ],
              answer: 'a',
              feedback: 'Tuyệt vời! Vuông xanh khép lại chu kỳ 3 hình!'
            },
            {
              prompt: 'Tìm 1 con vật KHÔNG BIẾT BAY:',
              speak: 'Trong bốn bạn sau, bạn nào không biết bay?',
              options: [
                { id: 'a', visual: '🦋', label: 'Bươm bướm' },
                { id: 'b', visual: '🐝', label: 'Con ong' },
                { id: 'c', visual: '🐢', label: 'Chú rùa' },
                { id: 'd', visual: '🦅', label: 'Chim đại bàng' }
              ],
              answer: 'c',
              feedback: 'Rất thông minh! Chú rùa bò trên mặt đất và bơi dưới nước, không biết bay.'
            }
          ]
        },
        {
          id: 'mn-memory',
          title: 'Lật thẻ trí nhớ siêu phàm (6 cặp)',
          icon: '🃏',
          type: 'memory-match',
          stars: 3,
          instruction: 'Lật các thẻ để tìm đủ 6 cặp hình giống hệt nhau nhé!',
          speak: 'Bé hãy lật từng thẻ để tìm sáu cặp hình giống nhau nhé!',
          pairs: [
            { id: 'p1', a: '🦁', b: '🦁', label: 'Sư tử' },
            { id: 'p2', a: '🐼', b: '🐼', label: 'Gấu trúc' },
            { id: 'p3', a: '🦋', b: '🦋', label: 'Bươm bướm' },
            { id: 'p4', a: '🌻', b: '🌻', label: 'Hoa hướng dương' },
            { id: 'p5', a: '🍓', b: '🍓', label: 'Dâu tây' },
            { id: 'p6', a: '🚀', b: '🚀', label: 'Tên lửa' }
          ]
        }
      ]
    },
    {
      id: 'mn-world',
      title: 'Thế giới xung quanh',
      icon: '🌍',
      color: '#4CAF50',
      description: 'Làm quen con vật, phương tiện giao thông, thời tiết và thiên nhiên',
      lessons: [
        {
          id: 'mn-animals',
          title: 'Khám phá Con vật & Phương tiện (8 câu)',
          icon: '🐮',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Con vật nào kêu "Meo meo"?',
              speak: 'Đố bé biết, con vật nào kêu meo meo?',
              options: [
                { id: 'a', visual: '🐱', label: 'Con mèo' },
                { id: 'b', visual: '🐶', label: 'Con chó' },
                { id: 'c', visual: '🦆', label: 'Con vịt' }
              ],
              answer: 'a',
              feedback: 'Meo meo! Chính là chú mèo dễ thương.'
            },
            {
              prompt: 'Con vật nào gáy "Ò ó o" mỗi sáng sớm?',
              speak: 'Con vật nào gáy ò ó o mỗi buổi sáng sớm?',
              options: [
                { id: 'a', visual: '🐷', label: 'Con lợn' },
                { id: 'b', visual: '🐓', label: 'Gà trống' },
                { id: 'c', visual: '🐮', label: 'Con bò' }
              ],
              answer: 'b',
              feedback: 'Đúng rồi! Chú gà trống gáy ò ó o vào buổi sáng.'
            },
            {
              prompt: 'Phương tiện nào bay trên bầu trời?',
              speak: 'Bé hãy chọn phương tiện có thể bay trên bầu trời nhé!',
              options: [
                { id: 'a', visual: '🚢', label: 'Tàu thủy' },
                { id: 'b', visual: '🚌', label: 'Xe buýt' },
                { id: 'c', visual: '✈️', label: 'Máy bay' }
              ],
              answer: 'c',
              feedback: 'Giỏi quá! Máy bay bay cao trên bầu trời.'
            },
            {
              prompt: 'Phương tiện nào đi trên mặt nước?',
              speak: 'Phương tiện nào chạy ở trên sông và biển?',
              options: [
                { id: 'a', visual: '🚢', label: 'Tàu thủy' },
                { id: 'b', visual: '🚲', label: 'Xe đạp' },
                { id: 'c', visual: '🚒', label: 'Xe cứu hỏa' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Tàu thủy chạy trên mặt nước.'
            },
            {
              prompt: 'Con vật nào thích ăn cà rốt và có tai dài?',
              speak: 'Con vật nào có đôi tai dài và rất thích ăn cà rốt?',
              options: [
                { id: 'a', visual: '🐰', label: 'Chú thỏ' },
                { id: 'b', visual: '🐯', label: 'Con hổ' },
                { id: 'c', visual: '🐸', label: 'Con ếch' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Bạn thỏ rất mê củ cà rốt.'
            },
            {
              prompt: 'Con vật nào cho chúng ta mật ong ngọt lịm?',
              speak: 'Bạn nhỏ nào chăm chỉ đi hút nhụy hoa làm mật ong?',
              options: [
                { id: 'a', visual: '🐝', label: 'Con ong' },
                { id: 'b', visual: '🐜', label: 'Con kiến' },
                { id: 'c', visual: '🕷️', label: 'Con nhện' }
              ],
              answer: 'a',
              feedback: 'Tuyệt vời! Bạn ong chăm chỉ tạo ra mật ong.'
            },
            {
              prompt: 'Khi trời mưa to, bầu trời có gì?',
              speak: 'Khi trời đang mưa, trên bầu trời có gì bé nhỉ?',
              options: [
                { id: 'a', visual: '🌧️', label: 'Mây mưa' },
                { id: 'b', visual: '☀️', label: 'Nắng chói chang' },
                { id: 'c', visual: '⛄', label: 'Người tuyết' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Mây mưa mang hạt mưa rơi xuống.'
            },
            {
              prompt: 'Xe nào đến giúp khi có đám cháy?',
              speak: 'Xe nào chạy thật nhanh đến dập lửa khi có cháy?',
              options: [
                { id: 'a', visual: '🚒', label: 'Xe cứu hỏa' },
                { id: 'b', visual: '🚲', label: 'Xe đạp' },
                { id: 'c', visual: '🚜', label: 'Máy cày' }
              ],
              answer: 'a',
              feedback: 'Chuẩn luôn! Xe cứu hỏa màu đỏ giúp dập lửa rất giỏi.'
            }
          ]
        }
      ]
    },
    {
      id: 'mn-math-color',
      title: 'Màu sắc, Hình khối & Số đếm 1–10',
      icon: '🎨',
      color: '#42A5F5',
      description: 'Nhận biết màu sắc, hình khối cơ bản và tập đếm từ 1 đến 10',
      lessons: [
        {
          id: 'mn-colors-shapes',
          title: 'Màu sắc, Hình khối & Tập đếm 1–10 (8 câu)',
          icon: '🔺',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Bé hãy chọn HÌNH TRÒN màu đỏ!',
              speak: 'Bé hãy tìm và chạm vào hình tròn màu đỏ nhé!',
              options: [
                { id: 'a', visual: '🔴', label: 'Tròn đỏ' },
                { id: 'b', visual: '🟦', label: 'Vuông xanh' },
                { id: 'c', visual: '🔺', label: 'Tam giác đỏ' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Đây là hình tròn màu đỏ.'
            },
            {
              prompt: 'Quả chuối chín có màu gì?',
              speak: 'Đố bé quả chuối chín có màu gì nào?',
              options: [
                { id: 'a', visual: '🟡', label: 'Màu vàng' },
                { id: 'b', visual: '🟣', label: 'Màu tím' },
                { id: 'c', visual: '🔵', label: 'Màu xanh dương' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Quả chuối chín có màu vàng tươi.'
            },
            {
              prompt: 'Có mấy ngôi sao ở đây?  ⭐⭐⭐⭐',
              speak: 'Bé hãy đếm xem có tất cả mấy ngôi sao nhé!',
              options: [
                { id: 'a', visual: '3️⃣', label: '3 ngôi sao' },
                { id: 'b', visual: '4️⃣', label: '4 ngôi sao' },
                { id: 'c', visual: '5️⃣', label: '5 ngôi sao' }
              ],
              answer: 'b',
              feedback: '1, 2, 3, 4 — Đúng là 4 ngôi sao rồi!'
            },
            {
              prompt: 'Chiếc lá cây thường có màu gì?',
              speak: 'Chiếc lá non trên cây có màu gì bé nhỉ?',
              options: [
                { id: 'a', visual: '🟢', label: 'Màu xanh lá' },
                { id: 'b', visual: '🔴', label: 'Màu đỏ' },
                { id: 'c', visual: '⚫', label: 'Màu đen' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Lá cây có màu xanh lá mát mắt.'
            },
            {
              prompt: 'Đếm số quả dâu tây:  🍓🍓🍓🍓🍓🍓',
              speak: 'Bé hãy đếm thật kỹ xem có mấy quả dâu tây nhé!',
              options: [
                { id: 'a', visual: '5️⃣', label: '5 quả' },
                { id: 'b', visual: '6️⃣', label: '6 quả' },
                { id: 'c', visual: '7️⃣', label: '7 quả' }
              ],
              answer: 'b',
              feedback: '1, 2, 3, 4, 5, 6 — Có đúng 6 quả dâu tây!'
            },
            {
              prompt: 'Hình nào là HÌNH TAM GIÁC (có 3 góc nhọn)?',
              speak: 'Bé hãy chọn hình tam giác có ba góc nhọn nhé!',
              options: [
                { id: 'a', visual: '🟦', label: 'Hình vuông' },
                { id: 'b', visual: '🔺', label: 'Hình tam giác' },
                { id: 'c', visual: '🟡', label: 'Hình tròn' }
              ],
              answer: 'b',
              feedback: 'Xuất sắc! Hình tam giác có 3 cạnh và 3 góc.'
            },
            {
              prompt: 'Đếm số quả bóng bay:  🎈🎈🎈🎈🎈🎈🎈🎈',
              speak: 'Có tất cả bao nhiêu quả bóng bay ở đây?',
              options: [
                { id: 'a', visual: '7️⃣', label: '7 quả' },
                { id: 'b', visual: '8️⃣', label: '8 quả' },
                { id: 'c', visual: '9️⃣', label: '9 quả' }
              ],
              answer: 'b',
              feedback: 'Chính xác! Có tất cả 8 quả bóng bay.'
            },
            {
              prompt: 'Bàn tay bé có mấy ngón tay?  ✋',
              speak: 'Một bàn tay của bé có mấy ngón tay xinh nào?',
              options: [
                { id: 'a', visual: '4️⃣', label: '4 ngón' },
                { id: 'b', visual: '5️⃣', label: '5 ngón' },
                { id: 'c', visual: '6️⃣', label: '6 ngón' }
              ],
              answer: 'b',
              feedback: 'Đúng rồi! Mỗi bàn tay có 5 ngón tay xinh.'
            }
          ]
        }
      ]
    },
    {
      id: 'mn-skills',
      title: 'Kỹ năng sống cho bé',
      icon: '💛',
      color: '#AB47BC',
      description: 'Lễ phép, giữ gìn vệ sinh và an toàn mỗi ngày',
      lessons: [
        {
          id: 'mn-hygiene',
          title: 'Bé ngoan lễ phép & an toàn (6 câu)',
          icon: '🧼',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Trước khi ăn cơm, bé cần làm gì?',
              speak: 'Trước khi ăn cơm, bé ngoan cần làm gì trước tiên?',
              options: [
                { id: 'a', visual: '🧼🙌', label: 'Rửa tay sạch sẽ' },
                { id: 'b', visual: '⚽', label: 'Đi đá bóng' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Rửa tay với xà phòng giúp tay sạch vi khuẩn.'
            },
            {
              prompt: 'Đồ vật nào NGUY HIỂM bé không được tự ý nghịch?',
              speak: 'Trong hai đồ vật sau, đồ vật nào nguy hiểm bé không nên tự nghịch?',
              options: [
                { id: 'a', visual: '🧸', label: 'Gấu bông' },
                { id: 'b', visual: '🔌⚡', label: 'Ổ cắm điện' }
              ],
              answer: 'b',
              feedback: 'Rất nhớ bài! Ổ cắm điện rất nguy hiểm, bé tuyệt đối không chạm vào.'
            },
            {
              prompt: 'Đèn giao thông bật MÀU ĐỎ, mọi người phải làm gì?',
              speak: 'Khi thấy đèn giao thông màu đỏ, chúng ta cần làm gì?',
              options: [
                { id: 'a', visual: '🛑', label: 'Dừng lại' },
                { id: 'b', visual: '🏃', label: 'Chạy thật nhanh' }
              ],
              answer: 'a',
              feedback: 'Chuẩn luôn! Đèn đỏ dừng lại, đèn xanh mới đi.'
            },
            {
              prompt: 'Khi nhận quà từ ông bà, bé nên nói gì?',
              speak: 'Khi ông bà tặng quà cho bé, bé ngoan sẽ nói lời gì?',
              options: [
                { id: 'a', visual: '🙏💛', label: 'Con cảm ơn ông bà ạ!' },
                { id: 'b', visual: '🏃💨', label: 'Chạy đi luôn không nói' }
              ],
              answer: 'a',
              feedback: 'Bé thật lễ phép! Biết nói lời cảm ơn rất đáng khen.'
            },
            {
              prompt: 'Sau khi chơi đồ chơi xong, bé nên làm gì?',
              speak: 'Chơi xong đồ chơi rồi, bé ngoan nên làm gì nhỉ?',
              options: [
                { id: 'a', visual: '📦✨', label: 'Cất gọn vào hộp' },
                { id: 'b', visual: '🌪️', label: 'Vứt bừa bãi ra nhà' }
              ],
              answer: 'a',
              feedback: 'Giỏi quá! Cất gọn đồ chơi giúp nhà cửa sạch đẹp và không bị vấp ngã.'
            },
            {
              prompt: 'Đánh răng mỗi ngày mấy lần để răng trắng khỏe?',
              speak: 'Bé nên đánh răng vào buổi sáng và buổi tối, tức là mấy lần mỗi ngày?',
              options: [
                { id: 'a', visual: '🪥2️⃣', label: '2 lần (Sáng & Tối)' },
                { id: 'b', visual: '🍬', label: 'Không cần đánh răng' }
              ],
              answer: 'a',
              feedback: 'Xuất sắc! Đánh răng sáng và tối giúp sâu răng tránh xa!'
            }
          ]
        }
      ]
    },
    preschoolStorySafetyCategory
  ]
};
