# THE HOUSE OF HIS SMILE

Trải nghiệm tiểu thuyết trực quan 2D kết hợp khám phá căn phòng gothic và mô phỏng tâm lý nhân vật tương tác trên trình duyệt (Desktop & Android).

> **Chế độ mô phỏng nội bộ — không dùng AI**: Mọi hành vi và đối thoại của nhân vật vận hành bằng hệ thống quy tắc và trạng thái nội bộ ngay trên trình duyệt, không gọi API AI bên ngoài.

## Quyền riêng tư & Dữ liệu
- Dữ liệu lưu trữ (tiến trình chơi, tùy chọn) chỉ nằm cục bộ trong trình duyệt của người chơi (IndexedDB) và không được gửi ra máy chủ bên ngoài.
- Ứng dụng không tải font, script hay dịch vụ theo dõi từ bên thứ ba khi chạy.

## Bản quyền / License
Copyright © 2026 the repository owner. All rights reserved. Xem tệp [LICENSE](./LICENSE).

## Bảo mật quy trình dựng (GitHub Actions)
Quy trình CI tách làm hai công việc riêng: bước dựng (`build`) chỉ có quyền đọc và không lưu mã thông báo đăng nhập, còn bước xuất bản (`publish`) là bước duy nhất có quyền ghi vào `gh-pages` và không chạy `npm` hay mã dựng dự án.

## Hướng dẫn triển khai miễn phí qua GitHub Pages
1. Trong GitHub Settings → Emails, bật **Keep my email addresses private**.
2. Tạo một repository công khai (public), không khởi tạo sẵn README, LICENSE hay `.gitignore`.
3. Tải toàn bộ nội dung bên trong thư mục `game/` lên nhánh `main` (đảm bảo có tệp `.github/workflows/deploy.yml`).
4. Sau khi GitHub Actions chạy xong lần đầu, vào **Settings → Pages → Build and deployment**, chọn **Source: Deploy from a branch**, nhánh **`gh-pages` / `(root)`** rồi nhấn **Save**.
5. Sau lần dựng thành công đầu tiên, mở `/report/`, tải về tệp `package-lock.json` vừa được tạo trên máy chủ GitHub, lưu vào `game\`, kiểm tra lại rồi tải lên thư mục gốc của kho để mọi lần dựng sau dùng `npm ci` hoàn toàn tái lập.
6. Trang công khai sẽ có:
   - Trò chơi: `/`
   - Báo cáo dựng công khai: `/report/`
   - Trang tự kiểm tra trình duyệt: `/selftest.html`
