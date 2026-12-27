// Khu Vui Chơi Tự Học: 5 Game Tương Tác Hấp Dẫn (100% dành cho Bé tự học tại nhà — Mầm non & Tiểu học)
// 1. 🎈 Bắn Bóng Bay Đáp Án (Balloon Pop)
// 2. 🐹 Đập Chuột Chũi Thông Minh (Whack-a-Mole)
// 3. 🧺 Hứng Ngôi Sao Tri Thức (Catch the Right Answer)
// 4. 🌉 Băng Qua Cầu Đá Kho Báu (Stepping Stone Bridge)
// 5. 🎡 Vòng Quay Kỳ Diệu (Spin & Solve Wheel)

import { sound } from './audio.js';
import { awardBonusRewards, loadState } from './storage.js';
import { renderClayVisual } from './clayIcons.js';

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ===== NGÂN HÀNG CÂU HỎI TỰ ĐỘNG THEO ĐỘ TUỔI (MẦM NON 3-5T vs TIỂU HỌC 6-10T) =====
function getBalloonQuestions(tier) {
  if (tier === 'preschool') {
    return shuffle([
      { prompt: 'Bắn quả bóng có SỐ 5 nhé!', speak: 'Con hãy bắn quả bóng có số 5 nhé!', options: ['3', '5', '8', '2'], answer: '5', hint: 'Số 5 đứng ngay sau số 4!' },
      { prompt: 'Bắn quả bóng có bạn MÈO (Cat)!', speak: 'Tìm và bắn quả bóng có chú mèo nhé!', options: ['🐶', '🐱', '🦆', '🐸'], answer: '🐱', hint: 'Mèo kêu meo meo đấy!' },
      { prompt: 'Bắn quả bóng có hình TRÒN!', speak: 'Quả bóng nào có hình tròn nhỉ?', options: ['🔺', '🟦', '⭕', '⭐'], answer: '⭕', hint: 'Hình tròn lăn được như quả bóng!' },
      { prompt: 'Đếm nhanh: 🍎🍎🍎 có mấy quả táo?', speak: 'Đếm xem có mấy quả táo nhé!', options: ['2', '3', '4', '5'], answer: '3', hint: '1, 2, 3 — có 3 quả táo!' },
      { prompt: 'Từ tiếng Anh "RED" là màu nào?', speak: 'Màu đỏ trong tiếng Anh là Red. Chạm màu đỏ nhé!', options: ['🔴', '🔵', '🟢', '🟡'], answer: '🔴', hint: 'Red là màu đỏ rực rỡ!' },
      { prompt: 'Con vật nào biết BƠI dưới nước?', speak: 'Con vật nào biết bơi dưới nước nhỉ?', options: ['🐟', '🦁', '🐔', '🐵'], answer: '🐟', hint: 'Chú cá bơi lội dưới nước!' }
    ]);
  }
  return shuffle([
    { prompt: 'Bắn quả bóng có kết quả: 27 + 15 = ?', speak: 'Hai mươi bảy cộng mười lăm bằng mấy?', options: ['32', '42', '43', '39'], answer: '42', hint: '7 + 5 = 12 viết 2 nhớ 1; 2 + 1 + 1 = 4 → 42!' },
    { prompt: 'Bắn quả bóng có kết quả: 64 - 28 = ?', speak: 'Sáu mươi tư trừ hai mươi tám bằng mấy?', options: ['36', '34', '46', '38'], answer: '36', hint: '14 - 8 = 6, 5 - 2 = 3 → 36!' },
    { prompt: '1 dm 5 cm = ... cm?', speak: 'Một đề xi mét năm xăng ti mét bằng bao nhiêu xăng ti mét?', options: ['15 cm', '51 cm', '105 cm', '6 cm'], answer: '15 cm', hint: '1 dm = 10 cm, cộng thêm 5 cm = 15 cm!' },
    { prompt: 'Từ tiếng Anh nào có nghĩa là "Thư viện"?', speak: 'Từ tiếng Anh nào có nghĩa là thư viện?', options: ['library', 'kitchen', 'garden', 'market'], answer: 'library', hint: 'Library = thư viện đọc sách!' },
    { prompt: 'Chọn từ viết ĐÚNG chính tả:', speak: 'Từ nào viết đúng chính tả tiếng Việt?', options: ['xinh đẹp', 'sinh đẹp', 'xinh đệp', 'sính đẹp'], answer: 'xinh đẹp', hint: '"Xinh đẹp" dùng chữ x nhé!' },
    { prompt: 'Bắn quả bóng có kết quả: 8 + 7 + 5 = ?', speak: 'Tám cộng bảy cộng năm bằng bao nhiêu?', options: ['19', '20', '21', '18'], answer: '20', hint: '8 + 7 = 15, thêm 5 = 20 tròn chục!' }
  ]);
}

function getMoleQuestions(tier) {
  if (tier === 'preschool') {
    return shuffle([
      { prompt: 'Đập chú chuột cầm QUẢ CHUỐI!', speak: 'Đập chú chuột cầm quả chuối nhé!', options: ['🍎', '🍌', '🍇', '🍉', '🍓', '🍊'], answer: '🍌' },
      { prompt: 'Đập chú chuột cầm chữ cái A!', speak: 'Tìm chú chuột cầm chữ A!', options: ['B', 'C', 'A', 'D', 'E', 'M'], answer: 'A' },
      { prompt: 'Đập chú chuột cầm SỐ 7!', speak: 'Đập chú chuột cầm số 7 nhé!', options: ['4', '6', '9', '7', '2', '5'], answer: '7' },
      { prompt: 'Đập chú chuột cầm "DOG" (Con chó)!', speak: 'Tìm chú chuột cầm hình con chó!', options: ['🐱', '🐰', '🐶', '🐼', '🦊', '🐻'], answer: '🐶' },
      { prompt: 'Đập chú chuột cầm PHƯƠNG TIỆN bay trên trời!', speak: 'Đập chú chuột cầm phương tiện bay trên trời!', options: ['🚗', '🚢', '🚲', '✈️', '🚂', '🚌'], answer: '✈️' },
      { prompt: 'Đập chú chuột cầm NGÔI SAO!', speak: 'Tìm chú chuột cầm ngôi sao lấp lánh!', options: ['🌙', '☀️', '☁️', '⭐', '🌈', '❄️'], answer: '⭐' }
    ]);
  }
  return shuffle([
    { prompt: 'Đập chú chuột cầm phép tính BẰNG 15!', speak: 'Tìm phép tính có kết quả bằng 15!', options: ['7 + 6', '8 + 7', '9 + 4', '6 + 8', '10 + 4', '12 + 2'], answer: '8 + 7' },
    { prompt: 'Đập chú chuột cầm SỐ CHẴN lớn nhất!', speak: 'Đập chú chuột cầm số chẵn lớn nhất!', options: ['14', '27', '38', '45', '52', '61'], answer: '52' },
    { prompt: 'Đập chú chuột cầm từ chỉ ĐỒ DÙNG HỌC TẬP!', speak: 'Tìm từ tiếng Anh chỉ đồ dùng học tập!', options: ['apple', 'pencil', 'tiger', 'sunny', 'river', 'bread'], answer: 'pencil' },
    { prompt: 'Đập chú chuột cầm số TRÒN CHỤC!', speak: 'Tìm số tròn chục nhé!', options: ['25', '48', '70', '33', '61', '89'], answer: '70' },
    { prompt: 'Đập chú chuột cầm TỪ CHỈ HOẠT ĐỘNG!', speak: 'Tìm từ chỉ hoạt động nhé!', options: ['bàn học', 'chạy nhảy', 'xanh biếc', 'ngôi nhà', 'bông hoa', 'quyển vở'], answer: 'chạy nhảy' },
    { prompt: 'Đập chú chuột cầm kết quả của 90 - 40!', speak: 'Chín mươi trừ bốn mươi bằng mấy?', options: ['30', '40', '50', '60', '45', '55'], answer: '50' }
  ]);
}

function getCatcherRounds(tier) {
  if (tier === 'preschool') {
    return shuffle([
      {
        rule: '🧺 Hứng tất cả TRÁI CÂY NGON (bỏ qua đồ vật khác)!',
        speak: 'Con hãy chạm hứng tất cả trái cây ngon nhé!',
        good: ['🍎 Táo', '🍌 Chuối', '🍇 Nho', '🍓 Dâu'],
        bad: ['🚗 Xe hơi', '👟 Giày', '🪑 Ghế', '📘 Sách']
      },
      {
        rule: '🧺 Hứng tất cả CON VẬT DỄ THƯƠNG!',
        speak: 'Chạm hứng tất cả các bạn con vật nhé!',
        good: ['🐱 Mèo', '🐶 Cún', '🐰 Thỏ', '🐼 Gấu trúc'],
        bad: ['🍕 Pizza', '⚽ Bóng', '🎈 Bóng bay', '⏰ Đồng hồ']
      },
      {
        rule: '🧺 Hứng tất cả CÁC SỐ TỪ 1 ĐẾN 5!',
        speak: 'Chạm hứng các số từ 1 đến 5 nhé!',
        good: ['1️⃣ Số 1', '2️⃣ Số 2', '3️⃣ Số 3', '5️⃣ Số 5'],
        bad: ['8️⃣ Số 8', '9️⃣ Số 9', '🅰️ Chữ A', '🅱️ Chữ B']
      }
    ]);
  }
  return shuffle([
    {
      rule: '🧺 Hứng các phép tính có kết quả BẰNG 20!',
      speak: 'Chạm hứng tất cả phép tính bằng 20 nhé!',
      good: ['12 + 8', '15 + 5', '30 - 10', '25 - 5'],
      bad: ['14 + 5', '28 - 9', '11 + 8', '10 + 9']
    },
    {
      rule: '🧺 Hứng tất cả TỪ TIẾNG ANH CHỈ MÀU SẮC!',
      speak: 'Chạm hứng các từ tiếng Anh chỉ màu sắc!',
      good: ['🔴 red', '🔵 blue', '🟢 green', '🟡 yellow'],
      bad: ['🐶 dog', '📘 book', '☀️ sun', '🚲 bike']
    },
    {
      rule: '🧺 Hứng tất cả SỐ LỚN HƠN 50!',
      speak: 'Chạm hứng tất cả các số lớn hơn 50 nhé!',
      good: ['56', '72', '89', '64'],
      bad: ['49', '35', '28', '19']
    }
  ]);
}

function getBridgeSteps(tier) {
  if (tier === 'preschool') {
    return shuffle([
      { q: 'Con nào TO HƠN?', speak: 'Con nào to hơn nhỉ?', left: '🐘 Con voi', right: '🐜 Con kiến', answer: 'left' },
      { q: 'Buổi SÁNG có gì trên bầu trời?', speak: 'Buổi sáng có gì trên bầu trời?', left: '🌙 Mặt trăng', right: '☀️ Mặt trời', answer: 'right' },
      { q: 'Màu của LÁ CÂY là màu gì?', speak: 'Lá cây có màu gì?', left: '🟢 Xanh lá', right: '🟣 Màu tím', answer: 'left' },
      { q: 'Số nào LỚN HƠN: 6 hay 2?', speak: 'Số 6 hay số 2 lớn hơn?', left: '2️⃣ Số 2', right: '6️⃣ Số 6', answer: 'right' },
      { q: 'Chữ "Apple" nghĩa là quả gì?', speak: 'Apple là quả gì nhỉ?', left: '🍎 Quả táo', right: '🍌 Quả chuối', answer: 'left' },
      { q: 'Con nào kêu "Gâu gâu"?', speak: 'Con nào kêu gâu gâu?', left: '🐱 Con mèo', right: '🐶 Con chó', answer: 'right' }
    ]);
  }
  return shuffle([
    { q: 'So sánh: 48 và 84 — Số nào LỚN HƠN?', speak: 'Giữa 48 và 84, số nào lớn hơn?', left: '48', right: '84', answer: 'right' },
    { q: 'Chọn từ viết ĐÚNG chính tả:', speak: 'Chọn từ viết đúng chính tả nhé!', left: 'con trâu', right: 'con châu', answer: 'left' },
    { q: '15 giờ chiều là mấy giờ?', speak: '15 giờ chiều là mấy giờ?', left: '5 giờ chiều', right: '3 giờ chiều', answer: 'right' },
    { q: 'Tính nhanh: 45 + 25 = ?', speak: 'Bốn mươi lăm cộng hai mươi lăm bằng mấy?', left: '70', right: '60', answer: 'left' },
    { q: 'Tiếng Anh của "Xe đạp" là gì?', speak: 'Xe đạp trong tiếng Anh là gì?', left: 'kite', right: 'bike', answer: 'right' },
    { q: '1 ngày có bao nhiêu giờ?', speak: 'Một ngày có bao nhiêu giờ?', left: '24 giờ', right: '12 giờ', answer: 'left' }
  ]);
}

function getWheelSlices(tier) {
  if (tier === 'preschool') {
    return [
      { label: '🔢 Đếm số', color: '#FF8A5B', q: 'Đếm nhanh: ⭐⭐ + ⭐⭐⭐ = mấy ngôi sao?', opts: ['4', '5', '6'], ans: '5' },
      { label: '🇬🇧 Tiếng Anh', color: '#38BDF8', q: 'Tiếng Anh của "Con mèo" là gì?', opts: ['cat', 'dog', 'duck'], ans: 'cat' },
      { label: '🎨 Màu sắc', color: '#A78BFA', q: 'Quả dâu tây 🍓 có màu gì?', opts: ['Đỏ', 'Xanh dương', 'Đen'], ans: 'Đỏ' },
      { label: '🧠 Tư duy', color: '#34D399', q: 'Đồ vật nào KHÔNG cùng nhóm với trái cây?', opts: ['🍎 Táo', '🍌 Chuối', '🚗 Ô tô'], ans: '🚗 Ô tô' },
      { label: '🐾 Con vật', color: '#FBBF24', q: 'Bạn nào có chiếc vòi rất dài?', opts: ['🐘 Con voi', '🐰 Con thỏ', '🐟 Con cá'], ans: '🐘 Con voi' },
      { label: '🎁 Thưởng x2', color: '#F472B6', q: 'Câu thưởng x2 Xu: Bé chọn hình TRÁI TIM nhé!', opts: ['❤️', '🔺', '🟦'], ans: '❤️', double: true }
    ];
  }
  return [
    { label: '➗ Toán học', color: '#FF8A5B', q: 'Tính nhanh: 36 + 24 = ?', opts: ['50', '60', '70'], ans: '60' },
    { label: '🇬🇧 Tiếng Anh', color: '#38BDF8', q: 'Dịch sang tiếng Việt: "I like pizza."', opts: ['Tớ thích pizza', 'Tớ thích sữa', 'Tớ thích táo'], ans: 'Tớ thích pizza' },
    { label: '📖 Tiếng Việt', color: '#A78BFA', q: 'Từ nào trái nghĩa với "Chăm chỉ"?', opts: ['Lười biếng', 'Siêng năng', 'Thông minh'], ans: 'Lười biếng' },
    { label: '🧠 Tư duy', color: '#34D399', q: 'Tìm số tiếp theo: 5, 10, 15, 20, ...?', opts: ['22', '25', '30'], ans: '25' },
    { label: '⏰ Thời gian', color: '#FBBF24', q: 'Hôm nay là Thứ Hai. Ngày mai là thứ mấy?', opts: ['Chủ Nhật', 'Thứ Ba', 'Thứ Tư'], ans: 'Thứ Ba' },
    { label: '🎁 Thưởng x2', color: '#F472B6', q: 'Câu thưởng x2 Xu: 100 - 35 = ?', opts: ['65', '75', '55'], ans: '65', double: true }
  ];
}

// ===== GIAO DIỆN CHÍNH KHU VUI CHƠI 5 GAME TỰ HỌC =====
export function renderArcadeHub(container, { onBack, onReward } = {}) {
  const state = loadState();
  let tier = (state && state.profile && state.profile.age && state.profile.age <= 5) ? 'preschool' : 'primary';

  const GAMES = [
    { id: 'balloon', icon: '🎈', title: '1. Bắn Bóng Bay Đáp Án', desc: 'Chạm nổ quả bóng mang đáp án đúng đang bay lên trời xanh!', badge: 'Phản xạ & Tư duy', color: 'linear-gradient(135deg,#E0F2FE,#BAE6FD)' },
    { id: 'mole', icon: '🐹', title: '2. Đập Chuột Chũi Thông Minh', desc: 'Các chú chuột chũi nhô lên cầm biển đáp án — chạm thật nhanh nhé!', badge: 'Nhanh tay lẹ mắt', color: 'linear-gradient(135deg,#FEF3C7,#FDE68A)' },
    { id: 'catcher', icon: '🧺', title: '3. Hứng Ngôi Sao Tri Thức', desc: 'Chạm hứng đúng các thẻ rơi xuống theo luật chơi, né thẻ sai!', badge: 'Phân loại thông minh', color: 'linear-gradient(135deg,#DCFCE7,#BBF7D0)' },
    { id: 'bridge', icon: '🌉', title: '4. Băng Qua Cầu Đá Kho Báu', desc: 'Chọn đúng 6 bậc đá qua sông để mở Rương Kho Báu đầy Xu!', badge: 'Chinh phục 6 chặng', color: 'linear-gradient(135deg,#F3E8FF,#E9D5FF)' },
    { id: 'wheel', icon: '🎡', title: '5. Vòng Quay Kỳ Diệu', desc: 'Quay vòng quay rực rỡ trúng ô thử thách & nhận thưởng x2 Xu!', badge: 'May mắn & Đa môn', color: 'linear-gradient(135deg,#FCE7F3,#FBCFE8)' }
  ];

  function grantReward(coins, energy, stars = 1) {
    awardBonusRewards({ coins, energy, stars });
    if (onReward) onReward();
  }

  function drawHub() {
    container.innerHTML = `
      <div class="view-header" style="justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <button class="btn-icon-back" id="arc-back">← Về trang chủ</button>
        <div class="ph-subtabs" style="margin:0;">
          <button class="ph-subtab ${tier === 'preschool' ? 'active' : ''}" data-tier="preschool">🧸 Mầm non (3–5t)</button>
          <button class="ph-subtab ${tier === 'primary' ? 'active' : ''}" data-tier="primary">🎒 Tiểu học (6–10t)</button>
        </div>
      </div>

      <section class="arcade-hero">
        <div>
          <span class="en-full-badge">🎮 KHU VUI CHƠI TỰ HỌC TƯƠNG TÁC • 5 TRÒ CHƠI</span>
          <h1 style="margin:6px 0 4px; font-weight:900;">Vừa chơi vừa giỏi — Tích Xu đổi Sticker &amp; Nuôi thú!</h1>
          <p style="margin:0; color:#475569; font-weight:700; font-size:0.94rem;">
            Thiết kế riêng cho bé <strong>tự học ở nhà</strong> trên điện thoại, iPad &amp; máy tính. Chế độ hiện tại: <strong>${tier === 'preschool' ? 'Mầm non (3–5 tuổi)' : 'Tiểu học (6–10 tuổi)'}</strong>.
          </p>
        </div>
      </section>

      <div class="arcade-grid">
        ${GAMES.map(g => `
          <button class="arcade-card" data-gid="${g.id}" style="background:${g.color};">
            <div class="arcade-card-top">
              <span class="arcade-emoji">${renderClayVisual(g.icon, 'md')}</span>
              <span class="arcade-badge">${g.badge}</span>
            </div>
            <h3>${g.title}</h3>
            <p>${g.desc}</p>
            <span class="arcade-play-pill">▶️ Chơi ngay (+Xu &amp; ⚡)</span>
          </button>
        `).join('')}
      </div>
    `;

    container.querySelector('#arc-back').onclick = () => { sound.playClick(); if (onBack) onBack(); };
    container.querySelectorAll('[data-tier]').forEach(btn => {
      btn.onclick = () => { sound.playClick(); tier = btn.dataset.tier; drawHub(); };
    });
    container.querySelectorAll('.arcade-card').forEach(btn => {
      btn.onclick = () => {
        sound.playClick();
        const gid = btn.dataset.gid;
        if (gid === 'balloon') runBalloonGame();
        else if (gid === 'mole') runMoleGame();
        else if (gid === 'catcher') runCatcherGame();
        else if (gid === 'bridge') runBridgeGame();
        else if (gid === 'wheel') runWheelGame();
      };
    });
  }

  // ===== GAME 1: 🎈 BẮN BÓNG BAY ĐÁP ÁN =====
  function runBalloonGame() {
    const qs = getBalloonQuestions(tier);
    let idx = 0;
    let score = 0;
    const colors = ['#FF6B6B', '#38BDF8', '#FBBF24', '#34D399'];

    function draw() {
      if (idx >= qs.length) {
        grantReward(15, 6, 2);
        sound.playVictory();
        container.innerHTML = `
          <div class="en-stage-card en-done-box">
            <div class="en-done-emoji">🎈🏆</div>
            <h2>Tuyệt vời! Bé đã bắn vỡ hết bóng bay tri thức!</h2>
            <p>Đạt <strong>${score}/${qs.length}</strong> câu • Thưởng <strong>+15 🪙 Xu &amp; +6 ⚡ Năng lượng</strong>!</p>
            <div class="en-fc-controls">
              <button class="btn-primary en-touch-btn" id="b-again">🔄 Chơi lại</button>
              <button class="btn-secondary en-touch-btn" id="b-hub">← Chọn game khác</button>
            </div>
          </div>`;
        container.querySelector('#b-again').onclick = () => runBalloonGame();
        container.querySelector('#b-hub').onclick = drawHub;
        return;
      }

      const q = qs[idx];
      let locked = false;
      container.innerHTML = `
        <div class="view-header">
          <button class="btn-icon-back" id="g-exit">← Chọn game khác</button>
          <span class="en-iso-pill">🎈 Câu ${idx + 1}/${qs.length} • Điểm: ${score}</span>
        </div>
        <div class="arcade-stage balloon-sky">
          <div class="arcade-prompt-box">
            <button class="btn-secondary" id="b-spk" style="padding:6px 12px;">🔊 Nghe</button>
            <strong>${q.prompt}</strong>
          </div>
          <div class="balloon-field">
            ${q.options.map((opt, oi) => `
              <button class="balloon-btn" data-val="${opt}" style="--b-color:${colors[oi % colors.length]}; --b-delay:${oi * 0.35}s;">
                <span class="balloon-body">${opt}</span>
                <span class="balloon-string"></span>
              </button>
            `).join('')}
          </div>
          <div class="arcade-fb" id="b-fb">Chạm vào quả bóng bay có đáp án đúng nhé!</div>
        </div>
      `;

      setTimeout(() => sound.speak(q.speak || q.prompt, 'vi-VN'), 180);
      container.querySelector('#g-exit').onclick = drawHub;
      container.querySelector('#b-spk').onclick = () => sound.speak(q.speak || q.prompt, 'vi-VN');
      const fb = container.querySelector('#b-fb');

      container.querySelectorAll('.balloon-btn').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          if (btn.dataset.val === q.answer) {
            locked = true;
            score++;
            btn.classList.add('popped');
            sound.playCorrect();
            grantReward(3, 1, 0);
            fb.innerHTML = `🎉 <strong>BÙM! Chính xác!</strong> (+3 🪙)`;
            setTimeout(() => { idx++; draw(); }, 750);
          } else {
            btn.classList.add('wobble');
            sound.playWrong();
            fb.innerHTML = `💛 Chưa đúng rồi! Gợi ý: <strong>${q.hint}</strong>`;
            setTimeout(() => btn.classList.remove('wobble'), 450);
          }
        };
      });
    }
    draw();
  }

  // ===== GAME 2: 🐹 ĐẬP CHUỘT CHŨI THÔNG MINH =====
  function runMoleGame() {
    const qs = getMoleQuestions(tier);
    let idx = 0;
    let score = 0;
    let activeTimer = null;

    function stopTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }

    function draw() {
      stopTimer();
      if (idx >= qs.length) {
        grantReward(15, 6, 2);
        sound.playVictory();
        container.innerHTML = `
          <div class="en-stage-card en-done-box">
            <div class="en-done-emoji">🐹🏆</div>
            <h2>Siêu nhanh tay! Bé hoàn thành Đập Chuột Chũi!</h2>
            <p>Đạt <strong>${score}/${qs.length}</strong> câu • Thưởng <strong>+15 🪙 Xu &amp; +6 ⚡ Năng lượng</strong>!</p>
            <div class="en-fc-controls">
              <button class="btn-primary en-touch-btn" id="m-again">🔄 Chơi lại</button>
              <button class="btn-secondary en-touch-btn" id="m-hub">← Chọn game khác</button>
            </div>
          </div>`;
        container.querySelector('#m-again').onclick = () => runMoleGame();
        container.querySelector('#m-hub').onclick = drawHub;
        return;
      }

      const q = qs[idx];
      let solved = false;
      const opts = shuffle(q.options);

      container.innerHTML = `
        <div class="view-header">
          <button class="btn-icon-back" id="g-exit">← Chọn game khác</button>
          <span class="en-iso-pill">🐹 Màn ${idx + 1}/${qs.length} • Điểm: ${score}</span>
        </div>
        <div class="arcade-stage mole-garden">
          <div class="arcade-prompt-box">
            <button class="btn-secondary" id="m-spk" style="padding:6px 12px;">🔊 Nghe</button>
            <strong>${q.prompt}</strong>
          </div>
          <div class="mole-grid">
            ${opts.map((opt, hi) => `
              <button class="mole-hole up" data-val="${opt}" data-hi="${hi}">
                <div class="mole-char">
                  <span class="mole-face">🐹</span>
                  <span class="mole-sign">${opt}</span>
                </div>
                <div class="mole-dirt"></div>
              </button>
            `).join('')}
          </div>
          <div class="arcade-fb" id="m-fb">Chạm nhanh vào chú chuột cầm đáp án đúng nhé!</div>
        </div>
      `;

      setTimeout(() => sound.speak(q.speak || q.prompt, 'vi-VN'), 180);
      container.querySelector('#g-exit').onclick = () => { stopTimer(); drawHub(); };
      container.querySelector('#m-spk').onclick = () => sound.speak(q.speak || q.prompt, 'vi-VN');
      const fb = container.querySelector('#m-fb');
      const holes = Array.from(container.querySelectorAll('.mole-hole'));

      // Nhấp nhô vui mắt (luôn giữ ít nhất 4 chú chuột trồi lên gồm cả đáp án đúng để bé không bị ức chế)
      activeTimer = setInterval(() => {
        if (solved) return;
        holes.forEach(h => {
          if (h.dataset.val === q.answer) h.classList.add('up');
          else h.classList.toggle('up', Math.random() > 0.35);
        });
      }, 1500);

      holes.forEach(btn => {
        btn.onclick = () => {
          if (solved) return;
          if (btn.dataset.val === q.answer) {
            solved = true;
            stopTimer();
            score++;
            btn.classList.add('hit-ok');
            sound.playCorrect();
            grantReward(3, 1, 0);
            fb.innerHTML = `🎉 <strong>Trúng phóc!</strong> Chú chuột <strong>${q.answer}</strong> đã bị tóm gọn (+3 🪙)!`;
            setTimeout(() => { idx++; draw(); }, 750);
          } else {
            btn.classList.add('hit-no');
            sound.playWrong();
            fb.innerHTML = `💛 Ôi nhầm chú chuột khác rồi, bé nhìn kỹ lại biển trên tay chuột nhé!`;
            setTimeout(() => btn.classList.remove('hit-no'), 450);
          }
        };
      });
    }
    draw();
  }

  // ===== GAME 3: 🧺 HỨNG NGÔI SAO TRI THỨC =====
  function runCatcherGame() {
    const rounds = getCatcherRounds(tier);
    let rIdx = 0;

    function drawRound() {
      if (rIdx >= rounds.length) {
        grantReward(16, 6, 2);
        sound.playVictory();
        container.innerHTML = `
          <div class="en-stage-card en-done-box">
            <div class="en-done-emoji">🧺🏆</div>
            <h2>Đầy giỏ tri thức! Bé phân loại siêu chuẩn!</h2>
            <p>Hoàn thành cả ${rounds.length} vòng • Thưởng <strong>+16 🪙 Xu &amp; +6 ⚡ Năng lượng</strong>!</p>
            <div class="en-fc-controls">
              <button class="btn-primary en-touch-btn" id="c-again">🔄 Chơi lại</button>
              <button class="btn-secondary en-touch-btn" id="c-hub">← Chọn game khác</button>
            </div>
          </div>`;
        container.querySelector('#c-again').onclick = () => runCatcherGame();
        container.querySelector('#c-hub').onclick = drawHub;
        return;
      }

      const r = rounds[rIdx];
      const deck = shuffle([
        ...r.good.map((t, i) => ({ id: `g${i}`, text: t, isGood: true, caught: false })),
        ...r.bad.map((t, i) => ({ id: `b${i}`, text: t, isGood: false, caught: false }))
      ]);
      let caughtGood = 0;

      function renderInner() {
        container.innerHTML = `
          <div class="view-header">
            <button class="btn-icon-back" id="g-exit">← Chọn game khác</button>
            <span class="en-iso-pill">🧺 Vòng ${rIdx + 1}/${rounds.length} • Đã hứng: ${caughtGood}/${r.good.length}</span>
          </div>
          <div class="arcade-stage catcher-stage">
            <div class="arcade-prompt-box">
              <button class="btn-secondary" id="c-spk" style="padding:6px 12px;">🔊 Nghe</button>
              <strong>${r.rule}</strong>
            </div>
            <div class="catcher-sky">
              ${deck.map((item, ii) => `
                <button class="falling-chip ${item.caught ? 'caught' : ''}" data-id="${item.id}" style="--fall-delay:${(ii % 4) * 0.4}s;" ${item.caught ? 'disabled' : ''}>
                  ${item.text}
                </button>
              `).join('')}
            </div>
            <div class="catcher-basket">🧺 Giỏ của bé: <strong>${caughtGood}/${r.good.length}</strong> món đúng</div>
            <div class="arcade-fb" id="c-fb">Chạm vào thẻ đúng để cho vào giỏ nhé!</div>
          </div>
        `;

        container.querySelector('#g-exit').onclick = drawHub;
        container.querySelector('#c-spk').onclick = () => sound.speak(r.speak, 'vi-VN');
        const fb = container.querySelector('#c-fb');

        container.querySelectorAll('.falling-chip').forEach(btn => {
          btn.onclick = () => {
            const it = deck.find(x => x.id === btn.dataset.id);
            if (!it || it.caught) return;
            if (it.isGood) {
              it.caught = true;
              caughtGood++;
              sound.playCorrect();
              grantReward(2, 1, 0);
              if (caughtGood >= r.good.length) {
                setTimeout(() => { rIdx++; drawRound(); }, 550);
              } else {
                renderInner();
              }
            } else {
              sound.playWrong();
              btn.classList.add('wobble');
              fb.innerHTML = `💛 Thẻ <strong>"${it.text}"</strong> không đúng luật vòng này rồi — né ra nhé!`;
              setTimeout(() => btn.classList.remove('wobble'), 450);
            }
          };
        });
      }

      setTimeout(() => sound.speak(r.speak, 'vi-VN'), 180);
      renderInner();
    }
    drawRound();
  }

  // ===== GAME 4: 🌉 BĂNG QUA CẦU ĐÁ KHO BÁU =====
  function runBridgeGame() {
    const steps = getBridgeSteps(tier);
    let cur = 0;
    const avatarImg = (state && state.profile && state.profile.avatarImg) || './images/brawl-colt.png';

    function draw() {
      if (cur >= steps.length) {
        grantReward(18, 7, 2);
        sound.playVictory();
        container.innerHTML = `
          <div class="en-stage-card en-done-box">
            <div class="en-done-emoji">💎🎁🏆</div>
            <h2>Chúc mừng! Bé đã qua cầu và mở Rương Kho Báu!</h2>
            <p>Vượt qua cả ${steps.length} bậc đá • Thưởng <strong>+18 🪙 Xu &amp; +7 ⚡ Năng lượng</strong>!</p>
            <div class="en-fc-controls">
              <button class="btn-primary en-touch-btn" id="br-again">🔄 Phiêu lưu lại</button>
              <button class="btn-secondary en-touch-btn" id="br-hub">← Chọn game khác</button>
            </div>
          </div>`;
        container.querySelector('#br-again').onclick = () => runBridgeGame();
        container.querySelector('#br-hub').onclick = drawHub;
        return;
      }

      const st = steps[cur];
      container.innerHTML = `
        <div class="view-header">
          <button class="btn-icon-back" id="g-exit">← Chọn game khác</button>
          <span class="en-iso-pill">🌉 Bậc đá ${cur + 1}/${steps.length}</span>
        </div>
        <div class="arcade-stage bridge-river">
          <div class="bridge-track">
            ${steps.map((_, si) => `
              <div class="bridge-dot ${si < cur ? 'passed' : si === cur ? 'current' : ''}">
                ${si === cur ? `<img src="${avatarImg}" alt="" class="bridge-hero-mini" />` : (si < cur ? '✅' : si + 1)}
              </div>
            `).join('')}
            <div class="bridge-chest">🎁</div>
          </div>

          <div class="arcade-prompt-box" style="margin-top:12px;">
            <button class="btn-secondary" id="br-spk" style="padding:6px 12px;">🔊 Nghe</button>
            <strong>${st.q}</strong>
          </div>

          <div class="bridge-stones-row">
            <button class="bridge-stone-btn" data-side="left">🪨 ${st.left}</button>
            <button class="bridge-stone-btn" data-side="right">🪨 ${st.right}</button>
          </div>
          <div class="arcade-fb" id="br-fb">Chọn bậc đá đúng để nhảy qua sông tới Rương Kho Báu nhé!</div>
        </div>
      `;

      setTimeout(() => sound.speak(st.speak || st.q, 'vi-VN'), 180);
      container.querySelector('#g-exit').onclick = drawHub;
      container.querySelector('#br-spk').onclick = () => sound.speak(st.speak || st.q, 'vi-VN');
      const fb = container.querySelector('#br-fb');

      container.querySelectorAll('.bridge-stone-btn').forEach(btn => {
        btn.onclick = () => {
          if (btn.dataset.side === st.answer) {
            sound.playCorrect();
            grantReward(3, 1, 0);
            cur++;
            draw();
          } else {
            sound.playWrong();
            btn.classList.add('wobble');
            fb.innerHTML = `🌊 Bậc đá này hơi lung lay rồi — bé chọn bậc đá bên kia nhé!`;
            setTimeout(() => btn.classList.remove('wobble'), 450);
          }
        };
      });
    }
    draw();
  }

  // ===== GAME 5: 🎡 VÒNG QUAY KỲ DIỆU =====
  function runWheelGame() {
    const slices = getWheelSlices(tier);
    let rotation = 0;
    let spinning = false;
    let wins = 0;
    let currentSlice = null;

    const conicStops = slices.map((s, i) => {
      const a0 = Math.round((i / slices.length) * 360);
      const a1 = Math.round(((i + 1) / slices.length) * 360);
      return `${s.color} ${a0}deg ${a1}deg`;
    }).join(', ');

    function draw() {
      container.innerHTML = `
        <div class="view-header">
          <button class="btn-icon-back" id="g-exit">← Chọn game khác</button>
          <span class="en-iso-pill">🎡 Số câu đã thắng: ${wins}</span>
        </div>
        <div class="arcade-stage wheel-stage">
          <div class="wheel-wrap">
            <div class="wheel-pointer">▼</div>
            <div class="wheel-disc" id="wheel-disc" style="background:conic-gradient(${conicStops}); transform:rotate(${rotation}deg);">
              ${slices.map((s, i) => {
                const deg = (i + 0.5) * (360 / slices.length);
                return `<span class="wheel-label" style="transform:rotate(${deg}deg) translateY(-78px);">${s.label}</span>`;
              }).join('')}
            </div>
          </div>

          <button class="btn-primary en-touch-btn" id="btn-spin-wheel" style="margin:14px auto; display:block; font-size:1.05rem;">
            🎡 QUAY VÒNG QUAY KỲ DIỆU!
          </button>

          <div id="wheel-challenge-box">
            ${currentSlice ? `
              <div class="wheel-q-card">
                <span class="ph-tag-orange">${currentSlice.label} ${currentSlice.double ? '• THƯỞNG X2 XU!' : ''}</span>
                <h3 style="margin:8px 0 12px; font-weight:900;">${currentSlice.q}</h3>
                <div class="wheel-opts">
                  ${currentSlice.opts.map(o => `<button class="btn-secondary en-touch-btn wheel-opt" data-o="${o}">${o}</button>`).join('')}
                </div>
                <div class="arcade-fb" id="w-fb"></div>
              </div>
            ` : `<div class="arcade-fb">Bấm nút <strong>QUAY</strong> để nhận thử thách ngẫu nhiên siêu vui nhé!</div>`}
          </div>
        </div>
      `;

      container.querySelector('#g-exit').onclick = drawHub;
      const spinBtn = container.querySelector('#btn-spin-wheel');
      const disc = container.querySelector('#wheel-disc');

      spinBtn.onclick = () => {
        if (spinning) return;
        spinning = true;
        sound.playClick();
        const pickedIdx = Math.floor(Math.random() * slices.length);
        const sliceAngle = 360 / slices.length;
        const targetAngle = 360 - (pickedIdx * sliceAngle + sliceAngle / 2);
        rotation = rotation + 1080 + ((targetAngle - (rotation % 360) + 360) % 360);
        disc.style.transform = `rotate(${rotation}deg)`;
        setTimeout(() => {
          spinning = false;
          currentSlice = slices[pickedIdx];
          sound.playCorrect();
          draw();
        }, 2100);
      };

      container.querySelectorAll('.wheel-opt').forEach(btn => {
        btn.onclick = () => {
          const fb = container.querySelector('#w-fb');
          if (btn.dataset.o === currentSlice.ans) {
            wins++;
            const bonusCoins = currentSlice.double ? 10 : 5;
            grantReward(bonusCoins, 3, 1);
            sound.playVictory();
            fb.innerHTML = `🎉 <strong>Xuất sắc!</strong> Bé nhận ngay <strong>+${bonusCoins} 🪙 Xu &amp; +3 ⚡ Năng lượng</strong>! Quay tiếp nào!`;
            currentSlice = null;
            setTimeout(draw, 1100);
          } else {
            sound.playWrong();
            btn.classList.add('wobble');
            fb.innerHTML = `💛 Thử chọn đáp án khác nhé bé ơi!`;
          }
        };
      });
    }
    draw();
  }

  drawHub();
}
