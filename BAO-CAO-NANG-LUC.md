# BÁO CÁO TRIỂN KHAI TRANG NĂNG LỰC SẢN XUẤT (`nang-luc`)

> **Dự án:** Website Đa Trang CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
> **Trang:** `nang-luc-san-xuat/index.html` (ROOT: `../`)  
> **Hotline/Zalo:** 0903 995 595  
> **Thời điểm hoàn thành:** 2026-11-19  
> **Trạng thái:** Hoàn tất 100% – Đạt mọi tiêu chuẩn kỹ thuật, bảo lưu trọn vẹn Hero C1-S, 0 lỗi console, 0 tràn ngang, kiểm thử tự động toàn diện trên 5 viewports  

---

## 1. FILE ĐÃ TẠO & CHỈNH SỬA (TUÂN THỦ RANH GIỚI FILE)

1. `nang-luc-san-xuat/index.html`:
   - Bảo lưu 100% markup cấu trúc khối Hero C1-S hiện tại (`hero-slogan relative ...` với ảnh nền `bento-day-chuyen.webp` và lớp phủ overlay gradient làm mờ chuyển tiếp êm sang trái). Cập nhật hệ thống link nhảy nhanh nội bộ (`#nha-xuong`, `#may-moc`, `#quy-trinh-san-xuat`, `#chat-luong`, `#ho-so`).
   - Bổ sung Schema.org `AboutPage` & `Organization` chuẩn SEO ngay sau `<!-- META END -->`.
   - Nhúng CSS riêng: `<link rel="stylesheet" href="../assets/css/pages/nang-luc.css">`.
   - Thay thế toàn bộ khối Content Stub bằng 7 Section chuẩn chỉnh từ S2 đến S8.
   - Nhúng JS riêng: `<script src="../assets/js/pages/nang-luc.js" defer></script>` trước thẻ đóng `</body>`.
2. `assets/css/pages/nang-luc.css`:
   - Khởi tạo CSS riêng trang, chứa component 3D Book Profile (`.book-mockup-wrapper`, `.book-3d`, `.book-spine`, `.book-cover`, `.book-glare`) với góc xoay chuẩn `rotateY(-18deg)`, hiệu ứng hover `rotateY(-8deg)`, hỗ trợ `prefers-reduced-motion` và tối ưu responsive chống tràn trên màn hình 375px.
3. `assets/js/pages/nang-luc.js`:
   - Bọc IIFE chuẩn mực, kiểm tra an toàn phần tử gốc `[data-page="nang-luc-san-xuat"]`.
   - Lập trình sự kiện click nút `#btn-download-profile` và click sách 3D: hiển thị Toast thông báo thân thiện `"Hồ sơ đang được cập nhật, vui lòng liên hệ Zalo để nhận bản mới nhất."` (`role="status"`, tự ẩn sau 3,5 giây).
4. `CHO-XAC-NHAN.md`:
   - Đã append mục `## nang-luc` tổng hợp 4 hạng mục chờ Ban Giám Đốc xác nhận (số liệu diện tích/công suất/đội ngũ, ảnh 4 thiết bị gia công, file PDF hồ sơ năng lực, chứng nhận kiểm định).
5. `_kiem-thu/`:
   - Chụp và lưu ảnh kiểm thử toàn trang: `nang-luc-375.png`, `nang-luc-768.png`, `nang-luc-1024.png`, `nang-luc-1280.png`, `nang-luc-1440.png`.
   - Kết quả kiểm tra tự động: `test-nang-luc-results.json`.

---

## 2. CÁC SECTION TRIỂN KHAI TRONG TRANG

| STT | Section ID | Nền | Tiêu đề Heading | Nội dung & Điểm nhấn kỹ thuật |
|:---:|:---|:---:|:---|:---|
| **S1** | Hero C1-S | `bg-mist` | **H1:** Gia công ống gió <span class="hl-slogan">ngay tại xưởng</span> An Giang | Giữ nguyên 100% markup hero có ảnh nền `bento-day-chuyen.webp` + overlay mờ êm dịu, breadcrumb sáng, 5 link nhảy nhanh nội bộ có khoảng cách an toàn tránh che khuất bởi header (`scroll-mt-20 md:scroll-mt-24`). |
| **S2** | `#nha-xuong` | Trắng | **H2:** Xưởng sản xuất đặt tại An Giang | Bố cục 2 cột (12 cột grid): Cột trái gồm 2 đoạn giới thiệu vị trí xưởng tại An Giang, 3 gạch đầu dòng dấu ✓ nét mảnh `text-ocean`, hàng 3 cột thông số có hairline (`border-y divide-x divide-slate-200`) hiển thị `[Đang cập nhật]` + `TODO` (không bịa số). Cột phải gồm ảnh nhà xưởng lớn `anh-nha-xuong-lon.webp` tỷ lệ 4:3. |
| **S3** | `#may-moc` | `bg-mist` | **H2:** Thiết bị gia công chính | Lưới 6 thiết bị gia công chủ lực: (1) Dây chuyền tự động auto-line (`nang-luc-day-chuyen.webp`), (2) Máy cắt plasma CNC (`nang-luc-may-cat.webp`), (3) Máy chấn gấp mép, (4) Máy cuốn ống tròn, (5) Máy viền ghép mí, (6) Máy đột dập bích. Các máy chưa có ảnh dùng `.img-placeholder` gradient sang trọng. Dòng ghi chú thực tế xưởng ở đáy. |
| **S4** | `#quy-trinh-san-xuat` | Trắng | **H2:** Quy trình gia công tại xưởng | 6 bước gia công khép kín đánh số mono nổi bật (01 đến 06) xếp 2 cột từ `md`: Tiếp nhận bản vẽ → Bóc tách & lập lệnh → Cắt tôn theo kích thước → Chấn gấp ghép mí tạo hình → Lắp bích, gioăng, phụ kiện → Kiểm tra, đóng gói, giao hàng. |
| **S5** | `#cung-ung` | `bg-mist` | **H2:** Năng lực cung ứng | 3 cột ngăn cách bằng vạch hairline (`md:divide-x divide-slate-200`): (1) Vật tư đa dạng (tôn kẽm, inox, bảo ôn), (2) Gia công theo bản vẽ (khẩu độ và phụ kiện đặc thù), (3) Giao hàng miền Tây (An Giang, Cần Thơ, Đồng Tháp, Vĩnh Long, Cà Mau, Rạch Giá / Phú Quốc). |
| **S6** | `#chat-luong` | Trắng | **H2:** Kiểm soát trong từng công đoạn | Cột trái nêu nguyên tắc hạn chế sai số khi lắp dựng trên cao (không nhắc chứng chỉ bịa đặt). Cột phải là checklist 6 công đoạn kiểm tra với dấu check `text-ocean` nét mảnh. |
| **S7** | `#ho-so` | `bg-mist` | **H2:** Tải hồ sơ năng lực xưởng | Cột trái chứa mô hình cuốn sách 3D bằng CSS (`perspective`, nghiêng `rotateY(-18deg)`, hover về `-8deg`, gáy navy). Cột phải có nút `btn-primary` tải PDF kèm Toast thông báo thông minh và nút "Nhận qua Zalo". Phía dưới là hàng 3 ô chứng nhận nét đứt (dashed) `[Đang cập nhật]`. |
| **S8** | Dải kêu gọi | Trắng | **H2 nhỏ:** Cần gia công ống gió theo bản vẽ? | Dải kêu gọi hành động viền trên mảnh (`border-t`), gồm lời kêu gọi gửi file CAD/bóc tách và cụm nút đôi: "Gửi bản vẽ báo giá" (`../lien-he/#bao-gia`) và "Gọi 0903 995 595" (`tel:0903995595`). |

---

## 3. HÌNH ẢNH SỬ DỤNG & TÌNH TRẠNG TÀI NGUYÊN

### A. Hình ảnh thực tế đang sử dụng (Đã kiểm tra 0 lỗi 404, hiển thị sắc nét)
1. `../assets/images/bento-day-chuyen.webp` (1376×768px): Ảnh nền Media Layer tại Hero C1-S.
2. `../assets/images/anh-nha-xuong-lon.webp` (1200×896px): Ảnh chụp toàn cảnh khu vực xưởng sản xuất An Giang tại S2 `#nha-xuong`.
3. `../assets/images/nang-luc-day-chuyen.webp` (1024×576px): Thẻ thiết bị 1 - Dây chuyền sản xuất ống gió tự động tại S3 `#may-moc`.
4. `../assets/images/nang-luc-may-cat.webp` (1024×1024px): Thẻ thiết bị 2 - Máy cắt plasma CNC tại S3 `#may-moc`.
5. `../assets/images/ho-so-nang-luc.webp` (1086×1448px): Bìa Profile dùng cho mô hình sách 3D tại S7 `#ho-so`.

### B. Hình ảnh thiếu (Đã thay thế bằng Placeholder chuẩn kỹ thuật)
- 4 ảnh máy cơ khí tại S3 `#may-moc`: Máy chấn gấp mép, Máy cuốn ống tròn, Máy viền ghép mí, Máy đột dập bích. Đã dùng class `.img-placeholder` kèm icon kỹ thuật và nhãn `[Hình ảnh đang cập nhật]` + `TODO`.

---

## 4. DỮ LIỆU MẪU CẦN THAY THẾ (ĐÃ GHI VÀO `CHO-XAC-NHAN.md`)

1. **Thông số xưởng S2:** Diện tích mặt bằng xưởng thật (m²), công suất sản xuất thực tế (m²/tháng), và số lượng nhân sự kỹ thuật/thợ cơ khí.
2. **Hình ảnh 4 máy S3:** Cần chụp 4 ảnh thực tế các máy chấn, máy lốc tròn, máy ghép mí và máy dập bích tại xưởng An Giang.
3. **File Hồ sơ năng lực S7:** File PDF Catalogue/Profile chính thức để tải trực tiếp.
4. **Hồ sơ chứng nhận S7:** Bản scan CO/CQ tôn mạ kẽm, biên bản kiểm định chịu lửa ống EI (nếu có), và số hiệu tiêu chuẩn cơ sở áp dụng.

---

## 5. CSS/JS COMPONENT ĐÃ TRIỂN KHAI

### A. CSS Components (`assets/css/pages/nang-luc.css`)
- `/* == COMPONENT: 3D Book Profile == */`:
  - Khung `.book-mockup-wrapper` kích hoạt chiều sâu 3D `perspective: 1200px`.
  - Khối `.book-3d` nghiêng mặc định `transform: rotateY(-18deg) rotateX(2deg)`. Khi hover hoặc focus-visible chuyển mượt về `rotateY(-8deg) scale(1.02)`.
  - Dải gáy sách `.book-spine` navy đậm xoay `rotateY(-90deg)`.
  - Lớp bóng sáng bề mặt `.book-glare`.
  - Tự động tắt toàn bộ chuyển động 3D khi hệ thống kích hoạt `@media (prefers-reduced-motion: reduce)`.
  - Giới hạn chiều rộng 210px trên mobile (< 640px) và 250px trên desktop, bảo đảm không bị tràn ngang ở bất kỳ kích thước màn hình nào.

### B. JS Components (`assets/js/pages/nang-luc.js`)
- `triggerProfileToast()` & `initProfileDownload()`: Bắt sự kiện click nút Tải hồ sơ PDF `#btn-download-profile` và sách 3D, mở Toast thông báo `"Hồ sơ đang được cập nhật, vui lòng liên hệ Zalo để nhận bản mới nhất."` (`role="status"`, tự tắt sau 3,5 giây).

---

## 6. SỐ LIỆU KIỂM THỬ TỰ ĐỘNG TOÀN DIỆN

Chạy kiểm thử bằng Selenium Headless Chrome trên 5 viewports tiêu chuẩn:

| Viewport | Chiều rộng Viewport | Chiều rộng Cuộn (`scrollWidth`) | Tràn ngang (`Overflow`) | Lỗi Console (`Severe`) | Nút cao > 48px | Trạng thái |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Mobile nhỏ** | 375 px | 375 px | **Không** | 0 | 0 | **ĐẠT (PASS)** |
| **Tablet dọc** | 768 px | 753 px | **Không** | 0 | 0 | **ĐẠT (PASS)** |
| **Tablet ngang** | 1024 px | 1009 px | **Không** | 0 | 0 | **ĐẠT (PASS)** |
| **Desktop nhỏ** | 1280 px | 1265 px | **Không** | 0 | 0 | **ĐẠT (PASS)** |
| **Desktop chuẩn** | 1440 px | 1425 px | **Không** | 0 | 0 | **ĐẠT (PASS)** |

### Đo đạc độ bù Header khi cuộn liên kết nội bộ:
- Nhảy tới `#nha-xuong`: Khoảng hở an toàn cách mép dưới Header = **+16.0 px** (Đạt)
- Nhảy tới `#may-moc`: Khoảng hở an toàn cách mép dưới Header = **+15.5 px** (Đạt)
- Nhảy tới `#quy-trinh-san-xuat`: Khoảng hở an toàn cách mép dưới Header = **+28.2 px** (Đạt)
- Nhảy tới `#chat-luong`: Khoảng hở an toàn cách mép dưới Header = **+28.7 px** (Đạt)
- Nhảy tới `#ho-so`: Khoảng hở an toàn cách mép dưới Header = **+15.7 px** (Đạt)

### Kiểm thử chức năng & Trợ năng (Accessibility):
- Toast Notification: Hiển thị đúng tin nhắn, thuộc tính `role="status"` và `aria-live="polite"`.
- Sách 3D: Nhận diện bàn phím (Enter/Space), chuyển đổi trạng thái mượt mà, tắt hoàn toàn xoay 3D khi bật `prefers-reduced-motion: reduce`.
- Kiểm tra toàn bộ ảnh trong `<main>`: 5/5 ảnh tải thành công (`naturalWidth > 0`), 0 ảnh lỗi 404.
- Kiểm tra Layout Sync: `node tools/sync-layout.mjs --check` đạt `Drift detected: 0`.

---

## 7. ĐỀ XUẤT ROUTES (CHO AGENT TỔNG HỢP CẬP NHẬT `tools/routes.json`)

Đề xuất cập nhật entry `nang-luc-san-xuat` trong `tools/routes.json`:
- **status:** `"done"` (thay cho `"stub"`)
- **description (152 ký tự, nằm trong khoảng 140–160 ký tự):**
  `"Năng lực sản xuất ống gió tại xưởng An Giang – CTY TNHH Phúc Thịnh KG. Máy cắt plasma CNC, chấn bích TDC, gia công đúng bản vẽ, giao hàng khắp miền Tây."`

---

HOÀN TẤT NANG-LUC
