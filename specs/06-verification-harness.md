# ShuttleSlot Flagship — Spec 06: Hard Harness Gates v4.0 (Zero Coded Figures)

> **Version:** 4.0.0  
> **Depends on:** `specs/00-constitution.md` → `specs/05-implementation-plan.md`

---

## 1. Bốn Cổng Kiểm định Cứng (`G1` → `G4` · v4.0)

| Gate | Tên cổng | Nội dung kiểm định v4.0 | Tiêu chí PASS |
|---|---|---|---|
| **G1** | **Static, 13 HD Assets & Syntax Gate** | Đủ 13 file code lõi, đủ **13 ảnh HD (`>= 1024px`)** gồm 05 ảnh mới thay figure code (`opening-arena-dark`, `scale-arena-hall`, `mat-footwork-macro`, `lighting-ceiling-real`, `finale-lit-court`), đủ `scene-03-spin.mp4` & `scene-09-racket.mp4`, 0 Three.js, 0 lỗi `node --check` | 100% `TM-STATIC-*` PASS |
| **G2** | **Constitution, Zero-IT, Brevity & Zero Coded Figures Gate** | Đủ 16 Scene `170vh–195vh`, 0 từ IT, 0 slide bar, 0 resting blur, đạt ngân sách chữ tối giản, **VÀ `TM-CONTENT-08` kiểm định tự động 0 figure code** (cấm `.mat-stack`, `.mat-layer`, `drawCourtGeometry`, `drawLightingAndAirflow`, `drawVietnamNetwork`) | 100% `TM-CONTENT-*` PASS |
| **G3** | **Local HTTP & Runtime Contracts Gate** | Toàn bộ 28+ local HTTP routes (HTML, 5 CSS, 7 JS, 13 ảnh HD, 2+ MP4) trả `200 OK` đúng MIME type | 100% `TM-RUNTIME-*` PASS |
| **G4** | **Performance & Cinema Continuity Audit** | DPI `<= 2`, pause khi ẩn tab, `prefers-reduced-motion`, Trigger-X phóng từ ngoài màn hình ở S03, mở màn bật đèn điện ảnh S01 nối liền S02, 0 file sửa trong repo `ShuttleSlot` (`CB-2`) | 100% `TM-PERF-*` & `CB-2` PASS |

---

## 2. Test Case Bổ Sung Cốt Lõi Của v4.0

| Test ID | Spec Ref | Kiểm tra tự động | Kỳ vọng bắt buộc |
|---|---|---|---|
| `TM-STATIC-02b` | `02` §2.2 | Kiểm tra đủ **13 ảnh HD** trong `assets/images/` (mỗi ảnh `max(w, h) >= 1024px`) + `scene-03-spin.mp4` + `scene-09-racket.mp4` | 100% tồn tại, độ phân giải HD |
| `TM-CONTENT-08` | `BR-24` (**Zero Coded Figures**) | Quét `index.html`, `scenes.css`, `canvas-engine.js` tìm các ký hiệu figure code đã bị loại bỏ (`mat-stack`, `mat-layer`, `drawCourtGeometry`, `drawLightingAndAirflow`, `drawVietnamNetwork`) | **0 kết quả khớp** |
| `TM-CONTENT-09` | `BR-25` (**Cinema Opening**) | Xác minh `#scene-01` chứa ảnh điện ảnh `opening-arena-dark.jpg` (kèm `fetchpriority="high"`) và `#scene-16` chứa `finale-lit-court.jpg` | 100% khớp |

---

## 3. Circuit Breakers (`CB-1` – `CB-3`)
Giữ nguyên 3 Circuit Breakers: **CB-1** (dừng sau 3 lần fail cùng lỗi), **CB-2** (cách ly tuyệt đối repo `ShuttleSlot`), **CB-3** (kiểm định trực quan 100% cả 05 ảnh mới trước khi đưa vào `index.html`).
