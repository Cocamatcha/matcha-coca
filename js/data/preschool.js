// Kho kiến thức Mầm non (3 - 5 tuổi) — Đã mở rộng 8-10 câu/bài để bé luyện tập sâu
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
    }
  ]
};
