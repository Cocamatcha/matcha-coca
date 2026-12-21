// Kho kiến thức Tiền tiểu học (5 - 6 tuổi) - Hành trang vào Lớp 1

export const preprimaryData = {
  id: 'preprimary',
  title: 'Tiền tiểu học',
  ageRange: '5 – 6 tuổi',
  subtitle: 'Hành trang tự tin vào Lớp 1',
  mascot: '🦊',
  themeColor: '#26A69A',
  bgGradient: 'linear-gradient(135deg, #E0F2F1 0%, #B2DFDB 100%)',
  categories: [
    {
      id: 'tth-vietnamese',
      title: 'Làm quen Tiếng Việt',
      icon: '🔤',
      color: '#26A69A',
      description: '29 chữ cái, ghép vần cơ bản và tập tô nét trên màn hình',
      lessons: [
        {
          id: 'tth-tracing-am',
          title: 'Tập Tô 29 Chữ Cái (Phần 1: A – M)',
          icon: '✍️',
          type: 'tracing-canvas',
          stars: 3,
          instruction: 'Bé hãy dùng ngón tay hoặc chuột tô theo nét mờ 15 chữ cái đầu tiên (A – M) nhé!',
          speak: 'Bé hãy tô theo đường nét mờ trên bảng thật khéo léo nhé!',
          characters: [
            { char: 'A', hint: 'Chữ A — Cái áo', emoji: '👕' },
            { char: 'Ă', hint: 'Chữ Ă — Mặt trăng', emoji: '🌙' },
            { char: 'Â', hint: 'Chữ Â — Con gấu', emoji: '🐻' },
            { char: 'B', hint: 'Chữ B — Quả bóng', emoji: '⚽' },
            { char: 'C', hint: 'Chữ C — Con cua', emoji: '🦀' },
            { char: 'D', hint: 'Chữ D — Quả dưa', emoji: '🍉' },
            { char: 'Đ', hint: 'Chữ Đ — Đám mây', emoji: '☁️' },
            { char: 'E', hint: 'Chữ E — Em bé', emoji: '👶' },
            { char: 'Ê', hint: 'Chữ Ê — Con ếch', emoji: '🐸' },
            { char: 'G', hint: 'Chữ G — Con gà', emoji: '🐓' },
            { char: 'H', hint: 'Chữ H — Bông hoa', emoji: '🌸' },
            { char: 'I', hint: 'Chữ I — Con khỉ', emoji: '🐒' },
            { char: 'K', hint: 'Chữ K — Cây kem', emoji: '🍦' },
            { char: 'L', hint: 'Chữ L — Chiếc lá', emoji: '🍃' },
            { char: 'M', hint: 'Chữ M — Con mèo', emoji: '🐱' }
          ]
        },
        {
          id: 'tth-tracing-ny',
          title: 'Tập Tô 29 Chữ Cái (Phần 2: N – Y)',
          icon: '🖍️',
          type: 'tracing-canvas',
          stars: 3,
          instruction: 'Tiếp tục chinh phục 14 chữ cái còn lại (N – Y) để thuộc trọn bảng chữ cái Tiếng Việt!',
          speak: 'Bé hãy tô nốt mười bốn chữ cái còn lại của bảng chữ cái tiếng Việt nhé!',
          characters: [
            { char: 'N', hint: 'Chữ N — Quả na', emoji: '🍏' },
            { char: 'O', hint: 'Chữ O — Con ong', emoji: '🐝' },
            { char: 'Ô', hint: 'Chữ Ô — Xe ô tô', emoji: '🚗' },
            { char: 'Ơ', hint: 'Chữ Ơ — Quả bơ', emoji: '🥑' },
            { char: 'P', hint: 'Chữ P — Đèn pin', emoji: '🔦' },
            { char: 'Q', hint: 'Chữ Q — Hộp quà', emoji: '🎁' },
            { char: 'R', hint: 'Chữ R — Con rùa', emoji: '🐢' },
            { char: 'S', hint: 'Chữ S — Ngôi sao', emoji: '⭐' },
            { char: 'T', hint: 'Chữ T — Quả táo', emoji: '🍎' },
            { char: 'U', hint: 'Chữ U — Đám mây ngủ', emoji: '😴' },
            { char: 'Ư', hint: 'Chữ Ư — Sư tử', emoji: '🦁' },
            { char: 'V', hint: 'Chữ V — Con voi', emoji: '🐘' },
            { char: 'X', hint: 'Chữ X — Xe đạp', emoji: '🚲' },
            { char: 'Y', hint: 'Chữ Y — Cô y tá', emoji: '🩺' }
          ]
        },
        {
          id: 'tth-tracing-num',
          title: 'Tập Tô Chữ Số 0 – 9',
          icon: '🔢',
          type: 'tracing-canvas',
          stars: 3,
          instruction: 'Tập viết chuẩn nét 10 chữ số từ 0 đến 9!',
          speak: 'Bé hãy tập tô mười chữ số từ không đến chín nhé!',
          characters: [
            { char: '0', hint: 'Số 0 — Quả trứng tròn', emoji: '🥚' },
            { char: '1', hint: 'Số 1 — Một mặt trời', emoji: '☀️' },
            { char: '2', hint: 'Số 2 — Hai chú vịt', emoji: '🦆' },
            { char: '3', hint: 'Số 3 — Ba bông hoa', emoji: '🌸' },
            { char: '4', hint: 'Số 4 — Bốn ngôi sao', emoji: '⭐' },
            { char: '5', hint: 'Số 5 — Năm quả táo', emoji: '🍎' },
            { char: '6', hint: 'Số 6 — Sáu chú ong', emoji: '🐝' },
            { char: '7', hint: 'Số 7 — Bảy sắc cầu vồng', emoji: '🌈' },
            { char: '8', hint: 'Số 8 — Tám cái bánh', emoji: '🧁' },
            { char: '9', hint: 'Số 9 — Chín quả bóng bay', emoji: '🎈' }
          ]
        },
        {
          id: 'tth-letters',
          title: 'Nhận diện Chữ cái & Ghép vần (8 câu)',
          icon: '📖',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Từ "CÁ" bắt đầu bằng chữ cái nào?',
              speak: 'Bé ơi, từ con cá bắt đầu bằng chữ cái nào?',
              options: [
                { id: 'a', visual: 'C', label: 'Chữ C' },
                { id: 'b', visual: 'M', label: 'Chữ M' },
                { id: 'c', visual: 'B', label: 'Chữ B' }
              ],
              answer: 'a',
              feedback: 'Chính xác! Cờ - a - ca - sắc - cá!'
            },
            {
              prompt: 'Ghép chữ "B" và "A" cùng dấu huyền ta được tiếng gì?',
              speak: 'Chữ bờ ghép với chữ a, thêm dấu huyền đọc là gì bé nhỉ?',
              options: [
                { id: 'a', visual: 'BÁ', label: 'Bá' },
                { id: 'b', visual: 'BÀ', label: 'Bà 👵' },
                { id: 'c', visual: 'BẢ', label: 'Bả' }
              ],
              answer: 'b',
              feedback: 'Đúng rồi! Bờ - a - ba - huyền - bà!'
            },
            {
              prompt: 'Hình 🍎 có tên bắt đầu bằng chữ gì?',
              speak: 'Quả táo bắt đầu bằng chữ cái nào?',
              options: [
                { id: 'a', visual: 'T', label: 'Chữ T (Táo)' },
                { id: 'b', visual: 'N', label: 'Chữ N' },
                { id: 'c', visual: 'H', label: 'Chữ H' }
              ],
              answer: 'a',
              feedback: 'Giỏi lắm! Táo bắt đầu bằng chữ T.'
            },
            {
              prompt: 'Tiếng "MẸ" có dấu thanh gì?',
              speak: 'Tiếng mẹ có dấu thanh nào dưới chữ e bé nhỉ?',
              options: [
                { id: 'a', visual: 'Dấu sắc (´)', label: 'Dấu sắc' },
                { id: 'b', visual: 'Dấu nặng (.)', label: 'Dấu nặng' },
                { id: 'c', visual: 'Dấu hỏi (?)', label: 'Dấu hỏi' }
              ],
              answer: 'b',
              feedback: 'Chính xác! Mờ - e - me - nặng - mẹ.'
            },
            {
              prompt: 'Ghép "C" + "Ô" ta được tiếng gì?',
              speak: 'Chữ cờ ghép với chữ ô đọc là gì?',
              options: [
                { id: 'a', visual: 'CA', label: 'Ca' },
                { id: 'b', visual: 'CÔ', label: 'Cô 👩‍🏫' },
                { id: 'c', visual: 'CƠ', label: 'Cơ' }
              ],
              answer: 'b',
              feedback: 'Đúng rồi! Cờ - ô - cô!'
            },
            {
              prompt: 'Từ "HOA" có mấy chữ cái?',
              speak: 'Bé hãy đếm xem từ hoa có mấy chữ cái nhé!',
              options: [
                { id: 'a', visual: '2️⃣', label: '2 chữ cái' },
                { id: 'b', visual: '3️⃣', label: '3 chữ cái (H-O-A)' },
                { id: 'c', visual: '4️⃣', label: '4 chữ cái' }
              ],
              answer: 'b',
              feedback: 'Chuẩn luôn! H - O - A có 3 chữ cái.'
            },
            {
              prompt: 'Con vật 🐱 (Mèo) bắt đầu bằng chữ cái nào?',
              speak: 'Từ con mèo bắt đầu bằng chữ cái nào?',
              options: [
                { id: 'a', visual: 'M', label: 'Chữ M' },
                { id: 'b', visual: 'G', label: 'Chữ G' },
                { id: 'c', visual: 'L', label: 'Chữ L' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! Mèo bắt đầu bằng chữ M.'
            },
            {
              prompt: 'Ghép "B" + "É" ta được tiếng gì?',
              speak: 'Chữ bờ ghép với chữ e và dấu sắc đọc là gì?',
              options: [
                { id: 'a', visual: 'BÉ', label: 'Bé 👶' },
                { id: 'b', visual: 'BÈ', label: 'Bè' },
                { id: 'c', visual: 'BẾ', label: 'Bế' }
              ],
              answer: 'a',
              feedback: 'Xuất sắc! Bờ - e - be - sắc - bé!'
            }
          ]
        }
      ]
    },
    {
      id: 'tth-math',
      title: 'Toán tư duy nền tảng',
      icon: '🔢',
      color: '#FF9800',
      description: 'So sánh < > = phạm vi 20, cộng trừ phạm vi 10, xem giờ chẵn',
      lessons: [
        {
          id: 'tth-add-sub',
          title: 'Cộng trừ vui trong phạm vi 10 (8 câu)',
          icon: '➕',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: '3 + 2 = ?   (🍓🍓🍓 + 🍓🍓)',
              speak: 'Ba quả dâu cộng thêm hai quả dâu bằng mấy quả dâu?',
              options: [
                { id: 'a', visual: '4', label: '4 quả' },
                { id: 'b', visual: '5', label: '5 quả' },
                { id: 'c', visual: '6', label: '6 quả' }
              ],
              answer: 'b',
              feedback: 'Đúng rồi! 3 + 2 = 5.'
            },
            {
              prompt: '7 − 3 = ?',
              speak: 'Bảy trừ ba bằng mấy bé nhỉ?',
              options: [
                { id: 'a', visual: '4', label: '4' },
                { id: 'b', visual: '5', label: '5' },
                { id: 'c', visual: '3', label: '3' }
              ],
              answer: 'a',
              feedback: 'Tuyệt vời! 7 trừ 3 bằng 4.'
            },
            {
              prompt: 'Điền dấu thích hợp:  8  ❓  5',
              speak: 'Số tám lớn hơn, nhỏ hơn hay bằng số năm?',
              options: [
                { id: 'a', visual: '>', label: 'Lớn hơn (>)' },
                { id: 'b', visual: '<', label: 'Nhỏ hơn (<)' },
                { id: 'c', visual: '=', label: 'Bằng nhau (=)' }
              ],
              answer: 'a',
              feedback: 'Chính xác! 8 > 5 (tám lớn hơn năm).'
            },
            {
              prompt: 'Đồng hồ 🕒 đang chỉ mấy giờ?',
              speak: 'Kim ngắn chỉ số 3, kim dài chỉ số 12 là mấy giờ?',
              options: [
                { id: 'a', visual: '3 giờ', label: '3 giờ đúng' },
                { id: 'b', visual: '6 giờ', label: '6 giờ đúng' },
                { id: 'c', visual: '12 giờ', label: '12 giờ đúng' }
              ],
              answer: 'a',
              feedback: 'Chuẩn luôn! Đồng hồ đang chỉ 3 giờ đúng.'
            },
            {
              prompt: '4 + 5 = ?',
              speak: 'Bốn cộng năm bằng mấy?',
              options: [
                { id: 'a', visual: '8', label: '8' },
                { id: 'b', visual: '9', label: '9' },
                { id: 'c', visual: '10', label: '10' }
              ],
              answer: 'b',
              feedback: 'Giỏi quá! 4 + 5 = 9.'
            },
            {
              prompt: '10 − 6 = ?',
              speak: 'Mười trừ sáu bằng mấy bé nhỉ?',
              options: [
                { id: 'a', visual: '3', label: '3' },
                { id: 'b', visual: '4', label: '4' },
                { id: 'c', visual: '5', label: '5' }
              ],
              answer: 'b',
              feedback: 'Đúng rồi! 10 − 6 = 4.'
            },
            {
              prompt: 'Điền dấu thích hợp:  4 + 2  ❓  6',
              speak: 'Bốn cộng hai lớn hơn, nhỏ hơn hay bằng sáu?',
              options: [
                { id: 'a', visual: '>', label: 'Lớn hơn (>)' },
                { id: 'b', visual: '<', label: 'Nhỏ hơn (<)' },
                { id: 'c', visual: '=', label: 'Bằng nhau (=)' }
              ],
              answer: 'c',
              feedback: 'Chính xác! 4 + 2 = 6 nên điền dấu bằng (=).'
            },
            {
              prompt: 'Đồng hồ 🕕 đang chỉ mấy giờ?',
              speak: 'Kim ngắn chỉ số 6, kim dài chỉ số 12 là mấy giờ?',
              options: [
                { id: 'a', visual: '6 giờ', label: '6 giờ đúng' },
                { id: 'b', visual: '9 giờ', label: '9 giờ đúng' },
                { id: 'c', visual: '12 giờ', label: '12 giờ đúng' }
              ],
              answer: 'a',
              feedback: 'Tuyệt vời! Đồng hồ đang chỉ 6 giờ đúng.'
            }
          ]
        },
        {
          id: 'tth-split-20',
          title: 'Tách gộp số & So sánh phạm vi 20',
          icon: '⚖️',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Tách số 10 thành 6 và mấy?  (10 = 6 + ❓)',
              speak: 'Mười tách thành sáu và mấy bé nhỉ?',
              options: [
                { id: 'a', visual: '3', label: 'Số 3' },
                { id: 'b', visual: '4', label: 'Số 4' },
                { id: 'c', visual: '5', label: 'Số 5' }
              ],
              answer: 'b',
              feedback: 'Chính xác! 6 + 4 = 10.'
            },
            {
              prompt: 'Số nào LỚN NHẤT trong 3 số sau: 12, 19, 15?',
              speak: 'Trong ba số mười hai, mười chín và mười lăm, số nào lớn nhất?',
              options: [
                { id: 'a', visual: '12', label: 'Số 12' },
                { id: 'b', visual: '19', label: 'Số 19' },
                { id: 'c', visual: '15', label: 'Số 15' }
              ],
              answer: 'b',
              feedback: 'Giỏi lắm! 19 là số lớn nhất.'
            },
            {
              prompt: 'Điền số còn thiếu:  14, 15, ❓, 17',
              speak: 'Mười bốn, mười lăm, rồi đến số mấy?',
              options: [
                { id: 'a', visual: '16', label: 'Số 16' },
                { id: 'b', visual: '13', label: 'Số 13' },
                { id: 'c', visual: '18', label: 'Số 18' }
              ],
              answer: 'a',
              feedback: 'Đúng rồi! 14, 15, 16, 17!'
            }
          ]
        },
        {
          id: 'tth-number-match',
          title: 'Ghép cặp Số & Số lượng',
          icon: '🎯',
          type: 'memory-match',
          stars: 3,
          instruction: 'Tìm cặp thẻ có chữ số khớp với số lượng hình tương ứng!',
          speak: 'Bé hãy ghép chữ số với thẻ có số lượng hình tương ứng nhé!',
          pairs: [
            { id: 'n1', a: '2', b: '⭐⭐', label: 'Số 2' },
            { id: 'n2', a: '3', b: '🍎🍎🍎', label: 'Số 3' },
            { id: 'n3', a: '4', b: '🎈🎈🎈🎈', label: 'Số 4' },
            { id: 'n4', a: '5', b: '🌸🌸🌸🌸🌸', label: 'Số 5' }
          ]
        }
      ]
    },
    {
      id: 'tth-logic',
      title: 'Tư duy logic nâng cao',
      icon: '🧠',
      color: '#7E57C2',
      description: 'Chuỗi quy luật ABC, phân loại môi trường sống',
      lessons: [
        {
          id: 'tth-habitat',
          title: 'Phân loại: Sống trên cạn & Dưới nước',
          icon: '🌊',
          type: 'drag-classify',
          stars: 3,
          instruction: 'Xếp các bạn động vật về đúng ngôi nhà Trên cạn hoặc Dưới nước nhé!',
          speak: 'Bé hãy xếp các con vật về đúng môi trường sống trên cạn hoặc dưới nước nhé!',
          bins: [
            { id: 'land', label: 'Trên cạn', icon: '🌿', color: '#66BB6A' },
            { id: 'water', label: 'Dưới nước', icon: '🌊', color: '#42A5F5' }
          ],
          items: [
            { id: 'h1', visual: '🐟', label: 'Cá vàng', bin: 'water' },
            { id: 'h2', visual: '🐘', label: 'Con voi', bin: 'land' },
            { id: 'h3', visual: '🐙', label: 'Bạch tuộc', bin: 'water' },
            { id: 'h4', visual: '🦒', label: 'Hươu cao cổ', bin: 'land' },
            { id: 'h5', visual: '🐋', label: 'Cá voi', bin: 'water' },
            { id: 'h6', visual: '🦓', label: 'Ngựa vằn', bin: 'land' }
          ]
        }
      ]
    },
    {
      id: 'tth-english',
      title: 'Tiếng Anh làm quen',
      icon: '🇬🇧',
      color: '#EC407A',
      description: 'Từ vựng tiếng Anh cơ bản kèm phát âm chuẩn',
      lessons: [
        {
          id: 'tth-en-basic',
          title: 'Hello! Từ vựng quanh bé',
          icon: '🗣️',
          type: 'image-choice',
          stars: 3,
          questions: [
            {
              prompt: 'Nghe và chọn hình cho từ "Apple":',
              speak: 'Apple',
              lang: 'en-US',
              options: [
                { id: 'a', visual: '🍎', label: 'Apple' },
                { id: 'b', visual: '🍌', label: 'Banana' },
                { id: 'c', visual: '🍇', label: 'Grapes' }
              ],
              answer: 'a',
              feedback: 'Awesome! Apple nghĩa là quả táo.'
            },
            {
              prompt: 'Nghe và chọn hình cho từ "Dog":',
              speak: 'Dog',
              lang: 'en-US',
              options: [
                { id: 'a', visual: '🐱', label: 'Cat' },
                { id: 'b', visual: '🐶', label: 'Dog' },
                { id: 'c', visual: '🐦', label: 'Bird' }
              ],
              answer: 'b',
              feedback: 'Great job! Dog là chú chó.'
            },
            {
              prompt: 'Màu "Blue" là màu nào?',
              speak: 'Blue',
              lang: 'en-US',
              options: [
                { id: 'a', visual: '🔴', label: 'Red' },
                { id: 'b', visual: '🟡', label: 'Yellow' },
                { id: 'c', visual: '🔵', label: 'Blue' }
              ],
              answer: 'c',
              feedback: 'Very good! Blue là màu xanh dương.'
            }
          ]
        }
      ]
    }
  ]
};
