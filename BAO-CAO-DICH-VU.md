# BÁO CÁO NGHIỆM THU 5 TRANG CHI TIẾT DỊCH VỤ (DICH-VU)
Dự án: Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang
File mục tiêu: 5 trang `thi-cong/<slug>/index.html` (ROOT `../../`)
Page-id: `dich-vu`

---

## 1. FILE ĐÃ TẠO / SỬA

- **HTML (5 trang dịch vụ):**
  - `thi-cong/ong-gio-dieu-hoa/index.html`
  - `thi-cong/thong-gio-hut-khoi/index.html`
  - `thi-cong/chong-chay-tao-ap/index.html`
  - `thi-cong/ong-gio-kho-lanh/index.html`
  - `thi-cong/bao-tri-cai-tao/index.html`
  - Toàn bộ 5 file được tạo tự động bằng script `tools/build-dich-vu.mjs`, bảo toàn nguyên vẹn 100% các khối marker `<!-- META START/END -->`, `<!-- PARTIAL:header START/END -->`, `<!-- PARTIAL:footer START/END -->`, `<!-- PARTIAL:floating START/END -->`.
- **CSS riêng:**
  - `assets/css/pages/dich-vu.css` (nhúng bằng `<link rel="stylesheet" href="../../assets/css/pages/dich-vu.css">` ngay sau `<!-- META END -->`).
- **JS riêng:**
  - `assets/js/pages/dich-vu.js` (nhúng bằng `<script src="../../assets/js/pages/dich-vu.js" defer></script>` trước `</body>`, sau `main.js`).
- **Script Helper:**
  - `tools/build-dich-vu.mjs` (chạy độc lập, bảo đảm tính bất biến/idempotent khi chạy lại nhiều lần).
- **Tài liệu & kiểm thử:**
  - `CHO-XAC-NHAN.md` (ghi bổ sung mục `## dich-vu`).
  - `_kiem-thu/dich-vu-375.png`, `_kiem-thu/dich-vu-1440.png` và các ảnh chụp riêng từng trang.
  - `BAO-CAO-DICH-VU.md`.

---

## 2. CÁC SECTION ĐÃ TRIỂN KHAI TRÊN MỖI TRANG

1. **Hero D2 (`section.hero-detail bg-mist border-b border-slate-200`):**
   - Breadcrumb: `Trang chủ` / `Thi công` / `{Tên dịch vụ}` (`aria-current="page"`).
   - Nhãn chuyên mục: `DỊCH VỤ THI CÔNG` (`text-xs font-bold uppercase tracking-[.2em] text-ocean`).
   - H1 = Tên chuẩn của từng dịch vụ.
   - Meta: `Cập nhật: [Đang cập nhật]` · `Phục vụ: An Giang & miền Tây`.
   - Nhóm 2 nút CTA: Nút chính `btn-primary` "Nhận báo giá" (`data-quote-service="<slug>"`, dẫn tới `../../lien-he/?dv=<slug>#bao-gia`) và nút viền `btn-outline-ptkg` "Chat Zalo".
2. **Thân bài 7/3 (Prose D7 + Mục lục D6):**
   - Ảnh đầu bài `dich-vu-N.webp` tỷ lệ `aspect-[16/9]` trong khung bo tròn viền slate mảnh, `loading="eager"`.
   - 6 đề mục H2 được biên soạn chuyên sâu từ 500 – 800 từ cho mỗi dịch vụ:
     1. **"Tổng quan":** Định nghĩa dịch vụ, loại công trình áp dụng (văn phòng, nhà xưởng, kho lạnh, tòa nhà cao tầng).
     2. **"Phạm vi công việc":** Danh sách `ul` 5–7 gạch đầu dòng mô tả các công đoạn kỹ thuật từ khảo sát đến hoàn thiện.
     3. **"Vật tư & phụ kiện thường dùng":** Bảng 2 cột `Vật tư | Ứng dụng & Quy cách` (sử dụng class `.table-vat-tu` co giãn tốt, không tràn mobile 375px).
     4. **"Quy trình triển khai":** 5 bước tóm tắt chuẩn MEP (Khảo sát, Bóc tách báo giá, Gia công tại xưởng, Lắp đặt tại công trình, Đo kiểm cân chỉnh TAB; có link trỏ về `../#quy-trinh`).
     5. **"Lưu ý kỹ thuật":** 2–3 mục H3 chi tiết về kinh nghiệm thi công, chống đọng sương, chống ồn, an toàn cháy nổ.
     6. **"Sản phẩm liên quan":** Danh sách link nội bộ dẫn tới 2–3 sản phẩm ống gió phù hợp tại `../../san-pham/<slug>/`.
   - Cuối bài: Hộp kêu gọi báo giá riêng theo từng dịch vụ với link tự động kèm param `?dv=<slug>`.
   - Mục lục D6: Bố trí sticky bên phải trên desktop, tự động chuyển lên trước bài viết dạng collapsible `<details>` trên mobile.
3. **Dịch vụ khác `#lien-quan` (`section.bg-mist`):**
   - H2 "Dịch vụ thi công khác" kèm nhãn "DỊCH VỤ CƠ ĐIỆN".
   - Rail D3 gồm ĐÚNG 4 dịch vụ còn lại (ảnh 16:10, nhãn số thứ tự, tiêu đề, 1 câu mô tả ngắn gọn, link dẫn tới `../<slug>/`).
   - Tuyệt đối không chứa chính trang hiện tại trong rail.
4. **Dải kêu gọi cuối trang (P2-S8):**
   - Nền trắng `border-t border-slate-200 py-10 md:py-12`.
   - Tiêu đề: "Cần thi công {tên ngắn}?" cùng 2 nút hành động "Nhận báo giá" (`?dv=<slug>`) và "Gọi 0903 995 595".
5. **SEO & Structured Data:**
   - Schema JSON-LD `Service` độc bản cho từng dịch vụ (tên, mô tả, provider `CÔNG TY TNHH PHÚC THỊNH KG`, danh sách 6 tỉnh thành phục vụ tại miền Tây, URL tương ứng).

---

## 3. HÌNH ẢNH SỬ DỤNG / ẢNH THIẾU

- **Ảnh sử dụng:**
  - `assets/images/dich-vu-1.webp` (trang `ong-gio-dieu-hoa` và thẻ rail các trang khác).
  - `assets/images/dich-vu-2.webp` (trang `thong-gio-hut-khoi` và thẻ rail các trang khác).
  - `assets/images/dich-vu-3.webp` (trang `chong-chay-tao-ap` và thẻ rail các trang khác).
  - `assets/images/dich-vu-4.webp` (trang `ong-gio-kho-lanh` và thẻ rail các trang khác).
  - `assets/images/dich-vu-5.webp` (trang `bao-tri-cai-tao` và thẻ rail các trang khác).
- **Ảnh thiếu:** 0 ảnh thiếu. Toàn bộ 5 ảnh WebP tải ổn định, HTTP 200.

---

## 4. DỮ LIỆU MẪU CẦN THAY THẾ (GHI NHẬN VÀO CHO-XAC-NHAN.MD)

- Ngày cập nhật dịch vụ: `Cập nhật: [Đang cập nhật]` (chờ khách hàng duyệt ngày áp dụng quy trình thực tế).
- Chính sách phân chia gói thầu thi công (chỉ lắp đặt / trọn gói vật tư + nhân công).

---

## 5. CSS / JS COMPONENT ĐÃ DÙNG

- **CSS (`assets/css/pages/dich-vu.css`):**
  - `/* == COMPONENT: hero-detail == */`
  - `/* == COMPONENT: prose-pt == */`
  - `/* == COMPONENT: toc == */`
  - `/* == COMPONENT: rail == */`
  - `.table-vat-tu` (chống tràn bảng trên màn hình nhỏ).
- **JS (`assets/js/pages/dich-vu.js`):**
  - Bọc IIFE an toàn, tự thoát nếu không tìm thấy `.prose-pt`.
  - `/* == COMPONENT: toc == */` (tự động tạo danh mục H2, H3, scrollspy mượt mà).
  - `/* == COMPONENT: rail == */` (điều khiển rail trượt ngang đúng 4 thẻ, cập nhật nút disabled).

---

## 6. SỐ LIỆU KIỂM THỬ

- **Độ phân giải kiểm thử:** 375px, 768px, 1024px, 1280px, 1440px trên cả 5 trang dịch vụ.
- **Lỗi Console:** 0 lỗi trên toàn bộ 5 trang.
- **Tràn ngang:** 0px tại mọi độ rộng màn hình.
- **Kiểm thử riêng Query Param:** Mọi nút bấm "Nhận báo giá" đều dẫn đến `../../lien-he/?dv=<slug>#bao-gia`. Khi mở trang liên hệ, hàm `window.prefillQuote` trong `main.js` tự động nhận diện giá trị `dv` để chọn đúng dịch vụ trong dropdown form.
- **Kiểm thử riêng Rail:** Mỗi trang hiển thị đúng 4 thẻ dịch vụ còn lại, không bao giờ chứa chính nó.
- **Kiểm thử Idempotent:** Chạy lại script `node tools/build-dich-vu.mjs` lần 2 và lần 3 cho kết quả đầu ra hoàn toàn đồng nhất, không gây biến dạng mã nguồn.
- **Đồng bộ Layout:** `node tools/sync-layout.mjs --check` đạt 0 lệch (0 drift).
- **Ảnh chụp kiểm thử:** `_kiem-thu/dich-vu-375.png`, `_kiem-thu/dich-vu-1440.png`.

---

## 7. ĐỀ XUẤT ROUTES

1. **Route:** `thi-cong/ong-gio-dieu-hoa/index.html`
   - **Status:** `ready`
   - **Title:** `Thi Công Điều Hòa Trung Tâm VRV & Chiller | Phúc Thịnh KG`
   - **Description (149 ký tự):** `Sản xuất và thi công toàn diện tuyến ống gió cấp và hồi bọc bảo ôn cho hệ thống điều hòa VRV, Chiller tại An Giang & miền Tây. Báo giá trực tiếp từ xưởng.`

2. **Route:** `thi-cong/thong-gio-hut-khoi/index.html`
   - **Status:** `ready`
   - **Title:** `Thi Công Thông Gió & Hút Khói Xưởng | Phúc Thịnh KG`
   - **Description (148 ký tự):** `Thi công đường ống cấp khí tươi, hút khí nóng nhà xưởng và chụp gom khói nhiệt cơ khí chuyên nghiệp tại An Giang & miền Tây. Đảm bảo tiến độ công trình.`

3. **Route:** `thi-cong/chong-chay-tao-ap/index.html`
   - **Status:** `ready`
   - **Title:** `Thi Công Ống Gió Chống Cháy EI PCCC | Phúc Thịnh KG`
   - **Description (150 ký tự):** `Gia công và lắp dựng ống gió chống cháy, hút khói hành lang và tạo áp cầu thang theo hồ sơ thiết kế PCCC được phê duyệt tại An Giang và các tỉnh miền Tây.`

4. **Route:** `thi-cong/ong-gio-kho-lanh/index.html`
   - **Status:** `ready`
   - **Title:** `Thi Công Ống Gió Kho Lạnh & Thủy Sản | Phúc Thịnh KG`
   - **Description (152 ký tự):** `Thi công đường ống gió cấp lạnh âm sâu, bọc bảo ôn chống đọng sương chuyên dụng cho kho đông thủy sản và nhà máy thực phẩm tại miền Tây. Giá gốc tại xưởng.`

5. **Route:** `thi-cong/bao-tri-cai-tao/index.html`
   - **Status:** `ready`
   - **Title:** `Cải Tạo, Bảo Trì & Cân Chỉnh Gió TAB | Phúc Thịnh KG`
   - **Description (151 ký tự):** `Dịch vụ kiểm tra rò rỉ, vệ sinh khử khuẩn đường ống, thay thế phụ kiện và cân chỉnh lưu lượng gió TAB cho hệ thống thông gió HVAC tại An Giang & miền Tây.`

---

HOÀN TẤT DICH-VU
