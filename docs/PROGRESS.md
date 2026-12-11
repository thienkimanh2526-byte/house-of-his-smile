# Tiến độ dự án — THE HOUSE OF HIS SMILE

## Giai đoạn A — Hạ tầng & Bản dựng kiểm tra (Đã tạo tệp)
### Đã hoàn thành
- Khởi tạo cấu trúc React 18 + TypeScript + Vite + Tailwind CSS + Phaser 3 trong `game/`.
- Thiết lập GitHub Actions workflow (`.github/workflows/deploy.yml`), kịch bản kiểm tra (`scripts/ci.mjs`), và kịch bản xuất bản an toàn (`scripts/publish-pages.mjs`) đảm bảo bản dựng lỗi không ghi đè bản chơi đang hoạt động.
- Tạo bộ tạo số giả ngẫu nhiên có hạt giống (`src/core/rng.ts`) và khung tự kiểm tra (`src/selftest/`, `tests/scenarios.test.ts`).
- Tạo giao diện cảnh báo nội dung, màn hình tiêu đề, và căn phòng 2D gothic tương tác trong Phaser 3 với 8 đồ vật có thể chạm, mưa ngoài cửa sổ, ánh nến lập lòe và hình bóng nhân vật giữ chỗ (`src/game/`).

### Chưa hoàn thành (Dành cho Giai đoạn B)
- 5 engine cốt lõi đầy đủ: Character, Emotion, Memory, Awareness (bao gồm sự kiện phá vỡ bức tường thứ tư), Narrative (Story Mode + Free Interaction Mode).
- Hệ thống lưu/tải IndexedDB nhiều ô lưu + tự động lưu + xuất/nhập JSON.
- Các màn hình phụ: Behind the Smile, Memory Archive, Status, Event Archive, Settings, Developer Mode.
- Âm thanh môi trường Web Audio tùy chọn.

### Chưa kiểm thử (Chờ tải lên GitHub)
- Biên dịch TypeScript (`tsc`), kiểm thử Vitest (`vitest run`), đóng gói Vite (`vite build`) trên GitHub Actions.
- Kiểm thử thực tế trên trình duyệt tại URL GitHub Pages (desktop & khung hình di động).

### Bảo mật & triển khai
- **Đã hoàn tất (F1, W1, W2, W3):**
  - Ghim phiên bản `vite` (`5.4.11`) trong `package.json`.
  - Tách workflow thành 2 job: `build` (chỉ đọc, `persist-credentials: false`) và `publish` (chỉ job này có `contents: write`, không chạy `npm` hay mã dựng).
  - Gọi trực tiếp công cụ trong `node_modules/.bin/` thay cho `npx`, và tăng cường lọc header xác thực trong báo cáo công khai.
  - Thêm cơ chế tạo `package-lock.json` trên máy chủ GitHub (`--ignore-scripts`) để cài đặt bằng `npm ci`.
- **Đang chờ người dùng:** Tải `package-lock.json` từ `/report/` sau lần dựng đầu tiên và tải lên gốc kho để cố định toàn bộ cây phụ thuộc.
