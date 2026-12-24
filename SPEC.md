# SHUTTLESLOT FLAGSHIP BRAND EXPERIENCE — SPEC-DRIVEN DEVELOPMENT (SDD) INDEX

> **Version:** 5.5.0 *(Pure Native Nano Banana Photography · Zero Photoshop/PIL · Restored v4.0 S01 & S04→S05 · Option 1 Crisp S06–S08 · 3-Photo Sun Arc S12 · Editorial Split S13 · Animal-Engraved Cards & 6 Avatar Reviews S16)*  
> **Status:** `DRAFT v5.5 — ĐÁNH GIÁ & CHỜ DUYỆT TRƯỚC KHI TRIỂN KHAI`  
> **Workspace:** `d:\test\`  
> **Parent Reference (Read-Only):** `D:\2026.1\Database\Database_lab\ShuttleSlot`

---

## 1. Đánh Giá Nhanh 2 Điểm Bạn Phân Vân & Chốt Kiến Trúc Bản v5.5

### A. Đánh giá phần Zoom Thảm (`S06`), Zoom Đèn (`S07`), Zoom Điều Hòa (`S08`)
- **Tại sao bị vỡ ở bản 5.0:** Khi lấy 1 tấm ảnh góc rộng (`1408×768`) rồi dùng code phóng to `2.2x` vào mặt sân hay góc tường, mật độ điểm ảnh thực tế bị tụt xuống chỉ còn tương đương ảnh `~550px` kéo toàn màn hình nên chắc chắn bị vỡ hạt; đồng thời góc máy xa không thể thấy được vân thảm hay khe gió điều hòa.
- **So sánh 2 phương án:**
  - **Phương án 1 (Tạo riêng từng ảnh cận cảnh chuyên biệt + Animation Zoom nối cảnh) — CHỐT CHỌN ✓:** Mỗi cảnh `S06`, `S07`, `S08` có 1 bức ảnh nguyên bản `1408×768` riêng biệt chụp đúng góc cận (vân thảm PVC sắc lẹm, chóa đèn 45° rõ nét, khe điều hòa âm vách chi tiết), đi kèm hiệu ứng ống kính `Zoom-In / Tilt-Up / Sideways-Pan` trong biên độ nét an toàn (`scale: 1.14 → 1.00`). Nhờ vậy **ảnh nét căng 100%, không vỡ 1 pixel nào**, mà đồng thời giúp **trả lại hoàn hảo hiệu ứng chuyển cảnh `S04 → S05` của phiên bản `4.0`**!
  - *Phương án 2 (1 ảnh thật nét rồi zoom sâu):* Loại bỏ vì vừa nặng bộ nhớ GPU vừa bị méo phối cảnh ở các góc biên.

### B. Đánh giá Scene 12 (`05:00 — 23:00`, làm 3 ảnh cho 1 animation, chưa dùng video)
- **So sánh 2 ý tưởng của bạn khi dùng 3 ảnh tĩnh:**
  - **Ý tưởng 1 (Mặt trời mọc `05:00` → Lên đỉnh buổi trưa `12:00` → Lặn dần & sáng đèn đêm `23:00`) — CHỐT CHỌN ✓:** Khi hòa chuyển (`cross-dissolve`) giữa **03 bức ảnh ánh sáng tự nhiên chiếu vào nhà thi đấu** (*Bình minh nắng cam góc thấp trái → Nắng trưa trắng rực đỉnh trần → Hoàng hôn tím lặn bên phải & đèn sân bật sáng*) kết hợp vầng sáng mặt trời trôi theo đường vòng cung trên màn hình, chuyển động giữa 3 ảnh tĩnh **mượt như một đoạn timelapse thật**, rất giàu chất thơ và không hề bị khựng!
  - *Ý tưởng 2 (Zoom vào một chiếc đồng hồ chạy từ `05:00` đến lúc đóng sân bằng 3 ảnh):* Nếu chỉ có 3 ảnh tĩnh chụp một chiếc đồng hồ kim ở 3 thời điểm, khi người dùng cuộn qua 36 mốc giờ lẻ, 2 bức ảnh đè lên nhau sẽ làm hiện "2 cây kim giờ mờ chồng lên nhau" chứ kim không thể tự quay tròn liên tục nếu chưa làm video. Do đó **Ý tưởng 1 (Mặt trời Mọc → Trưa → Lặn)** ăn đứt hoàn toàn khi làm bằng 3 ảnh!

---

## 2. Tổng Hợp Toàn Bộ 10 Nâng Cấp Cốt Lõi Của Bản v5.5

1. **Luật Cứng Mới Số 1 (`BR-31` — Cấm Tuyệt Đối Photoshop / PIL & Cấm Gen Đè Ảnh):** Xóa bỏ hoàn toàn mọi ảnh cắt dán/vẽ đè bằng code PIL và cấm gen chồng nhiều lớp lên 1 ảnh. Mọi bức ảnh mới đều phải được **gen nguyên tấm một lần từ đầu (Single-Pass Native)** bằng Google Nano Banana.
2. **Scene 01:** Quay trở lại hoàn toàn phiên bản `4.0` (mở sáng êm trên nền `#05080F` + dolly-in `1.00 → 1.12` nối mượt sang Scene 02, bỏ kiểu chớp tắt màn đen `#000000`).
3. **Scene 04 & Chuyển cảnh `04 → 05`:** Tạo một bức ảnh nhà thi đấu căng bạt thương hiệu **mới nguyên bản 100% từ đầu** cho `S04`; khôi phục nguyên vẹn animation mở cửa **`#s05-portal-frame` của bản `4.0`** khi chuyển từ `S04` sang `S05`.
4. **Scene 06, 07, 08 (Phương án 1):** 03 bức ảnh riêng siêu nét (`s06-mat-closeup.jpg`, `s07-lighting-closeup.jpg`, `s08-ac-closeup.jpg`) kèm animation ống kính Zoom / Ngẩng / Lia biên độ `<= 1.14x` sắc lẹm.
5. **Scene 10 & Scene 11:** Gen mới nguyên bản 2 ảnh vợt & khăn ở `S10` (đồng bộ độ nét với 2 ảnh giày Li-Ning & hộp cầu G100 Nano Banana đã đạt chuẩn), và **gen mới nguyên bản ảnh quầy pha chế đồ uống kiểu quán trà sữa + máy bán tự động (`courtside-drink-bar.jpg`)** cho `S11`.
6. **Scene 12 (`05:00 — 23:00`):** Bộ **03 ảnh nguyên bản Hành trình Mặt trời Mọc → Buổi trưa → Mặt trời lặn & Đêm rực đèn** kết hợp hiệu ứng vòng cung mặt trời theo giờ.
7. **Scene 13 (Cách trình bày mới hoàn toàn):** Xóa bỏ 4 hộp thẻ chữ nhật kiểu cũ; chuyển sang bố cục tạp chí thể thao **Editorial Split Poster + Bảng chỉ số Hairline Ledger** bất đối xứng trên nền ảnh đêm hội CLB cầu lông (`s13-club-night.jpg`).
8. **Scene 14 & Scene 15:** Xóa bỏ hoàn toàn việc hiển thị tọa độ kinh độ/vĩ độ GPS của sân; thay bằng chỉ dẫn khu vực/tuyến phố thực tế thân thiện.
9. **Scene 16 (Thẻ khắc linh vật + Mở rộng đánh giá có Avatar):**
   - Mỗi hạng thẻ khắc nét kim loại một linh vật uy lực: **Bronze (`Chim Ưng`) · Silver (`Báo Đen`) · Gold (`Mãnh Hổ`) · Platinum (`Rồng Thiêng`)**.
   - Đẩy cụm thẻ lên cao ở nửa trên để dành không gian rộng rãi bên dưới cho **06 đánh giá khách hàng kèm ảnh Avatar chân dung riêng** (`avatar-01..06.jpg`).
10. **Scene 17:** Xóa bỏ ảnh ghép bị vỡ nét, **gen lại mới hoàn toàn bằng Nano Banana** bộ ảnh kết màn trang bị bên phải & bàn tay nắm cán vợt bên trái sắc nét chuẩn thương mại.

---

## 3. Danh Mục Tài Liệu Đặc Tả Chi Tiết v5.5 (`specs/00` → `specs/07`)

| Tài liệu | Nội dung cốt lõi v5.5 |
|---|---|
| [00-constitution.md](file:///d:/test/specs/00-constitution.md) | 11 Nguyên tắc bất biến (Luật cấm Photoshop/gen đè) & Bảng so sánh đánh giá chi tiết các phương án `S06–S08` và `S12` |
| [01-brand-and-experience-rules.md](file:///d:/test/specs/01-brand-and-experience-rules.md) | Hệ 4 linh vật hạng thẻ, cấu trúc 6 đánh giá có avatar, bỏ tọa độ GPS & 32 quy tắc `BR-01`..`BR-32` |
| [02-design-system-and-assets.md](file:///d:/test/specs/02-design-system-and-assets.md) | Registry 09 ảnh nguyên bản giữ lại + Brief chi tiết 18 ảnh mới gen Single-Pass Native Nano Banana & bảng nét khắc 4 linh vật |
| [03-scene-choreography-contracts.md](file:///d:/test/specs/03-scene-choreography-contracts.md) | Kịch bản đạo diễn chi tiết từng cảnh từ `#scene-01` đến `#scene-17` theo chuẩn v5.5 |
| [04-canvas-and-js-architecture.md](file:///d:/test/specs/04-canvas-and-js-architecture.md) | Kiến trúc `solar-arc` cho 3 ảnh mặt trời `S12`, khôi phục Portal `v4.0` & khóa giới hạn zoom `scale <= 1.18` |
| [05-implementation-plan.md](file:///d:/test/specs/05-implementation-plan.md) | Kế hoạch 4 Pha kèm cầu dao `CB-4` nghiêm cấm cắt ghép PIL khi thiếu quota |
| [06-verification-harness.md](file:///d:/test/specs/06-verification-harness.md) | Cổng kiểm định tự động `G1–G4` kiểm tra 0 tọa độ GPS, `scale <= 1.18`, đủ 4 linh vật (`Rồng` Platinum) & 6 avatar đánh giá |
| [07-video-sprite-production-guide.md](file:///d:/test/specs/07-video-sprite-production-guide.md) | Hướng dẫn tùy chọn video Veo cho `S17` & `S11` (xác nhận `S12` chạy bằng 3 ảnh tĩnh) |
