# Bản Lưu 404, web manh mối

Web phát manh mối cho kịch bản sát *Bản Lưu 404*: 6 người chơi, 1 người dẫn, 210 phút.

- **Người chơi** quét mã QR trên máy người dẫn, hoặc mở trang rồi nhập mã phòng bốn ký tự.
- **Người dẫn** vào `gm.html` bằng mật khẩu: mở từng đợt tệp, xem nhịp dẫn, bấm giờ, kiểm phiếu.
- Web chỉ có manh mối. Kịch bản, phiếu và phong bì là giấy.
- Nội dung trong `data.js` đã mã hóa. Nếu bạn sắp chơi thì cứ yên tâm, đọc mã nguồn không lộ gì.

Chạy trên máy: `node tools/serve.mjs`, rồi mở `http://localhost:5184`. Thêm `?local=1` để thử nhiều tab mà không cần mạng.

Đồng bộ qua bảng `room_states` trên Supabase, cấu hình trong `supabase-config.js`. Trang phải mở bằng https hoặc localhost.

Mã QR vẽ bằng [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
 
