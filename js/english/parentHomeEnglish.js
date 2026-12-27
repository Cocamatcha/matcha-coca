// Góc "Ba Mẹ Nói Tiếng Anh Cùng Con Tại Nhà" (6 chủ đề × 10 câu = 60 câu giao tiếp song ngữ gia đình)
// Thiết kế dành riêng cho phụ huynh không chuyên Anh ngữ: có IPA, mẹo đọc tiếng Việt, nghe chuẩn & nghe chậm 0.75x

import { speakEnglish, speakEnglishSlow, stopSpeaking } from './mediaRenderer.js';
import { loadTrackProgress, toggleFavoriteVocab, toggleMasteredVocab } from './enStorage.js';
import { sound } from '../audio.js';

const PARENT_HOME_KEY = 'be_hoc_vui_en_tracks.parent_home.v1';

export const PARENT_HOME_TOPICS = [
  {
    id: 'morning',
    icon: '🌅',
    title: 'Buổi sáng thức dậy & Vệ sinh',
    phrases: [
      { id: 'ph_m1', en: 'Good morning, sweetheart!', ipa: '/ɡʊd ˈmɔːrnɪŋ ˈswiːthɑːrt/', read: 'gút mo-ning xuýt-hát', vi: 'Chào buổi sáng con yêu!', tip: 'Nói kèm nụ cười và ôm con khi đánh thức dậy.' },
      { id: 'ph_m2', en: 'Time to wake up!', ipa: '/taɪm tuː weɪk ʌp/', read: 'tam tu uây-k ắp', vi: 'Đến giờ thức dậy rồi!', tip: 'Mở rèm cửa sổ rồi nói nhẹ nhàng, vui vẻ.' },
      { id: 'ph_m3', en: 'Did you sleep well?', ipa: '/dɪd juː sliːp wel/', read: 'đít du xli-p ueo', vi: 'Con ngủ có ngon không?', tip: 'Dạy con trả lời ngắn gọn: "Yes, Mommy!"' },
      { id: 'ph_m4', en: 'Let’s brush your teeth.', ipa: '/lets brʌʃ jɔːr tiːθ/', read: 'lét-x brắt-s do ti-th', vi: 'Đi đánh răng nào con.', tip: 'Đưa bàn chải cho con khi nói để con hiểu ngay ngữ cảnh.' },
      { id: 'ph_m5', en: 'Wash your face and hands.', ipa: '/wɒʃ jɔːr feɪs ænd hændz/', read: 'uót-s do phây-x en hen-dz', vi: 'Rửa mặt và rửa tay nhé.', tip: 'Chỉ tay vào mặt và bàn tay khi nói.' },
      { id: 'ph_m6', en: 'Put on your clothes.', ipa: '/pʊt ɒn jɔːr kləʊðz/', read: 'pút on do clâu-dz', vi: 'Mặc quần áo vào nào.', tip: 'Có thể thay bằng "Put on your shirt / shoes".' },
      { id: 'ph_m7', en: 'Let’s comb your hair.', ipa: '/lets kəʊm jɔːr heər/', read: 'lét-x côm do he-ơ', vi: 'Chải tóc gọn gàng nhé.', tip: 'Cầm lược chải tóc và mỉm cười trước gương.' },
      { id: 'ph_m8', en: 'Are you ready for school?', ipa: '/ɑːr juː ˈredi fɔːr skuːl/', read: 'a du ré-đi pho xkun', vi: 'Con sẵn sàng đi học chưa?', tip: 'Dạy con giơ tay hô to: "I am ready!"' },
      { id: 'ph_m9', en: 'Don’t forget your backpack!', ipa: '/dəʊnt fərˈɡet jɔːr ˈbækpæk/', read: 'đôn-t pho-ghét do béc-péc', vi: 'Đừng quên cặp sách nhé!', tip: 'Nhắc khi con chuẩn bị ra cửa.' },
      { id: 'ph_m10', en: 'Have a great day at school!', ipa: '/hæv ə ɡreɪt deɪ æt skuːl/', read: 'he-v ơ grây-t đây ét xkun', vi: 'Chúc con một ngày đi học thật vui!', tip: 'Đập tay (high-five) cùng con trước khi vào lớp.' }
    ]
  },
  {
    id: 'mealtime',
    icon: '🍽️',
    title: 'Giờ ăn cơm & Trái cây',
    phrases: [
      { id: 'ph_e1', en: 'Dinner is ready!', ipa: '/ˈdɪnər ɪz ˈredi/', read: 'đin-nơ iz ré-đi', vi: 'Cơm tối xong rồi con ơi!', tip: 'Bữa sáng đổi thành "Breakfast is ready!", bữa trưa "Lunch is ready!".' },
      { id: 'ph_e2', en: 'Wash your hands before eating.', ipa: '/wɒʃ jɔːr hændz bɪˈfɔːr ˈiːtɪŋ/', read: 'uót-s do hen-dz bi-pho í-tinh', vi: 'Rửa tay trước khi ăn nhé.', tip: 'Tạo thành thói quen cố định mỗi bữa.' },
      { id: 'ph_e3', en: 'Sit nicely at the table.', ipa: '/sɪt ˈnaɪsli æt ðə ˈteɪbl/', read: 'xít nai-xli ét đơ tây-bồ', vi: 'Ngồi ngay ngắn vào bàn ăn nào.', tip: 'Vỗ nhẹ vào ghế của bé khi nói.' },
      { id: 'ph_e4', en: 'Are you hungry?', ipa: '/ɑːr juː ˈhʌŋɡri/', read: 'a du hăng-gri', vi: 'Con có đói bụng không?', tip: 'Xoa nhẹ bụng để bé Mầm non đoán được ngay.' },
      { id: 'ph_e5', en: 'Is it yummy?', ipa: '/ɪz ɪt ˈjʌmi/', read: 'iz ít dăm-mi', vi: 'Có ngon không con?', tip: 'Dạy bé đáp lại: "Yes, it’s yummy!"' },
      { id: 'ph_e6', en: 'Take a small bite.', ipa: '/teɪk ə smɔːl baɪt/', read: 'tây-k ơ xmôn bai-t', vi: 'Cắn một miếng nhỏ thôi nhé.', tip: 'Rất hữu ích khi ăn trái cây hoặc bánh.' },
      { id: 'ph_e7', en: 'Chew slowly, please.', ipa: '/tʃuː ˈsləʊli pliːz/', read: 'chu xlâu-li pli-z', vi: 'Nhai chậm rãi nhé con.', tip: 'Nhắc nhẹ nhàng để bé ăn cẩn thận.' },
      { id: 'ph_e8', en: 'Drink some water.', ipa: '/drɪŋk sʌm ˈwɔːtər/', read: 'đrinh-k xăm uó-tơ', vi: 'Uống một chút nước đi con.', tip: 'Đưa cốc nước và chạm nhẹ vào cốc.' },
      { id: 'ph_e9', en: 'Would you like some fruit?', ipa: '/wʊd juː laɪk sʌm fruːt/', read: 'út du lai-k xăm fru-t', vi: 'Con có muốn ăn chút trái cây không?', tip: 'Có thể hỏi thêm: "Apple or banana?" để bé chọn bằng tiếng Anh.' },
      { id: 'ph_e10', en: 'All done! Good job eating!', ipa: '/ɔːl dʌn ɡʊd dʒɒb ˈiːtɪŋ/', read: 'ôn đăn! gút gióp í-tinh', vi: 'Ăn xong hết rồi! Con ăn giỏi quá!', tip: 'Khen ngay khi con ăn xong bữa.' }
    ]
  },
  {
    id: 'study',
    icon: '📚',
    title: 'Bắt đầu giờ học & Cổ vũ con',
    phrases: [
      { id: 'ph_s1', en: 'It’s learning time!', ipa: '/ɪts ˈlɜːrnɪŋ taɪm/', read: 'ít-x lơ-ninh tam', vi: 'Đến giờ học vui rồi!', tip: 'Nói hào hứng như sắp mở trò chơi.' },
      { id: 'ph_s2', en: 'Let’s learn together.', ipa: '/lets lɜːrn təˈɡeðər/', read: 'lét-x lơn tơ-ghe-đơ', vi: 'Mình cùng học với nhau nhé.', tip: 'Tạo cảm giác ba mẹ là bạn đồng hành, không áp lực.' },
      { id: 'ph_s3', en: 'Listen carefully!', ipa: '/ˈlɪsn ˈkeərfəli/', read: 'lít-xừn ke-ơ-phơ-li', vi: 'Con lắng nghe kỹ nhé!', tip: 'Đặt tay lên tai làm động tác lắng nghe.' },
      { id: 'ph_s4', en: 'Repeat after me.', ipa: '/rɪˈpiːt ˈæftər miː/', read: 'ri-pít áp-tơ mi', vi: 'Đọc lặp lại theo ba/mẹ nhé.', tip: 'Dùng sau khi bấm loa nghe mẫu.' },
      { id: 'ph_s5', en: 'Point to the picture.', ipa: '/pɔɪnt tuː ðə ˈpɪktʃər/', read: 'poi-nt tu đơ pích-chơ', vi: 'Chỉ tay vào bức tranh nào.', tip: 'Cực kỳ phù hợp cho bé Mầm non 3–5 tuổi.' },
      { id: 'ph_s6', en: 'What color is this?', ipa: '/wɒt ˈkʌlər ɪz ðɪs/', read: 'uót ca-lơ iz đít-x', vi: 'Đây là màu gì thế con?', tip: 'Áp dụng được mọi lúc ngoài đời thực.' },
      { id: 'ph_s7', en: 'Let’s count together: one, two, three!', ipa: '/lets kaʊnt təˈɡeðər/', read: 'lét-x cao-nt tơ-ghe-đơ', vi: 'Cùng đếm nào: 1, 2, 3!', tip: 'Đếm bậc cầu thang, đồ chơi hoặc hoa quả.' },
      { id: 'ph_s8', en: 'Take your time.', ipa: '/teɪk jɔːr taɪm/', read: 'tây-k do tam', vi: 'Cứ từ từ suy nghĩ nhé, không cần vội.', tip: 'Giúp con bình tĩnh khi gặp câu toán/tiếng Anh khó.' },
      { id: 'ph_s9', en: 'Need a little hint?', ipa: '/niːd ə ˈlɪtl hɪnt/', read: 'nít ơ lít-tồ hin-t', vi: 'Con có cần gợi ý nhỏ không?', tip: 'Dùng trước khi bấm nút Gợi ý trên web.' },
      { id: 'ph_s10', en: 'Let’s take a short break.', ipa: '/lets teɪk ə ʃɔːrt breɪk/', read: 'lét-x tây-k ơ sót brây-k', vi: 'Mình nghỉ giải lao chút nhé.', tip: 'Cho con đứng lên uống nước, thư giãn mắt sau 15 phút.' }
    ]
  },
  {
    id: 'praise',
    icon: '🌟',
    title: 'Khen ngợi & Sửa lỗi nhẹ nhàng',
    phrases: [
      { id: 'ph_p1', en: 'Awesome job!', ipa: '/ˈɔːsəm dʒɒb/', read: 'ó-xầm gióp', vi: 'Con làm xuất sắc quá!', tip: 'Khen ngay sau khi con trả lời đúng.' },
      { id: 'ph_p2', en: 'I am so proud of you!', ipa: '/aɪ æm səʊ praʊd əv juː/', read: 'ai em sâu prao-đ ợp du', vi: 'Ba/Mẹ tự hào về con lắm!', tip: 'Khen nỗ lực kiên trì của con, không chỉ khen điểm số.' },
      { id: 'ph_p3', en: 'You did it all by yourself!', ipa: '/juː dɪd ɪt ɔːl baɪ jɔːrˈself/', read: 'du đít ít ôn bai do-xeo', vi: 'Con tự làm được hết luôn kìa!', tip: 'Tăng sự tự tin mạnh mẽ cho trẻ.' },
      { id: 'ph_p4', en: 'Give me a high five!', ipa: '/ɡɪv miː ə haɪ faɪv/', read: 'ghív mi ơ hai phai-v', vi: 'Đập tay ăn mừng nào!', tip: 'Đưa tay lên để con đập tay ăn mừng.' },
      { id: 'ph_p5', en: 'Almost! Let’s try again.', ipa: '/ˈɔːlməʊst lets traɪ əˈɡen/', read: 'ôn-mâu-xt! lét-x trai ơ-ghen', vi: 'Gần đúng rồi! Mình thử lại nhé.', tip: 'Tuyệt đối tránh nói "Wrong / Sai rồi" gắt gỏng.' },
      { id: 'ph_p6', en: 'Good try, sweetheart!', ipa: '/ɡʊd traɪ ˈswiːthɑːrt/', read: 'gút trai xuýt-hát', vi: 'Cố gắng rất tốt con yêu!', tip: 'Dùng khi con phát âm chưa chuẩn hoàn toàn.' },
      { id: 'ph_p7', en: 'Mistakes help us learn.', ipa: '/mɪˈsteɪks help ʌs lɜːrn/', read: 'mít-xtây-kx heo-p ắt-x lơn', vi: 'Làm sai giúp mình học giỏi hơn đấy.', tip: 'Xây dựng tư duy phát triển (Growth Mindset) cho con.' },
      { id: 'ph_p8', en: 'You are getting better every day!', ipa: '/juː ɑːr ˈɡetɪŋ ˈbetər ˈevri deɪ/', read: 'du a ghét-tinh bét-tơ év-ri đây', vi: 'Mỗi ngày con càng tiến bộ hơn!', tip: 'Nói cuối buổi học khi xem số sao tăng lên.' },
      { id: 'ph_p9', en: 'What a smart idea!', ipa: '/wɒt ə smɑːrt aɪˈdɪə/', read: 'uót ơ xmát ai-đia', vi: 'Ý tưởng thông minh quá!', tip: 'Dùng khi con giải được câu tư duy / cân thăng bằng.' },
      { id: 'ph_p10', en: 'You are my little superstar!', ipa: '/juː ɑːr maɪ ˈlɪtl ˈsuːpərstɑːr/', read: 'du a mai lít-tồ xú-pơ-xta', vi: 'Con là siêu sao nhỏ của ba/mẹ!', tip: 'Nói khi con đổi được Sticker mới hoặc thú cưng lên cấp.' }
    ]
  },
  {
    id: 'playtime',
    icon: '🧸',
    title: 'Giờ chơi & Dọn đồ chơi',
    phrases: [
      { id: 'ph_pl1', en: 'What do you want to play?', ipa: '/wɒt duː juː wɒnt tuː pleɪ/', read: 'uót đu du uon-t tu plây', vi: 'Con muốn chơi trò gì nào?', tip: 'Cho con tự chọn để tăng hứng thú.' },
      { id: 'ph_pl2', en: 'Let’s share with each other.', ipa: '/lets ʃeər wɪð iːtʃ ˈʌðər/', read: 'lét-x se-ơ uých ích á-đơ', vi: 'Mình cùng chia sẻ với nhau nhé.', tip: 'Rất hay khi 2 chị em Matcha & Coca chơi chung.' },
      { id: 'ph_pl3', en: 'It’s your turn!', ipa: '/ɪts jɔːr tɜːrn/', read: 'ít-x do tơn', vi: 'Đến lượt của con đấy!', tip: 'Đổi vai thành "My turn!" (Đến lượt ba/mẹ!).' },
      { id: 'ph_pl4', en: 'Be careful, please!', ipa: '/biː ˈkeərfəl pliːz/', read: 'bi ke-ơ-phồ pli-z', vi: 'Cẩn thận nhé con!', tip: 'Nhắc nhẹ khi con chạy nhảy.' },
      { id: 'ph_pl5', en: 'Five more minutes, okay?', ipa: '/faɪv mɔːr ˈmɪnɪts əʊˈkeɪ/', read: 'phai-v mo mí-nít-x âu-kây', vi: 'Chơi thêm 5 phút nữa thôi nhé?', tip: 'Báo trước 5 phút giúp con dễ hợp tác khi dừng chơi.' },
      { id: 'ph_pl6', en: 'Clean-up time!', ipa: '/kliːn ʌp taɪm/', read: 'clin ắp tam', vi: 'Đến giờ dọn dẹp đồ chơi rồi!', tip: 'Hát vui theo nhịp: "Clean up, clean up, everybody!"' },
      { id: 'ph_pl7', en: 'Put the toys back in the box.', ipa: '/pʊt ðə tɔɪz bæk ɪn ðə bɒks/', read: 'pút đơ toi-z béc in đơ bóc-x', vi: 'Cất đồ chơi lại vào hộp nào.', tip: 'Vừa nói vừa nhặt cùng con 1 món đầu tiên.' },
      { id: 'ph_pl8', en: 'Thank you for helping!', ipa: '/θæŋk juː fɔːr ˈhelpɪŋ/', read: 'then-k du pho héo-pinh', vi: 'Cảm ơn con đã phụ giúp nhé!', tip: 'Dạy con đáp: "You’re welcome!"' },
      { id: 'ph_pl9', en: 'Let’s go outside!', ipa: '/lets ɡəʊ ˌaʊtˈsaɪd/', read: 'lét-x gâu ao-xai-đ', vi: 'Mình ra ngoài chơi nào!', tip: 'Dùng khi đi công viên hoặc ra sân.' },
      { id: 'ph_pl10', en: 'That was so much fun!', ipa: '/ðæt wɒz səʊ mʌtʃ fʌn/', read: 'đát uơ-z sâu mắt-ch phăn', vi: 'Vui quá trời luôn!', tip: 'Tổng kết cảm xúc tích cực sau buổi chơi.' }
    ]
  },
  {
    id: 'bedtime',
    icon: '🌙',
    title: 'Giờ đi ngủ & Đọc truyện',
    phrases: [
      { id: 'ph_b1', en: 'It’s bedtime!', ipa: '/ɪts ˈbedtaɪm/', read: 'ít-x bét-tam', vi: 'Đến giờ đi ngủ rồi!', tip: 'Nói với giọng dịu dàng, hạ âm lượng đèn.' },
      { id: 'ph_b2', en: 'Put on your pajamas.', ipa: '/pʊt ɒn jɔːr pəˈdʒɑːməz/', read: 'pút on do pơ-gia-mơ-z', vi: 'Mặc đồ ngủ vào nhé.', tip: 'Đưa bộ đồ ngủ cho con tự chọn.' },
      { id: 'ph_b3', en: 'Let’s read a bedtime story.', ipa: '/lets riːd ə ˈbedtaɪm ˈstɔːri/', read: 'lét-x rít ơ bét-tam xtó-ri', vi: 'Mình đọc một câu chuyện trước khi ngủ nhé.', tip: 'Có thể mở tab Story time ngay trên app!' },
      { id: 'ph_b4', en: 'Which book do you want?', ipa: '/wɪtʃ bʊk duː juː wɒnt/', read: 'uých búc đu du uon-t', vi: 'Con muốn đọc quyển sách nào?', tip: 'Cho con tự chọn 1 trong 2 cuốn.' },
      { id: 'ph_b5', en: 'Turn off the light, please.', ipa: '/tɜːrn ɒf ðə laɪt pliːz/', read: 'tơn óp đơ lai-t pli-z', vi: 'Tắt đèn đi ngủ nhé con.', tip: 'Cho con tự bấm công tắc đèn (rất thích thú!).' },
      { id: 'ph_b6', en: 'Close your eyes.', ipa: '/kləʊz jɔːr aɪz/', read: 'clâu-z do ai-z', vi: 'Nhắm mắt lại nào.', tip: 'Vuốt nhẹ trán con khi nói.' },
      { id: 'ph_b7', en: 'Give me a big hug!', ipa: '/ɡɪv miː ə bɪɡ hʌɡ/', read: 'ghív mi ơ bích hắc', vi: 'Ôm ba/mẹ một cái thật chặt nào!', tip: 'Ôm con thật ấm áp trước khi ngủ.' },
      { id: 'ph_b8', en: 'Sweet dreams!', ipa: '/swiːt driːmz/', read: 'xuýt đrim-z', vi: 'Chúc con mơ đẹp nhé!', tip: 'Thì thầm nhẹ nhàng.' },
      { id: 'ph_b9', en: 'Good night!', ipa: '/ɡʊd naɪt/', read: 'gút nai-t', vi: 'Chúc ngủ ngon!', tip: 'Dạy con chúc lại "Good night, Mommy / Daddy!"' },
      { id: 'ph_b10', en: 'I love you to the moon and back!', ipa: '/aɪ lʌv juː tuː ðə muːn ænd bæk/', read: 'ai lấp du tu đơ mun en béc', vi: 'Ba/Mẹ yêu con nhiều vô kể!', tip: 'Câu nói kết thúc ngày tràn đầy yêu thương.' }
    ]
  }
];

export function renderParentHomeEnglish(container, { onBack }) {
  let activeTopicId = PARENT_HOME_TOPICS[0].id;
  let filterMode = 'all'; // all | fav | unused

  function draw() {
    stopSpeaking();
    const prog = loadTrackProgress(PARENT_HOME_KEY, 'parent_home');
    const topic = PARENT_HOME_TOPICS.find(t => t.id === activeTopicId) || PARENT_HOME_TOPICS[0];
    const totalUsed = prog.masteredVocabIds.length;
    const phrases = topic.phrases.filter(p => {
      if (filterMode === 'fav') return prog.favoriteVocabIds.includes(p.id);
      if (filterMode === 'unused') return !prog.masteredVocabIds.includes(p.id);
      return true;
    });

    container.innerHTML = `
      <div class="en-hub-root">
        <div class="view-header">
          <button class="btn-icon-back" id="phe-back">← Quay lại Tiếng Anh</button>
          <span class="en-iso-pill">🏡 Đã áp dụng: ${totalUsed}/60 câu</span>
        </div>

        <section class="ph-header-card" style="background:linear-gradient(135deg,#FFF7ED,#FEF3C7); border-color:#FDE68A;">
          <span class="en-full-badge">🏡 DÀNH CHO BA MẸ KHÔNG CHUYÊN ANH NGỮ</span>
          <h2 style="margin:6px 0 4px; font-weight:900; color:#9A3412;">60 Câu Tiếng Anh Ba Mẹ Nói Cùng Con Mỗi Ngày</h2>
          <p style="margin:0; font-size:0.9rem; color:#78350F; font-weight:700;">
            Chỉ cần mỗi ngày dùng 2–3 câu quen thuộc (nghe trước bằng loa 🐢 0.75x) là bé tạo được phản xạ song ngữ tự nhiên ngay tại nhà!
          </p>
        </section>

        <div class="ph-subtabs">
          ${PARENT_HOME_TOPICS.map(t => `
            <button class="ph-subtab ${t.id === activeTopicId ? 'active' : ''}" data-tid="${t.id}">
              ${t.icon} ${t.title}
            </button>
          `).join('')}
        </div>

        <div class="en-filter-bar">
          <button class="en-filter-pill ${filterMode === 'all' ? 'active' : ''}" data-fm="all">📚 Tất cả (${topic.phrases.length})</button>
          <button class="en-filter-pill ${filterMode === 'unused' ? 'active' : ''}" data-fm="unused">🎯 Chưa dùng</button>
          <button class="en-filter-pill ${filterMode === 'fav' ? 'active' : ''}" data-fm="fav">❤️ Câu yêu thích</button>
        </div>

        <div class="phe-list">
          ${phrases.length === 0 ? `
            <div class="en-done-box" style="padding:20px;"><p style="margin:0; font-weight:800;">Chưa có câu nào trong bộ lọc này!</p></div>
          ` : phrases.map(p => {
            const isFav = prog.favoriteVocabIds.includes(p.id);
            const isUsed = prog.masteredVocabIds.includes(p.id);
            return `
              <div class="phe-card ${isUsed ? 'used' : ''}">
                <div class="phe-card-top">
                  <div>
                    <div class="phe-en">${p.en}</div>
                    <div class="g3-v-ipa">${p.ipa} <span class="g3-v-read" style="margin-left:6px;">Đọc: ${p.read}</span></div>
                    <div class="phe-vi">${p.vi}</div>
                  </div>
                  <div class="phe-actions">
                    <button type="button" class="v-spk-btn" data-say="${p.en.replace(/"/g, '&quot;')}">🔊 Nghe</button>
                    <button type="button" class="v-spk-btn slow" data-slow="${p.en.replace(/"/g, '&quot;')}">🐢 0.75x</button>
                    <button type="button" class="v-mini-btn" data-fav="${p.id}" title="Lưu câu hay">${isFav ? '❤️' : '🤍'}</button>
                    <button type="button" class="v-mini-btn" data-used="${p.id}" title="Đánh dấu đã nói cùng con">${isUsed ? '✅' : '⭕'}</button>
                  </div>
                </div>
                <div class="phe-tip">💡 <strong>Dùng ngay hôm nay:</strong> ${p.tip}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelector('#phe-back').onclick = () => {
      stopSpeaking();
      sound.playClick();
      if (onBack) onBack();
    };
    container.querySelectorAll('.ph-subtab').forEach(btn => {
      btn.onclick = () => { sound.playClick(); activeTopicId = btn.dataset.tid; draw(); };
    });
    container.querySelectorAll('.en-filter-pill').forEach(btn => {
      btn.onclick = () => { sound.playClick(); filterMode = btn.dataset.fm; draw(); };
    });
    container.querySelectorAll('[data-say]').forEach(btn => {
      btn.onclick = () => speakEnglish(btn.dataset.say, 0.88);
    });
    container.querySelectorAll('[data-slow]').forEach(btn => {
      btn.onclick = () => speakEnglishSlow(btn.dataset.slow);
    });
    container.querySelectorAll('[data-fav]').forEach(btn => {
      btn.onclick = () => { sound.playClick(); toggleFavoriteVocab(PARENT_HOME_KEY, 'parent_home', btn.dataset.fav); draw(); };
    });
    container.querySelectorAll('[data-used]').forEach(btn => {
      btn.onclick = () => { sound.playCorrect(); toggleMasteredVocab(PARENT_HOME_KEY, 'parent_home', btn.dataset.used); draw(); };
    });
  }

  draw();
}
