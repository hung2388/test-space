# ShuttleSlot Flagship — Spec 03: 16-Scene Cinema Choreography Contracts (v4.0)

> **Version:** 4.0.0 *(100% Photographic Cinema Universe · Zero Coded Figures · Seamless Opening `S01 → S02 → S03`)*  
> **Depends on:** `specs/00-constitution.md` → `specs/02-design-system-and-assets.md`  
> **Pacing Law:** Scene 01 = `180vh` · Toàn bộ 16 Scene trong **`170vh – 195vh` (`180vh ± 10%`)** · Tổng Desktop = **`2,915vh`**

---

## 1. Kiến trúc Đồng bộ Toàn bộ 16 Scene (Không Còn Một Figure Code Nào!)

| Scene | ID | `data-vh` | Motion | Hình ảnh / Video Thật chủ đạo | VFX Canvas thuần túy |
|---:|---|---:|---|---|---|
| **01** | `#scene-01` | `180` | `trigger-x` + `scrub` | **`opening-arena-dark.jpg`** *(+ tùy chọn `scene-01-lights-on.mp4`)* | `volumetric-lights` (bật đèn trần) |
| **02** | `#scene-02` | `185` | `scrub` | **`hero-silhouette.jpg` ✓** *(đã duyệt)* | `elastic-net` (lưới 40 nút khớp lưới thật) |
| **03** | `#scene-03` | `175` | **`trigger-x` (X=28%)** | **`scene-03-spin.mp4` ✓** *(đã duyệt)* | `smash-impact` (28 nét tốc độ + va chạm) |
| **04** | `#scene-04` | `190` | `scrub` | **`scale-arena-hall.jpg`** *(dãy sân sâu tối)* | `volumetric-lights` (mờ nhẹ) |
| **05** | `#scene-05` | `195` | `scrub` (Portal) | **`arena-panorama.jpg` ✓** *(Dark → Light)* | `none` (ảnh kiến trúc tinh khiết) |
| **06** | `#scene-06` | `180` | `scrub` | **`mat-footwork-macro.jpg`** *(+ tùy chọn `scene-06-mat-step.mp4`)* | `none` (3 pin trực tiếp lên ảnh thảm thật) |
| **07** | `#scene-07` | `175` | `scrub` + Toggle | **`lighting-ceiling-real.jpg`** *(trần & đèn 45° thật)* | `volumetric-lights` (lớp sáng 45° / chói thực) |
| **08** | `#scene-08` | `190` | `scrub` (Horiz) | **3 Ảnh HD (`standard`/`vip`/`competition`) ✓** + 9 Hotspots | `none` |
| **09** | `#scene-09` | `180` | `trigger-x` + `scrub` | **`scene-09-racket.mp4` ✓** *(+ fallback `gear-racket-studio.jpg` ✓)* | `none` (vệt lóe căng lưới) |
| **10** | `#scene-10` | `170` | `scrub` | **`lounge-shuttle-studio.jpg` ✓** *(+ tùy chọn `scene-10-lounge.mp4`)* | `none` |
| **11** | `#scene-11` | `185` | `scrub` (Day→Night) | **3 Ảnh sân thật hòa chuyển Sáng→Chiều→Đêm** (`arena-panorama` → `court-vip` → `court-competition`) | `volumetric-lights` (ánh đèn đêm) |
| **12** | `#scene-12` | `180` | `scrub` | **`court-vip.jpg` ✓** *(scrim tối sâu, không gian CLB thật)* | `none` |
| **13** | `#scene-13` | `190` | `scrub` + Switch | **Ảnh thật từng tổ hợp Hà Nội** (`court-competition.jpg` Bách Khoa ↔ `court-standard.jpg` Cầu Giấy) | `none` (GPS pulse tinh tế) |
| **14** | `#scene-14` | `175` | `scrub` | **Ảnh thật Nam Sài Gòn (`court-vip.jpg`)** + Huy hiệu tọa độ TP.HCM & Mở rộng | `none` |
| **15** | `#scene-15` | `185` | `scrub` + 3D Tilt | Nền **`court-competition.jpg` tối sâu** + 4 Thẻ Kim loại 3D | `prestige-bokeh` (hạt bụi Emerald/Gold) |
| **16** | `#scene-16` | `180` | **`trigger-x`** + `scrub` | **`finale-lit-court.jpg`** *(sân sáng đèn + quả cầu chờ giao)* | `volumetric-lights` (bừng sáng kết màn) |

---

## 2. Đạo diễn Chi tiết Các Cảnh Được Nâng Cấp Lớn Trong v4.0

### SCENE 01 — `#scene-01` · MÀN XUẤT HIỆN MỞ ĐẦU *(The Awakening · `180vh` · ĐẶC BIỆT NÂNG CẤP!)*
- **Triết lý mới (xóa bỏ 100% khung sân vẽ nét wireframe!):**
  - Khoảnh khắc vừa vào web phải mang đúng **chất điện ảnh, chiều sâu và độ sắc nét 100% của Scene 02 (`hero-silhouette.jpg`)**:
  - **Nền ảnh thật `opening-arena-dark.jpg`:** Góc thấp trong nhà thi đấu tối `#05080F` nhìn thẳng dọc theo mặt thảm PVC xanh và tấm lưới trắng — ban đầu nhà thi đấu chìm trong bóng tối sâu (`brightness` thấp nhẹ từ scrim tối, **tuyệt đối 0 `blur()`**!).
  - **Hiệu ứng Khai Màn Thời Gian Thực (`0.0s → 1.5s`, tự chạy ngay khi vào trang):**
    1. **`0.0s → 0.55s` — Bật Cầu Dao Đèn Sân Đấu (Stadium Lights Ignition):** Lớp tối phủ trên `opening-arena-dark.jpg` rút nhanh theo nhịp bật đèn trần (`opacity: 0.88 → 0.22`), đồng thời 2 chùm đèn volumetric màu trắng–Emerald trên Canvas rọi xuyên qua làn sương xuống mặt thảm xanh thật! *(Nếu bạn đã gen `scene-01-lights-on.mp4` theo Spec 07, video thật bật dàn đèn trần chạy mượt luôn!)*
    2. **`0.45s → 1.25s` — Khóa Tiêu đề Điện ảnh:**
       - Eyebrow: `SHUTTLESLOT · CHAMPIONSHIP BADMINTON`
       - Hero Display (tối giản sắc bén): **`CẦU LÔNG LÀ`** / **`MỘT NGHI THỨC.`**
       - Telemetry mảnh: `13.40M × 6.10M · HÀ NỘI & TP. HỒ CHÍ MINH`
    3. **`1.10s → 1.50s`:** Hiện dấu cuộn dọc mảnh `CUỘN XUỐNG`.
  - **Khi Cuộn Xuống (`0.00 → 1.00`):**
    - Camera **dolly-in chậm mượt (`scale: 1.00 → 1.12`)** tiến thẳng vào sâu mặt sân tối về phía tấm lưới giữa; tiêu đề tách parallax nhẹ rồi tan mượt, **hòa thẳng màu đen obsidian `#05080F` sang bóng dáng vận động viên đứng sau tấm lưới ở Scene 02** — tạo cảm giác 1 cú cắt máy phim điện ảnh duy nhất!

### SCENE 02 & SCENE 03 — GIỮ NGUYÊN 100% CHUẨN VÀNG ĐÃ DUYỆT ✓
- **Scene 02 (`185vh`):** Ảnh HD `hero-silhouette.jpg` sắc nét tuyệt đối + nhịp thở 4.2s + lưới đàn hồi 40 nút + 2 dòng chữ `Hai giây tĩnh lặng. Trước khi đường cầu bùng nổ.`
- **Scene 03 (`175vh`):** Video sprite nền đen `scene-03-spin.mp4` ✓ phóng **từ ngoài mép trên-trái (`-78vw, -68vh`)** khi chạm tọa độ `X = 28%` + `426 KM/H` cỡ đại + 28 nét tốc độ 34° + 5 dải slipstream + 2 vòng cung nén khí + nổ chớp sáng/3 vòng sóng/48 tia bụi trên mặt sân 3D + nảy vật lý!

### SCENE 04 — `#scene-04` · QUY MÔ THƯƠNG HIỆU *(`190vh`)*
- **Thay đổi v4.0:** Đặt **ảnh kiến trúc tối `scale-arena-hall.jpg`** phủ toàn khung (scrim tối êm 60%) phía sau 4 con số quy mô cỡ đại (`03` · `20` · `18H` · `4.9★`) — xóa sạch khung wireframe code!

### SCENE 06 — `#scene-06` · KHOA HỌC MẶT THẢM *(`180vh`)*
- **Thay đổi v4.0 (Xóa bỏ 3 hình chữ nhật CSS `.mat-layer`!):**
  - Cột trái (`54%`) là khung **ảnh macro thể thao thật `mat-footwork-macro.jpg`** *(tự nâng cấp sang `scene-06-mat-step.mp4` nếu bạn gen)* bo góc `24px`, với **3 điểm chấm phát sáng tinh tế (Optical Callout Pins)** đặt trực tiếp lên đúng vị trí trên bức ảnh thật:
    - Pin `01` (mặt trên thảm vân nhám): *Vân tinh thể chống trượt*
    - Pin `02` (mép vạch trắng sát đế giày): *Lõi sợi phẳng tuyệt đối*
    - Pin `03` (dưới gót giày đang nén thảm): *Đệm hấp thụ xung lực*
  - Cột phải (`42%`): Tiêu đề `Êm từng bước bật nhảy.` + 3 thẻ thông số đồng bộ sáng theo nhịp cuộn & click/hover vào từng pin trên ảnh thật!

### SCENE 07 — `#scene-07` · QUANG HỌC & KHÍ ĐỘNG HỌC *(`175vh`)*
- **Thay đổi v4.0 (Xóa bỏ hộp sơ đồ vẽ bằng Canvas!):**
  - Khung ảnh lớn toàn cảnh **ảnh kiến trúc trần thật `lighting-ceiling-real.jpg`** (bo góc `24px`, sắc nét tuyệt đối!).
  - **Phase A (`0.00 → 0.48` — Đèn hành lang 45°):** Khi chọn `Chuẩn ShuttleSlot`, ánh sáng dịu đều phủ trên ảnh thật. Khi bấm nút gạt **`Sân thường`**, một **quầng lóa trắng chói thực tế (`radial-gradient` lens flare)** lập tức bật ngay chính giữa trần ảnh để người xem **cảm nhận bằng mắt thật** sự khó chịu của đèn chói đỉnh đầu!
  - **Phase B (`0.48 → 1.00` — `0.0 M/S` Vùng bay):** Lớp vệt khí cực mịn ôm dọc 2 rìa tường trên ảnh thật + huy hiệu trong suốt `0.0 M/S DRAFT ZONE` ở khoảng không trung tâm sạch sẽ.

### SCENE 08, 09, 10 — GIỮ NGUYÊN CHẤT NHIẾP ẢNH & VIDEO STUDIO ĐỈNH CAO ✓
- **Scene 08 (`190vh`):** 3 ảnh thật `court-standard.jpg`, `court-vip.jpg`, `court-competition.jpg` trượt ngang + 9 Hotspots gọn.
- **Scene 09 (`180vh`):** Video thật `scene-09-racket.mp4` ✓ (`16:9`, `min(620px, 100%)` nét căng Retina!) + vệt lóe Trigger-X.
- **Scene 10 (`170vh`):** Ảnh studio `lounge-shuttle-studio.jpg` ✓ *(tự nâng lên `scene-10-lounge.mp4` khi có token)* + 3 tag tương tác.

### SCENE 11 — `#scene-11` · NHỊP ĐẬP 05:00 — 23:00 *(`185vh`)*
- **Thay đổi v4.0 (Thay nền màu trơn bằng hòa cảnh 3 ảnh sân thật theo giờ!):**
  - 3 lớp ảnh sân thật phủ full-bleed xếp chồng phía sau đồng hồ cỡ đại **`05:00 → 23:00`**:
    - `05:00 – 11:30`: **`arena-panorama.jpg`** (sân sáng trong trẻo ban mai)
    - `12:00 – 16:30`: **`court-vip.jpg`** (ánh sáng ấm chiều dịu)
    - `17:00 – 23:00`: **`court-competition.jpg`** (sân đêm rực sáng ánh đèn giải đấu!)
  - Khi cuộn xuống, 3 bức ảnh hòa tan mượt (`opacity crossfade`) theo đúng nhịp đồng hồ `05:00 → 23:00`!

### SCENE 12 — `#scene-12` · CHUẨN MỰC HIẾU KHÁCH *(`180vh`)*
- **Thay đổi v4.0:** Đặt trên nền ảnh **`court-vip.jpg`** phủ scrim tối sâu (`rgba(8, 16, 26, 0.80)`) để 4 thẻ cam kết kính mờ nổi trên không gian câu lạc bộ thật.

### SCENE 13 & SCENE 14 — HỆ THỐNG TỔ HỢP HÀ NỘI & TP.HCM *(`190vh` + `175vh`)*
- **Thay đổi v4.0 (Xóa bỏ đường gấp khúc 10 điểm giả bản đồ Việt Nam!):**
  - **Cột trái (`52%`):** Khung ảnh kiến trúc thật cỡ lớn bo góc `24px` kèm **huy hiệu tọa độ GPS phát xung nhịp tinh tế** ở góc ảnh:
    - Scene 13 (Bách Khoa ↔ Cầu Giấy): Tự chuyển mượt giữa **`court-competition.jpg`** (Bách Khoa — có sân Competition) và **`court-standard.jpg`** (Cầu Giấy) theo cuộn hoặc khi bấm tab chuyển!
    - Scene 14 (Phú Mỹ Hưng): Hiển thị ảnh **`court-vip.jpg`** cùng huy hiệu tọa độ `10.7295° N · 106.7218° E` và nhãn mở rộng `ĐÀ NẴNG · HẢI PHÒNG`.
  - **Cột phải (`44%`):** Thẻ Hồ sơ Tổ hợp sắc gọn + nút `Xem lịch sân cơ sở này ↗`.

### SCENE 15 — `#scene-15` · HỘI VIÊN INNER CIRCLE *(`185vh`)*
- **Thay đổi v4.0:** Đặt trên nền ảnh **`court-competition.jpg`** tối sâu (`rgba(5, 10, 16, 0.84)`) + hạt bụi sáng Emerald/Gold tinh tế phía sau 4 tấm thẻ kim loại 3D xòe quạt.

### SCENE 16 — `#scene-16` · KẾT MÀN: SÂN ĐÃ SÁNG ĐÈN *(`180vh` · `trigger-x`)*
- **Thay đổi v4.0 (Xóa bỏ khung sân wireframe vẽ nét!):**
  - Full-bleed **ảnh kết màn điện ảnh `finale-lit-court.jpg`** (mặt sân xanh rực sáng giữa nhà thi đấu tối với quả cầu trắng nằm trên vạch giao cầu) + hiệu ứng Trigger-X bật sáng vầng đèn trần khi tiến vào hồi kết!
  - Headline: **`SÂN ĐÃ SÁNG ĐÈN.`** / **`ĐẾN LƯỢT BẠN.`** + 2 nút Magnetic CTA + Corporate Footer 4 cột gọn.
