# ShuttleSlot Flagship — Spec 00: Project Constitution & Engineering Standards (v5.5)

> **Version:** 5.5.0 *(Pure Native AI Photography · Zero Photoshop/PIL · Restored v4.0 S01 & S04→S05 · Dedicated Crisp S06–S08 Shots · 3-Photo Sun Arc S12 · Animal-Engraved Cards & Avatar Reviews S16)*  
> **Status:** Draft v5.5 — Đánh giá kiến trúc & Chờ duyệt trước khi triển khai  
> **Workspace:** `d:\test\`  
> **Parent Reference (Read-Only):** `D:\2026.1\Database\Database_lab\ShuttleSlot`

---

## 1. 11 Nguyên Tắc Bất Di Bất Dịch (Non-Negotiable Constitution v5.5)

1. **Spec là nguồn chân lý duy nhất (Single Source of Truth):** Mọi cấu trúc DOM, thứ tự 17 Scene, tài nguyên ảnh/video, kịch bản chuyển động và cổng kiểm định `G1`–`G4` tuân thủ tuyệt đối bộ `SPEC.md` và `specs/00`–`specs/07` bản `v5.5`.
2. **Cách ly tuyệt đối với ứng dụng gốc (Strict Isolation):** Không chỉnh sửa bất kỳ file nào trong `D:\2026.1\Database\Database_lab\ShuttleSlot`.
3. **LUẬT SỐ 1 MỚI CỦA v5.5 — CẤM TUYỆT ĐỐI PHOTOSHOP / CẮT GHÉP CODE & CẤM GEN ĐÈ LÊN ẢNH CŨ (`Zero Photoshop · Zero PIL Cutouts · Zero Re-Gen Blur`):**
   - **CẤM** dùng Python Pillow (PIL) hay bất kỳ script xử lý ảnh nào để cắt dán vật thể, xóa nền thủ công, ghép tay/vợt, hay vẽ chữ/bạt đè lên ảnh có sẵn (nguyên nhân trực tiếp gây vỡ nét ở `S04`, `S10`, `S17` của bản 5.0).
   - **CẤM** lấy một ảnh AI đã gen rồi lại đưa vào AI gen đè thêm chi tiết lên chính ảnh đó nhiều lần gây bệt màu, giảm độ phân giải và vỡ hạt.
   - **BẮT BUỘC:** Mọi bức ảnh mới phải được **gen nguyên bản một lần từ đầu (100% Fresh Native Generation)** bằng Google Nano Banana ở độ phân giải gốc sắc nét nhất. Nếu Nano Banana hết quota tạm thời, hệ thống phải giữ danh sách prompt chuẩn để gen mới nguyên tấm — tuyệt đối không tự ý cắt ghép ảnh bằng code thay thế!
4. **Khôi phục Chuẩn Mực Mở Màn `S01` & Chuyển Cảnh `S04 → S05` Của Phiên Bản 4.0:**
   - **Scene 01** quay trở lại đúng nhịp điệu điện ảnh mượt mà của bản `v4.0`: nhà thi đấu tối `#05080F` (`court-competition.jpg`) sáng dần dàn đèn volumetric ngay khi vào trang kết hợp dolly-in mượt (`scale: 1.00 → 1.12`) và hòa nền obsidian êm ái sang Scene 02 (bỏ kiểu chớp tắt cầu dao đen kịt `#000000` gây hụt khung hình).
   - **Scene 04** sử dụng một bức ảnh nhà thi đấu căng bạt thương hiệu **gen mới nguyên bản 100% từ đầu**; và **chuyển cảnh từ `S04` sang `S05` lấy lại đúng cơ chế sticky Portal `#s05-portal-frame` của bản `v4.0`** (khung cửa sổ bo góc mở rộng mượt mà từ tối sang sáng khi cuộn từ `S04` xuống `S05`).
5. **Chốt Phương Án 1 Cho `S06 (Thảm)`, `S07 (Đèn)`, `S08 (Điều Hòa)` — Ảnh Riêng Sắc Nét + Animation Chuyển Cảnh Zoom:**
   - Xóa bỏ cơ chế phóng đại `scale(2.2x)` trên 1 bức ảnh chung (vốn làm giảm 80% mật độ điểm ảnh gây vỡ hạt nặng).
   - Mỗi cảnh **`S06`**, **`S07`**, **`S08`** sở hữu **01 bức ảnh cận cảnh/kiến trúc chuyên biệt được gen mới nguyên bản**, nối với nhau bằng animation **Optical Zoom-Through & Camera Tilt/Pan** đồng bộ hướng nhìn để vừa giữ cảm giác máy quay đi sâu vào sân vừa đạt độ nét Retina 100%.
6. **Scene 11 & Scene 12 — Ảnh Quầy Pha Chế Nguyên Bản & Hành Trình 3 Ảnh Mặt Trời Mọc → Trưa → Lặn:**
   - **Scene 11:** Gen mới nguyên bản bức ảnh quầy pha chế đồ uống kiểu quán trà sữa hiện đại có nhân viên đứng pha chế & máy bán hàng tự động tích hợp trong quầy.
   - **Scene 12 (`05:00 — 23:00`):** Chưa dùng video; sử dụng **03 bức ảnh kiến trúc nguyên bản cho 01 animation xuyên suốt** theo **Ý tưởng 1 (Mặt trời mọc `05:00` → Lên đỉnh buổi trưa `12:00` → Hoàng hôn lặn & sáng đèn đêm `23:00`)** kết hợp quỹ đạo vầng sáng mặt trời trôi mượt theo nhịp cuộn đầm tay (`wheelMultiplier: 0.65`).
7. **Tái Thiết Kế Hoàn Toàn Scene 13 (Bố Cục Editorial Split Poster — Xóa Bỏ 4 Hộp Thẻ Khô Khan):**
   - Bỏ lưới 4 hộp chữ nhật dàn hàng ngang kiểu web SaaS; thay bằng bố cục **Tạp chí Thể thao Bất đối xứng (Editorial Split Ledger)** trên nền ảnh không khí trận cầu đôi buổi tối rực lửa: bên trái là tuyên ngôn cảm xúc cỡ lớn, bên phải là bảng chỉ số tối giản phân cách bằng đường kẻ mảnh (`hairline ledger`).
8. **Scene 14 & Scene 15 — Bản Đồ Sạch Không Hiển Thị Tọa Độ GPS:**
   - Giữ cấu trúc trực quan *Bản đồ + Point địa điểm sân + Ảnh sân + Thông tin sân*, nhưng **xóa bỏ hoàn toàn mọi dòng kinh độ/vĩ độ GPS** (`21.0055° N...`, `10.7295° N...`), thay bằng địa danh khu vực/phố quen thuộc dễ nhận biết.
9. **Scene 16 — Thẻ Hội Viên Khắc Linh Vật (`Platinum = Rồng`), Đẩy Cao Cụm Thẻ & Mở Rộng Đánh Giá Có Avatar:**
   - Mỗi hạng thẻ khắc chìm đường nét nghệ thuật của một linh vật tốc độ & quyền uy (**Bronze: Chim Ưng · Silver: Báo Đen · Gold: Mãnh Hổ · Platinum: Rồng Thiêng**).
   - Căn cụm tiêu đề & 4 thẻ **lên cao hơn** ở nửa trên màn hình để mở rộng không gian nửa dưới cho **06 thẻ đánh giá thực tế của khách hàng, mỗi khách hàng đều có ảnh Avatar chân dung riêng**.
10. **Scene 17 — Gen Mới Nguyên Bản Ảnh Kết Màn Sắc Nét Tuyệt Đối:**
    - Xóa bỏ hoàn toàn bức ảnh ghép Photoshop/PIL bị vỡ nét; gen mới nguyên bản từ Nano Banana khung cảnh trang bị bên phải & bàn tay vươn từ bóng tối nắm cán vợt bên trái với độ sắc nét thương mại cao nhất.
11. **Thuần Thể Thao, Zero-IT, Zero Slide Bar & Zero Resting Blur:** Giữ vững toàn bộ kỷ luật kỹ thuật cốt lõi (`0` từ IT, `0` từ *"nghi thức"*, `0` thanh slide bar, `0` `filter: blur()` ở trạng thái nghỉ, `0` `alert()`).

---

## 2. Đánh Giá Kỹ Thuật Các Phương Án Bạn Phân Vân (Cơ Sở Chốt Spec v5.5)

### 2.1 Đánh giá `S06 / S07 / S08`: Phương án 1 (Ảnh riêng + Animation Zoom) vs Phương án 2 (1 Ảnh phóng to)
| Tiêu chí | Phương án 1 *(Tạo ảnh riêng từng phần + Animation Zoom nối cảnh)* | Phương án 2 *(1 Ảnh chung rồi phóng to 2.2x–3x)* |
|---|---|---|
| **Độ sắc nét thực tế** | **10/10 — Nét căng tuyệt đối.** Mỗi phần (mặt thảm, dàn đèn 45°, khe điều hòa) có trọn vẹn `100%` độ phân giải gốc `1408×768` của riêng nó. | **3/10 — Vẫn vỡ hạt.** Ảnh AI gốc `~1408px` khi zoom `2.2x` trên màn hình FullHD/2K chỉ còn tương đương `~550px` kéo giãn toàn màn hình. |
| **Góc nhìn vật lý** | **Chuẩn nhiếp ảnh chuyên ngành:** thấy rõ vân nhám tinh thể của thảm, chóa đèn 45° và lam gió điều hòa mà góc chụp xa không thể thấy. | Góc wide từ đầu sân bị méo phối cảnh ở rìa, chi tiết điều hòa và vân thảm quá nhỏ không thể nhìn rõ cấu tạo. |
| **Chuyển cảnh `S04 → S05`** | **Khôi phục được 100% Portal `v4.0`** mượt mà vì không cần lớp `fixed` đè toàn trang. | Phải ép dùng lớp `fixed` chung làm mất chất chuyển cảnh tự nhiên từ `S04 → S05`. |
| **Kết luận Spec v5.5** | **CHỐT CHỌN PHƯƠNG ÁN 1 ✓** *(Đúng hướng bạn đang nghiêng về!)* | Loại bỏ. |

### 2.2 Đánh giá `Scene 12` (3 Ảnh cho 1 Animation, chưa dùng video): Ý tưởng 1 (Mặt trời Mọc → Trưa → Lặn) vs Ý tưởng 2 (Zoom vào Đồng hồ chạy `05:00` → Đóng sân)
| Tiêu chí | Ý tưởng 1 *(Mặt trời mọc → Lên đỉnh buổi trưa → Lặn đêm qua 3 ảnh)* | Ý tưởng 2 *(Zoom vào 1 chiếc đồng hồ chạy từ 5:00 đến 23:00 bằng 3 ảnh)* |
|---|---|---|
| **Độ mượt khi dùng 3 ảnh tĩnh (chưa có video)** | **10/10 — Rất mượt và tự nhiên.** Ánh sáng bầu trời & nắng xiên qua nhà thi đấu khi `crossfade` giữa 3 bức ảnh (*Bình minh cam ấm → Trưa nắng trắng đỉnh trần → Hoàng hôn tím/Đêm rực đèn*) hòa quyện như một đoạn timelapse thật! | **4/10 — Dễ bị giả khi chỉ có 3 ảnh.** Một chiếc đồng hồ kim nếu chỉ có 3 ảnh tĩnh (`05:00`, `14:00`, `23:00`) thì lúc cuộn qua các giờ lẻ, hai cây kim của 2 ảnh sẽ mờ chồng lên nhau thành "đồng hồ 2 kim giờ" rất kỳ, không quay liên tục được nếu không có video hoặc vẽ code. |
| **Cảm xúc thương hiệu** | Gợi mở trọn vẹn **18 tiếng sống cùng cầu lông** của cả thành phố dưới bầu trời thực, vừa hùng vĩ vừa giàu chất điện ảnh. | Hơi thiên về vật dụng tĩnh, thiếu chiều sâu không gian sân đấu. |
| **Kết luận Spec v5.5** | **CHỐT CHỌN Ý TƯỞNG 1 LÀM PHƯƠNG ÁN CHÍNH ✓** *(3 ảnh Bình minh → Trưa → Hoàng hôn/Đêm + Vòm nắng dịch chuyển theo giờ `05:00 → 23:00`)* | Giữ làm phương án dự phòng khi sau này bạn muốn render video 3D đồng hồ riêng. |
