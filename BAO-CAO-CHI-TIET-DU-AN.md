# BÁO CÁO NGHIỆM THU TRANG CHI TIẾT DỰ ÁN (CHI-TIET-DU-AN)
Dự án: Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang
File mục tiêu: `du-an/du-an-mau/index.html` (ROOT `../../`)
Page-id: `chi-tiet-du-an`

---

## 1. FILE ĐÃ TẠO / SỬA

- **HTML:**
  - `du-an/du-an-mau/index.html` (chỉ thay thế phần `<main id="main-content">`, giữ nguyên 100% các khối `<!-- META START/END -->`, `<!-- PARTIAL:header START/END -->`, `<!-- PARTIAL:footer START/END -->`, `<!-- PARTIAL:floating START/END -->`).
- **CSS riêng:**
  - `assets/css/pages/chi-tiet-du-an.css` (nhúng bằng `<link rel="stylesheet" href="../../assets/css/pages/chi-tiet-du-an.css">` ngay sau `<!-- META END -->`).
- **JS riêng:**
  - `assets/js/pages/chi-tiet-du-an.js` (nhúng bằng `<script src="../../assets/js/pages/chi-tiet-du-an.js" defer></script>` trước `</body>`, sau `main.js`).
- **Tài liệu & kiểm thử:**
  - `CHO-XAC-NHAN.md` (ghi bổ sung mục `## chi-tiet-du-an`).
  - `_kiem-thu/chi-tiet-du-an-375.png`, `_kiem-thu/chi-tiet-du-an-1440.png`.
  - `BAO-CAO-CHI-TIET-DU-AN.md`.

---

## 2. CÁC SECTION ĐÃ TRIỂN KHAI

1. **Hero D2 (`section.hero-detail bg-mist border-b border-slate-200`):**
   - Breadcrumb: `Trang chủ` / `Dự án` / `Dự án mẫu` (`aria-current="page"`).
   - Nhãn chuyên mục: `DỰ ÁN · NHÀ XƯỞNG` (`text-xs font-bold uppercase tracking-[.2em] text-ocean`).
   - H1: `Hệ thống thông gió và ống gió nhà xưởng sản xuất` (gắn comment `<!-- TODO: DỮ LIỆU MẪU -->`).
   - Meta: `Thời gian: [Đang cập nhật]` · `Khu vực: [Đang cập nhật]` (gắn comment `<!-- TODO: CHỜ KHÁCH XÁC NHẬN -->`).
2. **Ảnh lớn đầu trang (Trắng, `pt-8 md:pt-10`):**
   - Khung hình tỷ lệ `aspect-[21/9] md:aspect-[21/8] rounded-2xl border border-slate-200`.
   - Ảnh `du-an-1.webp` kích thước lớn, `loading="eager"`.
   - Thuộc tính `data-lightbox="du-an"`, `data-src="../../assets/images/du-an-1.webp"`, caption rõ ràng, là ảnh số 1 trong nhóm lightbox.
3. **Thân bài `#noi-dung` (Bố cục 7/3):**
   - **Cột chính (70% - `article.prose-pt md:col-span-7 min-w-0`):**
     - **H2 "Thông tin dự án":** Bảng thông số 2 cột (Hạng mục, Loại công trình, Khu vực, Thời gian thi công, Khối lượng, Vật tư chính). Lớp CSS `.table-du-an` bảo đảm không tràn ngang ở 375px mobile, cột nhãn `font-bold bg-slate-50 text-navy w-1/3`, cột giá trị tự động xuống dòng.
     - **H2 "Yêu cầu của công trình":** Trình bày kiến thức chuyên môn chung về trao đổi khí cưỡng bức, loại bỏ nhiệt thừa từ máy móc, cấp khí tươi giàu oxy và tuân thủ tiêu chuẩn PCCC công nghiệp.
     - **H2 "Giải pháp triển khai":** 3 mục H3 chi tiết gồm `Thiết kế & bóc tách tuyến ống`, `Gia công tại xưởng`, `Lắp đặt & cân chỉnh`.
     - **H2 "Hình ảnh thi công":** Lưới ảnh `grid grid-cols-2 md:grid-cols-3 gap-3` gồm 6 ảnh thực tế (`du-an-1.webp` đến `du-an-4.webp`, `dich-vu-1.webp`, `dich-vu-2.webp`), tỷ lệ `aspect-square rounded-xl`, tích hợp lightbox nhóm "du-an" (tổng cộng 7 ảnh khi kết hợp cùng ảnh lớn đầu trang).
     - **H2 "Kết quả bàn giao":** Đánh giá chung về chất lượng kỹ thuật, độ kín khít, tĩnh âm và nghiệm thu bàn giao đưa vào vận hành.
     - **Hộp kêu gọi báo giá:** Nền trắng viền slate mảnh, tiêu đề "Cần báo giá thi công hệ thống ống gió nhà xưởng?" cùng 2 nút: "Gửi yêu cầu báo giá" (`../../lien-he/#bao-gia`) và "Chat Zalo kỹ thuật".
   - **Cột phụ (30% - `aside.md:col-span-3 order-first md:order-none`):**
     - Mobile: Khối `<details class="toc-box md:hidden mb-6" open>` hiển thị trước nội dung, có thể thu gọn.
     - Desktop: Khối `div.toc-box.toc-sticky` ghim dính khi cuộn (`top: 96px`).
4. **Dự án liên quan `#lien-quan` (`section.bg-mist`):**
   - H2 "Dự án khác" kèm nhãn "CÔNG TRÌNH THỰC TẾ".
   - Rail D3 gồm đúng 4 thẻ dự án mẫu (Nhà máy chế biến thủy sản, Tòa nhà thương mại, Xưởng cơ khí chế tạo, Hệ thống hút khói PCCC).
   - Nút trượt ‹ › tròn 40px có trạng thái disabled tự động ở đầu/cuối track trượt.
   - Nút "Xem tất cả dự án" dẫn về `../`.
5. **SEO & Structured Data:**
   - Schema JSON-LD `Article` và `BreadcrumbList` hoàn chỉnh trong mã nguồn.

---

## 3. HÌNH ẢNH SỬ DỤNG / ẢNH THIẾU

- **Ảnh sử dụng:**
  - `assets/images/du-an-1.webp` (ảnh lớn đầu trang & ảnh lưới số 1, thẻ rail 4).
  - `assets/images/du-an-2.webp` (ảnh lưới số 2, thẻ rail 1).
  - `assets/images/du-an-3.webp` (ảnh lưới số 3, thẻ rail 2).
  - `assets/images/du-an-4.webp` (ảnh lưới số 4, thẻ rail 3).
  - `assets/images/dich-vu-1.webp` (ảnh lưới số 5).
  - `assets/images/dich-vu-2.webp` (ảnh lưới số 6).
- **Ảnh thiếu:** Không thiếu ảnh, toàn bộ ảnh tải thành công, mã trạng thái HTTP 200, 0 lỗi 404.

---

## 4. DỮ LIỆU MẪU CẦN THAY THẾ (GHI NHẬN VÀO CHO-XAC-NHAN.MD)

- Tên dự án: `"Hệ thống thông gió và ống gió nhà xưởng sản xuất"` (dữ liệu mẫu minh họa).
- Thời gian thi công: `[Đang cập nhật]`.
- Khu vực: `[Đang cập nhật]`.
- Khối lượng: `[Đang cập nhật]`.
- 4 thẻ dự án khác trong Rail: dữ liệu mẫu minh họa (`<!-- TODO: DỮ LIỆU MẪU -->`).

---

## 5. CSS / JS COMPONENT ĐÃ DÙNG

- **CSS (`assets/css/pages/chi-tiet-du-an.css`):**
  - `/* == COMPONENT: hero-detail == */`
  - `/* == COMPONENT: prose-pt == */`
  - `/* == COMPONENT: toc == */`
  - `/* == COMPONENT: rail == */`
  - `.table-du-an` (chống tràn bảng mobile 375px).
  - `.gallery-grid-item` (hover zoom mượt mà).
- **JS (`assets/js/pages/chi-tiet-du-an.js`):**
  - Bọc IIFE an toàn, tự thoát nếu không tìm thấy `.prose-pt`.
  - `/* == COMPONENT: toc == */` (slugify tiếng Việt chuẩn, xử lý trùng ID, scrollspy `IntersectionObserver`, cuộn mượt bù trừ header 96px, `history.replaceState`).
  - `/* == COMPONENT: rail == */` (cuộn mượt theo chiều rộng thẻ, cập nhật nút disabled, hỗ trợ cuộn cảm ứng).
  - Tương thích 100% với module Lightbox có sẵn trong `main.js`.

---

## 6. SỐ LIỆU KIỂM THỬ

- **Độ phân giải kiểm thử:** 375px, 768px, 1024px, 1280px, 1440px.
- **Lỗi Console:** 0 lỗi (Zero console errors).
- **Tràn ngang:** 0px tại toàn bộ 5 breakpoint (`document.documentElement.scrollWidth === innerWidth`).
- **Kiểm thử riêng Lightbox:** Đi qua đủ 7 ảnh trong nhóm "du-an" với thứ tự chính xác (ảnh lớn đầu trang là ảnh số 1, 6 ảnh lưới là 2 đến 7).
- **Kiểm thử riêng Bảng 375px:** Không bị tràn ngang, cột nhãn co giãn tối ưu, chữ tự ngắt dòng tự nhiên.
- **Đồng bộ Layout:** `node tools/sync-layout.mjs --check` đạt 0 lệch (0 drift).
- **Ảnh chụp kiểm thử:** `_kiem-thu/chi-tiet-du-an-375.png`, `_kiem-thu/chi-tiet-du-an-1440.png`.

---

## 7. ĐỀ XUẤT ROUTES

- **Route:** `du-an/du-an-mau/index.html`
- **Status:** `ready`
- **Title:** `Dự Án Nhà Máy Chế Biến Thực Phẩm | Phúc Thịnh KG An Giang`
- **Description (148 ký tự):** `Chi tiết dự án sản xuất và thi công hoàn thiện hệ thống ống gió thông gió, làm mát nhà xưởng tại An Giang bởi CTY TNHH Phúc Thịnh KG. Liên hệ nhận báo giá.`

---

HOÀN TẤT CHI-TIET-DU-AN
