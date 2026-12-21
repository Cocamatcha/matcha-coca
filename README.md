# 🌈 Bé Học Vui — Website Học Tập Cho Bé (Mầm non • Tiền tiểu học • Tiểu học)

Nền tảng học tập tương tác thân thiện với trẻ em từ **3 đến 11 tuổi**, hỗ trợ máy tính, iPad/Tablet và điện thoại.

## ✨ Tính năng đã hoàn thiện (Bản MVP)
- **3 cấp độ kiến thức chuẩn độ tuổi:**
  - **Mầm non (3–5 tuổi):** Phát triển tư duy (so sánh, phân loại, quy luật ABAB, trí nhớ), Thế giới xung quanh, Màu sắc – Hình khối – Số đếm, Kỹ năng sống. Có giọng đọc tự động (Web Speech API).
  - **Tiền tiểu học (5–6 tuổi):** Bảng tập tô chữ cái & số trên Canvas, Làm quen Tiếng Việt, Toán tư duy phạm vi 10–20 & xem đồng hồ, Phân loại môi trường sống, Tiếng Anh làm quen.
  - **Tiểu học (Lớp 1–5):** Chia theo từng khối lớp (Toán học, Tiếng Việt, Tiếng Anh, Tự nhiên – Xã hội / Khoa học) kèm giải thích chi tiết từng câu hỏi.
- **5 dạng trò chơi tương tác:** Chạm chọn hình ảnh, Kéo-thả/chạm phân loại giỏ, Lật thẻ trí nhớ, Bảng tập tô nét Canvas, Trắc nghiệm có giải thích.
- **Gamification lành mạnh:** Tích lũy ngôi sao & mở khóa 8 Sticker sưu tầm.
- **Góc Phụ huynh (có cổng xác thực phép tính):** Xem báo cáo tiến độ, đổi hồ sơ bé, đặt giới hạn thời gian học bảo vệ mắt và **thêm trực tiếp bài học từ tài liệu Phát triển tư duy Mầm non của bạn**.

## 🚀 Cách chạy trên máy
Mở Terminal tại thư mục dự án và chạy một trong hai lệnh sau:

```bash
# Cách 1 (Khuyên dùng — có sẵn trên macOS + giọng đọc Việt/Anh chuẩn tự nhiên):
ruby server.rb

# Cách 2 (chỉ chạy tĩnh nếu không cần proxy TTS):
ruby -run -e httpd . -p 8080
```

Sau đó mở trình duyệt tại: `http://localhost:8080`

## 📂 Cách tích hợp hàng loạt tài liệu Phát triển tư duy Mầm non
- **Cách nhanh (trên giao diện):** Vào **👨‍👩‍👧 Phụ huynh** → mục *Thêm bài học từ tài liệu Phát triển tư duy Mầm non*.
- **Cách chuyên sâu (sửa dữ liệu):** Mở file `js/data/preschool.js` và thêm bài học mới vào mảng `lessons` của mục `mn-thinking`.
