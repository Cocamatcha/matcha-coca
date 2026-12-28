// Chủ đề Mầm non mới: Kể Chuyện Ngắn & Hỏi Đáp Hiểu Ý (40 câu) + Kỹ Năng An Toàn & Thoát Hiểm (40 câu)
// Đặt keepExact: true để expandPreschoolDataset giữ nguyên trọn vẹn 80 câu biên soạn thủ công.

function buildOpt(items, answerIdx) {
  const ids = ['a', 'b', 'c'];
  return {
    options: items.map((it, i) => ({ id: ids[i], visual: it[0], label: it[1] })),
    answer: ids[answerIdx]
  };
}

function mapQuestions(prefix, list) {
  return list.map((q, idx) => {
    const built = buildOpt(q.opts, q.ans);
    return {
      qid: `${prefix}_q${String(idx + 1).padStart(2, '0')}`,
      prompt: q.p,
      speak: q.s || q.p,
      ...built,
      feedback: q.fb
    };
  });
}

const STORY_QUESTIONS = mapQuestions('mn_story', [
  // Truyện 1: Thỏ và Rùa (5 câu)
  { p: 'Truyện "Thỏ và Rùa": Hai bạn thi chạy với nhau là ai?', opts: [['🐇🐢', 'Thỏ và Rùa'], ['🐶🐱', 'Chó và Mèo'], ['🦊🦆', 'Cáo và Vịt']], ans: 0, fb: 'Đúng rồi! Thỏ nhanh nhẹn thi chạy với Rùa chậm rãi.' },
  { p: 'Truyện "Thỏ và Rùa": Giữa đường đua, bạn Thỏ đã làm gì?', opts: [['😴', 'Ngủ quên dưới gốc cây'], ['🏊', 'Nhảy xuống sông bơi'], ['🍎', 'Ăn bánh ngọt']], ans: 0, fb: 'Vì chủ quan nên Thỏ nằm ngủ quên giữa đường.' },
  { p: 'Truyện "Thỏ và Rùa": Trong lúc Thỏ ngủ, bạn Rùa làm gì?', opts: [['🐢💪', 'Kiên trì bò về đích'], ['😭', 'Bỏ cuộc khóc nhè'], ['😴', 'Nằm ngủ cùng Thỏ']], ans: 0, fb: 'Rùa chậm mà chắc, kiên trì không bỏ cuộc!' },
  { p: 'Truyện "Thỏ và Rùa": Cuối cùng ai là người thắng cuộc?', opts: [['🐇', 'Bạn Thỏ'], ['🐢🏆', 'Bạn Rùa'], ['🐦', 'Chim sẻ']], ans: 1, fb: 'Bạn Rùa đã chiến thắng nhờ chăm chỉ!' },
  { p: 'Bài học từ "Thỏ và Rùa": Bé nên học đức tính gì?', opts: [['💪', 'Kiên trì, không kiêu ngạo'], ['😴', 'Lười biếng hay ngủ quên'], ['😝', 'Chế giễu bạn bè']], ans: 0, fb: 'Chính xác! Không được kiêu ngạo, hãy luôn kiên trì nhé.' },
  // Truyện 2: Ba Chú Heo Con (5 câu)
  { p: 'Truyện "Ba Chú Heo Con": Có mấy chú heo con tự xây nhà?', opts: [['2️⃣', '2 chú'], ['3️⃣', '3 chú'], ['5️⃣', '5 chú']], ans: 1, fb: 'Có 3 chú heo con đáng yêu cùng tự xây nhà.' },
  { p: 'Truyện "Ba Chú Heo Con": Heo anh cả xây nhà bằng vật liệu gì?', opts: [['🧱', 'Gạch chắc chắn'], ['🌾', 'Rơm mỏng'], ['🪵', 'Cành cây nhỏ']], ans: 0, fb: 'Heo anh cả chịu khó xây nhà bằng gạch thật vững!' },
  { p: 'Truyện "Ba Chú Heo Con": Con vật nào muốn thổi bay nhà heo?', opts: [['🐺', 'Sói xám'], ['🐘', 'Voi con'], ['🐼', 'Gấu trúc']], ans: 0, fb: 'Đó là Sói xám gian ác.' },
  { p: 'Truyện "Ba Chú Heo Con": Ngôi nhà nào KHÔNG bị sói thổi bay?', opts: [['🌾', 'Nhà rơm'], ['🪵', 'Nhà gỗ mỏng'], ['🧱', 'Nhà gạch']], ans: 2, fb: 'Ngôi nhà gạch chắc chắn bảo vệ cả 3 anh em!' },
  { p: 'Bài học từ "Ba Chú Heo Con": Khi làm việc bé nên thế nào?', opts: [['👍', 'Chăm chỉ làm cẩn thận'], ['⚡', 'Làm qua loa cho nhanh'], ['🛌', 'Nhờ người khác làm hộ']], ans: 0, fb: 'Chuẩn luôn! Làm cẩn thận sẽ thật chắc chắn.' },
  // Truyện 3: Cô Bé Quàng Khăn Đỏ (5 câu)
  { p: 'Truyện "Khăn Đỏ": Cô bé mang bánh đến thăm ai?', opts: [['👵', 'Bà ngoại'], ['👩‍🏫', 'Cô giáo'], ['🐰', 'Bạn thỏ']], ans: 0, fb: 'Khăn Đỏ mang giỏ bánh ngon sang thăm bà ngoại.' },
  { p: 'Truyện "Khăn Đỏ": Mẹ dặn cô bé KHÔNG được làm gì?', opts: [['🗣️', 'La cà nói chuyện với người lạ'], ['🌸', 'Cười với bà'], ['👋', 'Chào mẹ']], ans: 0, fb: 'Mẹ dặn không đi đường vòng và không nói chuyện với người lạ!' },
  { p: 'Truyện "Khăn Đỏ": Ai đã lừa cô bé trong khu rừng?', opts: [['🐺', 'Con sói'], ['🐥', 'Gà con'], ['🦌', 'Chú hươu']], ans: 0, fb: 'Chó sói gian xảo đã lừa Khăn Đỏ.' },
  { p: 'Truyện "Khăn Đỏ": Ai đã đến giải cứu hai bà cháu?', opts: [['🪓', 'Bác thợ săn'], ['🐈', 'Chú mèo'], ['🐢', 'Chú rùa']], ans: 0, fb: 'Bác thợ săn dũng cảm đã cứu hai bà cháu!' },
  { p: 'Bài học từ "Khăn Đỏ": Ra ngoài bé phải nhớ điều gì?', opts: [['👂', 'Nghe lời bố mẹ, tránh người lạ'], ['🍬', 'Đi theo người lạ cho kẹo'], ['🏃', 'Chạy chơi một mình xa nhà']], ans: 0, fb: 'Ngoan quá! Luôn nghe lời ba mẹ nhé.' },
  // Truyện 4: Kiến và Ve Sầu (5 câu)
  { p: 'Truyện "Kiến và Ve Sầu": Mùa hè bạn Kiến làm gì?', opts: [['🌾', 'Chăm chỉ tích trữ thức ăn'], ['😴', 'Chỉ nằm ngủ'], ['🎤', 'Hát suốt cả ngày']], ans: 0, fb: 'Kiến chăm chỉ mang hạt gạo về tổ cho mùa đông.' },
  { p: 'Truyện "Kiến và Ve Sầu": Mùa hè bạn Ve Sầu làm gì?', opts: [['🎵', 'Chỉ ca hát rong chơi'], ['🧱', 'Xây tổ ấm'], ['🍎', 'Thu hoạch trái cây']], ans: 0, fb: 'Ve Sầu mải hát không chịu tìm thức ăn.' },
  { p: 'Truyện "Kiến và Ve Sầu": Khi mùa đông lạnh tới, ai bị đói?', opts: [['🦗', 'Bạn Ve Sầu'], ['🐜', 'Bạn Kiến'], ['🐻', 'Bác Gấu']], ans: 0, fb: 'Ve Sầu bị lạnh và đói vì không có đồ ăn dự trữ.' },
  { p: 'Truyện "Kiến và Ve Sầu": Kiến có giúp đỡ Ve Sầu không?', opts: [['❤️', 'Có, chia sẻ thức ăn'], ['😡', 'Mắng mỏ xua đuổi'], ['🏃', 'Chạy trốn đi mất']], ans: 0, fb: 'Kiến tốt bụng chia sẻ thức ăn và nhắc Ve Sầu chăm chỉ.' },
  { p: 'Bài học từ "Kiến và Ve Sầu": Bé học được điều gì?', opts: [['📚', 'Biết chăm chỉ chuẩn bị trước'], ['🎮', 'Chơi suốt ngày quên học'], ['😭', 'Đợi đói mới lo']], ans: 0, fb: 'Rất giỏi! Biết học và chuẩn bị trước mỗi ngày.' },
  // Truyện 5: Gà Trống và Cáo (5 câu)
  { p: 'Truyện "Gà Trống và Cáo": Bạn Gà Trống đậu ở đâu?', opts: [['🌳', 'Trên cành cây cao'], ['🌊', 'Dưới lòng sông'], ['🕳️', 'Trong hang tối']], ans: 0, fb: 'Gà Trống đậu trên cành cây cao an toàn.' },
  { p: 'Truyện "Gà Trống và Cáo": Cáo rủ Gà Trống xuống đất để làm gì?', opts: [['🪤', 'Định bắt ăn thịt'], ['🎂', 'Tổ chức sinh nhật'], ['⚽', 'Chơi đá bóng']], ans: 0, fb: 'Cáo gian xảo nói dối để dụ Gà Trống xuống.' },
  { p: 'Truyện "Gà Trống và Cáo": Gà Trống có bị Cáo lừa không?', opts: [['🧠', 'Không, Gà Trống thông minh'], ['😢', 'Có, nhảy xuống ngay'], ['😴', 'Ngủ quên mất']], ans: 0, fb: 'Gà Trống rất tinh khôn, biết lừa lại Cáo!' },
  { p: 'Truyện "Gà Trống và Cáo": Gà Trống báo có ai đang chạy tới khiến Cáo sợ?', opts: [['🐕', 'Đôi chó săn'], ['🦋', 'Con bướm nhỏ'], ['🐌', 'Ốc sên']], ans: 0, fb: 'Nghe nhắc tới chó săn, Cáo vội chạy mất!' },
  { p: 'Bài học từ "Gà Trống và Cáo": Gặp lời dụ dỗ ngọt ngào bé nên:', opts: [['🤔', 'Tỉnh táo, không vội tin'], ['🏃', 'Đi theo ngay lập tức'], ['🙈', 'Nhắm mắt làm theo']], ans: 0, fb: 'Đúng rồi! Luôn bình tĩnh và suy nghĩ kỹ nhé.' },
  // Truyện 6: Cây Khế (5 câu)
  { p: 'Truyện "Cây Khế": Con chim thần đến ăn quả khế và hứa trả gì?', opts: [['💰', 'Trả vàng'], ['🍌', 'Trả chuối'], ['🪨', 'Trả sỏi đá']], ans: 0, fb: 'Chim thần dặn: "Ăn một quả, trả cục vàng!"' },
  { p: 'Truyện "Cây Khế": Người em may túi mấy gang đi lấy vàng?', opts: [['👜', 'Túi 3 gang vừa đủ'], ['🛍️', 'Túi 12 gang khổng lồ'], ['🧺', 'Cả cái rổ to']], ans: 0, fb: 'Người em hiền lành chỉ may túi 3 gang.' },
  { p: 'Truyện "Cây Khế": Người anh tham lam đã may túi mấy gang?', opts: [['1️⃣2️⃣', 'Túi 12 gang thật to'], ['3️⃣', 'Túi 3 gang'], ['1️⃣', 'Túi 1 gang']], ans: 0, fb: 'Người anh tham lam may túi 12 gang quá nặng!' },
  { p: 'Truyện "Cây Khế": Vì sao người anh bị rơi xuống biển?', opts: [['⚖️', 'Lấy quá nhiều vàng bị nặng'], ['😴', 'Ngủ trên lưng chim'], ['💨', 'Trời không có gió']], ans: 0, fb: 'Lòng tham khiến túi quá nặng làm người anh gặp nạn.' },
  { p: 'Bài học từ "Cây Khế": Sống hiền lành, không tham lam thì:', opts: [['😊', 'Được hạnh phúc, yêu quý'], ['😢', 'Bị mọi người xa lánh'], ['😡', 'Luôn bực tức']], ans: 0, fb: 'Chính xác! "Ở hiền gặp lành" bé nhé.' },
  // Truyện 7: Tích Chu (5 câu)
  { p: 'Truyện "Tích Chu": Khi bà bị ốm khát nước, bà gọi Tích Chu nhưng cậu ở đâu?', opts: [['⚽', 'Mải đi chơi với bạn'], ['🚰', 'Đứng ngay cạnh lấy nước'], ['🍲', 'Đang nấu cháo']], ans: 0, fb: 'Tích Chu mải chơi quên cả bà đang ốm!' },
  { p: 'Truyện "Tích Chu": Vì khát quá, bà của Tích Chu hóa thành con gì?', opts: [['🐦', 'Con chim'], ['🐟', 'Con cá'], ['🐱', 'Con mèo']], ans: 0, fb: 'Bà hóa thành con chim và bay đi mất.' },
  { p: 'Truyện "Tích Chu": Tích Chu đã đi lấy nước gì để cứu bà?', opts: [['💧✨', 'Nước suối Tiên'], ['🥤', 'Nước ngọt có ga'], ['🧊', 'Nước đá lạnh']], ans: 0, fb: 'Cậu bé dũng cảm vượt khó tìm nước suối Tiên.' },
  { p: 'Truyện "Tích Chu": Sau khi uống nước suối Tiên, bà đã thế nào?', opts: [['👵❤️', 'Trở lại thành người bà hiền'], ['😴', 'Ngủ thêm 10 năm'], ['🏃', 'Bay lên mây']], ans: 0, fb: 'Hai bà cháu ôm nhau thật hạnh phúc!' },
  { p: 'Bài học từ "Tích Chu": Với ông bà cha mẹ, bé cần:', opts: [['🤗', 'Yêu thương, quan tâm mỗi ngày'], ['🙄', 'Quên không hỏi thăm'], ['😠', 'Hay cãi lời']], ans: 0, fb: 'Ngoan quá! Luôn hiếu thảo với ông bà bố mẹ nhé.' },
  // Truyện 8: Bé Giúp Mẹ Quét Nhà (5 câu)
  { p: 'Truyện "Bé Giúp Mẹ": Thấy mẹ làm việc mệt, bạn nhỏ đã làm gì?', opts: [['🧹', 'Lấy chổi phụ mẹ quét nhà'], ['📺', 'Bật tivi thật to'], ['😭', 'Đòi mua đồ chơi']], ans: 0, fb: 'Bạn nhỏ rất biết quan tâm giúp đỡ mẹ!' },
  { p: 'Truyện "Bé Giúp Mẹ": Trước khi ăn cơm, bạn nhỏ nhớ làm gì?', opts: [['🧼', 'Rửa tay sạch bằng xà phòng'], ['🖌️', 'Chạm vào bút màu'], ['👟', 'Chạm vào giày dép']], ans: 0, fb: 'Rửa tay trước khi ăn giúp bụng luôn khỏe!' },
  { p: 'Truyện "Bé Giúp Mẹ": Quét nhà xong, bé nên bỏ rác vào đâu?', opts: [['🗑️', 'Thùng rác có nắp'], ['🛋️', 'Dưới gầm ghế'], ['🪟', 'Ném ra ngoài cửa sổ']], ans: 0, fb: 'Bỏ rác đúng vào thùng rác nhé!' },
  { p: 'Truyện "Bé Giúp Mẹ": Thấy bé ngoan giúp việc, mẹ cảm thấy thế nào?', opts: [['😄❤️', 'Rất vui và tự hào về bé'], ['😢', 'Buồn bã'], ['😡', 'Tức giận']], ans: 0, fb: 'Mẹ luôn rất vui khi bé biết phụ giúp việc nhà.' },
  { p: 'Bài học: Ở nhà bé tuổi mầm non có thể làm việc nào giúp bố mẹ?', opts: [['🧸', 'Tự cất gọn đồ chơi, bỏ rác đúng chỗ'], ['🔪', 'Tự cầm dao gọt trái cây'], ['🔥', 'Tự bật bếp gas nấu cơm']], ans: 0, fb: 'Chuẩn luôn! Làm những việc vừa sức và an toàn.' }
]);

const SAFETY_QUESTIONS = mapQuestions('mn_safety', [
  // Số khẩn cấp (6 câu)
  { p: 'Khi thấy cháy nhà hoặc khói đen lớn, gọi số điện thoại nào?', opts: [['🚒 114', 'Cứu hỏa 114'], ['👮 113', 'Công an 113'], ['🚑 115', 'Cấp cứu 115']], ans: 0, fb: 'Nhớ nhé: 114 là số gọi xe cứu hỏa!' },
  { p: 'Khi có người bị ngất xỉu hoặc bị thương nặng, gọi số nào?', opts: [['🚒 114', '114'], ['🚑 115', 'Cấp cứu 115'], ['👮 113', '113']], ans: 1, fb: 'Đúng rồi! 115 là số gọi xe cấp cứu.' },
  { p: 'Khi gặp kẻ xấu hoặc bị đe dọa nguy hiểm, gọi số nào?', opts: [['👮 113', 'Công an 113'], ['🚒 114', '114'], ['🚑 115', '115']], ans: 0, fb: 'Chính xác! 113 là số cảnh sát / công an.' },
  { p: 'Khi phát hiện có cháy trong nhà, bé phải làm gì TRƯỚC TIÊN?', opts: [['🏃', 'Chạy nhanh ra ngoài & gọi người lớn'], ['🛏️', 'Trốn vào gầm giường'], ['🧸', 'Ở lại tìm đồ chơi']], ans: 0, fb: 'An toàn tính mạng là số 1! Không trốn dưới gầm giường.' },
  { p: 'Nếu phòng nhiều khói khi có cháy, bé di chuyển thế nào?', opts: [['🙇', 'Cúi thấp người, che khăn ướt mũi'], ['🧍', 'Đứng thẳng hít thật sâu'], ['🛋️', 'Đóng kín cửa ngồi im']], ans: 0, fb: 'Khói bay lên cao nên cúi thấp và bịt mũi bằng khăn ẩm!' },
  { p: 'Khi áo bị bắt lửa nhỏ, bé nhớ quy tắc an toàn nào?', opts: [['🛑', 'Dừng lại – Nằm xuống – Lăn tròn'], ['🏃', 'Chạy thật nhanh quanh nhà'], ['💨', 'Quạt mạnh vào lửa']], ans: 0, fb: 'Xuất sắc! Dừng – Nằm – Lăn giúp dập tắt lửa nhanh.' },
  // Người lạ & Bị lạc (8 câu)
  { p: 'Người lạ mặt cho bé kẹo và rủ đi xem gấu bông, bé làm gì?', opts: [['🙅', 'Từ chối và chạy về cạnh bố mẹ'], ['🍬', 'Cầm kẹo rồi đi theo'], ['😊', 'Lên xe cùng luôn']], ans: 0, fb: 'Tuyệt đối không nhận quà hay đi theo người lạ!' },
  { p: 'Ở nhà một mình, có người lạ gõ cửa bảo "bạn của bố", bé làm gì?', opts: [['🔒', 'KHÔNG mở cửa, gọi điện cho bố mẹ'], ['🚪', 'Mở cửa mời vào nhà'], ['🗝️', 'Đưa chìa khóa qua khe']], ans: 0, fb: 'Rất tỉnh táo! Tuyệt đối không mở cửa cho người lạ.' },
  { p: 'Bị lạc bố mẹ trong siêu thị đông người, bé nên làm gì?', opts: [['👮', 'Đứng yên chỗ sáng, nhờ cô thu ngân/bảo vệ'], ['🏃', 'Chạy ra ngoài đường tìm'], ['😭', 'Đi theo người lạ bảo dẫn về']], ans: 0, fb: 'Nhớ nhờ bác bảo vệ hoặc cô nhân viên mặc đồng phục!' },
  { p: 'Thông tin quan trọng nào bé nên thuộc để phòng khi bị lạc?', opts: [['📱', 'Tên và số điện thoại bố/mẹ'], ['🎮', 'Tên nhân vật game'], ['🍦', 'Màu cây kem']], ans: 0, fb: 'Thuộc số điện thoại ba mẹ cực kỳ hữu ích!' },
  { p: 'Người lạ xin chụp ảnh hoặc hỏi nhà bé ở đâu, bé nên:', opts: [['🚫', 'Không trả lời, đi tới chỗ có người lớn'], ['🏠', 'Chỉ rõ số nhà và mật khẩu'], ['😄', 'Kể hết bố mẹ đi vắng']], ans: 0, fb: 'Giỏi lắm! Không tiết lộ thông tin gia đình cho người lạ.' },
  { p: 'Khi đi chơi công viên, bé có nên tự chạy khuất tầm mắt bố mẹ?', opts: [['👨‍👩‍👧', 'Không, luôn ở trong tầm mắt bố mẹ'], ['🏃', 'Chạy đi đâu cũng được'], ['🙈', 'Trốn vào bụi cây xa']], ans: 0, fb: 'Luôn nắm tay hoặc đứng gần ba mẹ bé nhé!' },
  { p: 'Khi có ai đó chạm vào vùng đồ bơi của bé làm bé khó chịu, bé làm gì?', opts: [['📢', 'Hét to "KHÔNG!", chạy đi và kể ngay cho bố mẹ'], ['🤫', 'Im lặng giấu kín'], ['😊', 'Mặc kệ không nói']], ans: 0, fb: 'Quy tắc 5 ngón tay: không ai được chạm vào vùng riêng tư!' },
  { p: 'Trong quy tắc 5 ngón tay, ai thuộc NGÓN CÁI (gần bé nhất)?', opts: [['👨‍👩‍👧', 'Bố mẹ, ông bà, anh chị ruột'], ['👤', 'Người lạ ngoài đường'], ['🛵', 'Người giao hàng']], ans: 0, fb: 'Đúng rồi! Bố mẹ và người thân ruột thịt ở ngón cái.' },
  // An toàn trong nhà (10 câu)
  { p: 'Bé có được tự ý thò tay hoặc cắm đồ chơi vào ổ điện không?', opts: [['⚡❌', 'Tuyệt đối KHÔNG, rất nguy hiểm'], ['🔌', 'Thích thì cắm thử'], ['🖐️', 'Chạm tay ướt vào']], ans: 0, fb: 'Ổ điện có thể gây giật rất nguy hiểm!' },
  { p: 'Khi tay đang ướt nước, bé có được bật công tắc điện không?', opts: [['🚫', 'Không! Lau khô tay hoặc nhờ người lớn'], ['✅', 'Bật luôn cho nhanh'], ['💧', 'Vẩy thêm nước']], ans: 0, fb: 'Nước dẫn điện nên cực kỳ nguy hiểm!' },
  { p: 'Thấy ấm nước sôi hoặc nồi canh nóng trên bếp, bé nên:', opts: [['⚠️', 'Tránh xa, không chạm tay vào'], ['🖐️', 'Sờ thử xem nóng không'], ['🏃', 'Chạy đuổi nhau quanh bếp']], ans: 0, fb: 'Nước sôi dễ gây bỏng nặng, luôn tránh xa bếp!' },
  { p: 'Nhìn thấy lọ thuốc nhiều màu giống viên kẹo trên bàn, bé làm gì?', opts: [['🚫', 'Không tự ăn, đưa hỏi bố mẹ'], ['😋', 'Cho vào miệng ăn thử'], ['🎁', 'Chia cho em nhỏ ăn']], ans: 0, fb: 'Thuốc không phải kẹo! Chỉ uống khi bố mẹ đưa.' },
  { p: 'Thấy chai nước tẩy rửa sàn màu xanh đẹp mắt, bé làm gì?', opts: [['☠️❌', 'Không chạm và tuyệt đối không uống'], ['🥤', 'Rót ra cốc uống'], ['🎨', 'Lấy nghịch làm đồ chơi']], ans: 0, fb: 'Hóa chất tẩy rửa rất độc hại!' },
  { p: 'Bé có được tự cầm dao nhọn, kéo sắc để chơi đùa không?', opts: [['🚫', 'Không, dễ bị đứt tay'], ['⚔️', 'Dùng đấu kiếm'], ['🏃', 'Cầm vừa chạy vừa cười']], ans: 0, fb: 'Đồ sắc nhọn chỉ dùng khi có người lớn hướng dẫn!' },
  { p: 'Ban công, cửa sổ trên tầng cao: bé phải làm gì?', opts: [['🪟❌', 'Không trèo lên lan can, ghế cao'], ['🧗', 'Trèo lên nhìn xuống dưới'], ['🤸', 'Đùa nghịch gần cửa mở']], ans: 0, fb: 'Rất đúng! Luôn tránh xa mép lan can và cửa sổ cao.' },
  { p: 'Khi ăn trái cây có hạt nhỏ (như nhãn, vải) bé ăn thế nào?', opts: [['🪑', 'Ngồi yên ăn chậm, nhả hạt ra'], ['🏃', 'Vừa chạy vừa nuốt'], ['🤣', 'Vừa cười lớn vừa ăn']], ans: 0, fb: 'Ăn chậm ngồi yên giúp không bị hóc nghẹn!' },
  { p: 'Nhặt được đồng xu hay viên bi nhỏ, bé có được cho vào miệng/mũi?', opts: [['🚫', 'Tuyệt đối không, dễ bị hóc'], ['😮', 'Ngậm thử xem vị gì'], ['👃', 'Nhét thử vào mũi']], ans: 0, fb: 'Vật nhỏ rất nguy hiểm nếu nuốt hoặc kẹt đường thở!' },
  { p: 'Sàn nhà tắm đang ướt trơn, bé đi lại thế nào?', opts: [['🐢', 'Đi chậm cẩn thận, mang dép chống trượt'], ['🏃', 'Chạy thật nhanh'], ['🤸', 'Nhảy lò cò']], ans: 0, fb: 'Đi chậm trên sàn ướt giúp tránh trượt ngã!' },
  // An toàn giao thông (8 câu)
  { p: 'Khi ngồi xe máy cùng bố mẹ, bé BẮT BUỘC phải đội gì?', opts: [['🪖', 'Mũ bảo hiểm cài quai chắc'], ['🧢', 'Mũ vải mỏng'], ['❌', 'Không cần đội gì']], ans: 0, fb: 'Đội mũ bảo hiểm cài quai giúp bảo vệ đầu an toàn!' },
  { p: 'Đèn tín hiệu giao thông chuyển sang MÀU ĐỎ, ta phải:', opts: [['🛑', 'Dừng lại trước vạch'], ['🏃', 'Chạy thật nhanh'], ['🚗', 'Đi tiếp luôn']], ans: 0, fb: 'Đèn đỏ dừng lại, đèn xanh mới đi!' },
  { p: 'Người đi bộ nên đi ở phần nào của con đường?', opts: [['🚶', 'Đi trên vỉa hè'], ['🚗', 'Đi giữa lòng đường'], ['⚽', 'Đá bóng giữa đường']], ans: 0, fb: 'Luôn đi trên vỉa hè cho an toàn bé nhé.' },
  { p: 'Khi muốn qua đường, bé cần đi ở đâu và cùng ai?', opts: [['🚸', 'Vạch kẻ trắng, nắm tay người lớn'], ['🏃', 'Tự chạy băng ngang'], ['🙈', 'Đi chỗ không có vạch']], ans: 0, fb: 'Nắm tay người lớn đi đúng vạch kẻ dành cho người đi bộ!' },
  { p: 'Khi ngồi trên ô tô, bé nhớ cài gì để an toàn?', opts: [['💺', 'Dây an toàn'], ['🚪', 'Mở cửa sổ thò đầu ra'], ['🧍', 'Đứng trên ghế']], ans: 0, fb: 'Thắt dây an toàn mỗi khi đi ô tô!' },
  { p: 'Đang ngồi trên xe ô tô, có được thò tay hoặc đầu ra cửa sổ?', opts: [['🚫', 'Không bao giờ!'], ['👋', 'Thò ra vẫy cho vui'], ['😜', 'Nghiêng hẳn người ra']], ans: 0, fb: 'Thò đầu/tay ra ngoài rất nguy hiểm khi xe đang chạy!' },
  { p: 'Thấy đèn vàng sắp chuyển sang đỏ ở ngã tư, bé nhắc bố mẹ:', opts: [['⚠️', 'Đi chậm lại và dừng trước vạch'], ['⚡', 'Tăng ga vượt nhanh'], ['📯', 'Bấm còi thật to']], ans: 0, fb: 'Giảm tốc độ và dừng an toàn khi thấy đèn vàng!' },
  { p: 'Gần ao hồ, sông suối sâu, bé có được tự ý ra nghịch nước?', opts: [['🏊❌', 'Không! Phải có người lớn đi cùng'], ['💦', 'Tự xuống bơi một mình'], ['🏃', 'Chạy dọc bờ trơn']], ans: 0, fb: 'Tuyệt đối không tự đến gần ao hồ sâu!' },
  // Ứng xử & Sức khỏe an toàn (8 câu)
  { p: 'Gặp chú chó lạ ngoài đường đang ăn hoặc gầm gừ, bé nên:', opts: [['🚶', 'Đi xa ra, không trêu chọc chó'], ['👉', 'Chạy lại kéo đuôi'], ['🪨', 'Ném đá vào chó']], ans: 0, fb: 'Tránh xa vật nuôi lạ để không bị cắn bé nhé!' },
  { p: 'Bé bị ong đốt hoặc trầy xước chảy máu, bé phải làm gì?', opts: [['👨‍👩‍👧', 'Báo ngay người lớn rửa sạch sát khuẩn'], ['🤫', 'Giấu không ai biết'], ['🦠', 'Lấy đất bôi vào']], ans: 0, fb: 'Luôn báo bố mẹ hoặc cô giáo để sơ cứu kịp thời!' },
  { p: 'Khi trời mưa giông có sấm sét ⛈️, bé nên đứng ở đâu?', opts: [['🏠', 'Vào trong nhà kín an toàn'], ['🌳', 'Trú dưới gốc cây to'], ['🏊', 'Tắm ngoài bể bơi']], ans: 0, fb: 'Tuyệt đối không trú dưới gốc cây to khi có sấm sét!' },
  { p: 'Nếu thấy đồ chơi bị vỡ nhọn góc, bé xử lý thế nào?', opts: [['📦', 'Không chơi nữa, báo bố mẹ vứt đi'], ['🖐️', 'Cầm mảnh sắc chơi tiếp'], ['😁', 'Giấu dưới gối']], ans: 0, fb: 'Đồ chơi vỡ có thể làm xước tay rất đau!' },
  { p: 'Khi bị đau bụng hoặc sốt nóng ở lớp mẫu giáo, bé nói với ai?', opts: [['👩‍🏫', 'Báo ngay cho cô giáo'], ['😭', 'Ngồi im một mình'], ['🏃', 'Tự chạy về nhà']], ans: 0, fb: 'Cô giáo sẽ chăm sóc và gọi điện báo cho ba mẹ ngay!' },
  { p: 'Cần làm gì sau khi đi vệ sinh và trước khi ăn cơm?', opts: [['🧼', 'Rửa tay sạch bằng xà phòng 20 giây'], ['👕', 'Chùi tay lên áo'], ['💨', 'Phẩy tay cho khô']], ans: 0, fb: 'Rửa tay bằng xà phòng giúp đánh bay vi khuẩn!' },
  { p: 'Khi có người bắt nạt, đẩy bé ở sân chơi, bé nên làm gì?', opts: [['🗣️', 'Nói lớn "Đừng đẩy tớ!" và báo cô giáo'], ['👊', 'Đánh trả lại thật mạnh'], ['😢', 'Không dám kể ai']], ans: 0, fb: 'Biết lên tiếng và báo cô giáo/bố mẹ là rất dũng cảm!' },
  { p: 'Trước khi đi ngủ để cơ thể khỏe mạnh, không dùng thiết bị nào sát mắt?', opts: [['📵', 'Cất điện thoại/iPad nghỉ mắt sớm'], ['📱', 'Nằm sát màn hình trong bóng tối'], ['📺', 'Xem tivi đến nửa đêm']], ans: 0, fb: 'Ngủ sớm giúp bé cao lớn và mắt sáng khỏe!' }
]);

export const preschoolStorySafetyCategory = {
  id: 'mn-story-safety',
  title: '📖 Kể chuyện & Kỹ năng An toàn cho Bé',
  badge: '80 câu mới',
  icon: '🛡️',
  color: '#FF7043',
  description: '8 câu chuyện cổ tích & đời sống kèm hỏi đáp hiểu ý (40 câu) + Kỹ năng thoát hiểm, số 113–114–115, an toàn giao thông & chống người lạ (40 câu)',
  lessons: [
    {
      id: 'mn-story-time',
      title: 'Kể Chuyện Ngắn & Hỏi Đáp Hiểu Ý (40 câu)',
      icon: '📖',
      type: 'image-choice',
      keepExact: true,
      stars: 3,
      parentTip: '8 câu chuyện gần gũi (Thỏ và Rùa, Ba Chú Heo Con, Khăn Đỏ, Kiến và Ve Sầu, Gà Trống và Cáo, Cây Khế, Tích Chu, Bé Giúp Mẹ) giúp bé rèn khả năng lắng nghe, ghi nhớ chi tiết và rút ra bài học đạo đức.',
      questions: STORY_QUESTIONS
    },
    {
      id: 'mn-safety-skills',
      title: 'Kỹ Năng An Toàn & Thoát Hiểm Cho Bé (40 câu)',
      icon: '🛡️',
      type: 'image-choice',
      keepExact: true,
      stars: 3,
      parentTip: 'Bao phủ số khẩn cấp 113–114–115, quy tắc 5 ngón tay, không đi theo người lạ, an toàn điện–nước sôi–giao thông giúp bé tự bảo vệ mình từ nhỏ.',
      questions: SAFETY_QUESTIONS
    }
  ]
};
