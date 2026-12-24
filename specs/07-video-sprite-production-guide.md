# ShuttleSlot Flagship — Spec 07: Hướng Dẫn Video Sprite Tùy Chọn Cho Bản v5.5 (Gemini / Veo)

> **Version:** 5.5.0 *(Đồng bộ với Luật Zero-Photoshop & Hành trình 3 Ảnh Mặt Trời Scene 12)*  
> **Lưu ý:** Như bạn đã chốt cho bản v5.5, **Scene 12 hiện tại chạy bằng bộ 3 ảnh tĩnh Mặt trời Mọc → Trưa → Lặn (chưa làm video)**. Toàn bộ 17 Scene của bản v5.5 vận hành sắc nét 100% bằng ảnh Native Nano Banana HD + `scene-03-spin.mp4` đã có sẵn.

---

## 1. Bảng Video Sprite Hiện Có & Tùy Chọn Mở Rộng Sau Này

| # | Scene v5.5 | File đích (`d:\test\assets\videos\`) | Trạng thái | Ghi chú trong bản v5.5 |
|---:|---|---|---|---|
| **1** | **Scene 03** *(Quả cầu 426 KM/H)* | `scene-03-spin.mp4` | **ĐÃ CÓ & ĐANG CHẠY ✓** | Giữ nguyên làm quả cầu xoáy tốc độ cao cho cú smash `426 KM/H`. |
| **2** | **Scene 17** *(Bàn tay nắm chặt cán vợt khi bấm Đặt sân)* | `scene-17-hand-grip.mp4` | *Tùy chọn cao cấp nhất* | Bản v5.5 sẽ gen mới nguyên bản 2 ảnh sắc nét `finale-hand-poised.jpg` & `finale-hand-gripped.jpg` (0 Photoshop!). Nếu sau này bạn muốn chuyển động nắm tay mượt như quay máy cơ 60fps, dùng `finale-hand-poised.jpg` đẩy lên Veo sẽ cực kỳ xuất sắc. |
| **3** | **Scene 11** *(Quầy pha chế đồ uống & máy bán tự động)* | `scene-11-drink-bar.mp4` | *Tùy chọn* | Tạo chuyển động nhẹ nhân viên pha chế tại quầy từ ảnh gốc `courtside-drink-bar.jpg`. |
| **4** | **Scene 12** *(Tương lai nếu muốn nâng từ 3 ảnh lên Video)* | `scene-12-timelapse.mp4` | *Để dành cho bản sau* | Hiện tại v5.5 **dùng 3 ảnh Mặt trời Mọc → Trưa → Lặn** theo đúng chỉ đạo chưa làm video ở cảnh 12. |

---

## 2. Prompt Veo Chuẩn Cho `scene-17-hand-grip.mp4` (Khi Cần Sau Này)

- **Ảnh gốc đính kèm:** `d:\test\assets\images\finale-hand-poised.jpg` *(bản gen mới nguyên bản 100% ở Phase 1 v5.5)*
- **Prompt copy-paste:**
  > `Animate this image into a razor-sharp, high-impact cinematic sports commercial clip. Strictly locked-off tripod camera. Keep the badminton racket head, red shuttlecock tube, white feather shuttlecocks, and folded sport towel on the right side completely still under the dramatic overhead spotlight on the dark obsidian surface. The athlete's open hand on the left swiftly reaches forward and firmly wraps tightly around the white grip handle of the badminton racket with confident athletic tension. Photorealistic Nike sports cinematography, zero camera shake, zero text, zero watermarks.`
