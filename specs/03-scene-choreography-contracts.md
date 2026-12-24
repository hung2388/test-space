# ShuttleSlot Flagship — Spec 03: 17-Scene Cinema Choreography Contracts (v5.5)

> **Version:** 5.5.0 *(Restored v4.0 S01 & S04→S05 · Option 1 Dedicated Crisp S06–S08 Shots · 3-Photo Sun Arc S12 · Editorial Split S13 · Zero-Coords Maps S14–S15 · Animal-Engraved Cards & 6 Avatar Reviews S16 · Native S17)*  
> **Depends on:** `specs/00-constitution.md` → `specs/02-design-system-and-assets.md`  
> **Pacing Law:** Standard Scenes = `175vh – 195vh` (`S01 = 180vh`) · Sun-Arc Clock `S12 = 260vh` + Weighted Lenis (`wheelMultiplier: 0.65`) · Tổng Desktop = **`3,195vh`**

---

## 1. Bảng Tổng Quan Kiến Trúc 17 Scene Bản v5.5 (`#scene-01` → `#scene-17`)

| Scene | ID | `data-vh` | Motion | Hình ảnh Nguyên Bản Chủ Đạo (`Zero Photoshop!`) | Điểm Nhấn Đạo Diễn v5.5 |
|---:|---|---:|---|---|---|
| **01** | `#scene-01` | `180` | **Chuẩn `v4.0`** | **`court-competition.jpg` ✓** | **Quay về `v4.0`**: Sáng dần dàn đèn + dolly-in `1.00 → 1.12` nối mượt sang `S02` |
| **02** | `#scene-02` | `185` | `scrub` | **`hero-silhouette.jpg` ✓** *(đứng yên)* | `none` (0 dây lưới · nối êm từ nền obsidian `#05080F` của `S01` bản 4.0) |
| **03** | `#scene-03` | `180` | `trigger-x` (`28%`) | **`scene-03-spin.mp4` ✓** (`shuttle-macro.jpg`) | **`426 KM/H` ở Center-Bottom** · Câu đầy đủ `0.15 giây phản xạ` ở góc trên |
| **04** | `#scene-04` | `190` | `scrub` | **`s04-arena-banners.jpg`** *(Gen mới 100%)* | Ảnh nhà thi đấu có bạt trần gen nguyên tấm từ đầu + 4 chỉ số quy mô |
| **05** | `#scene-05` | `195` | **Portal `v4.0`** | **`arena-panorama.jpg` ✓ / `s04-arena-banners.jpg`** | **Lấy lại animation chuyển `4 → 5` của bản `v4.0`** (`#s05-portal-frame` mở cửa sáng) |
| **06** | `#scene-06` | `180` | `scrub` *(PA1 Zoom)* | **`s06-mat-closeup.jpg`** *(Ảnh riêng siêu nét)* | **Phương án 1:** Ảnh cận cảnh mặt thảm riêng + hiệu ứng `Optical Zoom-In` sắc lẹm |
| **07** | `#scene-07` | `180` | `scrub` *(PA1 Tilt)* | **`s07-lighting-closeup.jpg`** *(Ảnh riêng siêu nét)* | **Phương án 1:** Ảnh ngước hệ đèn 45° riêng + animation ngẩng máy + Toggle so sánh lóa |
| **08** | `#scene-08` | `180` | `scrub` *(PA1 Pan)* | **`s08-ac-closeup.jpg`** *(Ảnh riêng siêu nét)* | **Phương án 1:** Ảnh cận điều hòa âm vách riêng + animation lia ngang + luồng mát biên |
| **09** | `#scene-09` | `190` | `scrub` (Horiz) | **Standard (`s04-arena-banners`) · VIP · Competition** | Gallery trượt ngang 3 phân khúc sân + 9 Hotspots |
| **10** | `#scene-10` | `185` | `scrub` | **04 ảnh đồ thuê Native Nano Banana** | Text ở Center · Trái/Phải nổi vợt, giày Li-Ning, hộp cầu G100 rơi cầu, khăn Li-Ning |
| **11** | `#scene-11` | `175` | `scrub` + Focus | **`courtside-drink-bar.jpg`** *(Gen mới 100%)* | **Ảnh thật mới:** Quầy pha chế kiểu quán trà sữa có nhân viên + máy bán tự động |
| **12** | `#scene-12` | **`260`** | `scrub` *(3-Photo)* | **03 ảnh Mặt trời: `dawn` → `noon` → `sunset-night`** | **Ý tưởng 1:** Mặt trời mọc `05:00` → Đứng bóng trưa `12:00` → Lặn & sáng đèn đêm `23:00` |
| **13** | `#scene-13` | `180` | `scrub` | **`s13-club-night.jpg`** *(Gen mới 100%)* | **Layout mới hoàn toàn:** Editorial Split Poster + Bảng chỉ số Hairline Ledger (bỏ 4 hộp cũ) |
| **14** | `#scene-14` | `190` | `scrub` + Map Pins | **`map-hanoi-dark.jpg` ✓** + Ảnh Bách Khoa/Cầu Giấy | Bản đồ + 02 Point sân + Ảnh sân + Thông tin sân (**0 tọa độ GPS**) |
| **15** | `#scene-15` | `180` | `scrub` + Map Pin | **`map-hcm-dark.jpg` ✓** + Ảnh Phú Mỹ Hưng | Bản đồ + Point sân + Ảnh sân + Thông tin sân (**0 tọa độ GPS**) |
| **16** | `#scene-16` | `195` | `scrub` + 3D Tilt | **4 Thẻ Khắc Linh Vật (`Rồng` Platinum) + 6 Avatar** | **Đẩy thẻ lên cao** · Khắc Chim Ưng / Báo / Hổ / **Rồng** · **06 đánh giá có Avatar bên dưới** |
| **17** | `#scene-17` | `185` | **Click-to-Grip** | **`finale-hand-poised.jpg` → `finale-hand-gripped.jpg`** | **Gen mới nguyên bản 100% (0 Photoshop!)** · Bấm Đặt sân → tay nắm vợt → vào đặt sân |

---

## 2. Chi Tiết Đạo Diễn Các Cảnh Nâng Cấp Trọng Tâm Trong Bản v5.5

### SCENE 01 — `#scene-01` · QUAY TRỞ LẠI PHIÊN BẢN 4.0 *(`180vh`)*
- **Khôi phục trọn vẹn cảm giác điện ảnh mượt mà của bản `v4.0`:**
  - Nền ảnh thật `assets/images/court-competition.jpg` trên tông tối obsidian `#05080F` (không dùng màn đen `#000000` đóng sập tắt đèn gây hụt mắt nữa).
  - **Khi vừa vào trang (`0.0s → 1.2s`):** Lớp phủ `#s01-bg-veil` mở sáng êm ái (`opacity: 0.88 → 0.24`, `power3.out`), 2 chùm đèn sân khấu volumetric chiếu xuyên làn bụi sáng xuống mặt thảm xanh, tiêu đề đi vào mượt ở `delay: 0.25s`.
  - **Khi cuộn xuống (`0.00 → 1.00`):** Camera **dolly-in êm (`scale: 1.00 → 1.12`)** tiến sâu vào mặt sân; hai dòng tiêu đề tách nhẹ sang hai bên rồi mờ dần, lớp phủ `#05080F` dịu về `0.92` **nối liền mạch không vết gãy sang bóng dáng tay vợt ở Scene 02**!
  - *(Giữ dòng tiêu đề thể thao tự nhiên `ÁNH ĐÈN BẬT SÁNG. / TRẬN ĐẤU BẮT ĐẦU.` để không lặp lại từ "nghi thức").*

---

### SCENE 04 & SCENE 05 — ẢNH MỚI NGUYÊN BẢN & KHÔI PHỤC ANIMATION `4 → 5` CỦA BẢN 4.0
- **Scene 04 (`#scene-04` · `190vh`):**
  - Sử dụng bức ảnh **`assets/images/s04-arena-banners.jpg`** được **gen mới nguyên tấm một lần từ đầu bằng Nano Banana** (có sẵn hệ bảng căng bạt thương hiệu treo tự nhiên trên giàn trần ngay trong phối cảnh 3D gốc — tuyệt đối không gen đè hay vẽ PIL lên ảnh cũ).
- **Scene 05 (`#scene-05` · `195vh` — Lấy lại 100% Animation chuyển từ `4` sang `5` của bản `4.0`):**
  - Xóa bỏ lớp `#arena-tour-stage` (`position: fixed`) của bản 5.0.
  - Đưa khung **`#s05-portal-frame` trở lại đúng bên trong `#scene-05 .scene__stage`** y hệt bản `v4.0`:
    - Khi cuộn từ `S04` xuống `S05`, khung cửa sổ bo tròn `clip-path: inset(22% 26% 22% 26% round 24px)` trồi lên tự nhiên, mở bung ra toàn màn hình `inset(0% 0% 0% 0% round 0px)` (`0.00 → 0.45`), đồng thời màu nền toàn trang chuyển mượt từ tối `#071117` sang sáng `#F4F7F5`!
    - Ở cuối `S05` (`0.78 → 1.00`), ảnh zoom dẫn hướng nhẹ (`scale: 1.00 → 1.14` — **nằm gọn trong ngưỡng nét an toàn `<= 1.18`**) hướng xuống mặt sân để tạo đà chuyển mượt vào bức ảnh cận cảnh mặt thảm của `S06`.

---

### SCENE 06, SCENE 07, SCENE 08 — CHỐT PHƯƠNG ÁN 1 *(ẢNH RIÊNG SIÊU NÉT + ANIMATION ZOOM NỐI CẢNH)*

> **Giải quyết dứt điểm 100% lỗi vỡ ảnh:** Thay vì phóng to `2.2x` trên một bức ảnh duy nhất, mỗi cảnh sở hữu **01 bức ảnh chuyên biệt độ phân giải gốc `1408×768`**, đi kèm **animation ống kính Zoom / Ngẩng / Lia** trong biên độ nét `1.14 → 1.00`:

1. **Scene 06 — `#scene-06` · Mặt Thảm Chuẩn Thi Đấu Quốc Tế (`180vh` · Ảnh riêng `s06-mat-closeup.jpg`):**
   - **Animation khi cuộn vào (`Zoom-Focus Entrance`):** Khung ảnh macro mặt thảm PVC xanh vân tinh thể mở rộng từ góc phóng nhẹ (`scale: 1.14 → 1.00`, `opacity: 0.4 → 1.0`) tạo đúng cảm giác **camera vừa đáp sát xuống bề mặt thảm sân mà vân thảm vẫn nét căng từng hạt tinh thể!**
   - **Bố cục:** Khung sân khấu ảnh lớn sắc nét kèm 3 điểm chú thích quang học (`01 Vân tinh thể chống trượt` · `02 Lõi sợi gia cường phẳng tuyệt đối` · `03 Đệm giảm chấn 4.8mm chuẩn BWF`).
2. **Scene 07 — `#scene-07` · Hệ Thống Đèn Hành Lang 45° (`180vh` · Ảnh riêng `s07-lighting-closeup.jpg`):**
   - **Animation khi cuộn vào (`Camera Tilt-Up Entrance`):** Khung ảnh trần & hai dải đèn LED hành lang 45° trượt mở theo phương ngước máy từ dưới lên (`y: 44px → 0px`, `scale: 1.10 → 1.00`) tạo cảm giác tự nhiên **máy quay ngẩng từ mặt sân lên trần nhà**, kèm nút gạt tương tác trực quan `Chuẩn Đèn Biên 45°` vs `Sân Thường Đèn Đỉnh Đầu`.
3. **Scene 08 — `#scene-08` · Hệ Thống Điều Hòa Tĩnh Gió `0.0 M/S` (`180vh` · Ảnh riêng `s08-ac-closeup.jpg`):**
   - **Animation khi cuộn vào (`Camera Sideways-Pan Entrance`):** Khung ảnh cận cảnh hệ khe gió điều hòa tuyến tính âm trên vách gỗ biên lướt ngang mượt vào khung (`x: 48px → 0px`, `scale: 1.08 → 1.00`) đúng cảm giác **máy quay quay ngang từ dàn đèn sang soi điều hòa**, kèm lớp hiệu ứng dải khí mát lan êm dọc biên tường.

---

### SCENE 10 & SCENE 11 — ĐỒ THUÊ HÀNG HIỆU & QUẦY PHA CHẾ TRÀ SỮA NGUYÊN BẢN
- **Scene 10 (`#scene-10` · `185vh`):** Giữ bố cục được duyệt (chữ ở **Center**, 4 sản phẩm nổi hai bên **Trái/Phải**), giữ nguyên 2 ảnh Nano Banana cực nét đã có (`gear-shoes-lining.jpg` ✓, `gear-shuttles-g100.jpg` ✓) và **thay thế 2 file vợt & khăn cũ bằng 2 ảnh gen mới nguyên bản 100% từ Nano Banana** (`gear-rackets-branded.jpg`, `gear-towel-lining.jpg`) để cả 4 khung sản phẩm sắc nét đồng đẳng 10/10.
- **Scene 11 (`#scene-11` · `175vh`):** Trang bị ảnh thật gen mới nguyên bản **`assets/images/courtside-drink-bar.jpg`** — thấy rõ quầy pha chế sáng đẹp kiểu quán trà sữa hiện đại, nhân viên đứng pha chế đồ uống tươi và chiếc máy bán nước/ống cầu tự động đặt ngay trong hệ quầy.

---

### SCENE 12 — `#scene-12` · HÀNH TRÌNH MẶT TRỜI MỌC → TRƯA → LẶN (`05:00 — 23:00` · `260vh`)
- **Áp dụng Ý tưởng 1 (03 Ảnh Kiến Trúc Nguyên Bản Cho 01 Animation Thời Gian Trôi):**
  - Ba lớp ảnh full-bleed xếp chồng phía sau bộ đồng hồ lớn `05:00 → 23:00`:
    1. **`05:00 – 10:30` (`s12-sun-01-dawn.jpg`):** Mặt trời bình minh đỏ cam mọc từ đường chân trời thấp bên trái qua vách kính nhà thi đấu, nắng sớm xiên dài ấm áp.
    2. **`11:00 – 16:30` (`s12-sun-02-noon.jpg`):** Mặt trời lên cao rực sáng giữa đỉnh giếng trời buổi trưa, ánh nắng ban ngày chiếu thẳng trong vắt.
    3. **`17:00 – 23:00` (`s12-sun-03-sunset-night.jpg`):** Mặt trời chiều lặn dần sang chân trời bên phải và nhường chỗ cho dàn đèn pha sân đấu rực sáng xuyên đêm đến `23:00`.
  - **Animation Vòng Cung Mặt Trời (`Solar Arc Choreography`):** Khi người dùng lăn chuột đầm tay (`wheelMultiplier: 0.65`), 3 bức ảnh hòa tan mượt mà đồng thời **quầng sáng mặt trời (`solar-orb-glow`) trên Canvas/CSS vẽ một đường vòng cung tự nhiên từ góc Trái-Thấp (Mọc) → Giữa-Đỉnh (Trưa) → Phải-Thấp (Lặn)** khớp chính xác 1:1 với từng khung giờ trên đồng hồ `05:00 → 23:00`!

---

### SCENE 13 — `#scene-13` · CÁCH TRÌNH BÀY MỚI: EDITORIAL SPLIT POSTER & HAIRLINE LEDGER *(`180vh`)*
- **Xóa bỏ hoàn toàn bố cục 4 hộp thẻ chữ nhật dàn hàng ngang cũ.**
- **Trình bày mới mang đậm chất Phim & Tạp chí Thể thao (`Nike Club Night Editorial`):**
  - **Nền toàn màn hình:** Ảnh điện ảnh tối giàu sức sống **`s13-club-night.jpg`** (không khí trận đánh đôi buổi tối rực lửa và đồng đội cổ vũ bên sân trung tâm) phủ lớp scrim chuyển sắc sâu bên trái và bên phải.
  - **Cột Trái (`52%` — Tuyên ngôn Cảm xúc Cỡ lớn):**
    - Eyebrow: `13 / VĂN HÓA CÂU LẠC BỘ`
    - Display Headline: **`Đánh một mình là tập luyện.`** / **`Đánh cùng hội là đam mê.`**
    - Dòng dẫn ngắn: `Từ những buổi giao lưu ghép kèo mỗi tối đến giải đấu thường niên của doanh nghiệp — mọi trận cầu lớn đều có sân khấu xứng tầm.`
  - **Cột Phải (`40%` — Bảng Chỉ Số Tối Giản `Architectural Hairline Ledger`, 0 khung hộp rườm rà):**
    - 3 dòng thông số lớn ngăn cách nhau bằng đường kẻ ngang mảnh `1px` ánh ngọc lục bảo, trượt mở tuần tự theo nhịp cuộn:
      1. **`-5%`** — **Giữ sân cố định trọn mùa** *(Khóa riêng sân đẹp giờ vàng hàng tuần cho CLB)*.
      2. **`20 SÂN`** — **Đăng cai giải đấu trọn gói** *(Sân trung tâm, bảng điểm & khu cổ vũ sẵn sàng)*.
      3. **`VIP UP`** — **Cam kết không gián đoạn** *(Miễn phí nâng hạng sân VIP nếu sân đặt cần bảo trì)*.

---

### SCENE 14 & SCENE 15 — BẢN ĐỒ TỔ HỢP HÀ NỘI & TP.HCM *(KHÔNG HIỂN THỊ TỌA ĐỘ GPS)*
- Giữ bố cục 4 thành phần trực quan (**Bản đồ OpenStreetMap Dark thật + Point địa điểm sân trên bản đồ + Ảnh thực tế sân + Thông tin sân**).
- **Thay đổi bắt buộc v5.5:** **Xóa bỏ 100% các chuỗi tọa độ kinh độ/vĩ độ** (`21.0055° N · 105.8431° E`, `21.0362° N...`, `10.7295° N...`) ở cả pill góc bản đồ lẫn tiêu đề hồ sơ sân; thay bằng chỉ dẫn khu vực thân thiện với người chơi:
  - Bách Khoa: `Khu vực Lê Thanh Nghị — Đại Cồ Việt · Quận Hai Bà Trưng`
  - Cầu Giấy: `Khu vực Trần Thái Tông — Dịch Vọng Hậu · Quận Cầu Giấy`
  - Phú Mỹ Hưng: `Khu đô thị Phú Mỹ Hưng — Tân Phú · Quận 7`

---

### SCENE 16 — `#scene-16` · THẺ KHẮC LINH VẬT (`RỒNG` PLATINUM) ĐẨY LÊN CAO + 06 ĐÁNH GIÁ CÓ AVATAR *(`195vh`)*
- **1. Căn chỉnh bố cục dọc mới (`Top-Aligned Cards + Expanded Reviews Below`):**
  - Đẩy cụm tiêu đề gọn + hàng 4 thẻ hội viên **lên cao sát nửa trên khung hình** (`padding-top: calc(var(--header-h) + 10px)`), tinh chỉnh chiều cao thẻ gọn sắc sảo (`min-height: 224px`) để dành trọn **nửa dưới rộng rãi của màn hình** cho khu vực Đánh giá Khách hàng!
- **2. Khắc Đường Nét Linh Vật Trên Từng Hạng Thẻ (`.tier-card__beast-engraving`):**
  - Mỗi hạng thẻ mang một hình khắc kim loại mảnh tinh xảo uốn lượn trên bề mặt phay xước của thẻ:
    - **`BRONZE`:** Khắc đường nét **Chim Ưng (`Falcon`)** sải cánh lao vút.
    - **`SILVER`:** Khắc đường nét **Báo Đen (`Panther`)** săn mồi tốc độ.
    - **`GOLD`:** Khắc đường nét **Mãnh Hổ (`Tiger`)** gầm vang uy lực.
    - **`PLATINUM`:** Khắc đường nét **Rồng Thiêng (`Imperial Dragon`)** uốn lượn kiêu hãnh ánh Ngọc Lục Bảo & Bạch Kim!
- **3. Khu Vực Đánh Giá Khách Hàng Mở Rộng Có Avatar Chân Dung (`06 Reviews Grid`):**
  - Nửa dưới hiển thị **06 thẻ đánh giá khách hàng** (lưới `3 cột × 2 hàng` thoáng đẹp trên Desktop), mỗi thẻ gồm:
    - **Ảnh Avatar tròn (`42×42px`)** gen nguyên bản bằng Nano Banana (`avatar-01.jpg` → `avatar-06.jpg`) có viền màu theo hạng thẻ của khách,
    - **Họ tên + Hạng thẻ (`Platinum` / `Gold` / `Silver`) + Cơ sở sân + `★★★★★`**,
    - **Lời nhận xét ngắn gọn, chân thực** về trải nghiệm chơi cầu tại ShuttleSlot!

---

### SCENE 17 — `#scene-17` · KẾT MÀN NẮM VỢT GEN NGUYÊN BẢN 100% *(ZERO PHOTOSHOP · `185vh`)*
- **Xóa bỏ hoàn toàn 2 bức ảnh cắt ghép bị vỡ nét của bản 5.0.**
- Sử dụng bộ ảnh kết màn **gen mới nguyên bản 100% từ Nano Banana** (`finale-hand-poised.jpg` & `finale-hand-gripped.jpg`, kèm hỗ trợ tự động video Veo `scene-17-hand-grip.mp4` nếu có):
  - Bên phải là cây vợt cầu lông carbon cán trắng hướng sang trái, hộp cầu đỏ cam cùng mấy quả cầu lông vũ trắng và khăn thể thao đặt dưới ánh đèn spotlight sắc nét như ảnh quảng cáo Nike/Li-Ning toàn cầu; bên trái là bàn tay vận động viên thật vươn từ bóng tối ra vùng sáng.
  - Khi bấm **`"Đặt sân ngay hôm nay"`**, bàn tay nắm chặt vào cán vợt (`0.65s`) rồi mới chuyển vào trang đặt sân `/booking.html`.
