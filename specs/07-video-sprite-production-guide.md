# ShuttleSlot Flagship — Spec 07: Danh Sách & Prompt Các Video Bạn Gen Trên Gemini / Veo (v4.0)

> **Version:** 4.0.0 *(Bổ sung Video Mở Màn Scene 01 & Cập nhật tiến độ đã xong 2/4 video chính!)*  
> **Mục tiêu:** Khi bạn có lại token Gemini/Veo, đây là danh sách chính xác những clip ngắn đáng giá nhất để nâng toàn bộ web lên chuẩn phim quảng cáo toàn cầu — trong lúc chờ token, **toàn bộ 16 Scene vẫn chạy sắc nét 100% bằng 13 ảnh HD gốc!**

---

## 1. Bảng Tiến độ Video Sprite (Chỉ 04 Video Chính + 01 Tùy Chọn)

| # | Scene | File đích (`d:\test\assets\videos\`) | Ảnh gốc đính kèm | Mức độ | Trạng thái |
|---:|---|---|---|---|---|
| **1** | **Scene 03** *(Quả cầu 426 KM/H)* | `scene-03-spin.mp4` | `shuttle-macro.jpg` | **Bắt buộc** | **ĐÃ XONG ✓** |
| **2** | **Scene 09** *(Vợt Carbon & Giày)* | `scene-09-racket.mp4` | `gear-racket-studio.jpg` | **Khuyên dùng** | **ĐÃ XONG ✓** |
| **3** | **Scene 01** *(MÀN MỞ ĐẦU — Bật đèn sân!)* | **`scene-01-lights-on.mp4`** | `opening-arena-dark.jpg` *(Agent tạo ở Phase 1)* | **Ưu tiên #1** | Chờ token |
| **4** | **Scene 10** *(Quầy Lounge & Ống cầu)* | **`scene-10-lounge.mp4`** | `lounge-shuttle-studio.jpg` *(đã có ✓)* | **Ưu tiên #2** | Chờ token |
| **5** | **Scene 06** *(Mặt thảm PVC Macro)* | `scene-06-mat-step.mp4` | `mat-footwork-macro.jpg` *(Agent tạo ở Phase 1)* | *Tùy chọn* | Chờ token |

*(Lưu ý: **Scene 02 Vận động viên** giữ nguyên **ảnh gốc HD `hero-silhouette.jpg`** đã chốt vì nét vượt trội so với video 720p toàn màn hình; **Scene 05, 07, 08, 11–16** đều chạy ảnh điện ảnh HD sắc nét tuyệt đối!)*

---

## 2. Prompt Copy-Paste Chuẩn Tạo Video Cho 3 Clip Còn Lại

> **Nhắc lại 2 lưu ý quan trọng khi gửi Gemini:**
> 1. Bấm chọn sẵn công cụ **`Create videos` / `Tạo video`** (`Landscape 16:9`) trước khi gửi.
> 2. Tải đúng ảnh gốc lên kèm prompt bắt đầu bằng **`Animate this image into...`** (không dùng từ `sprite`/`pixel` để tránh bị hiểu nhầm thành tạo ảnh).

---

### Ưu tiên #1 — `scene-01-lights-on.mp4` *(Màn Xuất Hiện Mở Đầu — Bật Dàn Đèn Sân Đấu!)*
- **Ảnh gốc đính kèm:** `d:\test\assets\images\opening-arena-dark.jpg` *(sẽ có ngay sau khi bạn duyệt v4.0 để mình tạo ở Phase 1)*
- **Prompt copy-paste:**
  > `Animate this image into a dramatic, cinematic slow-motion video. Strictly locked-off low-angle static camera looking down the dark obsidian indoor badminton court. Starting slightly dimmer in calm pre-match darkness, the overhead stadium floodlights smoothly ignite and brighten into crisp emerald-tinted white volumetric beams cutting gently through faint drifting arena mist, illuminating the emerald PVC court surface and taut white net with a sleek luxury glow. Keep the court, net, and architecture completely still and sharp with 15% dark breathing space around the edges. Photorealistic Nike sports commercial cinematography, zero people, zero camera shake, zero text, zero logos.`
- **Hiệu quả:** Biến giây đầu tiên mở trang web thành **một cú bật đèn nhà thi đấu thật sự nổi da gà**, nối mượt trực tiếp sang bóng dáng vận động viên ở Scene 02!

---

### Ưu tiên #2 — `scene-10-lounge.mp4` *(Scene 10: Hơi Lạnh & Nắng Chiều Quầy Tiếp Sức)*
- **Ảnh gốc đính kèm:** [lounge-shuttle-studio.jpg](file:///d:/test/assets/images/lounge-shuttle-studio.jpg) *(đã có sẵn!)*
- **Prompt copy-paste:**
  > `Animate this image into a smooth, seamless looping luxury lifestyle studio video. Strictly locked-off static tripod camera, zero camera movement, keep the emerald-and-white shuttlecock tube, two white feather shuttlecocks, chilled frosted glass electrolyte bottle, and rolled white cotton towel completely stationary in the exact same position. Delicate cool condensation mist rises gently around the chilled bottle while fine golden late-afternoon dust motes drift slowly across the diagonal sunbeam, looping smoothly back to the starting frame. Photorealistic Aesop-style commercial still life, no sudden motion, zero text, zero logos.`
- **Cách hiển thị:** Khung `min(620px, 100%)` tỷ lệ `16:9` (y hệt `scene-09-racket.mp4` vừa test cực nét!).

---

### Tùy chọn #3 — `scene-06-mat-step.mp4` *(Scene 06: Cận Cảnh Độ Đàn Hồi Mặt Thảm PVC)*
- **Ảnh gốc đính kèm:** `d:\test\assets\images\mat-footwork-macro.jpg` *(sẽ có ngay ở Phase 1)*
- **Prompt copy-paste:**
  > `Animate this image into an ultra-crisp, subtle slow-motion studio sports video. Locked-off low-angle macro camera focused closely on the white gum-sole badminton shoe planted firmly on the textured emerald green PVC court surface beside the crisp white line. Show only a very subtle, realistic weight-shift compression where the elastic emerald PVC mat cushions gently beneath the gum sole and rebounds smoothly back to flat, with crisp bright architectural daylight unchanged. No wild foot movement, no camera shake, photorealistic footwear commercial macro, zero text, zero logos.`

---

## 3. Quy trình Ghép Tự Động
Mỗi khi bạn gen xong clip nào (có hoặc không có logo góc) và tải vào `C:\Users\vusin\Downloads\`, chỉ cần nhắn mình một câu — mình sẽ kiểm tra chất lượng, căn tỷ lệ khung sắc nét không upscale và ghép tự động vào đúng Scene ngay lập tức!
