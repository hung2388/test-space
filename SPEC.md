# ShuttleSlot Flagship Corporate Experience — Master Specification (v5.1.0)

> **Version:** `5.1.0 — Full-Depth Director's Cut (High-Craft Recovery & Complete Rewrite)`
> **Workspace:** `d:\test\` *(Cô lập 100% khỏi `D:\2026.1\Database\Database_lab\ShuttleSlot`)*
> **Trạng thái:** **`CHỜ USER DUYỆT SPEC`** — Chưa triển khai code cho đến khi bạn xác nhận toàn bộ thiết kế dưới đây.

---

## 1. Tự Kiểm Điểm Các Lỗi Cần Triệt Tiêu Từ Bản Nháp Trước
Trước khi bước sang bản triển khai mới, Spec v5.1 khóa cứng các lỗi đã gây suy giảm chất lượng trước đó:

| # | Lỗi nghiêm trọng ở bản nháp trước | Biện pháp triệt tiêu bắt buộc trong Spec v5.1 |
| :--- | :--- | :--- |
| **1** | Gõ nhầm biến CSS (`--emerald`, `--lime` không tồn tại trong `tokens.css`) và cắt bỏ hơn 800 dòng CSS tinh xảo của v4.0 → mất màu thương hiệu & tụt độ hoàn thiện. | Khóa luật **`BR-31`**: Dùng 100% biến chuẩn trong `tokens.css` (`--accent-emerald`, `--accent-shuttle-lime`, `--tier-*-bg`, ...), giữ nguyên toàn bộ độ sâu ánh sáng, vignette, glassmorphism và typography của bản chuẩn. |
| **2** | Dùng Python PIL vẽ 3 hộp chữ nhật đè lên trần `arena-panorama.jpg` → nhìn giả như dán sticker. | **XÓA NGAY** file vẽ bằng PIL. Khóa luật **`BR-30`**: Cấm tuyệt đối dùng code vẽ hộp/text dán lên ảnh chụp thật; `arena-panorama-branded.jpg` **bắt buộc** tạo bằng AI Image Edit thật, phối cảnh 1-point perspective và ánh sáng khớp trần nhà thi đấu. |
| **3** | Phá hỏng hiệu ứng cú đập S03 đã duyệt ở prototype (mất mặt sân 3D perspective, mất 5 slipstream ribbons, 2 shock chevrons, 48 sparks). | Khôi phục **nguyên vẹn 100%** engine Canvas Smash của `prototype.js`, chỉ nâng cấp vị trí HUD (`426 KM/H` xuống Center-Bottom, `0.15s` đủ câu lên Top-Right, bỏ `5.0G` & `16 lông ngỗng`). |
| **4** | Cắt nền PNG S10 bị trắng đặc lòng mặt lưới vợt, dính nền xám đáy ống cầu G100 và ăn mất nửa lông quả cầu. | Tách nền chuẩn Alpha-Matting: đục trong suốt **cả lòng mặt vợt** (hoặc dùng bản vợt có logo Li-Ning Axforce theo lựa chọn của bạn), cắt sát ống G100 sạch đáy, và tách quả cầu lông ngỗng nguyên vẹn không mẻ một sợi lông. |
| **5** | Cú máy S05 → S06 → S07 → S08 bị cắt cụt (hard cut) giữa các `<section>` rời nhau. | Dùng kiến trúc **Single Continuous Camera Viewport** cho cụm 4 scene S05–S08: cùng một khung chiếu liên tục — chữ S05 tan → zoom thẳng xuống mặt sân gần nhất (S06) → ngẩng lên dàn đèn trần (S07) → pan ngang soi cửa gió điều hòa (S08). |
| **6** | S12 dùng lưới CSS ô vuông `linear-gradient` + ảnh PNG trôi ngang cứng đờ. | Thay bằng nền **ảnh chụp thật cận mép lưới** (`net-edge-closeup.jpg`) + **Canvas Physics Rally 20 giây** (đúng quỹ đạo khí động học phông cao, smash, bỏ nhỏ, ve cầu — 0 người, 0 vợt) làm fallback cho video `scene-12-net-rally.mp4`. |
| **7** | S15 thẻ hội viên làm thô, mất ánh kim & mất trích dẫn tay vợt; S16 chữ/CTA dễ đè lên vùng bàn tay và cây vợt. | Thiết kế lại 4 thẻ hội viên dạng **Portrait Metallic Cards** đầy đặn không trống trải (dùng đúng shader kim loại trong `tokens.css`) + giữ 3 trích dẫn tay vợt. Ở S16, đặt toàn bộ chữ & CTA vào khoảng tối phía trên để **lộ trọn 100% bàn tay & bộ vợt-cầu-khăn ở nửa dưới**. |

---

## 2. Bản Đồ Tổng Thể 16 Scene (`#scene-01` → `#scene-16`)

| Scene | Độ dài | Theme | Tóm tắt đạo diễn & điểm nhấn v5.1 |
| :--- | :--- | :--- | :--- |
| **`#scene-01`** | `180vh` | `dark` | **Màn đen xì → *Cạch!* đèn rọi hình nón bật chiếu xuống sân thật (`court-competition.jpg`) → Chữ mới vào (bỏ *"nghi thức"*) → Cuối trang đèn tắt phụt chìm lại màn đen xì.** |
| **`#scene-02`** | `185vh` | `dark` | **Từ màn đen cuối S01, ảnh `hero-silhouette.jpg` (đứng yên 100%, bỏ dây lưới interactive) nổi lên trước → Chữ *"Hơi thở của sự tập trung."* mới hiện sau.** |
| **`#scene-03`** | `175vh` | `dark` | **Full Prototype 426 KM/H Smash VFX** · **`426 KM/H`** lớn ở **Center-Bottom** cực rõ · **`0.15 giây phản xạ`** viết đủ câu ở Top-Right · **Xóa** `5.0G` & `16 lông ngỗng`. |
| **`#scene-04`** | `190vh` | `dark` | Quy mô thương hiệu trên nền **`arena-panorama-branded.jpg`** (ảnh cũ `arena-panorama.jpg` giữ nguyên gốc, bản edit AI treo thêm bạt logo SHUTTLESLOT trên trần). |
| **`#scene-05`** | `180vh` | `light` | Toàn cảnh **`arena-panorama-branded.jpg`** mở full-bleed · **KHÔNG có animation out cho ảnh**, cuối scene **chỉ chữ tan biến** để nối liền vào S06. |
| **`#scene-06`** | `180vh` | `light` | **Xóa ảnh S06 cũ.** Tiếp nối khung hình S05: Camera **zoom thẳng sâu vào mặt sân gần nhất ngay trước mặt** → hiện thông tin mặt sân chuẩn thi đấu quốc tế BWF. |
| **`#scene-07`** | `180vh` | `light` | Tiếp nối góc đang cúi xuống sân ở S06: Camera **ngẩng lên trần** (`ceiling-lights-branded.jpg`) focus vào **hệ thống đèn LED chống chói** + thanh so sánh chói/chống chói. |
| **`#scene-08`** | `175vh` | `light` | *(Tách mới)* Tiếp nối từ đèn ở S07: Camera **quay ngang (pan)** soi **hệ thống điều hòa không tạt gió** (`arena-ac-system.jpg`). |
| **`#scene-09`** | `190vh` | `light` | *(Đẩy từ S08 cũ)* 3 hạng sân kèm Hotspot tương tác: **Standard Arena dùng luôn `arena-panorama-branded.jpg`**, VIP (`court-vip.jpg`), Competition (`court-competition.jpg`). |
| **`#scene-10`** | `185vh` | `dark` | *(Đẩy từ S09 cũ)* **Cho thuê vợt, giày chính hãng.** **Text ở giữa**; trái & phải nổi **floating cutouts PNG** sắc nét: **Vợt Li-Ning Axforce**, **Giày đế gum**, **Ống cầu G100 + 3 quả cầu rơi ra ngoài**, **Khăn lau**. |
| **`#scene-11`** | `180vh` | `light` | *(Đẩy từ S10 cũ)* **Quầy đồ uống & Máy bán hàng tự động** (`lounge-bar-vending.jpg` — nhân viên đứng pha chế như quán trà sữa + máy bán hàng tự động liền quầy). |
| **`#scene-12`** | `185vh` | `dark` | *(Đẩy từ S11 cũ)* **Mép lưới POV · Cầu bay 20 giây đủ thể loại** (phông cao, smash, bỏ nhỏ, ve cầu — **0 người, 0 vợt**) + giảm độ nhạy cuộn toàn trang (`wheelMultiplier: 0.55`). |
| **`#scene-13`** | `175vh` | `dark` | *(Đẩy từ S12 cũ)* Đổi copy mới đậm chất thể thao, ngắn gọn về đặt sân linh hoạt 30 phút, giữ sân cố định CLB, đổi giờ không phiền. |
| **`#scene-14`** | `185vh` | `dark` | *(Gộp S13–S14 cũ)* **Bản đồ địa lý thật (Leaflet Dark)** có **3 Pin tọa độ phát sáng** + **Ảnh sân thật** + **Thông tin chi tiết từng tổ hợp** (Bách Khoa, Cầu Giấy, Phú Mỹ Hưng). |
| **`#scene-15`** | `185vh` | `dark` | **Thiết kế lại 4 thẻ Hội viên kim loại đầy đặn** (Bronze / Silver / Gold / Platinum — không để khoảng trống) + 3 trích dẫn tay vợt thực tế. |
| **`#scene-16`** | `180vh` | `dark` | **Bàn tay từ bóng tối nắm lấy vợt:** Bên phải bộ đồ từ S10 (vợt, ống cầu, cầu, khăn), bên trái bàn tay thò từ bóng tối ra sáng; **bấm *"Đặt sân ngay hôm nay"* → bàn tay nắm chặt vào vợt (~0.7s) rồi mới mở trang đặt sân.** |

---

## 3. Bộ Tài Liệu Spec v5.1 Chi Tiết
1. [`specs/00-constitution.md`](specs/00-constitution.md) — Hiến pháp bất biến dự án.
2. [`specs/01-brand-and-experience-rules.md`](specs/01-brand-and-experience-rules.md) — Toàn bộ luật thương hiệu & kỹ thuật (`BR-01` → `BR-31`).
3. [`specs/02-design-system-and-assets.md`](specs/02-design-system-and-assets.md) — Bảng Audit thực tế từng ảnh/PNG & quy chuẩn tài nguyên v5.1.
4. [`specs/03-scene-choreography-contracts.md`](specs/03-scene-choreography-contracts.md) — Kịch bản đạo diễn cực chi tiết 16 scene (Copy, Layout, Timeline, Camera).
5. [`specs/04-canvas-and-js-architecture.md`](specs/04-canvas-and-js-architecture.md) — Kiến trúc JS/Canvas/Single Camera Viewport/Physics Rally/Leaflet Map/Hand-Grab CTA.
6. [`specs/05-implementation-plan.md`](specs/05-implementation-plan.md) — Lộ trình triển khai 4 Phase có Cổng kiểm tra trực quan bằng mắt (`Visual QA Gate`).
7. [`specs/06-verification-harness.md`](specs/06-verification-harness.md) — Bộ kiểm định tự động Hard Harness (`G1`–`G4`).
8. [`specs/07-video-sprite-production-guide.md`](specs/07-video-sprite-production-guide.md) — Bộ Prompt chuẩn để tạo ảnh AI-edit bạt trần, ảnh mép lưới thật, và video Veo 20s / Hand-Grab.
