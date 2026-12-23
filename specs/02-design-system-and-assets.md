# ShuttleSlot Flagship — Spec 02: Design System & 13-Photo Cinema Asset Registry (v4.0)

> **Version:** 4.0.0 *(100% Photographic Continuity — 13 Bespoke HD Photos + Short Video Sprites)*  
> **Depends on:** `specs/00-constitution.md`, `specs/01-brand-and-experience-rules.md`  
> **Video Guide Companion:** `specs/07-video-sprite-production-guide.md`

---

## 1. Design Tokens, Hệ màu 3 Hồi & Typography
Giữ nguyên 100% hệ biến CSS đã kiểm chứng trong `assets/css/tokens.css` và `base.css`:
- **3 Hồi ánh sáng:** *Obsidian Night (`#05080F`)* → *Architectural Daylight (`#F4F7F5`)* → *Executive Midnight (`#060E14` → `#05080F`)*.
- **Type Scale:** Giant Telemetry `clamp(4.2rem, 10.6vw, 9.8rem)` (`JetBrains Mono`) · Hero `clamp(2.2rem, 5.2vw, 5.0rem)` · Scene Headline `clamp(1.85rem, 3.6vw, 3.4rem)` (`Be Vietnam Pro`).
- **Sharpness Law (`BR-23`):** Tuyệt đối không dùng `filter: blur(...)` trên ảnh/video ở `0%`; mọi video 720p (`1280×720`) chỉ đặt trong khung `<= 620px` (studio 16:9) hoặc `<= 1280px` (full-bleed) để giữ độ sắc nét tối đa.

---

## 2. Registry Đầy Đủ 13 Ảnh Điện Ảnh HD (`assets/images/`)

Toàn bộ 13 ảnh tuân thủ **01 ngôn ngữ nhiếp ảnh thể thao cao cấp đồng nhất** (Nike / Yonex Global / ArchDaily aesthetic — thảm xanh Emerald, ánh sáng kiến trúc tinh tế, tuyệt đối 0 chữ, 0 logo, 0 watermark):

### 2.1 08 Ảnh Đã Có & Đã Duyệt (`✓`)
| # | Filename | Scene | Trạng thái | Ghi chú |
|---:|---|---|---|---|
| 1 | `hero-silhouette.jpg` | `S02` | **ĐÃ CÓ ✓** | Vận động viên ngược sáng sau lưới `1.524M` — chuẩn mực Scene 02 |
| 2 | `shuttle-macro.jpg` | `S03` | **ĐÃ CÓ ✓** | Quả cầu lông ngỗng macro nền `#000000` (fallback của `scene-03-spin.mp4`) |
| 3 | `arena-panorama.jpg` | `S05, S11 (Sáng)` | **ĐÃ CÓ ✓** | Toàn cảnh nhà thi đấu ánh sáng kiến trúc đối xứng |
| 4 | `court-standard.jpg` | `S08, S13 (Cầu Giấy)` | **ĐÃ CÓ ✓** | Sân Standard Arena tối giản Bắc Âu–Nhật |
| 5 | `court-vip.jpg` | `S08, S11 (Chiều), S12, S14 (PMH)` | **ĐÃ CÓ ✓** | Sân VIP vách gỗ tiêu âm + khu Lounge ấm sang trọng |
| 6 | `court-competition.jpg` | `S08, S11 (Đêm), S13 (Bách Khoa), S15` | **ĐÃ CÓ ✓** | Sân Competition Pro trần cao ánh sáng giải đấu |
| 7 | `gear-racket-studio.jpg` | `S09` | **ĐÃ CÓ ✓** | Studio vợt carbon & giày đế gum (fallback của `scene-09-racket.mp4`) |
| 8 | `lounge-shuttle-studio.jpg` | `S10` | **ĐÃ CÓ ✓** | Studio ống cầu lông vũ, chai điện giải & khăn thể thao |

### 2.2 05 Ảnh Điện Ảnh Mới Cần Tạo Ở Phase 1 (Thay Thế 100% Figure Code!)
| # | Filename | Thay thế figure code ở Scene | Tỷ lệ | Art Direction & Lighting Brief |
|---:|---|---|---|---|
| **9** | **`opening-arena-dark.jpg`** | **Scene 01 (Màn Mở Đầu!)** | `16:9` | Ảnh điện ảnh góc thấp đầy uy lực trong nhà thi đấu cầu lông chìm trong bóng đêm obsidian `#05080F`: dàn đèn cao áp trên trần vừa bật sáng, rọi hai luồng sáng trắng-ngọc Emerald xuyên qua làn sương mỏng xuống **mặt thảm cầu lông xanh Emerald đậm** bóng nhẹ, đường biên trắng sắc nét và **tấm lưới trắng căng giữa sân** hướng về phía trước. Vùng trời tối rộng thoáng ở nửa trên để đặt chữ mở màn. **Cùng tông màu, ánh sáng & độ hạt điện ảnh 100% với `hero-silhouette.jpg` (S02)!** *(Cũng dùng làm ảnh gốc cho video `scene-01-lights-on.mp4`!)* |
| **10** | **`scale-arena-hall.jpg`** | **Scene 04 (Quy mô)** | `16:9` | Ảnh kiến trúc góc rộng chạng vạng/đêm tối trầm sang trọng: nhìn dọc hành lang dài của tổ hợp sân cầu lông hiện đại với dãy nhiều sân thảm xanh nối tiếp nhau vào chiều sâu, ánh đèn hành lang dịu hắt sáng các dải lưới trắng thẳng tắp trên nền tối `#071117`, giàu chiều sâu để 4 con số quy mô cỡ đại nổi bật phía trước. |
| **11** | **`mat-footwork-macro.jpg`** | **Scene 06 (Mặt thảm)** | `16:9` | Ảnh nhiếp ảnh thương mại thể thao cận cảnh tốc độ cao (low-angle macro): **đôi giày cầu lông trắng đế cao su gum tự nhiên** đang dậm chắc góc nghiêng mạnh lên **mặt thảm PVC cầu lông xanh Emerald có vân nhám tinh thể cực rõ nét** ngay sát đường vạch sơn trắng, ánh sáng kiến trúc sáng sạch `#F4F7F5`, hậu cảnh mờ mịn (shallow depth of field) để gắn 3 chấm chú thích trực tiếp lên bề mặt thảm thật. |
| **12** | **`lighting-ceiling-real.jpg`** | **Scene 07 (Đèn 45° & Gió)** | `16:9` | Ảnh kiến trúc góc ngước từ mặt sân nhìn thẳng lên trần cao nhà thi đấu cầu lông chuẩn quốc tế: thấy rõ thiết kế **hai dãy đèn LED dài gắn dọc hai bên hành lang tường** (tuyệt đối khoảng không trần giữa sân sạch trơn không có bóng đèn gây chói mắt!), kết hợp cửa gió điều hòa khe dài tinh tế chạy dọc mép tường cao; tông sáng tinh khiết `#F4F7F5` đồng bộ hoàn toàn với `court-standard.jpg`. |
| **13** | **`finale-lit-court.jpg`** | **Scene 16 (Kết màn)** | `16:9` | Ảnh điện ảnh kết màn biểu tượng (Nike/Yonex closing shot): góc máy thấp sát mặt thảm nhìn dọc qua sân cầu lông xanh Emerald sáng đèn rực rỡ giữa nhà thi đấu tối sâu `#05080F`, **duy nhất một quả cầu lông vũ màu trắng tinh nằm tĩnh lặng trên vạch giao cầu trắng** dưới quầng đèn ấm, tấm lưới căng phía xa mờ mịn — đúng trọn thông điệp *"Sân đã sáng đèn. Đến lượt bạn."* |

---

## 3. Quy chuẩn Xử lý Hình ảnh Trên Từng Cảnh
- **Scrim thông minh:** Ảnh sáng (`S05, S06, S07, S08`) dùng scrim nhẹ chỉ ở khu vực có chữ; ảnh tối (`S01, S02, S04, S12, S13, S14, S15, S16`) hòa biên trên/dưới vào đúng màu nền `#05080F` / `#060E14` để chuyển cảnh giữa 16 Scene **mượt như cắt cảnh phim điện ảnh (zero hard white/black box seam)**!
