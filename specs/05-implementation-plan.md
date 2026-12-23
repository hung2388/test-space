# 05 — Implementation Plan with Mandatory Visual QA Gates (v5.1.0)

> **Quy tắc sắt:** Chỉ bắt đầu thực hiện Phase 1 sau khi người dùng đã đọc và duyệt Spec v5.1.

---

## Phase 1 — Xử Lý Lại Toàn Bộ Tài Nguyên Lỗi & Visual QA Bằng Mắt (Asset Gate)
1. **Xóa ngay các file lỗi từ bản nháp:**
   - Xóa `assets/images/arena-panorama-branded.jpg` (bản vẽ PIL giả).
   - Xóa `assets/images/cutouts/shuttle-drop-1.png` & `shuttle-drop-2.png` (bản cắt mẻ lông & dính nền xám).
2. **Tạo mới bằng AI (KHÔNG vẽ PIL):**
   - Chạy `image-generator` **AI Image Edit thật** trên `d:\test\assets\images\arena-panorama.jpg` → xuất `assets/images/arena-panorama-branded.jpg` (treo bạt căng logo SHUTTLESLOT dọc trần đúng phối cảnh 3D & ánh sáng thật).
   - Chạy `image-generator` tạo `assets/images/net-edge-closeup.jpg` (ảnh chụp thật siêu cận mép lưới nhà thi đấu tối, bokeh sâu, 0 người, 0 vợt — làm nền cho S12).
   - Chạy `image-generator` tạo ảnh quả cầu lông ngỗng chuẩn trên nền xanh lá chroma-key để tách thành `assets/images/cutouts/shuttle-clean.png` nguyên vẹn từng sợi lông trắng.
3. **Tách nền lại sạch 100% cho Vợt & Ống Cầu:**
   - Tách lại `cutouts/racket-lining.png` (đục trong suốt **cả nền ngoài lẫn lòng mặt lưới bên trong khung vợt**, khử viền trắng 1px; hoặc dùng bản `media_1798016712786_c19f4b52.jpg` có bìa logo Li-Ning Axforce nếu bạn chọn).
   - Tách lại `cutouts/tube-g100.png` sạch 100% đáy ống, không dính nền xám hay lông cầu thừa.
4. **Cổng Visual QA Bắt Buộc (`BR-31`):** Mở xem trực quan từng file vừa tạo/tách bằng `read_file` — nếu còn bất kỳ lỗi viền trắng, mẻ lông hay bạt giả nào thì sửa lại ngay tại chỗ, không mang sang Phase 2.

---

## Phase 2 — Dựng Lại HTML & CSS Chuẩn Cao Cấp (Full-Craft Recovery)
1. Viết lại `index.html` theo đúng cấu trúc v5.1:
   - Cụm `<div class="arch-cinema-cluster">` chứa **Single Continuous Camera Viewport** cho `S05 → S06 → S07 → S08`.
   - Khôi phục **Hotspots + Popover** cho S09 (3 hạng sân, Standard dùng `arena-panorama-branded.jpg`).
   - Khôi phục **3 Quotes tay vợt** ở S15 + thiết kế lại 4 thẻ **Portrait Metallic Cards** đầy đặn.
   - Bố cục S16 đặt chữ & CTA ở khoảng tối phía trên để **lộ trọn 100% bàn tay & bộ vợt-cầu-khăn ở nửa dưới**.
2. Viết lại `assets/css/scenes.css` đầy đủ, chỉn chu (100% dùng đúng token trong `tokens.css`, kiểm định 0 biến `var(--...)` lỗi).

---

## Phase 3 — Phục Hồi Prototype Smash Engine & Viết Lại JS Choreography v5.1
1. **`assets/js/canvas-engine.js`:**
   - Khôi phục **100% engine Smash của `prototype.js`** (3D Emerald Court Floor, 28 speed lines, 5 slipstream ribbons, 2 shock chevrons, impact flash + micro-shake + 48 sparks).
   - Thêm chế độ **`net-rally`** (quỹ đạo khí động học 20 giây đủ 4 cú đánh trên nền ảnh mép lưới thật S12).
   - Giữ `volumetric-lights` (S01 bật *"cạch!"* & tắt phụt, S04, S16) và `prestige-bokeh` (S15).
   - Tuyệt đối KHÔNG có `elastic-net` ở S02.
2. **`assets/js/scroll-choreography.js`:**
   - S01: Đen xì → *Cạch!* Spotlight cone rọi sân → Chữ vào → Cuối scene tắt phụt đen xì.
   - S02: Ảnh `hero-silhouette.jpg` tĩnh 100% nổi lên từ màn đen trước → Chữ *"Hơi thở của sự tập trung."* mới vào.
   - S03: Trigger-X giữ nguyên chuẩn prototype + HUD mới (`426 KM/H` center-bottom, `0.15s` đủ câu top-right).
   - S05 → S06 → S07 → S08: Điều khiển 1 Continuous Camera Viewport (S05 tan chữ → S06 zoom sâu mặt sân gần nhất → S07 tilt-up trần đèn → S08 pan ngang điều hòa).
   - S10: Floating cutouts parallax chiều sâu + 3 quả cầu rơi tách dần khỏi miệng ống G100.
3. **`assets/js/venue-map.js`:** Bản đồ Leaflet Dark Matter + 3 Pin sonar + nút Toàn quốc + đồng bộ ảnh & hồ sơ sân.
4. **`assets/js/interactions.js`:** Hand-Grab CTA (Hover sáng cán vợt + Click nắm chặt cán vợt `700ms` rồi mở đặt sân), Hotspots S09, Glare toggle S07, Metallic card glare theo chuột S15, Partner modal.
5. **`assets/js/main.js`:** Lenis `wheelMultiplier: 0.55`, `lerp: 0.08`.

---

## Phase 4 — Hard Harness v5.1 (G1 → G4) & Nghiệm Thu Trực Quan
1. Cập nhật `tests/test_static_and_assets.py` bổ sung kiểm tra tự động **`TM-STATIC-05`**: mọi `var(--...)` trong toàn bộ CSS đều phải tồn tại trong `tokens.css` (ngăn vĩnh viễn lỗi nhầm tên biến CSS!).
2. Chạy `python scripts/verify_gates.py` đạt **100% PASS** mọi gate (`G1` → `G4`).
3. Khởi động/xác nhận preview tại `http://127.0.0.1:8088/` và báo user nghiệm thu.
