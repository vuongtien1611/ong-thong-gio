# BÁO CÁO NGHIỆM THU TRANG DANH MỤC SẢN PHẨM (SAN-PHAM)
Dự án: Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
File mục tiêu: `san-pham/index.html` (ROOT `../`)  
Page-id: `san-pham`  

---

## 1. FILE ĐÃ TẠO / SỬA

- **HTML:**
  - `san-pham/index.html`
  - Đảm bảo bảo toàn nguyên vẹn 100% các khối marker `<!-- META START/END -->`, `<!-- PARTIAL:header START/END -->`, `<!-- PARTIAL:footer START/END -->`, `<!-- PARTIAL:floating START/END -->`. Kiểm tra `node tools/sync-layout.mjs --check` đạt 0 drift.
- **CSS riêng:**
  - `assets/css/pages/san-pham.css` (nhúng bằng `<link rel="stylesheet" href="../assets/css/pages/san-pham.css">` ngay sau `<!-- META END -->`).
- **JS riêng:**
  - `assets/js/pages/san-pham.js` (nhúng bằng `<script src="../assets/js/pages/san-pham.js" defer></script>` trước `</body>`, sau `main.js`).
- **Dữ liệu nhúng:**
  - Script JSON `#products-data` chứa đầy đủ 9 sản phẩm gia công tại xưởng.
- **Tài liệu & Kiểm thử:**
  - `_kiem-thu/san-pham-375.png`, `_kiem-thu/san-pham-1440.png`
  - `_kiem-thu/test-san-pham-results.json`
  - Ghi bổ sung vào cuối `CHO-XAC-NHAN.md` mục `## san-pham`.
  - `BAO-CAO-SAN-PHAM.md`.

---

## 2. CÁC SECTION ĐÃ TRIỂN KHAI

1. **Hero Tối Hiện Hữu (Giữ nguyên, không đặt ô tìm kiếm trong hero):**
   - Giữ nguyên cấu trúc hero tối của trang con: breadcrumb sáng `Trang chủ / Sản phẩm`, tiêu đề H1 `Sản phẩm ống gió & phụ kiện`, mô tả ngắn gọn về năng lực sản xuất xưởng An Giang.
2. **Khối Danh Mục Sản Phẩm `#danh-sach` (Bố cục 10 cột `lg:grid-cols-10`):**
   - **Cột trái (`lg:col-span-3`, desktop >= 1024px):**
     - Hộp danh mục sticky `top-24` nền trắng, viền slate-200.
     - 4 nút lọc danh mục: "Tất cả sản phẩm (9)", "Ống gió (6)", "Van & miệng gió (2)", "Máng cáp (1)".
     - Khối liên kết con 6 sản phẩm ống gió trỏ trực tiếp đến 6 trang chi tiết.
     - Khối kêu gọi nhanh "Cần báo giá nhanh?" với nút gọi Hotline `0903 995 595`.
   - **Cột phải (`lg:col-span-7`):**
     - **Toolbar:**
       - Ô tìm kiếm text `input[type="search"]` có icon kính lúp, hỗ trợ gõ tiếng Việt có dấu hoặc không dấu (debounce 250ms).
       - Nút mở bộ lọc mobile/tablet `button#mobile-filter-open-btn` (chỉ hiển thị trên màn hình `< 1024px`).
       - Dropdown `<select>` sắp xếp 4 tiêu chí: "Mới nhất", "Cũ nhất", "Tên A–Z", "Tên Z–A" (sắp xếp tiếng Việt chuẩn xác bằng `Intl.Collator` / `localeCompare('vi')`).
     - **Dòng thông báo trạng thái & Filter Chips:**
       - Thông báo: "Hiển thị X - Y trên tổng số Z sản phẩm".
       - Các chip lọc đang kích hoạt có nút [x] để xóa nhanh từng bộ lọc.
     - **Lưới sản phẩm `#products-grid`:**
       - Lưới `grid-cols-2 xl:grid-cols-3` hiển thị 6 thẻ sản phẩm/trang.
       - Thẻ sản phẩm gồm: Ảnh đại diện vuông bo góc, nhãn nhóm sản phẩm, tên sản phẩm H3, nút "Xem chi tiết" và nút icon "Báo giá nhanh" mở form báo giá kèm param `?sp=<slug>`.
     - **Khối trạng thái rỗng `#products-empty-state`:**
       - Hiển thị khi không tìm thấy kết quả kèm nút "Xóa bộ lọc".
     - **Phân trang `#products-pager` (Chuẩn Component D5):**
       - Đầy đủ nút « đầu, ‹ trước, số trang có dấu chấm lửng `…`, tiếp ›, cuối ».
       - Trang 1 hiển thị 6 sản phẩm, trang 2 hiển thị 3 sản phẩm còn lại.
       - Tự động cuộn mượt về đỉnh `#danh-sach` có bù trừ chiều cao fixed header (offset 96px).
     - **Đồng bộ URL:**
       - Sử dụng `history.replaceState` lưu trữ trạng thái tìm kiếm, nhóm, sắp xếp, trang: `?q=&nhom=&sx=&p=`.
3. **Panel Bộ Lọc Mobile / Tablet (Slide-over Drawer):**
   - Trượt mượt mà từ cạnh phải, backdrop làm mờ.
   - Body scroll lock khi mở drawer.
   - Trap focus bàn phím (Tab / Shift+Tab) bên trong panel, đóng bằng phím ESC.
   - Hỗ trợ chọn danh mục pending và hiển thị số lượng sản phẩm dự kiến trên nút "Áp dụng".
4. **Dải Kêu Gọi Nhẹ Sau Danh Sách (Nền `bg-mist`):**
   - Tiêu đề: "Cần gia công ống gió theo kích thước bản vẽ riêng?".
   - Mô tả ngắn: Xưởng Phúc Thịnh KG nhận gia công quy cách đặc thù, bóc tách khối lượng và hỗ trợ vận chuyển tận chân công trình toàn miền Tây.
   - 2 nút hành động: "Nhận báo giá dự toán" và "Gửi bản vẽ qua Zalo".
5. **SEO & Structured Data:**
   - Schema JSON-LD `CollectionPage` tích hợp danh sách `ItemList` chứa 9 `Product` (không khai báo `offers`, `review` hay `rating`).

---

## 3. HÌNH ẢNH SỬ DỤNG / ẢNH THIẾU

- **Ảnh sử dụng:**
  - 9 ảnh đại diện sản phẩm trong `assets/images/`:
    - `ong-gio-vuong.webp`
    - `ong-gio-tron.webp`
    - `ong-gio-ton.webp`
    - `ong-gio-dan-cach-nhiet.webp`
    - `ong-gio-chong-chay.webp`
    - `ong-gio-mem.webp`
    - `van-gio.webp`
    - `mieng-gio.webp`
    - `mang-cap.webp`
- **Ảnh thiếu:** 0 ảnh thiếu. Toàn bộ 9 ảnh WebP tải ổn định, HTTP 200, hiển thị đúng tỷ lệ khung vuông không méo hình.

---

## 4. DỮ LIỆU MẪU CẦN THAY THẾ (GHI NHẬN VÀO CHO-XAC-NHAN.MD)

- Định hướng báo giá: Website không hiển thị giá cố định, điều hướng người dùng gửi bản vẽ để bóc tách khối lượng chi tiết.
- Mã SKU sản phẩm: Chờ khách hàng cung cấp mã SKU nội bộ nếu cần quản lý kho.

---

## 5. CSS / JS COMPONENT ĐÃ DÙNG

- **CSS:**
  - Component D5: `.pager`, `.pager-btn`, `.pager-ellipsis`, `.pager-btn-edge`.
  - Filter Drawer: `.filter-backdrop`, `.filter-panel`, `.is-open`.
  - Filter Chips: `.filter-chip`, `.filter-chip-remove`.
  - Category Nav: `.cat-btn`, `.cat-badge`, `.cat-subitem`.
  - Spacing & Accessibility: `scroll-margin-top: 96px;`, Focus styles chuẩn WCAG 2.2 AA.
- **JS:**
  - `assets/js/pages/san-pham.js` (IIFE cô lập, không ảnh hưởng biến toàn cục).
  - Tìm kiếm tiếng Việt không dấu qua hàm chuẩn hóa `normalizeVN()`.
  - Sắp xếp tiếng Việt qua `localeCompare('vi')`.
  - Trap focus & body scroll lock.

---

## 6. KẾT QUẢ KIỂM THỬ

- **Kiểm thử tự động (Selenium Headless Chrome):**
  - Breakpoints: 375px, 768px, 1024px, 1280px, 1440px:
    - 375px: Horizontal Overflow = False (0 overflow ngang)
    - 768px: Horizontal Overflow = False
    - 1024px: Horizontal Overflow = False
    - 1280px: Horizontal Overflow = False
    - 1440px: Horizontal Overflow = False
  - Console Errors: 0 SEVERE errors.
  - Phân trang: Trang 1 hiển thị 6 sản phẩm, trang 2 hiển thị 3 sản phẩm, URL đồng bộ `?p=2`.
  - Tìm kiếm: Từ khóa 'xoan' lọc chính xác Ống gió tròn xoắn.
  - Sắp xếp: Tiêu chí Z-A đưa 'Van gió cơ điện' lên đầu.
  - Drawer Mobile: Mở mượt mà, gán `is-open` và `aria-expanded="true"`, đóng trả lại trạng thái bình thường.
- **Ảnh chụp kiểm thử:**
  - `_kiem-thu/san-pham-375.png` (375x812)
  - `_kiem-thu/san-pham-1440.png` (1440x900)

---

## 7. ĐỀ XUẤT ROUTES

Trang danh mục sản phẩm hiện đã được định nghĩa chuẩn xác trong `tools/routes.json` với route id `san-pham`:

```json
{
  "id": "san-pham",
  "path": "san-pham/index.html",
  "section": "san-pham",
  "title": "Sản Phẩm Ống Gió & Phụ Kiện | Xưởng Phúc Thịnh KG An Giang",
  "description": "Sản xuất, gia công ống gió vuông bích TDC, ống tròn xoắn, tôn tráng kẽm, dán cách nhiệt, chống cháy EI và phụ kiện van, miệng gió, máng cáp tại An Giang.",
  "h1": "Sản phẩm ống gió & phụ kiện",
  "lead": "Gia công cơ khí theo bản vẽ thiết kế công trình, chủ động tiến độ cho các dự án tại An Giang và toàn bộ các tỉnh miền Tây.",
  "breadcrumb": [
    ["Trang chủ", ""],
    ["Sản phẩm", null]
  ],
  "schema": [
    "CollectionPage"
  ],
  "status": "done"
}
```

---

HOÀN TẤT SAN-PHAM
