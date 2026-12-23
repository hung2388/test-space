# 04 — Canvas, Continuous Camera, Physics Rally, Map & JS Architecture (v5.1.0)

## 1. Canvas Engine (`assets/js/canvas-engine.js`) — 4 Chế Độ VFX Thuần Túy Cao Cấp
*(Tuyệt đối KHÔNG còn `elastic-net` ở S02 theo chỉ đạo)*

| Mode | Scene | Chi tiết kỹ thuật |
| :--- | :--- | :--- |
| **`volumetric-lights`** | `S01`, `S04`, `S16` | Chùm đèn sân vận động hình nón rọi từ trần xuống mặt sân; S01 hỗ trợ nhịp nháy công tắc *"cạch!"* lúc vào và tắt phụt về `0` ở cuối scene. |
| **`smash-impact`** | `S03` | **Khôi phục 100% engine của `prototype.js`**: Mặt sân xanh 3D perspective phía dưới, 28 diagonal speed lines, 5 aerodynamic slipstream ribbons, 2 shock chevrons, impact flash + camera micro-shake + concentric shockwaves + 48 radial court sparks + rebound. |
| **`net-rally`** | `S12` *(khi chưa có video Veo)* | Vẽ quả cầu lông ngỗng thật (`cutouts/shuttle-clean.png`) bay trên nền ảnh mép lưới thật (`net-edge-closeup.jpg`) trong chu kỳ **20 giây** theo 4 đường đạn đạo khí động học thật: **Phông cao (0–5s) → Smash cắm (5–9s) → Bỏ nhỏ sát lưới (9–15s) → Ve cầu ngang (15–20s)**, xoay đầu nút bần theo vector vận tốc `Math.atan2(vy, vx)` + motion-blur trail mượt. Tự tắt khi `scene-12-net-rally.mp4` kích hoạt. |
| **`prestige-bokeh`** | `S15` | Hạt bokeh vàng kim / lục bảo nhẹ nhàng phía sau 4 thẻ Hội viên. |
| **`none`** | `S02`, `S05–S11`, `S13`, `S14` | Canvas không vẽ gì (`clearRect` 1 lần, 0% overhead). |

---

## 2. Lenis Scroll Tuning (`assets/js/main.js` — `BR-26`)
```js
const lenis = new window.Lenis({
  lerp: 0.08,
  wheelMultiplier: 0.55,
  touchMultiplier: 1.0,
  smoothWheel: true,
});
```
- Giảm độ nhạy cuộn chuột từ `1.0` xuống **`0.55`**: mỗi cú lăn chuột di chuyển chắc, chậm rãi, không bị trôi vọt qua cảnh.

---

## 3. Single Continuous Camera Viewport Cho Cụm S05 → S06 → S07 → S08
Để 4 scene kiến trúc nối liền như **một cú máy quay duy nhất (one-shot)** không bao giờ lộ đường cắt giữa các `<section>`:
- Trong `index.html`, bọc 4 mốc scene `#scene-05`, `#scene-06`, `#scene-07`, `#scene-08` trong `<div class="arch-cinema-cluster" id="arch-cinema-cluster">`.
- Đầu cluster có 1 `<div class="arch-camera-viewport">` đặt `position: sticky; top: 0; height: 100svh; z-index: 2; pointer-events: none;` chứa 3 lớp ảnh nối tiếp nhau:
  1. `#arch-layer-arena` (`arena-panorama-branded.jpg` — dùng chung xuyên suốt **S05** và cú zoom mặt sân **S06**!).
  2. `#arch-layer-lights` (`ceiling-lights-branded.jpg` + lớp mô phỏng chói `.s07-glare-sim` — trượt tilt-up từ trên xuống ở **S07**).
  3. `#arch-layer-ac` (`arena-ac-system.jpg` — trượt pan ngang từ phải sang ở **S08**).
- Các `<section class="scene" id="scene-05..08">` nằm bên trên (`z-index: 10`, `background: transparent`) chỉ đảm nhận mốc pacing (`180vh / 180vh / 180vh / 175vh`) và hiển thị lớp chữ / nút tương tác của từng scene!
- **Kết quả:** Khi cuộn từ S05 sang S06, **chữ S05 tan biến còn bức ảnh nhà thi đấu đứng nguyên đó và zoom thẳng vào mặt sân trung tâm gần nhất** → sang S07 camera **ngẩng mượt lên dàn đèn trần** → sang S08 camera **quay ngang mượt sang khe điều hòa** — hoàn toàn liền mạch 60fps!

---

## 4. Module Bản Đồ Thật (`assets/js/venue-map.js` — S14)
- Tải `Leaflet 1.9.4` (CSS + JS CDN), tile `CartoDB Dark Matter`, `scrollWheelZoom: false`.
- 3 Custom DivIcon Marker có vòng sonar Emerald + nhãn tên tổ hợp cố định:
  - `1`: **ShuttleSlot Bách Khoa** (`[21.0055, 105.8431]`)
  - `2`: **ShuttleSlot Cầu Giấy** (`[21.0362, 105.7906]`)
  - `3`: **ShuttleSlot Phú Mỹ Hưng** (`[10.7295, 106.7218]`)
- Thêm nút **`Toàn quốc`** (`fitBounds` bao trọn Hà Nội & TP.HCM) bên cạnh 3 nút chọn tổ hợp; click Pin trên bản đồ hoặc click nút đều đồng bộ `flyTo` mượt + đổi ảnh sân (cross-fade) + cập nhật hồ sơ & link đặt sân.

---

## 5. Hand-Grab Racket CTA State Machine (`assets/js/interactions.js` — S16)
- **Hover `#s16-cta-book`:** Thêm class `.is-hover-cta` lên `#s16-stage` (sáng nhẹ spotlight lên cán vợt + scale `1.018`).
- **Click `#s16-cta-book`:**
  1. Nếu `prefers-reduced-motion: reduce`: mở thẳng URL đặt sân.
  2. Ngược lại: `e.preventDefault()`, khóa double-click, thêm class `.is-grabbing` lên `#s16-stage`.
  3. Phát `scene-16-grab.mp4` (nếu có) hoặc cross-fade `finale-hand-ready.jpg` → `finale-hand-grab.jpg` (`180ms`) + zoom quyết đoán `1.055x` + xung sáng Emerald.
  4. Đúng **`700ms`** sau: gọi `window.open(dest, '_blank', 'noopener,noreferrer')`, sau `450ms` trả trạng thái về nghỉ.
