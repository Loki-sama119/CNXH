# Việt Hoa · Luyện viết tiếng Trung

Trang luyện viết 8 chủ đề sơ cấp. Người học đọc gợi ý tiếng Việt, viết bằng tiếng Trung, rồi nhận nhận xét từ OpenAI. Trang này được xuất bản tĩnh bằng GitHub Pages; không cần máy chủ Node. Giao diện dùng Times New Roman và nền chuyển động tạo bằng CSS, không tải thư viện font ngoài.

## Mở trang

Sau khi GitHub Actions hoàn tất, truy cập:

<https://loki-sama119.github.io/CNXH/>

## Thiết lập chấm AI

Mỗi người dùng cần API key riêng từ [OpenAI Platform](https://platform.openai.com/api-keys). Bấm **Thiết lập AI**, nhập key, rồi chấm bài. Key chỉ được giữ trong bộ nhớ tab đang mở, không lưu vào repo hoặc `localStorage`; đóng tab sẽ xóa key. Bài viết được gửi trực tiếp đến OpenAI để chấm.

**Bảo mật:** Vì trang tĩnh gọi API ngay từ trình duyệt, key được sử dụng ở phía client. OpenAI khuyến nghị không đặt API key trong trình duyệt. Chỉ dùng key cá nhân trên thiết bị đáng tin cậy; hãy tạo key riêng cho dự án và thiết lập hạn mức chi tiêu. Không dùng một key chung cho mọi người. Chi phí API tách riêng với gói ChatGPT.

## Xuất bản

Workflow `.github/workflows/deploy-pages.yml` tự đưa giao diện lên GitHub Pages mỗi khi có thay đổi trên nhánh `main`. Nếu GitHub báo Pages chưa bật, vào **Settings → Pages**, chọn **GitHub Actions** trong mục **Build and deployment → Source**.
