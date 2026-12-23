# 07 — AI Image Editing & Veo Video Production Guide (v5.1.0)

## 1. Ảnh AI Cần Tạo / Chỉnh Sửa Ở Phase 1 (Đã Lọc Sạch Các Ảnh Đã Đạt 10/10)

> Các ảnh **ĐÃ ĐẠT 10/10 & KHÔNG CẦN LÀM LẠI**:
> `court-competition.jpg` (S01), `hero-silhouette.jpg` (S02), `ceiling-lights-branded.jpg` (S07), `arena-ac-system.jpg` (S08), `lounge-bar-vending.jpg` (S11), `finale-hand-ready.jpg` & `finale-hand-grab.jpg` (S16), `shoes-pro.png` & `towel-sport.png` (S10).

### A. S04, S05, S06, S09 — Edit Thêm Bạt Logo Trên Trần Từ Chính Ảnh Gốc (`arena-panorama-branded.jpg`)
- **Ảnh nguồn bắt buộc:** `d:\test\assets\images\arena-panorama.jpg` *(giữ nguyên ảnh gốc, KHÔNG xóa)*.
- **Prompt AI Image Edit:**
  > Edit this exact indoor badminton arena photograph without altering the green courts, wood-and-concrete side walls, lighting, or symmetrical one-point perspective. Hang 3 to 4 sleek, realistic architectural tensioned fabric advertising banners in proper 1-point perspective along the upper dark steel ceiling trusses down the length of the hall. Each banner has a matte deep-obsidian and emerald fabric texture with clean white minimalist "SHUTTLESLOT" lettering, realistic metal suspension wires, subtle fabric creases, and natural warm-neutral arena lighting matching the wood and concrete ceiling. Photorealistic commercial architectural photography.

### B. S12 — Ảnh Thật Siêu Cận Mép Lưới (Làm Nền S12 & Ảnh Nguồn Gen Video 20s) (`net-edge-closeup.jpg`)
- **Prompt AI Generation:**
  > Ultra-sharp 16:9 side-angle close-up photograph right at the edge of a taut white badminton net top tape and fine dark net mesh inside a dark moody championship arena. Dramatic soft emerald-tinted overhead stadium spotlighting with deep dark blurred arena bokeh in the background. Completely empty frame with NO players, NO rackets, and NO shuttlecocks. Shallow depth of field, cinematic sports photography.

### C. S10 & S12 — Quả Cầu Lông Ngỗng Đơn Lẻ Trên Nền Chroma Xanh Để Tách Nền Hoàn Hảo (`shuttle-clean.png`)
- **Prompt AI Generation:**
  > Crisp studio macro product photograph of a single authentic white goose-feather badminton shuttlecock with natural cork base and black band, angled at 35 degrees, evenly lit, isolated on a flat uniform solid chroma-key bright green #00FF00 background with zero shadows. Every individual white feather strand is razor-sharp.

---

## 2. Video Veo Tùy Chọn (Bạn Có Thể Gen Sau Thả Vào `d:\test\assets\videos\`)

### A. S12 — Video 20 Giây Mép Lưới, Cầu Bay Đủ Thể Loại (`scene-12-net-rally.mp4`)
- **Ảnh đầu vào khuyến nghị:** `d:\test\assets\images\net-edge-closeup.jpg`.
- **Prompt Image-to-Video (gen 2–3 đoạn 7–8s rồi ghép mượt thành ~20s):**
  > Animate this image into a smooth, locked-camera cinematic video at the edge of the badminton net tape. The camera never moves, and NO players and NO rackets ever enter the frame. White goose-feather shuttlecocks fly back and forth continuously over the net tape with realistic badminton physics: a high arcing clear, a blistering steep downward smash skimming the white tape, a delicate tumbling net drop barely clearing the cord and dropping straight down, and a fast flat drive across the net. Keep the dark arena lighting crisp and realistic.

### B. S16 — Clip Ngắn Bàn Tay Nắm Chặt Vợt (`scene-16-grab.mp4`) *(Tùy Chọn)*
- **Ảnh đầu vào:** `d:\test\assets\images\finale-hand-ready.jpg` (frame đầu) → `finale-hand-grab.jpg` (frame cuối).
- **Prompt Image-to-Video:**
  > Animate this image into a crisp, decisive 2-second cinematic video: the camera stays locked still while the athletic hand from the left smoothly reaches forward into the spotlight and firmly grips the white handle of the black-and-emerald badminton racket on the right, tightening its fingers around the grip. Keep the red shuttlecock tube, shuttlecocks, and folded dark towel completely still.
