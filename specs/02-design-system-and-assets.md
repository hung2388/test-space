# 02 — Design System & Audited Asset Registry (v5.1.0)

## 1. Design Tokens Chuẩn (Khóa theo `assets/css/tokens.css`)
Mọi file CSS ở bản v5.1 **bắt buộc** dùng đúng các biến sau (kiểm tra tự động trong Hard Harness):
- **Dark Surfaces:** `--bg-obsidian` (`#05080f`), `--bg-arena-deep` (`#060c14`), `--surface-dark-glass`, `--surface-dark-elevated`, `--border-dark-hairline`, `--text-dark-primary`, `--text-dark-secondary`.
- **Light Surfaces:** `--bg-porcelain` (`#f4f7f5`), `--surface-light-card`, `--surface-light-glass`, `--border-light-hairline`, `--text-light-primary`, `--text-light-secondary`.
- **Brand Accents:** `--accent-emerald` (`#10b981`), `--accent-emerald-bright` (`#34d399`), `--accent-emerald-deep` (`#059669`), `--accent-shuttle-lime` (`#d9f99d`), `--accent-gold` (`#f59e0b`).
- **Metallic Tier Shaders (S15):** `--tier-bronze-bg`, `--tier-silver-bg`, `--tier-gold-bg`, `--tier-platinum-bg`.

---

## 2. Kết Quả Audit Thực Tế Toàn Bộ Ảnh & Cutout (Đã Kiểm Tra Bằng Mắt)

### A. Ảnh ĐẠT CHUẨN 9.5–10/10 — GIỮ NGUYÊN DÙNG CHÍNH THỨC
| Asset Path | Đánh giá trực quan | Dùng tại Scene |
| :--- | :--- | :--- |
| `assets/images/court-competition.jpg` | **10/10** — Nhà thi đấu tối sắc nét, sân trung tâm ấn tượng | **S01** (giữ nguyên theo yêu cầu), **S09** (Competition), **S14** (Bách Khoa), **S15** (Nền đêm) |
| `assets/images/hero-silhouette.jpg` | **10/10** — Chân dung vận động viên giữ nhịp thở chuẩn prototype | **S02** (Ảnh tĩnh đứng yên 100%) |
| `assets/images/shuttle-macro.jpg` | **10/10** — Fallback macro cầu lông ngỗng | **S03** (Fallback cho `scene-03-spin.mp4`) |
| `assets/images/arena-panorama.jpg` | **10/10** — Ảnh gốc nhà thi đấu trần gỗ-thép đối xứng | **Bảo toàn nguyên gốc** làm nguồn để AI edit bản có bạt logo |
| `assets/images/ceiling-lights-branded.jpg` | **9.5/10** — Góc ngẩng từ sân lên trần thấy 2 dãy LED chống chói + bạt SHUTTLESLOT | **S07** (Ánh sáng chống chói) |
| `assets/images/arena-ac-system.jpg` | **9.5/10** — Tường cách âm tối & dãy khe cửa gió linear HVAC sắc nét | **S08** (Điều hòa không tạt gió) |
| `assets/images/court-vip.jpg` | **10/10** — Sân VIP sang trọng | **S09** (VIP), **S13** (Nền), **S14** (Phú Mỹ Hưng) |
| `assets/images/court-standard.jpg` | **10/10** — Sân Standard chuẩn thi đấu | **S14** (Cầu Giấy) |
| `assets/images/lounge-bar-vending.jpg` | **10/10** — Quầy trà sữa/đồ uống có nhân viên pha chế + máy bán hàng tự động liền kề + sân phía sau kính | **S11** (Quầy đồ uống & Máy bán hàng) |
| `assets/images/finale-hand-ready.jpg` | **10/10** — Đúng 100% kịch bản: phải là vợt đen-xanh + ống cầu đỏ + cầu + khăn, trái là tay từ bóng tối vươn ra sắp bắt cán vợt | **S16** (Trạng thái chờ) |
| `assets/images/finale-hand-grab.jpg` | **10/10** — Khớp góc máy 99.9% với `finale-hand-ready.jpg`, bàn tay đã nắm chặt lấy cán vợt trắng | **S16** (Trạng thái kích hoạt khi bấm CTA) |
| `assets/images/cutouts/shoes-pro.png` | **10/10** — Giày cầu lông xanh-đen-trắng đế gum, cắt nền sạch hoàn hảo | **S10** (Floating trái dưới) |
| `assets/images/cutouts/towel-sport.png` | **10/10** — Khăn lau xanh đậm-đen viền trắng gấp gọn, cắt nền sạch hoàn hảo | **S10** (Floating phải dưới) |

### B. Ảnh / Cutout BỊ LỖI Ở BẢN NHÁP — PHẢI XÓA & LÀM LẠI SẠCH Ở PHASE 1
| Asset Path | Lỗi đã phát hiện khi kiểm tra bằng mắt | Cách xử lý bắt buộc trong v5.1 |
| :--- | :--- | :--- |
| `assets/images/arena-panorama-branded.jpg` | **LỖI NẶNG:** Vẽ 3 hộp chữ nhật bằng PIL nhìn giả như dán Paint. | **XÓA BỎ.** Chạy **AI Image Edit thật** trực tiếp trên `arena-panorama.jpg` để treo các tấm bạt căng quảng cáo logo `SHUTTLESLOT` dọc giàn kèo thép trên trần, đúng phối cảnh tụ điểm và ánh sáng ấm-trầm của ảnh gốc. |
| `assets/images/cutouts/racket-lining.png` | **LỖI:** Vùng bên trong khung vợt (lòng lưới) bị trắng đặc như miếng bìa. | **LÀM LẠI.** Tách trong suốt **cả nền ngoài lẫn lòng khung vợt** (từ ảnh user upload `media_1798016704914_b48b0d5f.png`), khử viền trắng bằng alpha feathering 1px — *(hoặc dùng bản `media_1798016712786_c19f4b52.jpg` có bìa logo LI-NING AXFORCE nếu bạn thích lộ rõ chữ thương hiệu)*. |
| `assets/images/cutouts/tube-g100.png` | **LỖI:** Đáy ống còn dính mảnh nền xám và mép cầu bên cạnh. | **LÀM LẠI.** Cắt mặt nạ hình trụ chính xác theo thân ống đỏ G100, loại bỏ 100% nền xám & mép thừa. |
| `assets/images/cutouts/shuttle-drop-1.png` & `shuttle-drop-2.png` | **LỖI NẶNG:** Quả cầu 1 bị ăn mất nửa lông trắng; quả cầu 2 còn nguyên nền xám + vệt đỏ ống cầu. | **XÓA BỎ.** Tạo 01 ảnh quả cầu lông ngỗng chuẩn trên **nền xanh chroma-key hoặc đen thuần** rồi tách nền alpha-matting sắc nét giữ nguyên 100% từng sợi lông trắng → dùng chung cho **3 quả cầu rơi ra từ miệng ống G100 (S10)** và **quả cầu bay vật lý ở S12**. |
| `assets/images/net-edge-closeup.jpg` *(MỚI)* | Bản nháp S12 dùng lưới CSS ô vuông rẻ tiền. | **TẠO MỚI** ảnh chụp thật cận cảnh mép lưới cầu lông trong nhà thi đấu tối, bokeh sâu, **0 người, 0 vợt**, làm nền nhiếp ảnh thật cho S12 (và làm ảnh nguồn đầu vào nếu bạn muốn gen video Veo `scene-12-net-rally.mp4`). |

### C. Video Sprites (Auto-Detect qua `sprite-loader.js`)
| Video Path | Trạng thái | Vai trò |
| :--- | :--- | :--- |
| `assets/videos/scene-03-spin.mp4` | **ĐÃ CÓ (`3.55 MB`)** | Quả cầu lông thật xoáy trên nền `#000000` (S03 Trigger-X). |
| `assets/videos/scene-12-net-rally.mp4` | **Chờ user gen sau** *(có fallback nhiếp ảnh `net-edge-closeup.jpg` + Canvas Physics Rally 20s)* | Video ~20s góc máy cố định mép lưới, cầu bay đủ 4 thể loại, 0 người, 0 vợt. |
| `assets/videos/scene-16-grab.mp4` | **Tùy chọn (Chờ user gen sau)** *(đã có sẵn cặp ảnh 10/10 `finale-hand-ready.jpg` → `finale-hand-grab.jpg`)* | Clip ngắn bàn tay nắm chặt cán vợt khi click CTA. |
