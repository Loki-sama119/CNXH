# Việt Hoa · Luyện viết tiếng Trung

Ứng dụng luyện viết qua 8 chủ đề sơ cấp. Người học đọc bản dịch tiếng Việt, tự viết bằng tiếng Trung, rồi nhận điểm và nhận xét do OpenAI tạo. Bài mẫu chỉ mở sau khi chấm để người học có thể tự luyện trước.

## Chạy ứng dụng

Yêu cầu Node.js 20 trở lên. Mở terminal tại thư mục repo:

```powershell
npm start
```

Mở địa chỉ `http://127.0.0.1:4173` được in trong terminal. Ứng dụng cần chạy qua máy chủ cục bộ; mở trực tiếp `index.html` sẽ không gọi được API chấm bài.

## Bật chấm bài AI

1. Sao chép `.env.example` thành `.env`.
2. Điền API key của OpenAI vào `OPENAI_API_KEY` trong `.env`.
3. Khởi động lại `npm start`.

Có thể đổi model bằng `OPENAI_MODEL` và cổng bằng `PORT`. API key chỉ được đọc bởi máy chủ cục bộ, không được gửi vào mã trình duyệt. Chấm bài cần kết nối Internet và tài khoản OpenAI API có quyền truy cập model cũng như hạn mức sử dụng. Dùng API có thể phát sinh chi phí theo mức giá của OpenAI.

## Tính năng

- 8 chủ đề, bản dịch tiếng Việt, gợi ý từ vựng và đoạn mẫu tiếng Trung.
- Đếm chữ Hán, tự lưu bản nháp và tiến độ trên trình duyệt hiện tại.
- Chấm theo nội dung, từ vựng, ngữ pháp và độ tự nhiên; đưa ra lỗi cần sửa và bước luyện tiếp theo.
- Nhận xét bằng tiếng Việt; bài mẫu được ẩn đến sau khi gửi chấm.

Điểm và góp ý do AI tạo chỉ mang tính tham khảo. Ứng dụng hiện chạy cá nhân trên máy người dùng; trước khi đưa lên mạng cần bổ sung xác thực, giới hạn lượt gọi và cấu hình máy chủ an toàn cho người dùng công khai.
