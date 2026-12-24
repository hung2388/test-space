# ShuttleSlot Flagship — Spec 05: Phased Upgrade Plan to v5.5 (Zero-Photoshop Native Quality)

> **Version:** 5.5.0  
> **Depends on:** `specs/00-constitution.md` → `specs/04-canvas-and-js-architecture.md`  
> **Hard Rule (`CB-4`):** Tuyệt đối KHÔNG dùng Python PIL / Photoshop cắt ghép ảnh thay thế nếu Nano Banana hết quota. Chỉ sử dụng ảnh gen nguyên bản một lần từ đầu!

---

## 1. Lộ Trình Triển Khai 4 Pha (v5.0 → v5.5)

```mermaid
flowchart LR
    P1["Phase 1<br/>Gen Nguyên Bản 100% Bộ Ảnh Mới<br/>(Nano Banana Single-Pass:<br/>S04, S06-08, S10-13, 6 Avatar, S17)"] --> P2["Phase 2<br/>Cập Nhật HTML & CSS v5.5<br/>(S01 & Portal v4.0, S13 Editorial,<br/>Thẻ Khắc Linh Vật + 6 Review Avatar)"]
    P2 --> P3["Phase 3<br/>Cập Nhật JS & Canvas v5.5<br/>(Zoom PA1 <=1.14x, Solar Arc 3 Ảnh,<br/>Bỏ Tọa Độ GPS S14-S15)"]
    P3 --> P4["Phase 4<br/>Kiểm Định Hard Harness v5.5<br/>(Zero Photoshop · Zero Coords ·<br/>Max Scale <=1.18 · 100% PASS)"]
```

---

## 2. Chi Tiết Thực Thi Từng Pha

### Phase 1 — Gen Mới Nguyên Bản Toàn Bộ Ảnh Thiếu / Ảnh Từng Bị Cắt Ghép (Zero Photoshop!)
1. **Xóa bỏ các file từng ghép bằng PIL ở bản 5.0:** Thay mới hoàn toàn bằng ảnh **Single-Pass Native Nano Banana**:
   - **Cụm Kiến trúc & Phương án 1 (`4 ảnh`):** `s04-arena-banners.jpg` (nhà thi đấu có bạt trần gen mới nguyên tấm), `s06-mat-closeup.jpg` (cận cảnh thảm PVC), `s07-lighting-closeup.jpg` (cận cảnh đèn hành lang 45°), `s08-ac-closeup.jpg` (cận cảnh điều hòa âm vách).
   - **Cụm Đồ thuê & Quầy pha chế (`3 ảnh`):** `gear-rackets-branded.jpg` (gen native), `gear-towel-lining.jpg` (gen native), và **`courtside-drink-bar.jpg`** (quầy pha chế kiểu quán trà sữa có nhân viên + máy bán tự động).
   - **Cụm 3 Ảnh Mặt trời Mọc → Trưa → Lặn (`3 ảnh` cho `S12`):** `s12-sun-01-dawn.jpg`, `s12-sun-02-noon.jpg`, `s12-sun-03-sunset-night.jpg`.
   - **Cụm Cộng đồng CLB, 6 Avatar & Kết màn nắm vợt (`8 ảnh`):** `s13-club-night.jpg`, 06 ảnh chân dung `avatar-01.jpg`..`avatar-06.jpg` (hoặc tạo theo từng cặp gọn nhẹ), cùng cặp ảnh kết màn nguyên bản **`finale-hand-poised.jpg`** & **`finale-hand-gripped.jpg`**.
2. **Circuit Breaker `CB-4` (Chống Quota Fallback Giả):** Nếu model Nano Banana báo chạm ngưỡng quota `429` khi đang gen dở, **dừng ngay và gửi danh sách đúng những ảnh còn lại kèm prompt chuẩn** để bạn gen trực tiếp trên Gemini Web hoặc chờ reset — **tuyệt đối không chạy script PIL cắt ghép ảnh tạm làm vỡ nét!**

### Phase 2 — Nâng Cấp Giao Diện `index.html`, `components.css` & `scenes.css`
- Khôi phục cấu trúc DOM & CSS của **`S01`** và **`#s05-portal-frame` (`S04 → S05`)** về đúng chuẩn mượt của bản `4.0`.
- Dựng khung ảnh riêng sắc nét + hiệu ứng ống kính cho **`S06`**, **`S07`**, **`S08`** theo Phương án 1.
- Dựng sân khấu 3 lớp ảnh Mặt trời cho **`S12`** và thiết kế mới hoàn toàn **`S13`** theo bố cục **Editorial Split Poster + Bảng chỉ số Hairline Ledger**.
- Xóa toàn bộ hiển thị tọa độ GPS trên **`S14` & `S15`**.
- Thiết kế lớp **SVG Khắc Nét Kim Loại 4 Linh Vật** (`Chim Ưng`, `Báo Đen`, `Mãnh Hổ`, **`Rồng` trên thẻ `Platinum`**), đẩy cao hàng 4 thẻ ở **`S16`** và dựng lưới **06 thẻ đánh giá khách hàng có ảnh Avatar tròn** ở nửa dưới.

### Phase 3 — Nâng Cấp `canvas-engine.js`, `scroll-choreography.js`, `config.js` & `main.js`
- Đưa `playOpeningLightsIgnition` và `tl01`, `tl05` về đúng đường cong mượt mà của bản `4.0`.
- Cài đặt animation `Zoom-In / Tilt-Up / Sideways-Pan` biên độ nét an toàn (`<= 1.14x`) cho `S06–S08`.
- Thay mode `net-rally-20s` bằng `solar-arc` hòa quyện cùng 3 bức ảnh Bình minh → Trưa → Hoàng hôn/Đêm ở `S12`.

### Phase 4 — Cập Nhật & Chạy Hard Harness `v5.5` (`G1 → G4` 100% PASS)
- Kiểm tra tự động 0 tọa độ GPS ở `S14–S15`, 0 phóng đại quá `1.18x`, đủ 4 hình khắc linh vật (`falcon`, `panther`, `tiger`, `dragon`), đủ 6 đánh giá có avatar, và 100% ảnh đạt độ phân giải HD sắc nét.
