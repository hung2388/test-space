# ShuttleSlot Flagship — Spec 06: Hard Harness Gates v5.5 (Zero-Photoshop & Sharpness Audit)

> **Version:** 5.5.0  
> **Depends on:** `specs/00-constitution.md` → `specs/05-implementation-plan.md`

---

## 1. Bốn Cổng Kiểm Định Tự Động (`G1` → `G4` · v5.5)

| Gate | Tên cổng | Nội dung kiểm định tự động v5.5 | Tiêu chí PASS |
|---|---|---|---|
| **G1** | **Static, Native HD Assets & Syntax Gate** | Đủ 13 file code lõi; đủ toàn bộ ảnh HD nguyên bản của v5.5 (gồm `s04-arena-banners`, 3 ảnh riêng `s06/s07/s08`, 4 ảnh đồ thuê `S10`, `courtside-drink-bar`, 3 ảnh Mặt trời `S12`, `s13-club-night`, 2 bản đồ OSM, 6 ảnh Avatar hội viên `S16`, 2 ảnh kết màn `S17`); 0 lỗi `node --check`; 100% CSS token hợp lệ | 100% `TM-STATIC-*` PASS |
| **G2** | **v5.5 Choreography, Animal Cards, 6 Avatars & Zero-Coords Gate** | Đủ 17 Scene; khôi phục `#s05-portal-frame` bản 4.0 (xóa `#arena-tour-stage`); `S06/S07/S08` mỗi cảnh có ảnh riêng sắc nét; `S12` có đủ 3 lớp ảnh Mặt trời; `S13` dùng layout Editorial Ledger mới (xóa 4 hộp cũ); **`S14–S15` tuyệt đối 0 có ký hiệu tọa độ `° N` / `° E`**; `S16` có đủ 4 hình khắc linh vật (**`dragon` trên `platinum`**) + **6 thẻ đánh giá có `.quote-card__avatar`** | 100% `TM-CONTENT-*` PASS |
| **G3** | **Local HTTP 200 Smoke Gate** | Toàn bộ local HTTP routes (HTML, CSS, JS, toàn bộ ảnh HD + 6 avatars + video sprite) trả `200 OK` đúng MIME type | 100% `TM-RUNTIME-*` PASS |
| **G4** | **Anti-Blur Scale Guardrail (`<= 1.18x`) & Perf Gate** | Quét `scenes.css` & `scroll-choreography.js` đảm bảo **không có bất kỳ lệnh zoom ảnh nào vượt quá `scale(1.18)`** (`BR-32`); `wheelMultiplier <= 0.70`; DPI `<= 2`; pause khi ẩn tab; cách ly tuyệt đối repo `ShuttleSlot` (`CB-2`) | 100% `TM-PERF-*` PASS |

---

## 2. Các Test Case Đặc Trưng Mới Của Bản v5.5

| Test ID | Quy tắc | Kiểm tra tự động | Kỳ vọng bắt buộc |
|---|---|---|---|
| `TM-CONTENT-10v55` | `BR-26` (`S04–S08`) | Xác minh `#arena-tour-stage` đã bị xóa, `#s05-portal-frame` nằm trong `#scene-05`, và `#scene-06`, `#scene-07`, `#scene-08` mỗi cảnh đều chứa ảnh chuyên biệt riêng (`s06-mat-closeup.jpg`, `s07-lighting-closeup.jpg`, `s08-ac-closeup.jpg`) | 100% khớp |
| `TM-CONTENT-11v55` | `BR-28` & `BR-29` (`S12–S15`) | Xác minh `#scene-12` chứa đủ 3 ảnh Mặt trời (`dawn`, `noon`, `sunset-night`); `#scene-13` chứa `.s13-ledger` (không còn `.s13-cards`); `#scene-14` & `#scene-15` **không chứa chuỗi tọa độ `° N` hay `° E`** | 100% khớp |
| `TM-CONTENT-12v55` | `BR-30` (`S16`) | Xác minh `#scene-16` có đủ 4 linh vật khắc nét (`data-beast="falcon"`, `"panther"`, `"tiger"`, **`"dragon"` trên thẻ `platinum`**) và có **đúng `6` thẻ `.quote-card` mỗi thẻ chứa `<img class="quote-card__avatar">`** | 100% khớp |
| `TM-PERF-03v55` | `BR-32` (Anti-Blur Zoom) | Quét toàn bộ `scroll-choreography.js` & `scenes.css` cấm mọi hệ số `scale` trên ảnh `>= 1.5` (như `2.18`, `1.90`, `2.12` của bản 5.0) | 0 vi phạm |

---

## 3. Bốn Cầu Dao An Toàn (`CB-1` → `CB-4`)
- **CB-1:** Dừng chẩn đoán nếu fail quá 3 lần cùng lỗi.
- **CB-2:** Cách ly tuyệt đối thư mục `ShuttleSlot` gốc.
- **CB-3:** Mở kiểm định bằng mắt (`read_file`) 100% ảnh mới sinh trước khi nhúng vào trang.
- **CB-4 [MỚI v5.5 — Zero-Photoshop Guard]:** Nghiêm cấm tuyệt đối việc viết script Python PIL/OpenCV để cắt ghép, xóa phông hay vẽ chữ lên ảnh. Mọi bức ảnh phải là file xuất gốc 100% từ model tạo ảnh!
