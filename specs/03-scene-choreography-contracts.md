# 03 — 16-Scene Director's Choreography & Content Contracts (v5.1.0)

> **Pacing Contract:** Baseline `#scene-01` = `180vh`. Toàn bộ 16 scene nằm trong `175vh–190vh` (`180vh ± 10%`, tổng `2,910vh`).
> **Scroll Sensitivity (`BR-26`):** Lenis `wheelMultiplier: 0.55`, `lerp: 0.08` — cuộn chậm, đằm tay, dễ cảm nhận từng khoảnh khắc.

---

## CHƯƠNG I — ĐÁNH THỨC SÂN ĐẤU (Dark Cinema · S01 – S04)

### `#scene-01` — BẬT ĐÈN KHAI MÀN & TẮT ĐÈN CHÌM BÓNG TỐI (`180vh` · `dark` · `volumetric-lights`)
- **Ảnh nền:** `assets/images/court-competition.jpg` *(giữ nguyên ảnh hiện tại)*.
- **Kịch bản ánh sáng & thời gian:**
  1. **`0.00s – 0.45s` (Màn đen tuyệt đối):** Toàn màn hình đen xì `#05080F`. Chưa có chữ, chưa có ảnh, Header ẩn nhẹ để tạo không gian tĩnh tuyệt đối.
  2. **`0.45s – 0.95s` (*Cạch!* Bật dàn đèn chiếu xuống sân):**
     - Một nhịp nháy công tắc đèn cao áp cực nhanh (`60ms` sáng → `40ms` tối → bừng sáng) kết hợp **Spotlight Cone Reveal** (vùng sáng mở hình nón từ trần rọi thẳng xuống mặt sân xanh bên dưới + 3 chùm tia volumetric light trên Canvas).
     - Người xem nhìn thấy rõ **sân cầu lông ở dưới bừng sáng trước**.
  3. **`1.05s – 1.75s` (Chữ mới vào):** Header hiện mượt, tiếp đến cụm chữ chính nổi lên sắc nét trên nền sân đã sáng đèn + Scroll Cue dưới đáy.
  4. **`60% → 98%` Scroll (Hết trang — Tắt phụt đèn):**
     - `60% → 76%`: Chữ và Scroll Cue tan biến hoàn toàn.
     - `78% → 92%`: Đèn sân vận động **tắt phụt dứt khoát** (vùng spotlight thu tắt + màn `#05080F` đóng sập `opacity: 1` + volumetric light về `0`).
     - `92% → 100%`: **Màn hình hoàn toàn đen xì không còn gì**, chuẩn bị nền tối liền mạch cho S02.
- **Copy mới (Đã bỏ *"nghi thức"*):**
  - Eyebrow: `SHUTTLESLOT · CHAMPIONSHIP BADMINTON`
  - H1: **`ÁNH ĐÈN ĐÃ BẬT.`** / **`TRẬN ĐẤU BẮT ĐẦU.`** *(Lựa chọn thay thế nếu bạn thích: `BƯỚC LÊN SÂN. CHẠM ĐỈNH PHONG ĐỘ.`)*
  - Spec: `13.40M × 6.10M · HÀ NỘI & TP. HỒ CHÍ MINH`

---

### `#scene-02` — HƠI THỞ CỦA SỰ TẬP TRUNG (`185vh` · `dark` · `none`)
- **Ảnh nền:** `assets/images/hero-silhouette.jpg` *(đứng yên 100%, tắt hoàn toàn animation thở/scale, sắc nét đúng bản prototype ban đầu)*.
- **Loại bỏ hoàn toàn:** Bỏ sợi dây lưới interactive (`elastic-net`) và nhãn `1.524M NET HEIGHT` ở giữa màn hình.
- **Chuyển cảnh nối từ màn đen cuối S01 (2 nhịp rõ rệt):**
  - **`0% → 38%` Scroll:** Trên nền đen xì kế thừa từ S01, **ảnh `hero-silhouette.jpg` nổi dần lên trước** (`opacity: 0 → 0.96`). Chữ lúc này vẫn ở `opacity: 0`.
  - **`40% → 72%` Scroll:** Khi bóng dáng vận động viên đã hiện rõ hoàn toàn, **cụm chữ bên trái mới xuất hiện** (`opacity: 0 → 1`, `y: 16px → 0`).
  - **`86% → 100%` Scroll:** Dìm êm vào bóng tối để nhường sân cho cú đập S03.
- **Copy mới:**
  - Eyebrow: `02 / TRƯỚC LƯỢT GIAO CẦU`
  - H2: **`Hơi thở của sự tập trung.`**
  - Sub-line: `Giữa tiếng ồn ngoài kia và đường cầu sắp nổ — chỉ còn lại một nhịp hít sâu.`

---

### `#scene-03` — CÚ ĐẬP CẮM SÂN 426 KM/H (`175vh` · `dark` · `smash-impact` Full Prototype)
- **VFX & Motion:** Giữ nguyên **100% chất lượng của bản Prototype** (`scene-03-spin.mp4` bay từ `-78vw, -68vh`, Trigger X tại `28%`, `playbackRate: 10.0x`, `0.44s` lao 34° cắm xuống **mặt sân 3D perspective xanh lục bảo**, 28 speed lines, 5 slipstream ribbons, 2 shock chevrons, impact flash + micro-shake + concentric shockwaves + 48 sparks).
- **Bố cục HUD điều chỉnh cực dễ đọc:**
  - **Center-Bottom (Nổi bật tuyệt đối):** Số **`426 KM/H`** khổng lồ (`clamp(4.8rem, 11.5vw, 9.2rem)`) đặt trên lớp radial dark scrim mềm ở đáy màn hình, kèm nhãn `VẬN TỐC CÚ ĐẬP CẮM SÂN`.
  - **Top-Left:** Eyebrow `03 / MÔN THỂ THAO DÙNG VỢT NHANH NHẤT HÀNH TINH` + tiêu đề: `Cú đập vượt tốc độ xe đua F1 trong khoảnh khắc rời mặt vợt.`
  - **Top-Right (Dạt từ đáy lên — chỉ giữ `0.15s` nói đủ câu):**
    - Badge: `0.15 GIÂY PHẢN XẠ`
    - Câu đầy đủ: **`Bạn chỉ có đúng 0.15 giây phản xạ để đọc quỹ đạo cầu và đưa mặt vợt phòng thủ trước khi quả cầu chạm sàn.`**
  - **Đã vứt bỏ:** `5.0G` và `16 LÔNG NGỖNG`.

---

### `#scene-04` — QUY MÔ THƯƠNG HIỆU (`190vh` · `dark` · `volumetric-lights`)
- **Ảnh nền:** **`assets/images/arena-panorama-branded.jpg`** (phiên bản AI-edit từ ảnh gốc `arena-panorama.jpg` có thêm các **bảng căng bạt quảng cáo logo SHUTTLESLOT treo dọc trần**, phủ dark scrim điện ảnh).
- **Copy:** `04 / QUY MÔ THƯƠNG HIỆU` · `Những tổ hợp cầu lông chuẩn thi đấu.` + 4 chỉ số sống (`03 Tổ hợp Hà Nội & TP.HCM`, `20 Sân trong nhà chuẩn`, `18H Đỏ đèn 05:00 — 23:00`, `4.9★ Cộng đồng tay vợt`).

---

## CHƯƠNG II — CÚ MÁY LIÊN HOÀN KIẾN TRÚC SÂN (`#scene-05` → `#scene-08` · Single Continuous Camera) & `#scene-09`

> **Cơ chế kỹ thuật đặc biệt:** Bốn scene `S05 → S06 → S07 → S08` chia sẻ **một sân khấu camera liên hoàn duy nhất** (`#arch-camera-stage`) bám cố định `100svh`, **tuyệt đối không lộ đường cắt giữa các section**!

### `#scene-05` — KIẾN TRÚC NHÀ THI ĐẤU (`180vh` · `light`)
- **Visual:** `arena-panorama-branded.jpg` mở rộng full-bleed (thấy rõ hàng sân xanh và các bạt quảng cáo logo SHUTTLESLOT trên trần).
- **Copy:** `05 / KIẾN TRÚC NHÀ THI ĐẤU` — `Không gian để bạn chơi hay hơn mỗi ngày.` (`TRẦN CAO` · `BIÊN RỘNG` · `THẢM CHUẨN`).
- **Thoát scene (Theo đúng chỉ đạo):** **BỎ animation out của ảnh!** Từ `68% → 96%`, **chỉ chữ của S05 tan biến mượt**, ảnh nhà thi đấu giữ nguyên vẹn 100% sẵn sàng cho cú zoom của S06.

### `#scene-06` — ZOOM SÂU VÀO MẶT SÂN GẦN NHẤT (`180vh` · `light`)
- **Xóa ảnh S06 cũ.**
- **Camera Motion:** Nối liền khung hình không chữ từ S05, camera **zoom sâu vào mặt sân gần nhất ngay chính giữa tiền cảnh** (`scale: 1.0 → 2.35`, `transform-origin: 50% 88%`, đẩy góc nhìn chúi xuống mặt thảm xanh).
- **Copy hiện lên khi mặt sân đã phủ kín màn hình (`32% → 88%`):**
  - Eyebrow: `06 / MẶT SÂN CHUẨN THI ĐẤU QUỐC TẾ`
  - H2: **`Thảm PVC chuẩn BWF — êm gối, chắc từng bước trụ.`**
  - 3 thông số gọn: `ĐỘ DÀY 4.5MM ĐA LỚP` · `VÂN CÁT CHỐNG TRƯỢT` · `HẤP THỤ LỰC TIẾP ĐẤT`

### `#scene-07` — NGẨNG CAMERA LÊN HỆ THỐNG ĐÈN TRẦN (`180vh` · `light`)
- **Camera Motion (Tilt-Up từ S06):** Từ góc nhìn đang chĩa xuống mặt sân ở cuối S06, camera **ngẩng ống kính dần lên trần** (lớp sân trượt xuống dưới đồng thời lớp `ceiling-lights-branded.jpg` trượt từ trên xuống vào khung hình, chuyển cảnh tilt-up mượt không bị cắt giật), focus trực tiếp vào **2 dãy đèn LED chống chói** & bạt logo trên trần.
- **Tương tác:** Nút so sánh trực tiếp **`Chống chói ShuttleSlot`** vs **`Đèn thường gây lóa`**.
- **Copy:**
  - Eyebrow: `07 / HỆ THỐNG ĐÈN CHỐNG CHÓI`
  - H2: **`Ngước nhìn phông cầu — tuyệt đối không lóa mắt.`**
  - Badges: `750 LUX ĐỒNG ĐỀU` · `LẮP HAI BIÊN SÂN` · `KHÔNG BÓNG ĐỔ`

### `#scene-08` — QUAY CAMERA SOI HỆ THỐNG ĐIỀU HÒA (`175vh` · `light`) *(SCENE TÁCH MỚI)*
- **Camera Motion (Horizontal Pan từ S07):** Từ góc đang chĩa vào đèn trần ở cuối S07, camera **quay ngang sang vách biên** (lớp đèn trượt sang trái đồng thời lớp `arena-ac-system.jpg` trượt mượt từ phải vào) focus vào **dãy cửa gió điều hòa tuyến tính hồi gió biên**.
- **Copy:**
  - Eyebrow: `08 / ĐIỀU HÒA KHÔNG TẠT GIÓ`
  - H2: **`Mát sâu từng set đấu, quỹ đạo cầu vẫn chuẩn từng centimet.`**
  - Badges: `24°C ỔN ĐỊNH` · `ĐỐI LƯU BIÊN` · `0% TẠT ĐƯỜNG CẦU`

### `#scene-09` — BA HẠNG SÂN THI ĐẤU (`190vh` · `light`) *(Đẩy từ S08 cũ)*
- **Interactive Showcase (Giữ đầy đủ độ hoàn thiện + Hotspot popover):**
  - **Standard Arena (12 sân):** Dùng luôn **`arena-panorama-branded.jpg`** (bản có bạt logo trần từ S04–S05).
  - **VIP Arena (06 sân):** Dùng `court-vip.jpg`.
  - **Competition Arena (02 sân):** Dùng `court-competition.jpg`.
- Có 3 điểm Hotspot tương tác trên sân để bấm xem chi tiết nhanh (mặt thảm, đèn biên, khu nghỉ).

---

## CHƯƠNG III — CHO THUÊ DỤNG CỤ, QUẦY ĐỒ UỐNG & NHỊP ĐẤU (S10 – S13)

### `#scene-10` — CHO THUÊ DỤNG CỤ CHÍNH HÃNG (`185vh` · `dark`) *(Đẩy từ S09 cũ)*
- **Bố cục Center Text + Floating PNG Cutouts Trái/Phải:**
  - **Giữa màn hình (Center — vùng thở rộng, tuyệt đối không bị ảnh đè chữ):**
    - Eyebrow: `10 / CHO THUÊ DỤNG CỤ CHÍNH HÃNG`
    - H2: **`Đến tay không. Vẫn ra sân bằng đồ xịn.`**
    - Mô tả ngắn: `Cho thuê vợt chính hãng căng chuẩn lực, giày đế gum bám sân, ống cầu lông ngỗng và khăn lau sạch ngay tại quầy.`
    - 4 chip: `VỢT CHÍNH HÃNG` · `GIÀY ĐẾ GUM` · `CẦU LÔNG NGỖNG` · `KHĂN SẠCH`
  - **Bên trái (2 vật dụng PNG cắt nền sạch 100% nổi lơ lửng):**
    - Trái trên: **Vợt Li-Ning Axforce** (`cutouts/racket-lining.png` — tách trong suốt sạch cả lòng lưới, hoặc bản có bìa logo Li-Ning Axforce theo lựa chọn của bạn).
    - Trái dưới: **Giày cầu lông đế gum** (`cutouts/shoes-pro.png` — đã duyệt 10/10).
  - **Bên phải (2 vật dụng PNG cắt nền sạch 100% nổi lơ lửng):**
    - Phải trên: **Ống cầu G100 đỏ nghiêng miệng** (`cutouts/tube-g100.png` — cắt sạch 100% đáy) + **3 quả cầu lông ngỗng nguyên vẹn đang rơi ra khỏi miệng ống** (`cutouts/shuttle-clean.png`, chuyển động tách dần theo scroll + nổi lệch pha).
    - Phải dưới: **Khăn lau thể thao** (`cutouts/towel-sport.png` — đã duyệt 10/10).

### `#scene-11` — QUẦY ĐỒ UỐNG & MÁY BÁN HÀNG TỰ ĐỘNG (`180vh` · `light`) *(Đẩy từ S10 cũ)*
- **Visual:** Ảnh **`assets/images/lounge-bar-vending.jpg`** (đã kiểm định 10/10: nhân viên pha chế như quán trà sữa cao cấp + máy bán hàng tự động ngay cạnh + sân cầu lông qua lớp kính phía sau).
- **Copy:**
  - Eyebrow: `11 / QUẦY ĐỒ UỐNG & MÁY BÁN HÀNG TỰ ĐỘNG`
  - H2: **`Pha chế tươi tại quầy. Tự động mở suốt giờ đỏ đèn.`**
  - Mô tả: `Nhân viên đứng quầy pha trà trái cây và thức uống giải nhiệt ngay tại sảnh, kết hợp máy bán hàng tự động tiếp sức nước điện giải mọi khung giờ.`

### `#scene-12` — GÓC NHÌN MÉP LƯỚI · 20 GIÂY CẦU BAY ĐỦ THỂ LOẠI (`185vh` · `dark` · `net-rally`) *(Đẩy từ S11 cũ)*
- **Visual (TUYỆT ĐỐI KHÔNG CÓ NGƯỜI HAY VỢT, KHÔNG VẼ LƯỚI CSS):**
  - **Chính thức khi có video:** `assets/videos/scene-12-net-rally.mp4` (~20 giây liên tục góc cận mép lưới).
  - **Fallback nhiếp ảnh chất lượng cao:** Nền là ảnh chụp thật siêu cận mép lưới tối **`assets/images/net-edge-closeup.jpg`** + lớp Canvas vật lý **`net-rally`** cho quả cầu lông ngỗng thật (`cutouts/shuttle-clean.png`) bay qua lại liên tục trong **chu kỳ 20 giây** với 4 quỹ đạo khí động học thật kèm vệt sáng mờ đuôi cầu:
    1. `0s – 5s`: **Phông cao (High Clear)** — vồng cao vượt mép lưới, giảm tốc cuối quỹ đạo.
    2. `5s – 9s`: **Smash cắm** — lao chéo cực gắt sượt sát mép lưới trắng.
    3. `9s – 15s`: **Bỏ nhỏ sát lưới (Net Drop)** — lượn sát mép băng lưới rồi gập đầu rơi thẳng đứng.
    4. `15s – 20s`: **Ve cầu ngang (Fast Drive)** — đi căng phẳng tốc độ cao ngay trên mép lưới.
- **Copy:**
  - Eyebrow: `12 / 05:00 — 23:00 MỖI NGÀY`
  - H2: **`Mười tám giờ đỏ đèn. Đường cầu chưa từng dừng lại.`**
  - Telemetry live (sáng tương ứng cú cầu đang bay): `PHÔNG CAO` · `SMASH CẮM` · `BỎ NHỎ` · `VE CẦU`

### `#scene-13` — TRỌN VẸN TỪNG KHUNG GIỜ (`175vh` · `dark`) *(Đẩy từ S12 cũ · Đổi copy mới)*
- **Visual:** Nền `court-vip.jpg` phủ dark scrim tinh tế + 3 thẻ kính mờ sắc nét.
- **Copy mới (thoát khỏi giọng văn điều khoản, đúng tâm lý tay vợt):**
  - Eyebrow: `13 / TRỌN VẸN TỪNG KHUNG GIỜ`
  - H2: **`Đặt sân gọn gàng. Chỉ việc mang tâm thế ra sân.`**
  - 3 thẻ gọn:
    1. **`CHIA NHỊP 30 PHÚT`** — `Đánh 1 tiếng, 1 tiếng rưỡi hay 2 tiếng đều vừa vặn sức chơi.`
    2. **`GIỮ SÂN CỐ ĐỊNH -5%`** — `Khóa trọn khung giờ vàng hàng tuần cho hội nhóm & CLB.`
    3. **`ĐỔI GIỜ KHÔNG PHIỀN`** — `Lỡ bận đột xuất vẫn chủ động dời lịch hoặc hoàn tiền minh bạch.`

---

## CHƯƠNG IV — BẢN ĐỒ TỔ HỢP, HỘI VIÊN & CÚ NẮM VỢT KẾT MÀN (S14 – S16)

### `#scene-14` — BẢN ĐỒ HỆ THỐNG TỔ HỢP (`185vh` · `dark`) *(Gộp S13–S14 cũ)*
- **Layout Split 60% Bản đồ thật / 40% Hồ sơ Tổ hợp:**
  - **Cột trái (Bản đồ Leaflet Dark Matter thật):**
    - Tắt `scrollWheelZoom` để không cản cuộn dọc; có thanh chuyển nhanh `Hà Nội · Bách Khoa`, `Hà Nội · Cầu Giấy`, `TP.HCM · Phú Mỹ Hưng`, `Toàn quốc`.
    - 3 Pin Emerald phát sáng có vòng sonar + nhãn tên tổ hợp ngay trên bản đồ; click Pin → `flyTo` mượt tới địa điểm & cập nhật cột phải.
  - **Cột phải (Ảnh sân thật + Thông tin đầy đủ):**
    - Ảnh sân 16:9 (`court-competition.jpg` / `court-standard.jpg` / `court-vip.jpg`) kèm badge tọa độ GPS.
    - Tên tổ hợp, Quận/Thành phố, Quy mô số sân (`Standard / VIP / Competition`), Giờ mở cửa (`T2–T6 06:00–22:00 · T7–CN 05:00–23:00`), Tiện ích cơ sở, nút **`Xem lịch sân tổ hợp này ↗`** (`booking.html?branch_id=1|2|3`).

### `#scene-15` — HỘI VIÊN INNER CIRCLE (`185vh` · `dark` · `prestige-bokeh`)
- **Thiết kế lại 4 thẻ Hội viên (Portrait Metallic Cards — Không để trống trải):**
  - Dùng đúng shader ánh kim sang trọng `--tier-bronze-bg`, `--tier-silver-bg`, `--tier-gold-bg`, `--tier-platinum-bg` + glare phản quang theo chuột.
  - Cấu trúc 4 tầng đầy đặn trong mỗi thẻ:
    1. **Header:** Tên hạng + % Ưu đãi cỡ lớn (`0%`, `-5%`, `-10%`, `-15%`).
    2. **Thanh mốc tích lũy:** Nhãn mốc (`Khởi đầu`, `Từ 2 Triệu`, `Từ 5 Triệu`, `Từ 10 Triệu`) + thanh tiến trình ánh kim (25% / 50% / 75% / 100%).
    3. **3 Đặc quyền cốt lõi** (dấu tích Emerald, font rõ):
       - **Bronze:** Tích điểm mọi lượt sân · Ví hoàn tiền tức thì · Lưu lịch sử sân quen.
       - **Silver:** Giảm 5% mọi khung giờ · Ưu tiên suất đăng ký giải · Tặng 1 lượt thuê khăn/tháng.
       - **Gold:** Giảm 10% mọi khung giờ · **Chơi Trước, Trả Sau (2 lượt)** · Miễn phí đổi giờ sát lịch.
       - **Platinum:** Giảm 15% mọi khung giờ · **Chơi Trước, Trả Sau (5 lượt)** · Ưu tiên sân VIP & Competition.
    4. **Footer thẻ:** Dòng nhỏ tinh tế `Tự động nâng hạng theo chi tiêu`.
- **Hàng trích dẫn bên dưới:** Khôi phục 3 quote gọn từ tay vợt thực tế (Minh Quân · Bách Khoa, Thu Hà · Phú Mỹ Hưng, Hoàng Nam · Cầu Giấy).

### `#scene-16` — BÀN TAY TỪ BÓNG TỐI NẮM VỢT & KẾT MÀN (`180vh` · `dark` · `volumetric-lights`)
- **Visual (Đã kiểm định 10/10):**
  - Ảnh chờ: `assets/images/finale-hand-ready.jpg` (phải: vợt + ống cầu đỏ + cầu + khăn; trái: bàn tay từ bóng tối vươn mở ngón tay sắp chạm cán vợt).
  - Ảnh kích hoạt: `assets/images/finale-hand-grab.jpg` (cùng góc máy 99.9%, bàn tay nắm chặt cán vợt trắng).
  - Slot video tùy chọn: `assets/videos/scene-16-grab.mp4`.
- **Bố cục chống che chủ thể (Subject-Safe Composition):**
  - Cụm **Eyebrow (`16 / YOUR SERVE`) + Headline (`SÂN ĐÃ SÁNG ĐÈN. ĐẾN LƯỢT BẠN.`) + 2 CTA** đặt gọn ở **vùng bóng tối phía trên (`top: calc(var(--header-h) + 5vh)`)**.
  - Toàn bộ dải giữa-dưới (`42% → 86%` chiều cao) **hoàn toàn trống chữ** để bàn tay, cán vợt, ống cầu và khăn lau nổi bật sắc nét như poster phim.
  - Footer doanh nghiệp đặt gọn gàng thanh mảnh ở đáy dưới cùng.
- **Tương tác Bàn Tay Nắm Vợt (`BR-27`):**
  - Hover nút **`Đặt sân ngay hôm nay →`**: Đèn spotlight trên cán vợt sáng nhẹ lên + khung ảnh zoom rất nhẹ `1.018x`.
  - Click nút **`Đặt sân ngay hôm nay →`**:
    1. Chặn mở tab tức thì.
    2. Chuyển mượt sang **`finale-hand-grab.jpg`** (hoặc phát `scene-16-grab.mp4`) + zoom quyết đoán `1.055x` + xung sáng Emerald tại cán vợt trong **`700ms`** để người dùng thấy trọn khoảnh khắc bàn tay nắm chắc vợt.
    3. Tự động mở trang đặt sân (`APP_BASE_URL + '/booking.html'`), rồi trả nhẹ về trạng thái sẵn sàng.
