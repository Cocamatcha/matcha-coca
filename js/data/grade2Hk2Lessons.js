// Chương trình Học Kì 2 – Lớp 2 chuẩn GDPT 2018 (3 chuyên đề × 40 câu = 120 câu không trùng lặp)
// Gồm: Bảng nhân/chia 2 & 5 | Số đến 1000, m–km & Tiền Việt Nam | Tiếng Việt HK2 (Từ vựng, Câu, Chính tả, TLV)

function makeNumericOpts(ans, step = 1, seed = 0) {
  const set = new Set([ans]);
  const deltas = [step, -step, step * 2, -step * 2, step * 3, 10, -10];
  let i = 0;
  while (set.size < 4 && i < deltas.length) {
    const v = ans + deltas[(i + seed) % deltas.length];
    if (v >= 0 && v !== ans) set.add(v);
    i++;
  }
  while (set.size < 4) set.add(ans + set.size * step);
  const arr = Array.from(set).slice(0, 4);
  // Deterministic rotate so answerIndex varies evenly across 0..3
  const rot = seed % 4;
  const rotated = [arr[rot], arr[(rot + 1) % 4], arr[(rot + 2) % 4], arr[(rot + 3) % 4]];
  return {
    options: rotated.map(String),
    answerIndex: rotated.indexOf(ans)
  };
}

function buildMulDiv40() {
  const qs = [];
  // 1. Bảng nhân 2 (10 câu)
  for (let i = 1; i <= 10; i++) {
    const ans = 2 * i;
    const { options, answerIndex } = makeNumericOpts(ans, 2, i);
    qs.push({
      qid: `l2_hk2_md_q${String(qs.length + 1).padStart(2, '0')}`,
      prompt: `Tính nhẩm (Bảng nhân 2): 2 × ${i} = ?`,
      options,
      answerIndex,
      explanation: `Theo bảng nhân 2: 2 × ${i} = ${ans}.`
    });
  }
  // 2. Bảng nhân 5 (8 câu: 5×2..5×9)
  for (let i = 2; i <= 9; i++) {
    const ans = 5 * i;
    const { options, answerIndex } = makeNumericOpts(ans, 5, i + 1);
    qs.push({
      qid: `l2_hk2_md_q${String(qs.length + 1).padStart(2, '0')}`,
      prompt: `Tính nhẩm (Bảng nhân 5): 5 × ${i} = ?`,
      options,
      answerIndex,
      explanation: `Theo bảng nhân 5: 5 × ${i} = ${ans}.`
    });
  }
  // 3. Bảng chia 2 (7 câu: 4, 6, 8, 12, 14, 16, 18)
  [4, 6, 8, 12, 14, 16, 18].forEach((n, idx) => {
    const ans = n / 2;
    const { options, answerIndex } = makeNumericOpts(ans, 1, idx + 2);
    qs.push({
      qid: `l2_hk2_md_q${String(qs.length + 1).padStart(2, '0')}`,
      prompt: `Tính nhẩm (Bảng chia 2): ${n} : 2 = ?`,
      options,
      answerIndex,
      explanation: `Vì 2 × ${ans} = ${n} nên ${n} : 2 = ${ans}.`
    });
  });
  // 4. Bảng chia 5 (7 câu: 10, 15, 25, 30, 35, 45, 50)
  [10, 15, 25, 30, 35, 45, 50].forEach((n, idx) => {
    const ans = n / 5;
    const { options, answerIndex } = makeNumericOpts(ans, 1, idx + 3);
    qs.push({
      qid: `l2_hk2_md_q${String(qs.length + 1).padStart(2, '0')}`,
      prompt: `Tính nhẩm (Bảng chia 5): ${n} : 5 = ?`,
      options,
      answerIndex,
      explanation: `Vì 5 × ${ans} = ${n} nên ${n} : 5 = ${ans}.`
    });
  });
  // 5. Thành phần phép nhân/chia & Toán có lời văn (8 câu)
  const specials = [
    { prompt: 'Trong phép tính 2 × 7 = 14, số 14 được gọi là gì?', options: ['Thừa số', 'Tích', 'Thương', 'Tổng'], answerIndex: 1, explanation: 'Kết quả của phép nhân gọi là Tích.' },
    { prompt: 'Trong phép tính 20 : 5 = 4, số 20 được gọi là gì?', options: ['Số bị chia', 'Số chia', 'Thương', 'Thừa số'], answerIndex: 0, explanation: 'Số đứng trước dấu chia (20) gọi là Số bị chia.' },
    { prompt: 'Trong phép tính 18 : 2 = 9, số 9 được gọi là gì?', options: ['Số chia', 'Tích', 'Thương', 'Hiệu'], answerIndex: 2, explanation: 'Kết quả của phép chia (9) gọi là Thương.' },
    { prompt: 'Mỗi đĩa có 5 quả cam. Hỏi 4 đĩa như thế có tất cả bao nhiêu quả cam?', options: ['9 quả', '20 quả', '25 quả', '15 quả'], answerIndex: 1, explanation: 'Số quả cam là: 5 × 4 = 20 (quả).' },
    { prompt: 'Có 16 chiếc bánh chia đều vào 2 hộp. Hỏi mỗi hộp có mấy chiếc bánh?', options: ['6 chiếc', '7 chiếc', '8 chiếc', '9 chiếc'], answerIndex: 2, explanation: 'Số bánh mỗi hộp là: 16 : 2 = 8 (chiếc).' },
    { prompt: 'Có 35 viên bi chia đều cho 5 bạn. Hỏi mỗi bạn nhận được mấy viên bi?', options: ['6 viên', '7 viên', '8 viên', '5 viên'], answerIndex: 1, explanation: '35 : 5 = 7 (viên bi).' },
    { prompt: 'Mỗi đôi đũa có 2 chiếc. Hỏi 8 đôi đũa có bao nhiêu chiếc đũa?', options: ['10 chiếc', '14 chiếc', '16 chiếc', '18 chiếc'], answerIndex: 2, explanation: '2 × 8 = 16 (chiếc đũa).' },
    { prompt: 'Chuyển tổng 5 + 5 + 5 + 5 + 5 + 5 thành phép nhân đúng là:', options: ['5 × 5', '5 × 6', '6 × 6', '5 + 6'], answerIndex: 1, explanation: 'Có 6 số hạng đều bằng 5 → viết thành 5 × 6 = 30.' }
  ];
  specials.forEach(s => {
    qs.push({ qid: `l2_hk2_md_q${String(qs.length + 1).padStart(2, '0')}`, ...s });
  });
  return qs;
}

function buildNumbers1000AndUnits40() {
  const qs = [];
  const base = [
    // Cấu tạo & đọc viết số đến 1000 (10 câu)
    { prompt: 'Số gồm 4 trăm, 2 chục và 7 đơn vị được viết là:', options: ['472', '427', '247', '724'], answerIndex: 1, explanation: '400 + 20 + 7 = 427.' },
    { prompt: 'Số "Ba trăm linh năm" viết bằng chữ số là:', options: ['350', '305', '35', '503'], answerIndex: 1, explanation: 'Linh năm nghĩa là 0 chục, 5 đơn vị → 305.' },
    { prompt: 'Số lớn nhất có 3 chữ số là:', options: ['900', '990', '999', '1000'], answerIndex: 2, explanation: '999 là số lớn nhất có 3 chữ số.' },
    { prompt: 'Số liền sau của số 999 là:', options: ['998', '1000', '100', '990'], answerIndex: 1, explanation: '999 + 1 = 1000 (một nghìn).' },
    { prompt: 'Số nhỏ nhất có 3 chữ số khác nhau là:', options: ['100', '102', '123', '101'], answerIndex: 1, explanation: 'Hàng trăm là 1, chục là 0, đơn vị nhỏ nhất khác 0 và 1 là 2 → 102.' },
    { prompt: 'Trong số 684, chữ số 8 có giá trị là bao nhiêu?', options: ['8', '80', '800', '84'], answerIndex: 1, explanation: 'Chữ số 8 ở hàng chục nên có giá trị là 80.' },
    { prompt: 'Dãy số nào được xếp theo thứ tự TỪ BÉ ĐẾN LỚN?', options: ['512; 498; 601', '498; 512; 601', '601; 512; 498', '512; 601; 498'], answerIndex: 1, explanation: '498 < 512 < 601.' },
    { prompt: 'Điền dấu thích hợp: 540 ... 504', options: ['>', '<', '=', 'Không có'], answerIndex: 0, explanation: 'Cùng 5 trăm, so hàng chục thấy 4 > 0 → 540 > 504.' },
    { prompt: 'Điền số tiếp theo vào dãy: 200; 300; 400; ...', options: ['450', '500', '600', '410'], answerIndex: 1, explanation: 'Các số tròn trăm tăng dần thêm 100 → 500.' },
    { prompt: 'Số 750 đọc là:', options: ['Bảy trăm linh năm', 'Bảy trăm năm mươi', 'Năm trăm bảy mươi', 'Bảy mươi lăm'], answerIndex: 1, explanation: '7 trăm, 5 chục, 0 đơn vị đọc là bảy trăm năm mươi.' },
    // Cộng trừ phạm vi 1000 (10 câu)
    { prompt: 'Tính nhẩm: 300 + 500 = ?', options: ['700', '800', '900', '600'], answerIndex: 1, explanation: '3 trăm + 5 trăm = 8 trăm = 800.' },
    { prompt: 'Tính nhẩm: 900 − 400 = ?', options: ['400', '500', '600', '300'], answerIndex: 1, explanation: '9 trăm − 4 trăm = 5 trăm = 500.' },
    { prompt: 'Tính: 245 + 132 = ?', options: ['367', '377', '387', '357'], answerIndex: 1, explanation: '200+100=300; 40+30=70; 5+2=7 → 377.' },
    { prompt: 'Tính: 689 − 245 = ?', options: ['444', '434', '454', '424'], answerIndex: 0, explanation: '6−2=4; 8−4=4; 9−5=4 → 444.' },
    { prompt: 'Tính: 428 + 156 = ? (có nhớ)', options: ['574', '584', '594', '564'], answerIndex: 1, explanation: '8+6=14 viết 4 nhớ 1; 2+5+1=8; 4+1=5 → 584.' },
    { prompt: 'Tính: 735 − 218 = ? (có nhớ)', options: ['517', '527', '507', '513'], answerIndex: 0, explanation: '15−8=7 nhớ 1; 3−1−1=1; 7−2=5 → 517.' },
    { prompt: 'Tính: 1000 − 300 = ?', options: ['600', '700', '800', '500'], answerIndex: 1, explanation: '10 trăm − 3 trăm = 7 trăm = 700.' },
    { prompt: 'Một cửa hàng buổi sáng bán 230 kg gạo, buổi chiều bán 150 kg gạo. Cả ngày bán:', options: ['370 kg', '380 kg', '390 kg', '400 kg'], answerIndex: 1, explanation: '230 + 150 = 380 (kg).' },
    { prompt: 'Sợi dây dài 560 cm, cắt đi 240 cm. Đoạn dây còn lại dài:', options: ['310 cm', '320 cm', '330 cm', '340 cm'], answerIndex: 1, explanation: '560 − 240 = 320 (cm).' },
    { prompt: 'Tổng của 350 và 250 là:', options: ['500', '550', '600', '650'], answerIndex: 2, explanation: '350 + 250 = 600.' },
    // Đơn vị m – dm – cm – km (10 câu)
    { prompt: '1 m bằng bao nhiêu đề-xi-mét (dm)?', options: ['10 dm', '100 dm', '1000 dm', '1 dm'], answerIndex: 0, explanation: '1 m = 10 dm.' },
    { prompt: '1 m bằng bao nhiêu xăng-ti-mét (cm)?', options: ['10 cm', '100 cm', '1000 cm', '50 cm'], answerIndex: 1, explanation: '1 m = 100 cm.' },
    { prompt: '1 km bằng bao nhiêu mét (m)?', options: ['10 m', '100 m', '1000 m', '500 m'], answerIndex: 2, explanation: '1 km = 1000 m.' },
    { prompt: 'Đổi đơn vị: 3 m = ... cm?', options: ['30 cm', '300 cm', '3000 cm', '130 cm'], answerIndex: 1, explanation: '3 × 100 = 300 cm.' },
    { prompt: 'Đổi đơn vị: 2 m 5 dm = ... dm?', options: ['25 dm', '205 dm', '7 dm', '52 dm'], answerIndex: 0, explanation: '2 m = 20 dm; 20 dm + 5 dm = 25 dm.' },
    { prompt: 'Chiều cao của cây bàng trong sân trường khoảng:', options: ['6 cm', '6 m', '6 km', '6 dm'], answerIndex: 1, explanation: 'Cây bàng cao khoảng 6 m.' },
    { prompt: 'Quãng đường từ Hà Nội đến Hải Phòng thường đo bằng đơn vị nào?', options: ['cm', 'dm', 'm', 'km'], answerIndex: 3, explanation: 'Quãng đường dài giữa các tỉnh thành đo bằng km.' },
    { prompt: 'Tính: 18 m + 25 m = ?', options: ['43 m', '33 m', '42 m', '53 m'], answerIndex: 0, explanation: '18 + 25 = 43 (m).' },
    { prompt: 'Tính: 500 m + 500 m = ? km', options: ['1 km', '10 km', '2 km', '5 km'], answerIndex: 0, explanation: '500 m + 500 m = 1000 m = 1 km.' },
    { prompt: 'Sợi dây dài 4 m, cắt bớt 15 dm. Hỏi sợi dây còn lại dài bao nhiêu dm?', options: ['25 dm', '35 dm', '19 dm', '11 dm'], answerIndex: 0, explanation: '4 m = 40 dm; 40 − 15 = 25 (dm).' },
    // Xem giờ & Tiền Việt Nam (10 câu)
    { prompt: 'Đồng hồ chỉ kim ngắn qua số 9, kim dài chỉ số 3 là mấy giờ?', options: ['9 giờ 15 phút', '9 giờ 30 phút', '3 giờ 45 phút', '9 giờ 3 phút'], answerIndex: 0, explanation: 'Kim dài chỉ số 3 là 15 phút → 9 giờ 15 phút.' },
    { prompt: 'Kim dài chỉ đúng số 6 là bao nhiêu phút?', options: ['15 phút', '30 phút', '45 phút', '6 phút'], answerIndex: 1, explanation: '6 × 5 = 30 phút (rưỡi).' },
    { prompt: '1 giờ bằng bao nhiêu phút?', options: ['30 phút', '60 phút', '100 phút', '24 phút'], answerIndex: 1, explanation: '1 giờ = 60 phút.' },
    { prompt: 'An đi học lúc 7 giờ 15 phút sáng, đến trường lúc 7 giờ 30 phút sáng. An đi mất:', options: ['10 phút', '15 phút', '20 phút', '30 phút'], answerIndex: 1, explanation: '30 − 15 = 15 phút.' },
    { prompt: 'Hai tờ tiền 5.000 đồng cộng lại bằng bao nhiêu?', options: ['8.000 đồng', '10.000 đồng', '15.000 đồng', '20.000 đồng'], answerIndex: 1, explanation: '5.000 + 5.000 = 10.000 đồng.' },
    { prompt: 'Bình có 1 tờ 10.000 đồng, mua bút chì hết 4.000 đồng. Bình còn lại:', options: ['5.000 đồng', '6.000 đồng', '7.000 đồng', '4.000 đồng'], answerIndex: 1, explanation: '10.000 − 4.000 = 6.000 đồng.' },
    { prompt: 'Cần bao nhiêu tờ 2.000 đồng để đổi được 1 tờ 10.000 đồng?', options: ['3 tờ', '4 tờ', '5 tờ', '6 tờ'], answerIndex: 2, explanation: '2.000 × 5 = 10.000 đồng.' },
    { prompt: 'Một quyển vở giá 7.000 đồng, cục tẩy giá 3.000 đồng. Mua cả hai hết:', options: ['9.000 đồng', '10.000 đồng', '11.000 đồng', '8.000 đồng'], answerIndex: 1, explanation: '7.000 + 3.000 = 10.000 đồng.' },
    { prompt: 'Hình nào là hình khối TRỤ?', options: ['Viên xúc xắc', 'Lon sữa / hộp nước ngọt', 'Quả bóng đá', 'Viên gạch'], answerIndex: 1, explanation: 'Lon sữa có 2 đáy tròn và thân cong là khối trụ.' },
    { prompt: 'Quả bóng rổ có dạng hình khối gì?', options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Khối trụ', 'Khối cầu'], answerIndex: 3, explanation: 'Quả bóng tròn đều mọi phía là khối cầu.' }
  ];
  return base.map((q, i) => ({ qid: `l2_hk2_1k_q${String(i + 1).padStart(2, '0')}`, ...q }));
}

function buildVietnameseHk2_40() {
  const base = [
    // Từ trái nghĩa (10 câu)
    { prompt: 'Từ trái nghĩa với từ "siêng năng" là:', options: ['chăm chỉ', 'lười biếng', 'cần cù', 'nhanh nhẹn'], answerIndex: 1, explanation: 'Siêng năng trái nghĩa với lười biếng.' },
    { prompt: 'Từ trái nghĩa với từ "rộng rãi" là:', options: ['to lớn', 'mênh mông', 'chật hẹp', 'thênh thang'], answerIndex: 2, explanation: 'Rộng rãi trái nghĩa với chật hẹp.' },
    { prompt: 'Từ trái nghĩa với từ "thật thà" là:', options: ['dối trá', 'ngoan ngoãn', 'dũng cảm', 'hiền lành'], answerIndex: 0, explanation: 'Thật thà trái nghĩa với dối trá.' },
    { prompt: 'Từ trái nghĩa với từ "khỏe mạnh" là:', options: ['mạnh mẽ', 'ốm yếu', 'cứng cáp', 'tươi tắn'], answerIndex: 1, explanation: 'Khỏe mạnh trái nghĩa với ốm yếu.' },
    { prompt: 'Từ trái nghĩa với từ "sạch sẽ" là:', options: ['gọn gàng', 'ngăn nắp', 'bẩn thỉu', 'thơm tho'], answerIndex: 2, explanation: 'Sạch sẽ trái nghĩa với bẩn thỉu.' },
    { prompt: 'Từ trái nghĩa với từ "sáng sủa" là:', options: ['tối tăm', 'rực rỡ', 'lấp lánh', 'trong trẻo'], answerIndex: 0, explanation: 'Sáng sủa trái nghĩa với tối tăm.' },
    { prompt: 'Từ trái nghĩa với từ "vui vẻ" là:', options: ['hớn hở', 'buồn bã', 'tươi cười', 'phấn khởi'], answerIndex: 1, explanation: 'Vui vẻ trái nghĩa với buồn bã.' },
    { prompt: 'Từ trái nghĩa với từ "gần gũi" là:', options: ['thân thiết', 'xa cách', 'ấm áp', 'gắn bó'], answerIndex: 1, explanation: 'Gần gũi trái nghĩa với xa cách.' },
    { prompt: 'Từ trái nghĩa với từ "nhanh" là:', options: ['mau', 'chậm', 'vội', 'lẹ'], answerIndex: 1, explanation: 'Nhanh trái nghĩa với chậm.' },
    { prompt: 'Cặp từ trái nghĩa trong câu "Lúc mưa to, lúc nắng ráo" là:', options: ['lúc – lúc', 'mưa – nắng', 'to – ráo', 'mưa to – ráo'], answerIndex: 1, explanation: 'Mưa trái nghĩa với nắng.' },
    // Câu hỏi Khi nào? / Ở đâu? / Vì sao? (10 câu)
    { prompt: 'Bộ phận in đậm trả lời cho câu hỏi nào: "Vào mùa xuân, hoa đào nở rộ."', options: ['Khi nào?', 'Ở đâu?', 'Vì sao?', 'Ai?'], answerIndex: 0, explanation: '"Vào mùa xuân" chỉ thời gian → trả lời câu hỏi Khi nào?' },
    { prompt: 'Bộ phận "trên cánh đồng" trả lời cho câu hỏi nào: "Đàn cò bay trên cánh đồng."', options: ['Khi nào?', 'Ở đâu?', 'Như thế nào?', 'Vì sao?'], answerIndex: 1, explanation: '"trên cánh đồng" chỉ địa điểm → trả lời câu hỏi Ở đâu?' },
    { prompt: 'Câu "Vì chăm chỉ học bài nên Lan đạt điểm 10." có cụm "Vì chăm chỉ học bài" trả lời câu hỏi:', options: ['Khi nào?', 'Ở đâu?', 'Vì sao?', 'Cái gì?'], answerIndex: 2, explanation: 'Cụm chỉ nguyên nhân (bắt đầu bằng "Vì") trả lời câu hỏi Vì sao?' },
    { prompt: 'Đặt câu hỏi cho bộ phận gạch chân: "Bé ngủ rất ngon (trong nôi)."', options: ['Bé ngủ ở đâu?', 'Bé ngủ khi nào?', 'Ai ngủ ngon?', 'Bé làm gì?'], answerIndex: 0, explanation: '"trong nôi" là nơi chốn → dùng câu hỏi "Ở đâu?"' },
    { prompt: 'Câu nào trả lời đúng câu hỏi "Mùa hè có đặc điểm gì?"', options: ['Trời nắng ấm, hoa phượng nở đỏ rực.', 'Cây bàng rụng hết lá.', 'Trời rét buốt có sương mù.', 'Hoa đào nở mừng Tết.'], answerIndex: 0, explanation: 'Mùa hè nắng ấm và có hoa phượng nở đỏ.' },
    { prompt: 'Câu "Bác nông dân đang cày ruộng." là kiểu câu nào?', options: ['Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu giới thiệu', 'Câu hỏi'], answerIndex: 0, explanation: '"cày ruộng" là hoạt động → câu nêu hoạt động.' },
    { prompt: 'Câu "Chú mèo mướp có bộ lông mềm mượt." là kiểu câu nào?', options: ['Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu khiến', 'Câu cảm'], answerIndex: 1, explanation: '"mềm mượt" là đặc điểm → câu nêu đặc điểm.' },
    { prompt: 'Dấu câu thích hợp cuối câu "Ôi, vườn hoa nhà bà đẹp quá..." là:', options: ['Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm hỏi (?)', 'Dấu chấm than (!)'], answerIndex: 3, explanation: 'Câu bộc lộ cảm xúc ngạc nhiên, khen ngợi dùng dấu chấm than (!).' },
    { prompt: 'Dấu câu thích hợp cuối câu "Hôm nay cậu có đi thư viện không..." là:', options: ['Dấu chấm (.)', 'Dấu chấm hỏi (?)', 'Dấu chấm than (!)', 'Dấu hai chấm (:)'], answerIndex: 1, explanation: 'Câu hỏi dùng dấu chấm hỏi (?).' },
    { prompt: 'Dấu câu điền giữa hai vế liệt kê "Em mua bút chì... thước kẻ và cục tẩy." là:', options: ['Dấu phẩy (,)', 'Dấu chấm hỏi (?)', 'Dấu chấm than (!)', 'Dấu ngoặc kép'], answerIndex: 0, explanation: 'Dấu phẩy ngăn cách các từ ngữ cùng loại trong câu.' },
    // Chính tả & Phân biệt âm vần (10 câu)
    { prompt: 'Từ nào viết ĐÚNG chính tả (s / x)?', options: ['xông ngòi', 'sông ngòi', 'xạch xẽ', 'chăm xóc'], answerIndex: 1, explanation: 'Viết đúng là "sông ngòi" (sạch sẽ, chăm sóc).' },
    { prompt: 'Từ nào viết ĐÚNG chính tả (ch / tr)?', options: ['trăm chỉ', 'trống đồng', 'chời nắng', 'cây che'], answerIndex: 1, explanation: 'Viết đúng là "trống đồng" (chăm chỉ, trời nắng, cây tre).' },
    { prompt: 'Từ nào viết ĐÚNG chính tả (l / n)?', options: ['lắm gạo', 'núa chín', 'nàng quê', 'nấp lánh'], answerIndex: 0, explanation: 'Viết đúng là "lắm gạo" (lúa chín, làng quê, lấp lánh).' },
    { prompt: 'Từ nào viết ĐÚNG chính tả (r / d / gi)?', options: ['dòng sông', 'giòng sông', 'ròng sông', 'ra đình'], answerIndex: 0, explanation: 'Viết đúng là "dòng sông" và "gia đình".' },
    { prompt: 'Điền c hay k vào chỗ chấm: "...on ...iến chăm chỉ"', options: ['c ... c', 'k ... k', 'c ... k', 'k ... c'], answerIndex: 2, explanation: 'k đi với e, ê, i (kiến); c đi với o (con).' },
    { prompt: 'Điền g hay gh vào chỗ chấm: "...ế ...ỗ chắc chắn"', options: ['g ... gh', 'gh ... g', 'g ... g', 'gh ... gh'], answerIndex: 1, explanation: 'gh đi với e, ê, i (ghế); g đi với ô (gỗ).' },
    { prompt: 'Từ nào viết ĐÚNG chính tả (ng / ngh)?', options: ['ngỉ ngơi', 'nghỉ ngơi', 'nghày mới', 'ngệ sĩ'], answerIndex: 1, explanation: 'ngh đứng trước i, e, ê → nghỉ ngơi.' },
    { prompt: 'Dòng nào CHỈ gồm các từ chỉ sự vật?', options: ['chạy, nhảy, hát', 'dòng sông, cây phượng, con bướm', 'xinh đẹp, xanh tươi', 'vui vẻ, nhanh nhẹn'], answerIndex: 1, explanation: 'Dòng sông, cây phượng, con bướm đều là sự vật.' },
    { prompt: 'Dòng nào CHỈ gồm các từ chỉ đặc điểm?', options: ['đỏ rực, thơm ngát, tròn xoe', 'đọc sách, viết bài', 'bàn ghế, quyển vở', 'đi học, tưới cây'], answerIndex: 0, explanation: 'Đỏ rực, thơm ngát, tròn xoe đều chỉ đặc điểm.' },
    { prompt: 'Chọn từ chỉ loài chim biết bắt sâu giúp bảo vệ mùa màng:', options: ['Chim sâu', 'Con cua', 'Con ốc', 'Cá vàng'], answerIndex: 0, explanation: 'Chim sâu giúp bác nông dân bắt sâu hại lúa, cây trồng.' },
    // Tập làm văn tả ngắn & Bốn mùa (10 câu)
    { prompt: 'Thứ tự đúng của bốn mùa trong một năm ở miền Bắc là:', options: ['Xuân → Hạ → Thu → Đông', 'Hạ → Xuân → Đông → Thu', 'Thu → Đông → Hạ → Xuân', 'Đông → Thu → Hạ → Xuân'], answerIndex: 0, explanation: 'Xuân, Hạ, Thu, Đông.' },
    { prompt: 'Câu nào miêu tả ĐÚNG vẻ đẹp của hoa phượng vào mùa hè?', options: ['Hoa phượng nở đỏ rực cả góc sân trường.', 'Hoa phượng nở màu tím ngắt dưới tuyết.', 'Hoa phượng nở vào đêm giao thừa lạnh giá.', 'Hoa phượng luôn có màu đen.'], answerIndex: 0, explanation: 'Mùa hè hoa phượng đỏ rực gắn với tiếng ve kêu.' },
    { prompt: 'Khi mở đoạn văn tả con vật nuôi em thích (ví dụ: chú mèo), câu mở đoạn hay nhất là:', options: ['Nhà em có nuôi một chú mèo tam thể rất đáng yêu.', 'Cái bàn học của em màu nâu.', 'Hôm qua em đi siêu thị mua sữa.', 'Ngoài trời đang mưa rất to.'], answerIndex: 0, explanation: 'Câu mở đoạn cần giới thiệu đúng con vật mình muốn tả.' },
    { prompt: 'Khi tả chú chó, câu nào nêu đúng ĐẶC ĐIỂM ngoại hình?', options: ['Chú chó có bộ lông vàng mượt và đôi mắt tròn đen láy.', 'Em rất thích đọc truyện cổ tích.', 'Quả bóng bay màu xanh bay cao.', 'Bác sĩ khám bệnh ở bệnh viện.'], answerIndex: 0, explanation: 'Câu miêu tả bộ lông và đôi mắt giúp đoạn văn sinh động.' },
    { prompt: 'Câu nào nêu đúng TÌNH CẢM ở cuối đoạn văn tả cây bàng?', options: ['Em rất yêu quý cây bàng và thường tưới nước cho cây.', 'Cái cặp sách có hai quai đeo.', 'Hôm nay là thứ Hai đầu tuần.', 'Mẹ nấu món canh cua rất ngon.'], answerIndex: 0, explanation: 'Câu kết đoạn thường bày tỏ tình cảm và sự giữ gìn.' },
    { prompt: 'Câu nào thể hiện thái độ lịch sự khi nhờ bạn cho mượn bút chì?', options: ['Đưa bút đây ngay!', 'Cho tớ mượn bút chì một chút được không? Cảm ơn cậu!', 'Tớ tự lấy luôn đấy.', 'Không cho mượn thì thôi.'], answerIndex: 1, explanation: 'Luôn nói lời nhờ lịch sự và biết cảm ơn.' },
    { prompt: 'Khi nhận được lời khen từ cô giáo, em nên đáp lại thế nào?', options: ['Em cảm ơn cô ạ! Em sẽ cố gắng học tốt hơn.', 'Im lặng bỏ đi.', 'Chuyện bình thường thôi.', 'Em không quan tâm.'], answerIndex: 0, explanation: 'Đáp lại lời khen bằng sự lễ phép và khiêm tốn.' },
    { prompt: 'Câu "Bác Hồ rất yêu thương thiếu niên và nhi đồng." nêu lên điều gì?', options: ['Tình cảm yêu thương của Bác Hồ dành cho trẻ em.', 'Thời tiết mùa thu mát mẻ.', 'Cách làm diều giấy.', 'Đường phố đông đúc.'], answerIndex: 0, explanation: 'Câu văn thể hiện tình yêu thương sâu sắc của Bác Hồ với thiếu nhi.' },
    { prompt: 'Ý nào giúp đoạn văn kể về buổi đi tham quan hay hơn?', options: ['Nêu rõ em đi đâu, cùng ai, thấy gì đẹp và cảm xúc của em.', 'Chỉ viết đúng 1 từ "vui".', 'Lạc sang kể món ăn ngày Tết.', 'Không dùng dấu chấm câu.'], answerIndex: 0, explanation: 'Đủ thời gian, địa điểm, hoạt động nổi bật và cảm xúc.' },
    { prompt: 'Chọn câu đúng khi cảm ơn bác bảo vệ mở cổng trường:', options: ['Cháu cảm ơn bác bảo vệ ạ!', 'Sao bác mở chậm thế!', 'Mở nhanh lên!', 'Đi chỗ khác đi!'], answerIndex: 0, explanation: 'Lễ phép xưng hô "cháu – bác" và nói lời cảm ơn.' }
  ];
  return base.map((q, i) => ({ qid: `l2_hk2_tv_q${String(i + 1).padStart(2, '0')}`, ...q }));
}

function buildGrade2MathAdvanced40() {
  const base = [
    // Bài toán 2 bước (8 câu)
    { prompt: 'Lớp 2A có 18 bạn nam, số bạn nữ nhiều hơn số bạn nam 5 bạn. Hỏi cả lớp 2A có bao nhiêu bạn?', options: ['23 bạn', '31 bạn', '41 bạn', '36 bạn'], answerIndex: 2, explanation: 'Nữ: 18 + 5 = 23 (bạn). Cả lớp: 18 + 23 = 41 (bạn).' },
    { prompt: 'Bình có 26 viên bi, An có ít hơn Bình 8 viên bi. Hỏi cả hai bạn có tất cả bao nhiêu viên bi?', options: ['18 viên', '44 viên', '34 viên', '52 viên'], answerIndex: 1, explanation: 'An: 26 − 8 = 18. Cả hai: 26 + 18 = 44 (viên).' },
    { prompt: 'Thùng thứ nhất có 35 l dầu, thùng thứ hai có ít hơn thùng thứ nhất 12 l dầu. Hỏi hai thùng có tất cả bao nhiêu lít?', options: ['23 l', '47 l', '58 l', '62 l'], answerIndex: 2, explanation: 'Thùng 2: 35 − 12 = 23 l. Cả hai: 35 + 23 = 58 l.' },
    { prompt: 'Mẹ hái được 24 quả cam, mẹ biếu bà 9 quả rồi mua thêm 15 quả. Hỏi mẹ có bao nhiêu quả cam?', options: ['20 quả', '30 quả', '32 quả', '48 quả'], answerIndex: 1, explanation: '24 − 9 = 15; 15 + 15 = 30 (quả).' },
    { prompt: 'Bao gạo nặng 42 kg, bao ngô nhẹ hơn bao gạo 17 kg. Hỏi cả hai bao nặng:', options: ['25 kg', '59 kg', '67 kg', '76 kg'], answerIndex: 2, explanation: 'Bao ngô: 42 − 17 = 25 kg. Cả hai: 42 + 25 = 67 kg.' },
    { prompt: 'Trong vườn có 19 cây chanh, số cây cam nhiều hơn cây chanh 7 cây. Cả vườn có tổng số cây là:', options: ['26 cây', '35 cây', '45 cây', '55 cây'], answerIndex: 2, explanation: 'Cam: 19 + 7 = 26. Tổng: 19 + 26 = 45 (cây).' },
    { prompt: 'Lan có 50.000đ, mua vở hết 18.000đ và mua bút hết 12.000đ. Lan còn lại:', options: ['10.000đ', '20.000đ', '25.000đ', '30.000đ'], answerIndex: 1, explanation: 'Đã tiêu: 18 + 12 = 30 nghìn. Còn lại: 50 − 30 = 20.000đ.' },
    { prompt: 'Bến xe có 32 xe buýt, 14 xe rời bến và 9 xe mới vào bến. Bây giờ bến có:', options: ['25 xe', '27 xe', '29 xe', '31 xe'], answerIndex: 1, explanation: '32 − 14 = 18; 18 + 9 = 27 (xe).' },
    // Tìm thành phần chưa biết (8 câu)
    { prompt: 'Tìm số chưa biết: x + 28 = 65', options: ['35', '37', '47', '93'], answerIndex: 1, explanation: 'Số hạng = Tổng − Số hạng đã biết = 65 − 28 = 37.' },
    { prompt: 'Tìm số bị trừ: x − 39 = 46', options: ['7', '75', '85', '84'], answerIndex: 2, explanation: 'Số bị trừ = Hiệu + Số trừ = 46 + 39 = 85.' },
    { prompt: 'Tìm số trừ: 82 − x = 27', options: ['55', '65', '45', '54'], answerIndex: 0, explanation: 'Số trừ = Số bị trừ − Hiệu = 82 − 27 = 55.' },
    { prompt: 'Tìm một số biết rằng lấy số đó cộng với 19 thì được 52:', options: ['33', '43', '71', '31'], answerIndex: 0, explanation: '52 − 19 = 33.' },
    { prompt: 'Tìm một số biết rằng lấy 91 trừ đi số đó thì còn 38:', options: ['53', '63', '43', '54'], answerIndex: 0, explanation: '91 − 38 = 53.' },
    { prompt: 'Điền số đúng vào chỗ trống: ? + 45 = 100', options: ['45', '55', '65', '50'], answerIndex: 1, explanation: '100 − 45 = 55.' },
    { prompt: 'Số nào trừ đi 26 rồi cộng thêm 14 thì được 30?', options: ['42', '44', '38', '40'], answerIndex: 0, explanation: 'Làm ngược lại: 30 − 14 = 16; 16 + 26 = 42.' },
    { prompt: 'Trong phép tính 2 × ? = 18, số cần điền là:', options: ['7', '8', '9', '10'], answerIndex: 2, explanation: '18 : 2 = 9.' },
    // Tính nhanh & Quy luật dãy số (8 câu)
    { prompt: 'Tính nhanh: 18 + 25 + 32 + 15 = ?', options: ['80', '90', '85', '95'], answerIndex: 1, explanation: '(18 + 32) + (25 + 15) = 50 + 40 = 90.' },
    { prompt: 'Tính nhanh: 27 + 19 + 13 + 21 = ?', options: ['70', '80', '90', '78'], answerIndex: 1, explanation: '(27 + 13) + (19 + 21) = 40 + 40 = 80.' },
    { prompt: 'Tính nhanh: 14 + 26 + 35 + 25 = ?', options: ['90', '100', '95', '110'], answerIndex: 1, explanation: '(14 + 26) + (35 + 25) = 40 + 60 = 100.' },
    { prompt: 'Tính nhanh: 11 + 22 + 33 + 19 + 8 + 7 = ?', options: ['90', '100', '99', '110'], answerIndex: 1, explanation: '(11+19) + (22+8) + (33+7) = 30 + 30 + 40 = 100.' },
    { prompt: 'Tìm số tiếp theo của dãy: 3; 7; 11; 15; 19; ...', options: ['21', '22', '23', '24'], answerIndex: 2, explanation: 'Mỗi số tăng thêm 4 → 19 + 4 = 23.' },
    { prompt: 'Tìm số tiếp theo của dãy: 50; 44; 38; 32; ...', options: ['28', '26', '24', '25'], answerIndex: 1, explanation: 'Mỗi số giảm đi 6 → 32 − 6 = 26.' },
    { prompt: 'Tìm số tiếp theo của dãy: 1; 2; 4; 7; 11; ...', options: ['15', '16', '17', '14'], answerIndex: 1, explanation: 'Cộng tăng dần +1, +2, +3, +4, +5 → 11 + 5 = 16.' },
    { prompt: 'Từ 3 chữ số 2, 4, 7 lập được bao nhiêu số có 2 chữ số KHÁC NHAU?', options: ['4 số', '5 số', '6 số', '9 số'], answerIndex: 2, explanation: '24, 27, 42, 47, 72, 74 → tất cả 6 số.' },
    // Đếm hình & Hình học mẹo (6 câu)
    { prompt: 'Trên một đường thẳng có 4 điểm A, B, C, D liên tiếp. Có tất cả bao nhiêu đoạn thẳng?', options: ['3', '4', '5', '6'], answerIndex: 3, explanation: '3 đoạn đơn + 2 đoạn ghép đôi + 1 đoạn dài = 6 đoạn thẳng.' },
    { prompt: 'Trên một đường thẳng có 5 điểm A, B, C, D, E liên tiếp. Có tất cả bao nhiêu đoạn thẳng?', options: ['4', '6', '8', '10'], answerIndex: 3, explanation: '4 + 3 + 2 + 1 = 10 đoạn thẳng.' },
    { prompt: 'Một hình chữ nhật được chia đôi bởi 1 đường thẳng nối 2 cạnh đối diện. Có mấy hình tứ giác?', options: ['1 hình', '2 hình', '3 hình', '4 hình'], answerIndex: 2, explanation: '2 mảnh nhỏ + 1 hình ghép lớn = 3 hình tứ giác.' },
    { prompt: 'Một hình tam giác được kẻ 1 đoạn từ đỉnh xuống cạnh đáy. Có tất cả mấy hình tam giác?', options: ['1', '2', '3', '4'], answerIndex: 2, explanation: '2 tam giác nhỏ + 1 tam giác lớn = 3 hình tam giác.' },
    { prompt: 'Một hình tam giác được kẻ 2 đoạn từ 1 đỉnh xuống cạnh đáy (tạo 3 mảnh nhỏ). Có tổng mấy tam giác?', options: ['3', '4', '5', '6'], answerIndex: 3, explanation: '3 đơn + 2 đôi + 1 lớn = 6 hình tam giác.' },
    { prompt: 'Đường gấp khúc ABCD dài 45 cm, biết AB = 12 cm, BC = 18 cm. Độ dài CD là:', options: ['14 cm', '15 cm', '16 cm', '20 cm'], answerIndex: 1, explanation: 'CD = 45 − (12 + 18) = 45 − 30 = 15 cm.' },
    // Lịch, Giờ 24h, Trang sách & Tuổi (10 câu)
    { prompt: 'Hôm nay là thứ Năm ngày 11 tháng 12. Hỏi thứ Năm của 2 tuần sau là ngày mấy?', options: ['23/12', '24/12', '25/12', '26/12'], answerIndex: 2, explanation: '2 tuần = 14 ngày → 11 + 14 = 25 (ngày 25/12).' },
    { prompt: 'Thứ Sáu tuần này là ngày 19 tháng 11. Hỏi thứ Sáu tuần trước là ngày mấy?', options: ['11/11', '12/11', '13/11', '14/11'], answerIndex: 1, explanation: '19 − 7 = 12 (ngày 12/11).' },
    { prompt: 'Bé đi ngủ lúc 21 giờ 30 phút. Đó là mấy giờ buổi tối?', options: ['8 giờ 30 tối', '9 giờ 30 tối', '10 giờ 30 tối', '9 giờ 15 tối'], answerIndex: 1, explanation: '21 − 12 = 9 → 9 giờ 30 phút tối.' },
    { prompt: '16 giờ 15 phút còn được gọi là:', options: ['4 giờ 15 sáng', '4 giờ 15 chiều', '6 giờ 15 chiều', '5 giờ 15 chiều'], answerIndex: 1, explanation: '16 − 12 = 4 giờ 15 phút chiều.' },
    { prompt: 'Mai đọc truyện từ trang 15 đến hết trang 32. Hỏi Mai đã đọc bao nhiêu trang?', options: ['16 trang', '17 trang', '18 trang', '19 trang'], answerIndex: 2, explanation: 'Số trang = 32 − 15 + 1 = 18 trang.' },
    { prompt: 'Nam đọc từ trang 30 đến hết trang 45. Hỏi Nam đã đọc bao nhiêu trang?', options: ['14 trang', '15 trang', '16 trang', '17 trang'], answerIndex: 2, explanation: '45 − 30 + 1 = 16 trang.' },
    { prompt: 'Hiện nay mẹ 34 tuổi, con 7 tuổi. Hỏi 3 năm nữa mẹ hơn con bao nhiêu tuổi?', options: ['24 tuổi', '27 tuổi', '30 tuổi', '21 tuổi'], answerIndex: 1, explanation: 'Hiệu số tuổi không thay đổi theo thời gian: 34 − 7 = 27 tuổi.' },
    { prompt: 'An nhiều hơn Bình 6 tuổi. Hỏi 5 năm nữa An nhiều hơn Bình bao nhiêu tuổi?', options: ['1 tuổi', '6 tuổi', '11 tuổi', '10 tuổi'], answerIndex: 1, explanation: 'Hiệu số tuổi luôn giữ nguyên là 6 tuổi.' },
    { prompt: 'Tổng của số lớn nhất có 1 chữ số và số nhỏ nhất có 2 chữ số là:', options: ['18', '19', '20', '99'], answerIndex: 1, explanation: '9 + 10 = 19.' },
    { prompt: 'Tổng của số lẻ nhỏ nhất có 2 chữ số và số chẵn lớn nhất có 1 chữ số là:', options: ['17', '18', '19', '20'], answerIndex: 2, explanation: '11 + 8 = 19.' }
  ];
  return base.map((q, i) => ({ qid: `l2_adv_q${String(i + 1).padStart(2, '0')}`, ...q }));
}

function buildGrade2FinalMock40() {
  const base = [
    // 16 câu Toán tổng hợp cả năm Lớp 2
    { prompt: '[Toán] Số gồm 6 trăm, 0 chục và 8 đơn vị viết là:', options: ['680', '608', '806', '68'], answerIndex: 1, explanation: '600 + 0 + 8 = 608.' },
    { prompt: '[Toán] Kết quả phép nhân 2 × 9 là:', options: ['16', '18', '20', '14'], answerIndex: 1, explanation: '2 × 9 = 18.' },
    { prompt: '[Toán] Kết quả phép chia 40 : 5 là:', options: ['6', '7', '8', '9'], answerIndex: 2, explanation: '5 × 8 = 40 nên 40 : 5 = 8.' },
    { prompt: '[Toán] Tính: 534 + 245 = ?', options: ['769', '779', '789', '679'], answerIndex: 1, explanation: '534 + 245 = 779.' },
    { prompt: '[Toán] Tính: 862 − 347 = ?', options: ['515', '525', '505', '519'], answerIndex: 0, explanation: '862 − 347 = 515.' },
    { prompt: '[Toán] Đổi: 1 km = ... m?', options: ['10 m', '100 m', '1000 m', '500 m'], answerIndex: 2, explanation: '1 km = 1000 m.' },
    { prompt: '[Toán] Đổi: 5 m = ... cm?', options: ['50 cm', '500 cm', '5000 cm', '55 cm'], answerIndex: 1, explanation: '1 m = 100 cm → 5 m = 500 cm.' },
    { prompt: '[Toán] 5 hộp kẹo, mỗi hộp 5 chiếc. Tổng số kẹo là:', options: ['10 chiếc', '20 chiếc', '25 chiếc', '30 chiếc'], answerIndex: 2, explanation: '5 × 5 = 25 (chiếc).' },
    { prompt: '[Toán] Có 14 quả táo chia đều vào 2 rổ. Mỗi rổ có:', options: ['6 quả', '7 quả', '8 quả', '9 quả'], answerIndex: 1, explanation: '14 : 2 = 7 (quả).' },
    { prompt: '[Toán] Số liền trước của 500 là:', options: ['499', '501', '490', '409'], answerIndex: 0, explanation: '500 − 1 = 499.' },
    { prompt: '[Toán] Đồng hồ chỉ 10 giờ 30 phút. Kim dài chỉ số nào?', options: ['Số 3', 'Số 6', 'Số 9', 'Số 10'], answerIndex: 1, explanation: '30 phút tương ứng kim dài chỉ số 6.' },
    { prompt: '[Toán] Tìm x: x − 15 = 37', options: ['22', '42', '52', '53'], answerIndex: 2, explanation: 'x = 37 + 15 = 52.' },
    { prompt: '[Toán] Có 1 tờ 10.000đ và 2 tờ 5.000đ thì tất cả có bao nhiêu?', options: ['15.000đ', '20.000đ', '25.000đ', '30.000đ'], answerIndex: 1, explanation: '10 + 5 + 5 = 20 nghìn đồng.' },
    { prompt: '[Toán] Một tuần có 7 ngày. Vậy 3 tuần có bao nhiêu ngày?', options: ['14 ngày', '20 ngày', '21 ngày', '28 ngày'], answerIndex: 2, explanation: '7 × 3 = 21 ngày.' },
    { prompt: '[Toán] Quả địa cầu và quả bóng bàn có dạng hình khối gì?', options: ['Khối trụ', 'Khối cầu', 'Khối lập phương', 'Khối hộp chữ nhật'], answerIndex: 1, explanation: 'Đều có dạng khối cầu.' },
    { prompt: '[Toán] Tính: 100 − 36 = ?', options: ['64', '74', '66', '54'], answerIndex: 0, explanation: '100 − 36 = 64.' },
    // 14 câu Tiếng Việt tổng hợp
    { prompt: '[Tiếng Việt] Từ trái nghĩa với "chăm chỉ" là:', options: ['siêng năng', 'lười biếng', 'cần cù', 'tốt bụng'], answerIndex: 1, explanation: 'Chăm chỉ trái nghĩa với lười biếng.' },
    { prompt: '[Tiếng Việt] Từ trái nghĩa với "cao" là:', options: ['dài', 'thấp', 'to', 'rộng'], answerIndex: 1, explanation: 'Cao trái nghĩa với thấp.' },
    { prompt: '[Tiếng Việt] Từ nào chỉ HOẠT ĐỘNG?', options: ['học bài', 'hiền hậu', 'bông hoa', 'cặp sách'], answerIndex: 0, explanation: 'Học bài là từ chỉ hoạt động.' },
    { prompt: '[Tiếng Việt] Từ nào chỉ ĐẶC ĐIỂM?', options: ['xanh biếc', 'bơi lội', 'bác sĩ', 'quyển vở'], answerIndex: 0, explanation: 'Xanh biếc là từ chỉ đặc điểm.' },
    { prompt: '[Tiếng Việt] Từ nào chỉ SỰ VẬT?', options: ['con sông', 'nhảy dây', 'dịu dàng', 'ngọt ngào'], answerIndex: 0, explanation: 'Con sông là từ chỉ sự vật.' },
    { prompt: '[Tiếng Việt] Câu "Em đi học lúc 7 giờ sáng." — "lúc 7 giờ sáng" trả lời câu hỏi:', options: ['Khi nào?', 'Ở đâu?', 'Vì sao?', 'Ai?'], answerIndex: 0, explanation: 'Chỉ thời gian → Khi nào?' },
    { prompt: '[Tiếng Việt] Câu "Các bạn chơi đá cầu ở sân trường." — "ở sân trường" trả lời câu hỏi:', options: ['Khi nào?', 'Ở đâu?', 'Vì sao?', 'Cái gì?'], answerIndex: 1, explanation: 'Chỉ nơi chốn → Ở đâu?' },
    { prompt: '[Tiếng Việt] Dấu câu đúng cuối câu "Bông hoa này đẹp quá..." là:', options: ['Dấu chấm (.)', 'Dấu hỏi (?)', 'Dấu chấm than (!)', 'Dấu phẩy (,)'], answerIndex: 2, explanation: 'Câu cảm thán dùng dấu chấm than (!).' },
    { prompt: '[Tiếng Việt] Chọn từ viết đúng chính tả (s/x):', options: ['sạch sẽ', 'xạch sẽ', 'sanh xao', 'xấm sét'], answerIndex: 0, explanation: 'Viết đúng: sạch sẽ (xanh xao, sấm sét).' },
    { prompt: '[Tiếng Việt] Chọn từ viết đúng chính tả (ch/tr):', options: ['mặt chời', 'trồng cây', 'con trâu (châu)', 'chúc (trúc) mừng'], answerIndex: 1, explanation: 'Viết đúng: trồng cây.' },
    { prompt: '[Tiếng Việt] Chọn từ viết đúng chính tả (ng/ngh):', options: ['nghĩ ngợi', 'ngĩ ngợi', 'nghôi nhà', 'ngệ thuật'], answerIndex: 0, explanation: 'ngh đứng trước i, e, ê → nghĩ ngợi.' },
    { prompt: '[Tiếng Việt] Điền r / d / gi: "___ó thổi mát rượi"', options: ['r', 'd', 'gi', 'đ'], answerIndex: 2, explanation: 'Viết đúng là "gió thổi".' },
    { prompt: '[Tiếng Việt] Câu nào là câu nêu ĐẶC ĐIỂM?', options: ['Chú voi rất to khỏe.', 'Bố em lái xe.', 'Hà Nội là thủ đô.', 'Em đang quét nhà.'], answerIndex: 0, explanation: '"to khỏe" là đặc điểm.' },
    { prompt: '[Tiếng Việt] Đáp lại lời cảm ơn của bạn thật lịch sự là:', options: ['Không có gì đâu!', 'Kệ cậu!', 'Đi đi!', 'Phiền quá!'], answerIndex: 0, explanation: 'Lịch sự đáp: "Không có gì đâu!"' },
    // 10 câu Tiếng Anh Global Success Lớp 2
    { prompt: '[English] Nghĩa của từ "birthday cake" là gì?', options: ['Bánh sinh nhật', 'Quả bóng', 'Quyển sách', 'Dòng sông'], answerIndex: 0, explanation: 'birthday cake = bánh sinh nhật.' },
    { prompt: '[English] "Let\'s look at the ___!" (cầu vồng)', options: ['river', 'rainbow', 'road', 'rain'], answerIndex: 1, explanation: 'rainbow = cầu vồng.' },
    { prompt: '[English] "He is playing with a ___." (mèo con)', options: ['kitten', 'kite', 'king', 'kitchen'], answerIndex: 0, explanation: 'kitten = mèo con.' },
    { prompt: '[English] "We are at the ___." (bờ biển)', options: ['farm', 'village', 'seaside', 'classroom'], answerIndex: 2, explanation: 'seaside = bờ biển.' },
    { prompt: '[English] "Pass me the ___, please." (lọ mứt)', options: ['jam', 'box', 'ox', 'van'], answerIndex: 0, explanation: 'jam = mứt.' },
    { prompt: '[English] "Can you draw a ___?" (ngôi làng)', options: ['village', 'pasta', 'jelly', 'quiz'], answerIndex: 0, explanation: 'village = ngôi làng.' },
    { prompt: '[English] "Is there a fox?" — "Yes, there ___."', options: ['are', 'is', 'am', 'do'], answerIndex: 1, explanation: 'Số ít → Yes, there is.' },
    { prompt: '[English] "Can you ride a bike?" — "Yes, I ___."', options: ['is', 'am', 'can', 'are'], answerIndex: 2, explanation: 'Hỏi Can you...? → Yes, I can.' },
    { prompt: '[English] Odd one out (chọn từ khác loại):', options: ['pizza', 'pasta', 'popcorn', 'square'], answerIndex: 3, explanation: 'square là hình vuông; 3 từ còn lại là đồ ăn.' },
    { prompt: '[English] Nghĩa tiếng Việt của từ "volleyball" là:', options: ['Bóng chuyền', 'Bóng đá', 'Đàn vi-ô-lông', 'Xe tải nhỏ'], answerIndex: 0, explanation: 'volleyball = bóng chuyền.' }
  ];
  return base.map((q, i) => ({ qid: `l2_mock_q${String(i + 1).padStart(2, '0')}`, ...q }));
}

export const grade2Hk2Lessons = [
  {
    id: 'l2-hk2-muldiv',
    title: 'Toán HK2 Lớp 2: Bảng Nhân 2, 5 & Chia 2, 5 (40 câu)',
    subject: 'Toán HK2',
    icon: '✖️',
    type: 'quiz',
    stars: 3,
    questions: buildMulDiv40()
  },
  {
    id: 'l2-hk2-1000',
    title: 'Toán HK2 Lớp 2: Số đến 1000, m–km & Tiền VN (40 câu)',
    subject: 'Toán HK2',
    icon: '💵',
    type: 'quiz',
    stars: 3,
    questions: buildNumbers1000AndUnits40()
  },
  {
    id: 'l2-hk2-tv',
    title: 'Tiếng Việt HK2 Lớp 2: Từ vựng, Dấu câu & TLV (40 câu)',
    subject: 'Tiếng Việt HK2',
    icon: '🌼',
    type: 'quiz',
    stars: 3,
    questions: buildVietnameseHk2_40()
  },
  {
    id: 'l2-math-advanced',
    title: 'Toán Tư Duy & Nâng Cao Lớp 2 — Chống Mất Điểm (40 câu)',
    subject: 'Toán Nâng Cao',
    icon: '🧠',
    type: 'quiz',
    stars: 3,
    questions: buildGrade2MathAdvanced40()
  },
  {
    id: 'l2-hk2-mock',
    title: 'Đề Thi Thử Tổng Hợp Cuối Năm Lớp 2 (40 câu)',
    subject: 'Tổng hợp L2',
    icon: '🏆',
    type: 'quiz',
    stars: 3,
    questions: buildGrade2FinalMock40()
  }
];
