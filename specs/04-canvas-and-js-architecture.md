# ShuttleSlot Flagship — Spec 04: Pure-VFX Canvas & Sprite Architecture (v4.0)

> **Version:** 4.0.0 *(Zero Coded Figures · Pure VFX Canvas Only)*  
> **Depends on:** `specs/00-constitution.md` → `specs/03-scene-choreography-contracts.md`

---

## 1. Triết lý Tinh gọn `VfxArenaCanvas` (Chỉ vẽ VFX Ánh sáng & Tốc độ!)

Để đảm bảo 100% không còn cảnh nào bị cảm giác "vẽ figure bằng code", `assets/js/canvas-engine.js` được rút gọn triệt để từ 8 mode xuống còn **04 mode VFX điện ảnh thuần túy** — mọi vật thể thật (sân, mặt thảm, trần đèn, tổ hợp, vợt, cầu) đều do **nhiếp ảnh HD / video sprite thật** đảm nhận:

| # | Canvas Mode | Dùng ở Scene | Hiệu ứng VFX vẽ ở 60fps |
|---:|---|---|---|
| **1** | `volumetric-lights` | `S01`, `S04`, `S07`, `S11 (Đêm)`, `S16` | Chùm đèn sân khấu volumetric rọi chéo qua làn bụi sáng cực mịn (hỗ trợ bật/tắt quầng sáng đèn đỉnh đầu khi so sánh ở `S07`). |
| **2** | `elastic-net` | `S02` | Dải dây lưới đàn hồi 40 nút vật lý ôm khít lên đúng mép lưới thật trong `hero-silhouette.jpg`. |
| **3** | `smash-impact` | `S03` | 28 nét tốc độ 34° + 5 dải slipstream song song + 2 sóng nén khí + mặt sân 3D ẩn hiện lúc va chạm + chớp sáng, 3 vòng sóng & 48 tia bụi nổ dưới đầu bần của video sprite `scene-03-spin.mp4`. |
| **4** | `prestige-bokeh` | `S15` | 34 hạt sáng bụi Emerald & Champagne Gold trôi chậm phía sau 4 tấm thẻ kim loại 3D. |

**Các hàm bị XÓA VĨNH VIỄN khỏi `canvas-engine.js` trong v4.0:**
- ~~`drawCourtGeometry()`~~ *(xóa sân wireframe code ở S01, S04, S16)*
- ~~`drawLightingAndAirflow()`~~ *(xóa hộp sơ đồ kiến trúc sách giáo khoa ở S07)*
- ~~`drawVietnamNetwork()`~~ *(xóa đường gấp khúc 10 điểm giả bản đồ VN ở S13–S14)*
- ~~`drawLightArchitecturalGrid()`~~ *(xóa lưới ô vuông thừa trên nền ảnh thật)*

---

## 2. Cấu trúc Assets & Video Sprites (`assets/js/config.js`)

```js
export const VIDEO_SPRITES = {
  s01Lights: 'assets/videos/scene-01-lights-on.mp4', // Tùy chọn (gen khi có token)
  s03Spin: 'assets/videos/scene-03-spin.mp4',        // ĐÃ CÓ ✓
  s06MatStep: 'assets/videos/scene-06-mat-step.mp4', // Tùy chọn nâng cao
  s09Racket: 'assets/videos/scene-09-racket.mp4',    // ĐÃ CÓ ✓
  s10Lounge: 'assets/videos/scene-10-lounge.mp4',    // Tùy chọn (gen khi có token)
};
```

- Mọi video sprite đều chạy qua `tryLoadLoopVideo()` (HEAD check im lặng) — có file thì tự bật mượt, chưa có file thì hiển thị ảnh HD gốc sắc nét 100%, tuyệt đối 0 lỗi Console.
- Riêng `scene-01-lights-on.mp4` nếu có sẽ chạy ở chế độ **một lần bật sáng rồi giữ êm** (hoặc loop thở ánh sáng cực nhẹ) trong khung `<= 1280px` không upscale mờ.

---

## 3. Hợp đồng JS Modules Còn Lại
Giữ nguyên kiến trúc sạch 7 ES Modules (`config.js`, `data-bridge.js`, `sprite-loader.js`, `canvas-engine.js`, `scroll-choreography.js`, `interactions.js`, `main.js`) với:
- **Scene 06 (`interactions.js`):** Click/hover vào 3 điểm pin trên ảnh thật `mat-footwork-macro.jpg` đồng bộ highlight thẻ mô tả bên phải.
- **Scene 07 (`interactions.js`):** Nút `Chuẩn ShuttleSlot` vs `Sân thường` điều khiển lớp **Lens Glare thật** trên ảnh trần `lighting-ceiling-real.jpg`.
- **Scene 13 (`interactions.js` + `scroll-choreography.js`):** Chuyển mượt ảnh tổ hợp thật (`court-competition.jpg` ↔ `court-standard.jpg`) khi cuộn hoặc bấm tab `Bách Khoa` / `Cầu Giấy`.
- **Partner Modal (`#partner-modal`):** Giữ nguyên inline validation 4 trường, 0 native browser dialogs.
