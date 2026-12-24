# ShuttleSlot Flagship — Spec 01: Brand Facts, 32 Experience Rules & Edge Cases (v5.5)

> **Version:** 5.5.0 *(Zero Photoshop Edition · Restored v4.0 S01 & S04→S05 · Mythic Animal Tier Cards & Avatar Reviews)*  
> **Depends on:** `specs/00-constitution.md`  
> **Domain Source of Truth:** `D:\2026.1\Database\Database_lab\ShuttleSlot\specs\01-domain-requirements.md`

---

## 1. Dữ Liệu Thương Hiệu & Biểu Tượng Hệ Sinh Thái (ShuttleSlot v5.5)

- **03 Tổ hợp Flagship · 20 Sân trong nhà chuẩn BWF · Giờ mở cửa T2–T6 `06:00–22:00`, T7–CN `05:00–23:00` *(Hiển thị theo khu vực thực tế — KHÔNG hiển thị kinh độ/vĩ độ GPS)*:**
  1. **ShuttleSlot Bách Khoa** — *Khu vực Lê Thanh Nghị · Hai Bà Trưng, Hà Nội* — 08 sân (`05 Standard · 02 VIP · 01 Competition`)
  2. **ShuttleSlot Cầu Giấy** — *Khu vực Trần Thái Tông · Cầu Giấy, Hà Nội* — 06 sân (`04 Standard · 02 VIP`)
  3. **ShuttleSlot Phú Mỹ Hưng** — *Khu đô thị Phú Mỹ Hưng · Quận 7, TP.HCM* — 06 sân (`03 Standard · 02 VIP · 01 Competition`)
- **04 Hạng Thẻ Hội Viên `Inner Circle` & Linh Vật Khắc Nét Kim Loại (`Scene 16`):**
  1. **BRONZE (`0đ` · Khởi đầu) — Khắc nét `Chim Ưng (Swift Falcon)`:** Tích điểm đổi giờ sân · Ví hoàn tiền tức thì · Đặt lịch sớm 7 ngày.
  2. **SILVER (`Từ 2 triệu` · `-5%`) — Khắc nét `Báo Đen (Shadow Panther)`:** Giảm 5% mọi khung giờ · Ưu tiên thuê vợt & giày tuyển · Dời lịch linh hoạt.
  3. **GOLD (`Từ 5 triệu` · `-10%`) — Khắc nét `Mãnh Hổ (Golden Tiger)`:** Giảm 10% sân & quầy nước · Chơi Trước, Trả Sau (02 lượt) · Ưu tiên giữ lịch cố định CLB.
  4. **PLATINUM (`Từ 10 triệu` · `-15%`) — Khắc nét `Rồng Thiêng (Imperial Dragon)`:** Giảm 15% toàn hệ thống · Chơi Trước, Trả Sau (05 lượt) · Miễn phí nâng hạng sân VIP khi trống.
- **06 Đánh Giá Hội Viên Thực Tế Có Avatar Chân Dung (`Scene 16`):**
  - Mở rộng từ 3 lên **06 đánh giá khách hàng** trải đều cả 3 cơ sở (`Bách Khoa`, `Cầu Giấy`, `Phú Mỹ Hưng`), mỗi thẻ đánh giá bắt buộc đi kèm **ảnh Avatar khách hàng**, họ tên, hạng thẻ hội viên và nhận xét ngắn gọn tự nhiên.

---

## 2. 32 Quy Tắc Trải Nghiệm & Điện Ảnh (`BR-01`..`BR-32`)

- **BR-01 – BR-04 (Ngôn ngữ Cầu lông Tự nhiên & Ngân sách Chữ Linh Hoạt):**
  - `100%` câu chuyện cầu lông; `0` từ IT; `0` từ *"nghi thức"*.
  - Ngân sách chữ: cảnh tiêu chuẩn `<= 85` từ; `S09 <= 115` từ; `S14/S15 <= 105` từ; riêng **`S16 <= 285` từ** để hiển thị đầy đủ 4 thẻ hội viên khắc linh vật + **06 đánh giá khách hàng có avatar** ở nửa dưới màn hình.
- **BR-05 – BR-09 (Thuần Cuộn Dọc 17 Scene & Độ Nhạy Chuột Đầm Tay):**
  - Đủ `#scene-01` → `#scene-17`; giữ cấu hình `Lenis wheelMultiplier: 0.65` mượt đầm tay; `S12` giữ đường băng dài `260vh–280vh` để ngắm trọn hành trình Mặt trời mọc → Trưa → Lặn.
- **BR-10 – BR-24 (Ánh sáng 3 Hồi, Header Thích ứng, WCAG ≥ 7:1, Modal Hợp tác, Zero Resting Blur & Zero Coded Figures):** Giữ nguyên kỷ luật kỹ thuật đã kiểm chứng.
- **BR-25 [KHÔI PHỤC v4.0 TRONG v5.5] — Màn Mở Đầu `S01` & Nối Cảnh `S01 → S02` Theo Bản 4.0:**
  - `S01` lấy lại hoàn toàn cách mở sáng êm ái (`opacity: 0.88 → 0.24`), chùm đèn volumetric và cú dolly-in (`scale: 1.00 → 1.12`) hòa nền `#05080F` mượt sang `S02` của bản `4.0` (loại bỏ kiểu tắt cầu dao đen kịt `#000000` ở cuối `S01`).
  - `S02` giữ ảnh `hero-silhouette.jpg` đứng yên tĩnh lặng (0 dây lưới giữa màn hình) và dòng chữ *"Đó là hơi thở của sự tập trung..."*.
- **BR-26 [CẬP NHẬT v5.5] — Ảnh Mới Nguyên Bản Cho `S04`, Chuyển Cảnh `S04 → S05` Bản 4.0 & Phương Án 1 Cho `S06–S08`:**
  - `S04` dùng ảnh nhà thi đấu mới nguyên bản 100% từ Nano Banana (`s04-arena-banners.jpg`); chuyển từ `S04` sang `S05` dùng lại chính xác hiệu ứng mở cổng **`#s05-portal-frame` (`clip-path: inset(...)`) của phiên bản `4.0`**.
  - `S06 (Thảm)`, `S07 (Đèn 45°)`, `S08 (Điều hòa)` áp dụng **Phương án 1**: mỗi cảnh dùng **01 bức ảnh chuyên biệt sắc nét 100%** kết hợp **animation Zoom-in / Tilt-up / Pan-transition** khi lướt vào cảnh, chấm dứt hoàn toàn hiện tượng phóng to vỡ ảnh.
- **BR-27 [CẬP NHẬT v5.5] — Ảnh Sản Phẩm & Quầy Pha Chế Gen Nguyên Bản (`S10`, `S11`):**
  - `S10` giữ bố cục chữ ở Center, 4 sản phẩm thuê hàng hiệu nổi Trái/Phải — trong đó **2 ảnh vợt & khăn Li-Ning phải được gen mới nguyên bản bằng Nano Banana** giống hệt chất lượng sắc nét của `gear-shoes-lining.jpg` và `gear-shuttles-g100.jpg` (xóa bỏ 2 file cắt nền PIL cũ).
  - `S11` bắt buộc sử dụng ảnh quầy pha chế trà sữa thể thao & máy bán hàng tự động được gen nguyên bản **`courtside-drink-bar.jpg`**.
- **BR-28 [MỚI v5.5] — Hành Trình 3 Ảnh Mặt Trời Mọc → Trưa → Lặn (`S12`):**
  - Dùng **03 bức ảnh nguyên bản** cùng ngôn ngữ kiến trúc sân đấu: **Bình minh mặt trời mọc (`05:00`)** → **Nắng trưa đỉnh giếng trời (`12:00`)** → **Hoàng hôn mặt trời lặn & sân sáng đèn đêm (`23:00`)**, hòa chuyển mượt theo đồng hồ kèm hiệu ứng quầng mặt trời di chuyển theo đường vòng cung bầu trời.
- **BR-29 [MỚI v5.5] — Bố Cục Tạp Chí Bất Đối Xứng Cho `S13` & Xóa Bỏ Tọa Độ GPS Ở `S14–S15`:**
  - `S13` trình bày lại theo phong cách **Editorial Split Poster & Hairline Ledger** trên nền ảnh trận cầu đôi CLB buổi tối (`s13-club-night.jpg`), xóa bỏ lưới 4 hộp thẻ đơn điệu.
  - `S14` & `S15` xóa bỏ toàn bộ chuỗi tọa độ kinh độ/vĩ độ GPS trên cả huy hiệu bản đồ lẫn thẻ hồ sơ sân.
- **BR-30 [CẬP NHẬT v5.5] — Thẻ Hội Viên Khắc Linh Vật Đẩy Cao + 6 Đánh Giá Có Avatar (`S16`):**
  - Khắc đường nét linh vật sắc sảo lên từng hạng thẻ (`Chim Ưng`, `Báo Đen`, `Mãnh Hổ`, và **`Rồng` trên thẻ `Platinum`**).
  - Đẩy khối tiêu đề & 4 thẻ lên cao ở nửa trên khung hình; dành trọn không gian bên dưới cho **06 thẻ đánh giá khách hàng kèm Avatar chân dung riêng**.
- **BR-31 [LUẬT TỐI THƯỢNG v5.5] — Cấm Tuyệt Đối Photoshop / Cắt Ghép Ảnh Bằng Code & Cấm Gen Đè Nhiều Lớp:**
  - Không một file `.jpg`/`.png` nào trong `assets/images/` được tạo ra bằng cách dùng script PIL cắt dán vật thể hay vẽ banner đè lên ảnh khác.
  - Riêng `S17` phải xóa bỏ hoàn toàn 2 ảnh PIL cũ, thay bằng ảnh gen nguyên bản sắc nét 100% từ Nano Banana!
- **BR-32 [MỚI v5.5] — Kiểm Tra Độ Sắc Nét Thực Tế Không Upscale Vỡ Hạt (`Max Transform Scale <= 1.18`):**
  - Mọi hiệu ứng zoom CSS/GSAP trên ảnh `1408×768` chỉ được phép biến thiên trong ngưỡng `scale: 1.00 → 1.18` (tuyệt đối cấm `scale >= 1.5` trên ảnh đơn làm lộ pixel vỡ nét).

---

## 3. Các Trường Hợp Biên (`EC-01`..`EC-12`)
Giữ nguyên các quy tắc bảo vệ từ v5.0 (`EC-01`..`EC-11`), và thay thế `EC-12` bằng **Kiểm soát Cross-Zoom Mượt Không Vỡ Nét Giữa `S05 → S06 → S07 → S08`**: mỗi bức ảnh trong chuỗi 4 cảnh chỉ zoom nhẹ trong vùng nét an toàn (`1.00 → 1.15` khi thoát cảnh và `1.12 → 1.00` khi vào cảnh mới) kết hợp crossfade quang học để vừa có cảm giác zoom liên hoàn vừa giữ độ nét tuyệt đối 100%.
