# ShuttleSlot Flagship — Spec 01: Brand Facts, 25 Experience Rules & Edge Cases (v4.0)

> **Version:** 4.0.0 *(100% Photographic Cinema Continuity)*  
> **Depends on:** `specs/00-constitution.md`  
> **Domain Source of Truth:** `D:\2026.1\Database\Database_lab\ShuttleSlot\specs\01-domain-requirements.md`

---

## 1. Dữ liệu Thương hiệu Xác thực (Authentic ShuttleSlot Facts)

- **03 Tổ hợp Flagship · 20 Sân trong nhà · Giờ mở cửa T2–T6 `06:00–22:00`, T7–CN `05:00–23:00`:**
  1. **ShuttleSlot Bách Khoa (Hai Bà Trưng, Hà Nội)** — `21.0055° N · 105.8431° E` — 08 sân (5 Standard · 2 VIP · 1 Competition)
  2. **ShuttleSlot Cầu Giấy (Hà Nội)** — `21.0362° N · 105.7906° E` — 06 sân (4 Standard · 2 VIP)
  3. **ShuttleSlot Phú Mỹ Hưng (Quận 7, TP.HCM)** — `10.7295° N · 106.7218° E` — 06 sân (3 Standard · 2 VIP · 1 Competition)
- **04 Hạng Hội viên (`Inner Circle`):** **Bronze** (`0đ`) · **Silver** (`2 triệu` · `-5%`) · **Gold** (`5 triệu` · `-10%` · Chơi Trước Trả Sau 2 lượt) · **Platinum** (`10 triệu` · `-15%` · Chơi Trước Trả Sau 5 lượt).
- **Chính sách Hiếu khách:** Khung 30 phút (`36` khung/ngày) · Lịch cố định CLB `-5%` · Hoàn trả `≥24h: 100%`, `6–24h: 50%` · Bảo dưỡng sân: ưu tiên đổi sân trống hoặc **nâng hạng VIP miễn phí** / hoàn `100%`.

---

## 2. 25 Quy tắc Trải nghiệm & Điện ảnh (`BR-01`..`BR-25`)

- **BR-01 – BR-04 (Thuần Thể thao & Chữ Siêu Gọn):** 100% câu chuyện cầu lông, 0 từ ngữ IT (Zero-IT Blacklist), tối đa `<= 70` từ/scene (`S08/S15 <= 115`), giọng văn thương hiệu thể thao toàn cầu.
- **BR-05 – BR-09 (Thuần Cuộn Dọc & 16 Scene `180vh ± 10%`):** 0 slide bar, 0 video HUD, đủ `#scene-01` → `#scene-16` (`170vh – 195vh`), đảo chiều mượt 1:1 & reset sạch Trigger-X khi cuộn ngược lên.
- **BR-10 – BR-18 (Ánh sáng 3 Hồi, Header Động, Tương tác & Fallback):** Obsidian → Daylight (Portal S05) → Midnight (Clock S11), Header đảo `dark ↔ light ↔ dark`, WCAG ≥ 7:1 trên mọi ảnh, Modal hợp tác 0 `alert()`, Silent Live Data Bridge `1.5s`, Responsive `360px–2560px` & `prefers-reduced-motion`.
- **BR-19 – BR-23 (Chuẩn Prototype Đã Kiểm Chứng):** Cấm 3D nhựa & xoắn phi vật lý; ảnh HD sắc nét cho khung rộng + video sprite ngắn tách nền/khóa máy cho chuyển động tuần hoàn; vật thể tốc độ cao phóng **từ ngoài mép màn hình** khi chạm tọa độ X; con số tốc độ cỡ đại + 28 dải nét tốc độ + 5 dải slipstream; **0 resting blur** ở `0%` & **0 upscale video 720p**.
- **BR-24 [MỚI v4.0] — Cấm Tuyệt Đối Figure / Sơ đồ Vẽ Bằng Code (Zero Coded Figures):**
  - Mọi Scene từ `S01` đến `S16` đều phải có **nền hoặc chủ thể nhiếp ảnh thật / video thật** đồng nhất tông màu, ánh sáng và chiều sâu điện ảnh với **Scene 02 & Scene 03**.
  - Tuyệt đối không dùng CSS box xếp lớp giả mặt thảm (`S06`), không vẽ hộp sơ đồ kiến trúc trên Canvas (`S07`), không vẽ đường gấp khúc giả bản đồ Việt Nam (`S13–S14`), không vẽ khung sân wireframe trơ trụi trên nền đen rỗng (`S01, S04, S16`).
- **BR-25 [MỚI v4.0] — Màn Mở Đầu Điện Ảnh Liền Mạch (`S01 → S02 → S03` Film-Reel Continuity):**
  - **Scene 01** mở màn bằng ảnh/video nhà thi đấu tối thực tế (`opening-arena-dark.jpg` / `scene-01-lights-on.mp4`) với dàn đèn trần bừng sáng chiếu xuống mặt thảm xanh thật và đường lưới trắng — nối tiếp trực diện vào bóng dáng vận động viên sau tấm lưới trắng ở **Scene 02**, rồi bùng nổ sang cú đập quả cầu 426 km/h ở **Scene 03** thành một trường đoạn mở phim điện ảnh hoàn chỉnh không một vết gãy thẩm mỹ!

---

## 3. 10 Trường hợp Biên Bắt buộc (`EC-01`..`EC-10`)
Giữ nguyên toàn bộ 10 Edge Cases từ v3.0 (Fast Scrub Jump, Mid-Page F5 Reload, CDN Offline, Trigger-X Rapid Re-Scroll, Missing Optional Video Sprite, Corner Masking, Resize Debounce `150ms`, Hotspot Auto-Close, Modal Lenis Lock, DPI ≤ 2 & Hidden Tab Pause) và bổ sung kiểm soát **Preload ưu tiên `fetchpriority="high"` cho `opening-arena-dark.jpg`** để frame đầu tiên ở `scrollY = 0` hiện sắc nét tức thì không chớp đen.
