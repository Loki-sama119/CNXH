# Việt Hoa · Luyện viết tiếng Trung

Trang luyện viết 8 chủ đề sơ cấp, giao diện tĩnh trên GitHub Pages và một Cloudflare Worker riêng để chấm bài. Layout hỗ trợ điện thoại: danh sách chủ đề cuộn ngang, vùng viết dùng toàn chiều rộng và nút bấm dễ chạm.

## Chấm bài trong quota miễn phí

Worker gọi `@cf/google/gemma-4-26b-a4b-it` qua Workers AI binding. Cloudflare cấp 10.000 Neurons/ngày miễn phí trên gói Workers Free; đây là quota dùng chung toàn tài khoản. Trên gói Free, yêu cầu AI bị từ chối khi quota ngày hết. Nếu nâng tài khoản lên Workers Paid, phần dùng vượt quota miễn phí có thể bị tính phí. Để không phát sinh phí AI, giữ tài khoản ở gói Workers Free và không bật Workers Paid. Ứng dụng chỉ gửi bài từ 150 chữ Hán, giới hạn mỗi địa chỉ IP một lượt/phút, và dừng nếu Cloudflare hết quota miễn phí. Điểm và nhận xét do AI tạo nên có thể sai.

## Bật triển khai Worker và GitHub Pages

GitHub Pages chỉ phục vụ giao diện tĩnh; Worker cần được triển khai riêng. Để dùng GitHub Actions tự triển khai cả hai:

1. Dùng tài khoản Cloudflare ở gói **Workers Free**; bật Workers AI và `workers.dev`, không nâng cấp lên Workers Paid.
2. Trong Cloudflare, tạo API token có quyền **Edit Cloudflare Workers**, giới hạn vào đúng tài khoản. Lấy **Account ID** trong dashboard.
3. Trong GitHub repo, vào **Settings → Secrets and variables → Actions** và thêm repository secrets:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
4. Tạo repository variable `DEPLOY_CLOUDFLARE_WORKER` với giá trị `true`.
5. Vào **Actions → Deploy to GitHub Pages → Run workflow**. Workflow sẽ deploy Worker, lấy URL Worker, rồi gắn URL đó vào bản Pages trong cùng lần chạy. Sau đó mọi lần push lên `main` sẽ tự cập nhật cả hai.

Không gửi API token trong chat và không đặt token trong mã nguồn. Token chỉ cần lưu trong GitHub Actions Secrets.

## Kiểm tra triển khai

- Trang: <https://loki-sama119.github.io/CNXH/>
- API kiểm tra: `https://<worker-url>/api/health`
- GitHub Actions: mục **Actions** trong repo. Nếu Worker chưa được cấu hình, job Pages sẽ ở trạng thái skipped để giữ bản trang đang chạy.
