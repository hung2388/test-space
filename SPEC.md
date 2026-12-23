# SHUTTLESLOT FLAGSHIP BRAND EXPERIENCE — SPEC-DRIVEN DEVELOPMENT (SDD) INDEX

> **Version:** 4.0.0 *(100% Photographic Cinema Continuity · Zero Coded Figures)*  
> **Status:** `DRAFT v4.0 — CHỜ DUYỆT TRƯỚC KHI IMPLEMENT NÂNG CẤP`  
> **Workspace:** `d:\test\`  
> **Approved Cinema Gold Standard:** Scene 02 (*Nhịp thở*), Scene 03 (*Quả cầu 426 KM/H*), Scene 09 (*Vợt Carbon Studio*)  
> **Reference Project (Read-Only):** `D:\2026.1\Database\Database_lab\ShuttleSlot`

---

## Bước Nhảy Chất Lượng Từ v3.0 → v4.0: Xóa Bỏ 100% "Figure Vẽ Bằng Code"

Sau khi chạy thực tế bản v3.0 và đối chiếu trực tiếp toàn bộ 16 Scene với **Scene 02 (Hơi thở)** và **Scene 03 (Quả cầu 426 KM/H)**, Spec v4.0 khóa cứng chuẩn điện ảnh đồng nhất trên **100% cả 16 Scene**:

1. **Cấm tuyệt đối mọi hình vẽ sơ đồ/figure bằng code (`BR-24`):**
   - **Xóa bỏ khung sân wireframe vẽ nét bằng code** ở **Scene 01, Scene 04, Scene 16** → thay bằng **ảnh điện ảnh nhà thi đấu thật độ phân giải cao** (đặc biệt **Scene 01 Mở đầu** dùng ảnh/video sân đấu tối bật sáng dàn đèn trần, nối liền mạch 100% vào không gian tối ánh Emerald của Scene 02!).
   - **Xóa bỏ 3 hình chữ nhật CSS xếp nghiêng** ở **Scene 06** → thay bằng **ảnh macro nhiếp ảnh thể thao thật** cận cảnh bước chân giày đế gum đáp trên mặt thảm PVC xanh vân tinh thể + 3 điểm chú thích gọn ngay trên ảnh thật.
   - **Xóa bỏ sơ đồ hộp kiến trúc vẽ bằng code** ở **Scene 07** → thay bằng **ảnh kiến trúc ngước trần thật** của nhà thi đấu đèn hành lang 45° + lớp tia sáng dịu/luồng gió mượt phủ lên ảnh thật.
   - **Xóa bỏ đường cong S-curve 10 điểm vẽ bằng code** ở **Scene 13–14** → thay bằng **ảnh không gian tổ hợp thật** kèm lớp định vị tọa độ tối giản sang trọng.
   - **Scene 11 (05:00 — 23:00)** & **Scene 12 (Hiếu khách)** & **Scene 15 (Hội viên)**: tất cả đều đặt trên nền **nhiếp ảnh sân đấu thực tế chuyển ánh sáng Ngày → Hoàng hôn → Đêm** thay vì nền màu trơn đơn điệu!
2. **Vai trò duy nhất của Canvas 60fps (Thuần VFX Ánh sáng & Tốc độ):**
   - Chỉ vẽ hiệu ứng điện ảnh không thể chụp tĩnh: **chùm đèn volumetric bật sáng (S01, S16)**, **dải lưới đàn hồi 40 nút khớp vào lưới thật (S02)**, **28 nét tốc độ 34° + 5 dải slipstream + 2 sóng nén khí + chớp/sóng/48 tia bụi va chạm quanh quả cầu thật (S03)**, và **hạt bụi sáng nhẹ (S15)**.
3. **Đồng bộ Tuyệt đối 13 Ảnh Nghệ thuật HD + 04–05 Video Sprite ngắn:**
   - Đã có sẵn **08 ảnh HD** + **02 Video Sprite đã xong (`scene-03-spin.mp4` ✓, `scene-09-racket.mp4` ✓)**.
   - Bổ sung **05 ảnh điện ảnh HD mới** (Agent tạo bằng Nano Banana) để xóa sạch 100% figure code ở `S01, S04, S06, S07, S16`.
   - Cập nhật [07-video-sprite-production-guide.md](./specs/07-video-sprite-production-guide.md) bổ sung hướng dẫn gen **Video Mở Đầu (`scene-01-lights-on.mp4`)** khi bạn nạp lại token.

---

## Bộ Tài liệu Đặc tả Hoàn chỉnh v4.0 (`specs/00` → `specs/07`)

| Tài liệu | Tiêu đề | Nội dung cốt lõi v4.0 |
|---|---|---|
| [00-constitution.md](./specs/00-constitution.md) | **Project Constitution (v4.0)** | 9 Luật cứng — bổ sung Luật #9 **Zero Coded Figures (100% Photographic Cinema Universe)** |
| [01-brand-and-experience-rules.md](./specs/01-brand-and-experience-rules.md) | **Brand Facts & 25 Experience Rules** | Bổ sung `BR-24` (cấm figure code) & `BR-25` (nối cảnh điện ảnh liền mạch `S01 → S02 → S03`) |
| [02-design-system-and-assets.md](./specs/02-design-system-and-assets.md) | **Design System & 13 HD Photos Registry** | Brief chi tiết **05 ảnh điện ảnh mới** (`opening-arena-dark`, `scale-arena-hall`, `mat-footwork-macro`, `lighting-ceiling-real`, `finale-lit-court`) + 08 ảnh đã có |
| [03-scene-choreography-contracts.md](./specs/03-scene-choreography-contracts.md) | **16-Scene Cinema Contracts (v4.0)** | Đạo diễn lại toàn bộ `S01, S04, S06, S07, S11, S12, S13, S14, S15, S16` đồng chuẩn điện ảnh với `S02` & `S03` |
| [04-canvas-and-js-architecture.md](./specs/04-canvas-and-js-architecture.md) | **Pure-VFX Canvas & Sprite Architecture** | Tinh gọn `canvas-engine.js` chỉ còn **4 mode VFX thuần túy** (bỏ toàn bộ hàm vẽ hộp/sơ đồ/bản đồ giả) |
| [05-implementation-plan.md](./specs/05-implementation-plan.md) | **Phased Upgrade Plan (v4.0)** | Kế hoạch 4 bước sinh 05 ảnh mới → nâng cấp HTML/CSS/JS → kiểm định `G1`–`G4` |
| [06-verification-harness.md](./specs/06-verification-harness.md) | **Hard Harness Gates (`G1`–`G4`) v4.0** | Thêm test tự động xác minh đủ **13 ảnh HD**, **0 figure code**, **0 wireframe court / CSS mat box / coded map** |
| [07-video-sprite-production-guide.md](./specs/07-video-sprite-production-guide.md) | **Video Sprite Production Guide (v4.0)** | Danh sách cập nhật các video bạn gen khi có token (nổi bật nhất: **`scene-01-lights-on.mp4` Mở đầu bật đèn sân** + `scene-10-lounge.mp4`) |
