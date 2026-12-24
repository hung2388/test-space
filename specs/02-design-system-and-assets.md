# ShuttleSlot Flagship — Spec 02: Design System & 100% Native Nano Banana Asset Registry (v5.5)

> **Version:** 5.5.0 *(ZERO Photoshop / ZERO PIL Cutouts · 100% Fresh Native AI Photography · Animal-Engraved Cards · Member Avatars)*  
> **Depends on:** `specs/00-constitution.md`, `specs/01-brand-and-experience-rules.md`

---

## 1. Luật Chất Lượng Hình Ảnh v5.5 (`BR-31` & `BR-32`)

1. **Zero Photoshop / Zero PIL Compositing:** Xóa bỏ toàn bộ các file ảnh cắt ghép tạm bằng PIL của bản 5.0 (`arena-panorama-banners.jpg` bản vẽ đè PIL, `gear-rackets-branded.jpg` bản cắt 225px, `gear-towel-lining.jpg` bản cắt 400px, `finale-hand-poised.jpg` & `finale-hand-gripped.jpg` bản ghép PIL).
2. **Zero Image-on-Image Re-Gen Degradation:** Không lấy ảnh đã gen đưa vào gen chồng thêm chi tiết; mọi ảnh mới trong bảng 2.2 dưới đây đều được **gen nguyên tấm một lần duy nhất (Single-Pass Native Generation)** từ Nano Banana.
3. **Zoom Scale Guardrail (`<= 1.18x`):** Không bao giờ phóng đại CSS `transform: scale()` vượt quá `1.18` trên bất kỳ bức ảnh nào để mật độ điểm ảnh luôn đạt chuẩn Retina sắc lẹm.

---

## 2. Registry Tài Nguyên Hình Ảnh Chuẩn v5.5 (`assets/images/`)

### 2.1 09 Tài Nguyên Đã Đạt Chuẩn Sắc Nét Nguyên Bản (`GIỮ NGUYÊN ✓`)
| # | Filename | Nguồn gốc | Dùng ở Scene v5.5 | Trạng thái |
|---:|---|---|---|---|
| 1 | [court-competition.jpg](file:///d:/test/assets/images/court-competition.jpg) | Native Nano Banana HD | `S01` (v4.0 opening), `S09` (Competition), `S14` (Bách Khoa), `S16` (nền tối) | **ĐẠT CHUẨN ✓** |
| 2 | [hero-silhouette.jpg](file:///d:/test/assets/images/hero-silhouette.jpg) | Native Nano Banana HD | `S02` (Hơi thở tập trung) | **ĐẠT CHUẨN ✓** |
| 3 | [shuttle-macro.jpg](file:///d:/test/assets/images/shuttle-macro.jpg) | Native Nano Banana HD | `S03` (fallback của `scene-03-spin.mp4`) | **ĐẠT CHUẨN ✓** |
| 4 | [arena-panorama.jpg](file:///d:/test/assets/images/arena-panorama.jpg) | Native Nano Banana HD | `S05` (Portal v4.0 — hoặc nâng cấp bằng ảnh native mới), lưu trữ gốc | **ĐẠT CHUẨN ✓** |
| 5 | [court-vip.jpg](file:///d:/test/assets/images/court-vip.jpg) | Native Nano Banana HD | `S09` (VIP Private), `S15` (Phú Mỹ Hưng) | **ĐẠT CHUẨN ✓** |
| 6 | [gear-shoes-lining.jpg](file:///d:/test/assets/images/gear-shoes-lining.jpg) | **Native Nano Banana HD** *(vừa gen cực nét!)* | `S10` (Trái - Dưới: Giày Li-Ning Cool Shell) | **ĐẠT CHUẨN ✓** |
| 7 | [gear-shuttles-g100.jpg](file:///d:/test/assets/images/gear-shuttles-g100.jpg) | **Native Nano Banana HD** *(vừa gen cực nét!)* | `S10` (Phải - Trên: Ống cầu G100 đỏ & 4 quả cầu rơi ra) | **ĐẠT CHUẨN ✓** |
| 8 | [map-hanoi-dark.jpg](file:///d:/test/assets/images/map-hanoi-dark.jpg) | **OpenStreetMap Địa Lý Thật** (1280×800) | `S14` (Bản đồ đường phố Hà Nội thật) | **ĐẠT CHUẨN ✓** |
| 9 | [map-hcm-dark.jpg](file:///d:/test/assets/images/map-hcm-dark.jpg) | **OpenStreetMap Địa Lý Thật** (1280×800) | `S15` (Bản đồ đường phố Quận 7 TP.HCM thật) | **ĐẠT CHUẨN ✓** |

---

### 2.2 Danh Sách Các Ảnh Cần Gen Mới Nguyên Bản 100% Bằng Nano Banana (Zero Photoshop!)

> **Quy tắc thực thi:** Toàn bộ các ảnh dưới đây phải được gen mới hoàn toàn bằng Nano Banana khi có quota (hoặc bạn có thể copy prompt gen trực tiếp trên Gemini Web để lấy ảnh gốc nét nhất 100% không qua cắt ghép):

| # | Filename đích (`assets/images/`) | Scene | Tỷ lệ | Prompt & Art Direction Gen Nguyên Bản Từ Đầu (Single-Pass Native) |
|---:|---|---|---|---|
| **1** | **`s04-arena-banners.jpg`** | **`S04`, `S05`, `S09` (Standard), `S14` (Cầu Giấy)** | `16:9` | **Gen mới nguyên tấm từ đầu (KHÔNG gen đè lên `arena-panorama.jpg`):** Toàn cảnh đối xứng nhà thi đấu cầu lông cao cấp chuẩn quốc tế với 6 mặt sân thảm xanh Emerald và vách gỗ tiêu âm ấm áp; trên hệ giàn thép trần cao treo sẵn các **tấm bảng căng bạt thương hiệu thể thao sang trọng màu đen-ngọc lục bảo** ngay từ trong thiết kế 3D ánh sáng tự nhiên của bức ảnh, hai bên hành lang trần là dải đèn pha LED góc nghiêng 45° tinh tế. |
| **2** | **`s06-mat-closeup.jpg`** | **`S06` (Zoom Mặt thảm — PA1)** | `16:9` | **Ảnh riêng Phương án 1:** Góc máy thấp cận cảnh (low-angle macro) nhìn sát xuống mặt sân thảm cầu lông PVC màu xanh Emerald chuẩn thi đấu BWF thấy rõ **vân cát tinh thể chống trượt sắc lẹm**, đường vạch sơn trắng tinh khiết và cấu trúc đệm đàn hồi dày dặn dưới ánh sáng ban ngày trong trẻo `#F4F7F5`, chiều sâu trường ảnh nông sang trọng, 0 người, 0 chữ. |
| **3** | **`s07-lighting-closeup.jpg`** | **`S07` (Zoom Hệ đèn — PA1)** | `16:9` | **Ảnh riêng Phương án 1:** Góc máy kiến trúc ngước từ dưới sân nhìn chéo lên hệ trần gỗ-thép của nhà thi đấu cầu lông: tâm điểm là **dãy đèn LED thể thao chống chói lắp nghiêng chuẩn góc 45° dọc dầm hành lang biên** phát ánh sáng trắng dịu đồng đều (khoảng trần chính giữa sân thoáng sạch không treo đèn gây chói), đồng bộ tông kiến trúc với `s04-arena-banners.jpg`. |
| **4** | **`s08-ac-closeup.jpg`** | **`S08` (Zoom Điều hòa — PA1)** | `16:9` | **Ảnh riêng Phương án 1:** Góc máy cận kiến trúc lia ngang vào phần tường gỗ tiêu âm cao bên hành lang biên sân cầu lông: thấy rõ **hệ thống điều hòa âm vách hiện đại với khe gió tuyến tính dài màu đen mờ (linear slot diffuser)** đang lan tỏa làn sương khí mát cực nhẹ dọc theo tường biên mà không thổi ra giữa mặt sân. |
| **5** | **`gear-rackets-branded.jpg`** | **`S10` (Trái - Trên: Vợt)** | `4:3` | **Gen nguyên bản bằng Nano Banana** (tham chiếu kiểu dáng `ref-04-pro-rackets.png`, tuyệt đối không cắt ghép PIL): Cặp vợt cầu lông Carbon chuyên nghiệp (1 khung đen-xanh lime, 1 khung đen-bạc, mặt lưới căng sắc nét, cán quấn trắng mới tinh) đặt chéo nổi khối trên nền studio trắng ngà `#EFEFE9` đồng bộ 100% ánh sáng với `gear-shoes-lining.jpg`. |
| **6** | **`gear-towel-lining.jpg`** | **`S10` (Phải - Dưới: Khăn)** | `4:3` | **Gen nguyên bản bằng Nano Banana** (tham chiếu `ref-01` & `ref-02`, không cắt ghép PIL): Chiếc khăn thể thao cầu lông họa tiết xám camo phối vệt rồng/mây cam lửa gấp gọn tự nhiên đặt cạnh băng đô thể thao xám camo trên nền studio trắng ngà `#EFEFE9` đồng bộ 100% với `gear-shuttles-g100.jpg`. |
| **7** | **`courtside-drink-bar.jpg`** | **`S11` (Quầy pha chế)** | `16:9` | **Gen nguyên bản 100%:** Quầy pha chế đồ uống hiện đại sáng đẹp **mang phong cách quán trà sữa cao cấp** nằm ngay bên hành lang kính nhìn ra sân cầu lông xanh: có **nhân viên trẻ mặc tạp dề đồng phục thể thao đen-xanh Emerald đứng tươi cười pha chế ly trà trái cây/điện giải đá lạnh**, và **tích hợp ngay trong hệ tủ quầy bên cạnh là một máy bán hàng tự động mặt kính sáng đèn** bày nước ướp lạnh & ống cầu lông! |
| **8** | **`s12-sun-01-dawn.jpg`** | **`S12` (Ảnh 1/3 — Bình minh `05:00`)** | `16:9` | **Bộ 3 ảnh Hành trình Mặt trời (Ảnh 1 — Mặt trời mọc):** Góc máy rộng tĩnh lặng bên trong nhà thi đấu cầu lông nhìn qua hệ vách kính cao vút hướng ra đường chân trời thành phố lúc `05:00` sáng: **mặt trời bình minh đỏ cam vừa nhô lên ở góc thấp bên trái**, chiếu những luồng nắng sớm vàng ấm đầu tiên xuyên qua tấm lưới trắng và mặt thảm xanh. |
| **9** | **`s12-sun-02-noon.jpg`** | **`S12` (Ảnh 2/3 — Buổi trưa `12:00`)** | `16:9` | **Bộ 3 ảnh Hành trình Mặt trời (Ảnh 2 — Mặt trời đứng bóng):** Cùng không gian nhà thi đấu vách kính & giếng trời cao lúc `12:00` trưa: **mặt trời rực sáng ở đỉnh cao chính giữa bầu trời xanh trong**, luồng ánh sáng ban trưa trắng tinh khiết chiếu thẳng từ trên cao xuống mặt sân xanh Emerald tràn đầy năng lượng. |
| **10** | **`s12-sun-03-sunset-night.jpg`** | **`S12` (Ảnh 3/3 — Mặt trời lặn & Đêm `18:00–23:00`)** | `16:9` | **Bộ 3 ảnh Hành trình Mặt trời (Ảnh 3 — Hoàng hôn lặn & Lên đèn đêm):** Cùng không gian nhà thi đấu nhìn qua vách kính lớn khi **mặt trời chiều tím cam lặn dần xuống đường chân trời góc thấp bên phải**, bầu trời chuyển sang chạng vạng đêm sâu trong khi dàn đèn pha LED trong sân bật sáng rực rỡ phục vụ các trận cầu tối đến `23:00`. |
| **11** | **`s13-club-night.jpg`** | **`S13` (Cộng đồng CLB — Layout mới)** | `16:9` | Ảnh điện ảnh thể thao giàu cảm xúc (Nike badminton club night aesthetic): không khí sôi động buổi tối bên đường biên sân cầu lông ánh đèn ấm & xanh Emerald, nơi nhóm bạn trẻ CLB đang hào hứng cổ vũ một pha cầu đôi tốc độ cao trên sân trung tâm, hậu cảnh bokeh sâu sang trọng để đặt chữ Editorial Split Poster. |
| **12** | **`s16-avatars-sheet` (`avatar-01.jpg`..`avatar-06.jpg`)** | **`S16` (06 Avatar khách hàng đánh giá)** | `1:1` | **06 ảnh chân dung Avatar tự nhiên** của 6 tay vợt Việt Nam (nam/nữ độ tuổi 22–38, trang phục thể thao cầu lông năng động, ánh sáng sân đấu tự nhiên chân thực) hiển thị tròn `44×44px` cạnh 6 đánh giá hội viên. |
| **13** | **`finale-hand-poised.jpg` & `finale-hand-gripped.jpg`** | **`S17` (Kết màn nắm vợt — Zero Photoshop!)** | `16:9` | **Gen mới nguyên bản 100% bằng Nano Banana (xóa bỏ hẳn bản cắt ghép PIL):** Khung cảnh tối `#05080F` dưới đèn spotlight điện ảnh — bên phải đặt cây vợt cầu lông carbon cán trắng hướng sang trái, ống cầu đỏ cam kèm mấy quả cầu lông trắng và chiếc khăn thể thao cam-xám; bên trái là bàn tay thật của vận động viên vươn từ bóng tối ra ánh sáng ở tư thế mở ngón chuẩn bị nắm cán vợt (`poised`) và tư thế nắm siết chặt quanh cán vợt (`gripped`). |

---

## 3. Hệ Thống Khắc Đường Nét Linh Vật Trên 4 Hạng Thẻ Hội Viên (`Scene 16`)

Mỗi hạng thẻ `.tier-card` ở **Scene 16** được tích hợp **Lớp Khắc Kim Loại Đường Nét Linh Vật (Precision Metallic Foil Line-Art SVG)** đặt tinh tế ở nửa phải mặt thẻ (nét khắc sắc bén chuẩn vector 4K, ánh kim đồng bộ màu từng hạng thẻ, không đè chìm chữ đặc quyền bên trái):

| Hạng thẻ | Linh vật khắc nét | Tông nét khắc kim loại (`stroke`) | Ý nghĩa biểu tượng thể thao |
|---|---|---|---|
| **BRONZE** | **Chim Ưng (`Swift Falcon`)** | Đồng đỏ ánh kim (`rgba(251, 191, 146, 0.34)`) | Đôi cánh xé gió như quả cầu lông vũ ở cú giao cầu đầu tiên. |
| **SILVER** | **Báo Đen (`Shadow Panther`)** | Bạc titan sáng (`rgba(226, 232, 240, 0.38)`) | Bộ pháp di chuyển linh hoạt, phản xạ săn cầu không tiếng động. |
| **GOLD** | **Mãnh Hổ (`Golden Tiger`)** | Vàng kim hoàng gia (`rgba(253, 224, 71, 0.42)`) | Sức mạnh uy chấn trong từng pha bật nhảy smash cắm sân. |
| **PLATINUM** | **Rồng Thiêng (`Imperial Dragon`)** | Ngọc lục bảo & Bạch kim (`rgba(110, 231, 183, 0.48)`) | Biểu tượng tối thượng của đẳng cấp thủ lĩnh làm chủ mọi đấu trường. |
