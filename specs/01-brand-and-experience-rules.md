# 01 — Brand, Visual Craft & Experience Rules (v5.1.0)

## I. Luật Bất Biến Từ Hiến Pháp (Non-Negotiable)
- **BR-01 (100% Thuần Thể Thao):** Không một thuật ngữ IT/SQL/Database/API/POS/Server/Framework nào được phép xuất hiện trong văn bản hiển thị.
- **BR-02 (Zero Slide Bar & Pure Vertical Scroll):** Không thanh kéo slide, không nút Next/Prev, không HUD video player; toàn bộ trải nghiệm điều khiển tự nhiên bằng cuộn dọc.
- **BR-03 (Chữ Tối Giản — Thị Giác 85%):** Mỗi scene giữ lời thoại cực gọn, đắt, dễ quét trong 2 giây (`<= 70` từ/scene, riêng S09 & S15 tối đa `115` từ).
- **BR-23 (Zero Resting Blur):** Cấm đặt `filter: blur(...)` ở trạng thái nghỉ lên ảnh/video chính. Mọi khung hình chủ đạo phải đạt độ sắc nét tuyệt đối.
- **BR-24 (Zero Coded Figures):** Cấm vẽ sân wireframe, cấm hộp CSS xếp lớp mô phỏng thảm, cấm lưới ô vuông CSS `linear-gradient` giả làm lưới cầu lông, cấm bản đồ vẽ tay bằng vài điểm polyline.

## II. Luật Nâng Cấp Trải Nghiệm & Chất Lượng Thủ Công (v5.1)
- **BR-26 (Độ Nhạy Cuộn Chuột Đằm Tay):**
  - Toàn trang sử dụng Lenis với cấu hình **`wheelMultiplier: 0.55`**, **`lerp: 0.08`**, **`touchMultiplier: 1.0`**, **`smoothWheel: true`**.
  - Mục tiêu: 1 cú lăn chuột tiêu chuẩn chỉ tịnh tiến khoảng nửa bước cũ, giúp người dùng không bị vọt qua các chuyển cảnh (đặc biệt ở S01, S02, S05–S08 và S12).
- **BR-27 (Cơ Chế Bàn Tay Nắm Vợt Trước Khi Vào Đặt Sân — S16):**
  - Nút `#s16-cta-book` (*"Đặt sân ngay hôm nay"*) không mở tab ngay khi bấm.
  - Chuỗi phản hồi bắt buộc: Hover → ánh đèn rọi sáng cán vợt + bàn tay nhích sẵn sàng; Click → chặn mặc định → chạy hiệu ứng **bàn tay nắm chặt cán vợt** (`700ms`, ưu tiên `scene-16-grab.mp4`, fallback `finale-hand-ready.jpg` → `finale-hand-grab.jpg` + zoom `1.055x` + lóe ánh sáng Emerald) → sau đó mới mở `APP_BASE_URL + '/booking.html'`.
  - Tuân thủ `prefers-reduced-motion: reduce`: mở thẳng trang đặt sân không delay.
- **BR-28 (Bảo Toàn Tuyệt Đối Ảnh Gốc):**
  - Không bao giờ ghi đè hoặc xóa `assets/images/arena-panorama.jpg`. Mọi phiên bản thêm bạt logo trần lưu thành file riêng `assets/images/arena-panorama-branded.jpg`.
- **BR-29 (Bản Đồ Địa Lý Thật Có Pin — S14):**
  - Scene 14 dùng **Leaflet 1.9.4** với tile bản đồ tối (`CartoDB Dark Matter`), tắt `scrollWheelZoom: false` để không làm kẹt cuộn dọc của trang, cung cấp 3 Pin phát sáng đúng tọa độ địa lý (Bách Khoa, Cầu Giấy, Phú Mỹ Hưng) đồng bộ ảnh sân & hồ sơ chi tiết.
- **BR-30 (Cấm Tuyệt Đối Dùng Code PIL/Canvas Vẽ Vật Thể Dán Đè Lên Ảnh Thật):**
  - Mọi chỉnh sửa trực tiếp trên ảnh chụp (như treo bạt quảng cáo logo trên trần `arena-panorama-branded.jpg`) **bắt buộc** thực hiện bằng **AI Image Editing** có phối cảnh 3D, ánh sáng và chất liệu vải thật — **nghiêm cấm** vẽ hình chữ nhật/chữ bằng PIL `ImageDraw` dán đè lên ảnh.
- **BR-31 (Tính Toàn Vẹn Design Token & Visual QA Bắt Buộc):**
  - 100% file CSS phải tham chiếu đúng biến đã khai báo trong `assets/css/tokens.css` (tự động kiểm tra bằng Gate G1: 0 biến CSS `var(--...)` không tồn tại!).
  - Mọi ảnh mới tạo và mọi PNG tách nền **bắt buộc phải được mở kiểm tra trực quan bằng mắt (`read_file`)** trước khi gắn vào `index.html`. Không chấp nhận PNG bị trắng lòng khung vợt, dính viền xám hay mẻ lông cầu.
