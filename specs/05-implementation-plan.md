# ShuttleSlot Flagship — Spec 05: Phased Upgrade Plan to v4.0 (Zero Coded Figures)

> **Version:** 4.0.0  
> **Depends on:** `specs/00-constitution.md` → `specs/04-canvas-and-js-architecture.md`  
> **Rule:** Chỉ chạy triển khai sau khi người dùng duyệt bộ Spec v4.0.

---

## 1. Kế hoạch Nâng cấp 4 Pha (Tối ưu tốc độ, không phá vỡ các phần đã duyệt!)

```mermaid
flowchart LR
    U1["Phase 1<br/>Tạo 05 Ảnh Điện Ảnh HD Mới<br/>(S01, S04, S06, S07, S16)"] --> U2["Phase 2<br/>Cập nhật index.html & scenes.css<br/>(Xóa 100% Figure Code)"]
    U2 --> U3["Phase 3<br/>Tinh gọn canvas-engine.js (4 VFX Modes)<br/>& Nâng cấp scroll-choreography.js"]
    U3 --> U4["Phase 4<br/>Cập nhật & Pass Hard Harness v4.0<br/>(13 Ảnh HD + Zero Coded Figures)"]
```

### Phase 1 — Sinh 05 Ảnh Điện Ảnh HD Mới (Nano Banana song song) & Kiểm định `CB-3`
1. `assets/images/opening-arena-dark.jpg` *(Scene 01 Mở đầu — đồng tông 100% với `hero-silhouette.jpg`!)*
2. `assets/images/scale-arena-hall.jpg` *(Scene 04 Quy mô)*
3. `assets/images/mat-footwork-macro.jpg` *(Scene 06 Mặt thảm macro chân thật)*
4. `assets/images/lighting-ceiling-real.jpg` *(Scene 07 Trần & đèn hành lang 45° thật)*
5. `assets/images/finale-lit-court.jpg` *(Scene 16 Sân sáng đèn & quả cầu chờ giao)*

### Phase 2 — Nâng cấp `index.html` & `assets/css/scenes.css`
- Giữ nguyên vẹn 100% các Scene đã đạt chuẩn vàng (`S02`, `S03`, `S05`, `S08`, `S09`, `S10`).
- Thay thế toàn bộ figure code ở `S01, S04, S06, S07, S11, S12, S13, S14, S15, S16` bằng khung ảnh điện ảnh HD + lớp scrim hòa nền không vết cắt + điểm chú thích quang học trên ảnh thật.

### Phase 3 — Tinh gọn `canvas-engine.js`, `scroll-choreography.js`, `interactions.js` & `main.js`
- Xóa bỏ vĩnh viễn các hàm vẽ figure (`drawCourtGeometry`, `drawLightingAndAirflow`, `drawVietnamNetwork`, `drawLightArchitecturalGrid`).
- Nâng cấp hiệu ứng **Khai màn bật đèn sân khấu thực tế** ở Scene 01 (đồng bộ hoàn toàn ánh sáng sang Scene 02), **cross-dissolve 3 ảnh sân Sáng→Chiều→Đêm** ở Scene 11, **so sánh lóa đèn thực tế** ở Scene 07 và **chuyển ảnh tổ hợp** ở Scene 13–14.

### Phase 4 — Cập nhật Hard Harness v4.0 (`tests/`) & Nghiệm thu 100% PASS
- Cập nhật `test_static_and_assets.py` (yêu cầu đủ **13 ảnh HD `>= 1024px`** + `scene-03-spin.mp4` + `scene-09-racket.mp4`) và `test_content_contracts.py` (bổ sung **`TM-CONTENT-08`: Zero Coded Figures** cấm `.mat-stack`, `drawVietnamNetwork`, `drawLightingAndAirflow`, `drawCourtGeometry`).
- Chạy `python scripts/verify_gates.py` đạt PASS 100% trước khi bàn giao.
