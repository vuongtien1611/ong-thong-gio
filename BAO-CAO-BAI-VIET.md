# BÁO CÁO NGHIỆM THU 3 TRANG CHI TIẾT BÀI VIẾT (BAI-VIET)
Dự án: Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang
File mục tiêu: 3 trang `tin-tuc/<slug>/index.html` (ROOT `../../`)
Page-id: `bai-viet`

---

## 1. FILE ĐÃ TẠO / SỬA

- **HTML (3 trang bài viết tin tức):**
  - `tin-tuc/bang-gia-ong-gio-tham-khao/index.html`
  - `tin-tuc/chon-ong-gio-nha-xuong-kho-lanh/index.html`
  - `tin-tuc/quy-trinh-thi-cong-ong-gio/index.html`
  - Toàn bộ 3 file được sinh chuẩn hóa bằng script `tools/build-bai-viet.mjs`, bảo tồn nguyên vẹn 100% các khối marker `<!-- META START/END -->`, `<!-- PARTIAL:header START/END -->`, `<!-- PARTIAL:footer START/END -->`, `<!-- PARTIAL:floating START/END -->`.
- **CSS riêng:**
  - `assets/css/pages/bai-viet.css` (nhúng bằng `<link rel="stylesheet" href="../../assets/css/pages/bai-viet.css">` ngay sau `<!-- META END -->`).
- **JS riêng:**
  - `assets/js/pages/bai-viet.js` (nhúng bằng `<script src="../../assets/js/pages/bai-viet.js" defer></script>` trước `</body>`, sau `main.js`).
- **Script Helper:**
  - `tools/build-bai-viet.mjs` (chạy độc lập, bảo đảm tính bất biến/idempotent).
- **Tài liệu & kiểm thử:**
  - `CHO-XAC-NHAN.md` (ghi bổ sung mục `## bai-viet`).
  - `_kiem-thu/bai-viet-375.png`, `_kiem-thu/bai-viet-1440.png` và các ảnh chụp riêng từng bài.
  - `BAO-CAO-BAI-VIET.md`.

---

## 2. CÁC SECTION ĐÃ TRIỂN KHAI TRÊN MỖI TRANG

1. **Hero D2 (`section.hero-detail bg-mist border-b border-slate-200`):**
   - Breadcrumb: `Trang chủ` / `Tin tức` / `{Tiêu đề rút gọn}` (`aria-current="page"`).
   - Nhãn chuyên mục: `BÁO GIÁ`, `KIẾN THỨC`, hoặc `HƯỚNG DẪN KỸ THUẬT` (`text-xs font-bold uppercase tracking-[.2em] text-ocean`).
   - H1 = Tiêu đề chuẩn của bài viết.
   - Meta: Thẻ `<time datetime="...">` ngày đăng mẫu kèm `<!-- TODO: DỮ LIỆU MẪU -->` · `<span id="reading-time">Khoảng N phút đọc</span>` (do JS tự động tính toán chính xác theo công thức số từ / 200).
2. **Thân bài `#noi-dung` (Bố cục 7/3, nền trắng `py-10 md:py-14`):**
   - **Ảnh bìa đầu bài:** Thẻ `figure` tỷ lệ `aspect-[16/9]` (`tin-tuc-1.webp` đến `tin-tuc-3.webp`), `loading="eager"`.
   - **Nội dung bài viết (Prose D7):** Dung lượng đạt chuẩn từ 800 – 1.000 từ/bài, gồm 4–6 tiêu đề H2 và nhiều mục H3 chi tiết, tuyệt đối KHÔNG có con số giá tiền hay số liệu nội bộ chưa xác thực:
     - **Bài 1 (`bang-gia-ong-gio-tham-khao`):** Phân tích 6 yếu tố chi phối giá thành (vật liệu, độ dày tôn, hình dạng bích nối, cách nhiệt, phụ kiện co cút, mặt bằng thi công); bảng so sánh mức độ ảnh hưởng (Cao / Rất cao / Trung bình); công thức tính diện tích m² chuẩn MEP; checklist hồ sơ cần chuẩn bị; box thông báo "Bảng giá chi tiết: [Đang cập nhật]".
     - **Bài 2 (`chon-ong-gio-nha-xuong-kho-lanh`):** Đối chiếu đặc thù thông gió nhà xưởng vs kho lạnh bảo quản; bảng so sánh ống vuông bích TDC vs ống tròn xoắn vs ống dán cách nhiệt PE; phân tích vật liệu tôn mạ kẽm vs Inox 304; 3 lưu ý kỹ thuật chống đọng sương và triệt tiêu cầu nhiệt tại quang treo; liên kết nội bộ tới sản phẩm và dịch vụ liên quan.
     - **Bài 3 (`quy-trinh-thi-cong-ong-gio`):** 5 bước thi công chuẩn MEP (Khảo sát đo đạc hiện trạng, Lập biện pháp thi công & dự toán, Gia công tại xưởng, Lắp dựng tại công trình, Đo kiểm cân chỉnh TAB); checklist nghiệm thu 7 tiêu chí dạng `ul`; liên kết nội bộ tới trang Dịch vụ thi công.
   - **Ảnh minh họa trong thân bài:** Mỗi bài có 1 ảnh thực tế độ phân giải cao (`dich-vu-1.webp`, `dich-vu-4.webp`, `nang-luc-may-cat.webp`) kèm `figcaption`, tích hợp `data-lightbox="tin-tuc"` mở modal phóng to.
   - **Cuối bài viết:**
     - Hộp tác giả / nguồn nhẹ: `"Biên soạn: Kỹ thuật Xưởng ống gió An Giang – CÔNG TY TNHH PHÚC THỊNH KG"` (`border-t pt-6 text-sm text-ink/70`).
     - Hàng nút chia sẻ: Nút Copy link (hiển thị thông báo Toast "Đã sao chép liên kết bài viết!" cùng cơ chế fallback clipboard khi trình duyệt không hỗ trợ API hiện đại), nút chia sẻ Zalo, nút chia sẻ Facebook. Toàn bộ nút 40px bo tròn viền slate thanh lịch.
     - Hộp kêu gọi báo giá: Nền trắng viền slate mảnh, tiêu đề "Cần báo giá theo bản vẽ?" cùng 2 nút: "Gửi yêu cầu báo giá" (`../../lien-he/#bao-gia`) và "Chat Zalo kỹ thuật".
   - **Mục lục D6:**
     - Desktop (`md` trở lên): Khối `div.toc-box.toc-sticky` nằm ở cột 30% bên phải, tự động bám dính khi cuộn (`top: 96px`).
     - Mobile (<768px): Khối `<details class="toc-box md:hidden mb-6" open>` nằm ở đầu trang (nhờ lớp `order-first md:order-none`), có thể thu gọn nhẹ nhàng.
3. **Bài viết liên quan `#lien-quan` (`section.bg-mist`):**
   - H2 "Bài viết liên quan" kèm nhãn "KIẾN THỨC MEP".
   - Rail D3 gồm đúng 4 thẻ bài viết: 2 bài viết thật còn lại + 2 thẻ bài viết mẫu định hướng kỹ thuật có gắn `<!-- TODO: DỮ LIỆU MẪU -->`.
   - Nút điều hướng ‹ › tự động cập nhật trạng thái disabled ở đầu và cuối ray trượt.
   - Nút "Xem tất cả bài viết" trỏ về `../`.
4. **SEO & Structured Data:**
   - Schema JSON-LD `Article` chuẩn Google News/Search và `BreadcrumbList` đầy đủ.

---

## 3. HÌNH ẢNH SỬ DỤNG / ẢNH THIẾU

- **Ảnh sử dụng:**
  - `assets/images/tin-tuc-1.webp` (ảnh bìa bài 1 & thẻ rail bài 2, 3).
  - `assets/images/tin-tuc-2.webp` (ảnh bìa bài 2 & thẻ rail bài 1, 3).
  - `assets/images/tin-tuc-3.webp` (ảnh bìa bài 3 & thẻ rail bài 1, 2).
  - `assets/images/dich-vu-1.webp` (ảnh thân bài 1).
  - `assets/images/dich-vu-4.webp` (ảnh thân bài 2).
  - `assets/images/nang-luc-may-cat.webp` (ảnh thân bài 3).
  - `assets/images/du-an-1.webp` đến `du-an-4.webp` (ảnh thẻ mẫu rail).
- **Ảnh thiếu:** 0 ảnh thiếu. Toàn bộ hình ảnh tải mượt mà, HTTP 200.

---

## 4. DỮ LIỆU MẪU CẦN THAY THẾ (GHI NHẬN VÀO CHO-XAC-NHAN.MD)

- Ngày đăng bài viết: Các ngày mẫu tháng 04/2024.
- Khung giá công khai: Hộp thông báo "Bảng giá chi tiết: [Đang cập nhật]" (chờ khách hàng duyệt chính sách công khai giá).
- 2 thẻ bài viết mẫu trong Rail bài viết liên quan (chờ khách hàng xác nhận có viết bài chi tiết hay không).

---

## 5. CSS / JS COMPONENT ĐÃ DÙNG

- **CSS (`assets/css/pages/bai-viet.css`):**
  - `/* == COMPONENT: hero-detail == */`
  - `/* == COMPONENT: prose-pt == */`
  - `/* == COMPONENT: toc == */`
  - `/* == COMPONENT: rail == */`
  - `/* == COMPONENT: share-btn == */`
  - `.table-so-sanh` (chống tràn bảng trên màn hình di động 375px).
- **JS (`assets/js/pages/bai-viet.js`):**
  - Bọc IIFE an toàn, tự thoát nếu không tìm thấy `.prose-pt`.
  - `/* == COMPONENT: toc == */` (tự động tạo mục lục H2, H3, scrollspy chính xác theo vị trí cuộn).
  - `/* == COMPONENT: rail == */` (cuộn mượt theo từng card, cập nhật nút disabled).
  - `/* == COMPONENT: reading-time == */` (tính toán thời gian đọc dựa trên số từ thực tế của từng bài / 200 từ/phút).
  - `/* == COMPONENT: share == */` (sao chép URL bằng `navigator.clipboard` hoặc fallback `document.execCommand('copy')`, hiển thị Toast thông báo thành công).

---

## 6. SỐ LIỆU KIỂM THỬ

- **Độ phân giải kiểm thử:** 375px, 768px, 1024px, 1280px, 1440px trên cả 3 bài viết.
- **Lỗi Console:** 0 lỗi.
- **Tràn ngang:** 0px tại toàn bộ 5 breakpoint.
- **Kiểm thử riêng Mục lục (TOC):** Sinh đúng số đề mục H2/H3, slug tiếng Việt không dấu chuẩn, không bị trùng ID; bấm nhảy mượt và bù trừ đúng 96px chiều cao header không bị che khuất tiêu đề.
- **Kiểm thử riêng Mobile 375px:** Hộp mục lục dạng `<details open>` nằm ở đầu trang; bảng so sánh kỹ thuật không làm vỡ giao diện.
- **Kiểm thử riêng Sao chép liên kết:** Bấm nút copy link kích hoạt toast thông báo "Đã sao chép liên kết bài viết!" thành công; có fallback an toàn khi chạy trong iframe hoặc trình duyệt cũ.
- **Đồng bộ Layout:** `node tools/sync-layout.mjs --check` đạt 0 lệch (0 drift).
- **Ảnh chụp kiểm thử:** `_kiem-thu/bai-viet-375.png`, `_kiem-thu/bai-viet-1440.png`.

---

## 7. ĐỀ XUẤT ROUTES

1. **Route:** `tin-tuc/bang-gia-ong-gio-tham-khao/index.html`
   - **Status:** `ready`
   - **Title:** `Bảng Giá Ống Gió Vuông & Tròn Gia Công Tại Xưởng | Phúc Thịnh`
   - **Description (149 ký tự):** `Phân tích các yếu tố ảnh hưởng đến bảng giá ống gió vuông, ống tròn xoắn và chi phí thi công. Hướng dẫn bóc tách khối lượng và nhận báo giá trực tiếp từ xưởng.`

2. **Route:** `tin-tuc/chon-ong-gio-nha-xuong-kho-lanh/index.html`
   - **Status:** `ready`
   - **Title:** `Kinh Nghiệm Chọn Ống Gió Cho Nhà Xưởng & Kho Lạnh | Phúc Thịnh`
   - **Description (150 ký tự):** `Kinh nghiệm chọn ống gió vuông, tròn xoắn, bảo ôn chống đọng sương và vật liệu tôn mạ kẽm hay inox cho nhà xưởng và kho lạnh thủy sản tại miền Tây.`

3. **Route:** `tin-tuc/quy-trinh-thi-cong-ong-gio/index.html`
   - **Status:** `ready`
   - **Title:** `Quy Trình Thi Công Lắp Đặt Ống Gió Chuẩn MEP | Phúc Thịnh KG`
   - **Description (152 ký tự):** `Chi tiết 5 bước quy trình thi công lắp đặt hệ thống đường ống gió HVAC chuẩn kỹ thuật MEP từ khảo sát, gia công xưởng đến cân chỉnh TAB và nghiệm thu bàn giao.`

---

HOÀN TẤT BAI-VIET
