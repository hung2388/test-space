# ShuttleSlot Flagship — Spec 04: Canvas VFX, Bounded Optical Zoom & JS Architecture (v5.5)

> **Version:** 5.5.0 *(Restored v4.0 S01 & S04→S05 · Option 1 Dedicated S06–S08 Transitions · 3-Photo Solar Arc S12 · Zero-Coords Maps)*  
> **Depends on:** `specs/00-constitution.md` → `specs/03-scene-choreography-contracts.md`

---

## 1. Cấu Trúc 4 Mode VFX Thuần Túy Trên `VfxArenaCanvas` (`assets/js/canvas-engine.js`)

| # | Canvas Mode | Dùng ở Scene | Nhiệm vụ VFX 60fps |
|---:|---|---|---|
| **1** | `volumetric-lights` | `S01` *(chuẩn v4.0)*, `S04`, `S12` *(Đêm)*, `S17` | Chùm đèn sân khấu volumetric mở sáng mượt ngay khi vào trang ở `S01` (chuẩn `v4.0`), rọi dịu ở `S04`, bật đèn đêm cuối `S12` và tôn spotlight ở `S17`. |
| **2** | `smash-impact` | `S03` | 28 dải tốc độ góc `34°` + 5 dải slipstream + 2 sóng nén khí + chớp nổ, 3 vòng sóng & 48 tia bụi dưới cú smash `426 KM/H` (con số `426 KM/H` nằm ở Center-Bottom). |
| **3** | **`solar-arc` [MỚI v5.5]** | **`S12` (`05:00 — 23:00`)** | Vẽ quầng hào quang mặt trời ấm áp & tia nắng khí quyển mềm mại di chuyển theo **đường vòng cung parabol trên bầu trời** (`Trái-Thấp 05:00 Mặt trời mọc → Giữa-Đỉnh 12:00 Buổi trưa → Phải-Thấp 18:00 Mặt trời lặn → Tắt nắng chuyển sang Đèn pha đêm 19:30–23:00`), đồng bộ 1:1 với 3 bức ảnh kiến trúc `s12-sun-01..03`. |
| **4** | `prestige-bokeh` | `S16` | Hạt bụi sáng Emerald & Champagne Gold trôi êm phía sau 4 thẻ hội viên khắc linh vật & 6 thẻ đánh giá có avatar. |

---

## 2. Xóa Bỏ `#arena-tour-stage` Phóng To Vỡ Nét → Áp Dụng Chuẩn `v4.0` + Phương Án 1 (`Max Scale <= 1.18`)

1. **Khôi phục `S01` bản `v4.0` (`main.js` & `scroll-choreography.js`):**
   - Mở trang: `gsap.fromTo('#s01-bg-veil', { opacity: 0.88 }, { opacity: 0.24, duration: 1.15, ease: 'power3.out' })` + chữ đi vào ở `delay: 0.25s`.
   - Khi cuộn `0.00 → 1.00`: `#s01-bg-img` dolly-in êm `scale: 1.00 → 1.12`, chữ tách sang hai bên mờ dần, `#s01-bg-veil` chuyển về `0.92` (`#05080F`) nối liền mạch vào `S02`.
2. **Khôi phục `S04 → S05` Portal bản `v4.0`:**
   - Xóa hoàn toàn `#arena-tour-stage` (`position: fixed`).
   - Đặt lại `#s05-portal-frame` ngay trong `#scene-05 .scene__stage`: mở `clip-path: inset(22% 26% 22% 26% round 24px) → inset(0% 0% 0% 0% round 0px)` từ `0.00 → 0.45`, giữ độ nét gốc 100%, cuối cảnh (`0.80 → 1.00`) chỉ đẩy nhẹ `scale: 1.00 → 1.14` để bắt nhịp zoom vào `S06`.
3. **Phương án 1 cho `S06`, `S07`, `S08` (3 ảnh chuyên biệt + Animation ống kính không bao giờ vượt `scale 1.14`):**
   - **`S06` (`s06-mat-closeup.jpg`):** `fromTo('#s06-mat-img', { scale: 1.14 }, { scale: 1.00 })` — hiệu ứng đáp ống kính zoom thẳng vào mặt thảm siêu nét + 3 điểm chú thích quang học.
   - **`S07` (`s07-lighting-closeup.jpg`):** `fromTo('#s07-ceiling-img', { yPercent: 6, scale: 1.10 }, { yPercent: 0, scale: 1.00 })` — hiệu ứng ngẩng ống kính lên dàn đèn hành lang 45° + nút gạt so sánh chói sáng.
   - **`S08` (`s08-ac-closeup.jpg`):** `fromTo('#s08-ac-img', { xPercent: 6, scale: 1.08 }, { xPercent: 0, scale: 1.00 })` — hiệu ứng lia ống kính ngang sang khe điều hòa âm vách + lớp dải khí mát biên.

---

## 3. Logic Hoạt Cảnh 3 Ảnh Mặt Trời (`S12`) & Bỏ Tọa Độ GPS (`S14–S15`)

- **Hòa chuyển 3 ảnh Mặt trời ở `Scene 12` (`260vh` · `wheelMultiplier: 0.65`):**
  - `p ∈ [0.00, 0.35]` (`05:00 – 11:00`): Hiển thị `s12-sun-01-dawn.jpg` (Mặt trời mọc), bắt đầu hòa dần sang ảnh Trưa từ `p = 0.24`.
  - `p ∈ [0.35, 0.66]` (`11:30 – 17:00`): Tâm điểm là `s12-sun-02-noon.jpg` (Nắng trưa đỉnh trần), bắt đầu hòa sang ảnh Hoàng hôn/Đêm từ `p = 0.56`.
  - `p ∈ [0.66, 1.00]` (`17:30 – 23:00`): Hiển thị `s12-sun-03-sunset-night.jpg` (Mặt trời lặn & sân sáng đèn đêm), Header tự động chuyển từ `light` sang `dark` ở mốc `17:30` (`p >= 0.68`).
- **Xóa tọa độ GPS ở `Scene 14 & Scene 15` (`config.js` & `scroll-choreography.js`):**
  - Xóa trường `coords` khỏi UI hiển thị; thay bằng trường `areaLabel` (`Khu vực Lê Thanh Nghị · Hai Bà Trưng`, `Khu vực Trần Thái Tông · Cầu Giấy`, `Khu đô thị Phú Mỹ Hưng · Quận 7`).
