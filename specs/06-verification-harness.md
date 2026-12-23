# 06 — Verification & Hard Harness Specification (v5.1.0)

Mọi thay đổi chỉ được coi là hoàn tất khi vượt qua **100% các Gate tự động** trong `python scripts/verify_gates.py` và **Visual QA Gate**:

| Gate | Mã kiểm định | Tiêu chí bắt buộc PASS |
| :--- | :--- | :--- |
| **G1** | `TM-STATIC-01..04` | Đủ 100% file HTML/CSS/JS, 0 ảnh thiếu/nhỏ hơn `1024px`, 0 đường dẫn vỡ, 0 Three.js, tất cả ES modules pass `node --check`. |
| **G1** | **`TM-STATIC-05` (MỚI v5.1)** | **CSS Token Integrity Check:** Quét toàn bộ `var(--...)` trong `base.css`, `layout.css`, `components.css`, `scenes.css` và xác nhận **100% biến đều được khai báo trong `tokens.css` (hoặc inline `--scene-vh` / `--mouse-x` / `--mouse-y`)**. Chặn vĩnh viễn lỗi gõ nhầm `--emerald`/`--lime`. |
| **G2** | `TM-CONTENT-01..07` | Đúng 16 scenes (`#scene-01` → `#scene-16`), pacing `180vh ± 10%`, 0 từ IT, word budget đạt chuẩn, 0 slide bar, 0 resting blur (`BR-23`), 0 `alert/confirm/prompt`, 100% sự thật thương hiệu ShuttleSlot. |
| **G2** | **`TM-CONTENT-08` (v5.1)** | **Zero Coded Figures:** 0 hộp CSS mô phỏng thảm, 0 lưới CSS giả lưới cầu lông (`s12-net-mesh`), 0 bản đồ vẽ tay; xác nhận có ảnh thật cho S01, S12 (`net-edge-closeup.jpg`), S16 (`finale-hand-ready.jpg` & `finale-hand-grab.jpg`) và 0 biến `elastic-net` ở S02. |
| **G3/G4** | `TM-RUNTIME-01` & `TM-PERF-01` | Toàn bộ route HTTP cục bộ trả `200 OK` đúng MIME; `DPR <= 2`, `visibilitychange` pause, `prefers-reduced-motion`, Trigger-X ngoài màn hình `-78vw`, Lenis `wheelMultiplier: 0.55`. |
| **Visual QA** | `TM-VISUAL-01` | Mọi ảnh AI mới (`arena-panorama-branded.jpg`, `net-edge-closeup.jpg`) và mọi PNG cắt nền (`racket-lining.png`, `tube-g100.png`, `shuttle-clean.png`, `shoes-pro.png`, `towel-sport.png`) đã được mở kiểm tra trực quan bằng `read_file` đạt sạch 100%. |
