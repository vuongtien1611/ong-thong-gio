# BÁO CÁO NGHIỆM THU TRANG TIN TỨC (DANH SÁCH)
**Mã trang:** `tin-tuc`  
**Đường dẫn file:** `tin-tuc/index.html` (ROOT `../`)  
**Dự án:** Xưởng Sản Xuất Ống Gió An Giang – CTY TNHH PHÚC THỊNH KG  
**Ngày thực hiện:** 19/11/2026  

---

## 1. FILE ĐÃ TẠO / SỬA

1. **`tin-tuc/index.html`** (Đã cập nhật):
   - Bổ sung cấu trúc Schema.org `CollectionPage` + `Blog` + `ItemList` trong `<head>` sau marker `<!-- META END -->`.
   - Nhúng CSS riêng `assets/css/pages/tin-tuc.css` sau `<!-- META END -->`.
   - Giữ nguyên Hero tối và tích hợp form tìm kiếm bài viết live debounce 250ms với nút xóa (×).
   - Nhúng khối dữ liệu 12 bài viết chuẩn JSON `<script type="application/json" id="posts-data">`.
   - Triển khai Hàng 1 `#doc-nhieu`: Card rail D3 gồm 4 thẻ dọc nổi bật.
   - Triển khai Hàng 2 `#tat-ca`: Lưới 10 cột gồm thanh chip chuyên mục mobile, 6 thẻ nằm ngang/trang, phân trang D5, hộp chuyên mục sticky trên desktop và khối tư vấn Zalo.
   - Bổ sung `<noscript>` chứa toàn bộ link và tóm tắt 12 bài viết.
   - Nhúng JS riêng `assets/js/pages/tin-tuc.js` trước thẻ đóng `</body>`.
   - Đảm bảo **TUYỆT ĐỐI KHÔNG** sửa giữa các marker `<!-- PARTIAL:* -->` và `<!-- META START/END -->`.

2. **`assets/css/pages/tin-tuc.css`** (Tạo mới):
   - Đóng gói chuẩn component Card rail D3 giữa comment `/* == COMPONENT: rail == */` ... `/* == END == */`.
   - Đóng gói chuẩn component Phân trang D5 giữa comment `/* == COMPONENT: pager == */` ... `/* == END == */`.
   - Định nghĩa trạng thái active cho desktop category button và mobile chip.
   - Khai báo bù header `scroll-margin-top: 96px` cho anchor `#tat-ca`.

3. **`assets/js/pages/tin-tuc.js`** (Tạo mới):
   - Bọc IIFE hoàn toàn khép kín, tự thoát an toàn nếu không tìm thấy `#posts-data` hoặc `#tat-ca`.
   - Quản lý trạng thái URL 4 tham số `{q, cm, sx, p}` thông qua `history.replaceState`.
   - Chuẩn hóa tiếng Việt bỏ dấu và chuyển đ→d (`normalizeStr`) cho tính năng tìm kiếm.
   - Điều khiển Card rail D3 với nút cuộn ‹ ›, phím mũi tên và cập nhật disabled state.
   - Logic phân trang D5 tự động tính toán tổng số trang và rút gọn dấu `…`.
   - Logic cuộn mượt và chuyển focus về H2 khi tương tác bộ lọc.

4. **`CHO-XAC-NHAN.md`** (Đã ghi bổ sung cuối file):
   - Đã append mục `## tin-tuc` ghi rõ hiện trạng 9 bài viết mẫu kỹ thuật, hình ảnh xoay vòng và chính sách công khai giá.

5. **Ảnh chụp kiểm thử toàn trang trong `_kiem-thu/`**:
   - `_kiem-thu/tin-tuc-375.png` (Mobile viewport 375px)
   - `_kiem-thu/tin-tuc-1440.png` (Desktop viewport 1440px)

---

## 2. CÁC SECTION TRÊN TRANG

- **Hero Banner (Hero tối có sẵn):**
  - Giữ breadcrumb navigation, badge "TIN TỨC", H1 "Tin tức & kiến thức ống gió", câu mô tả lead.
  - Tích hợp thanh tìm kiếm bài viết: `form role="search"`, input search `min-h-[52px]` nền trắng chữ ink, icon kính lúp bên trái, nút xóa (×) tự động hiện khi có chữ. Tìm kiếm theo cơ chế debounce 250ms hoặc Enter.

- **Hàng 1 – `#doc-nhieu` (Nền trắng, `pt-12 md:pt-16`):**
  - Tiêu đề H2 "Đọc nhiều" kèm nút điều hướng rail ‹ › ở góc phải.
  - Card rail D3 hiển thị 4 thẻ dọc nổi bật (`aspect-[16/10]`, nhãn chuyên mục `text-ocean`, H3 2 dòng, ngày tháng).
  - Tự động ẩn khi đang lọc chuyên mục, tìm kiếm từ khóa hoặc ở trang > 1; tự động hiện lại khi về trạng thái mặc định.

- **Hàng 2 – `#tat-ca` (Nền trắng, `py-12 md:py-16`):**
  - **Lưới 10 cột:**
    - **Cột trái (`lg:col-span-7 min-w-0`):**
      - Thanh đầu: H2 "Tất cả bài viết", số đếm bài viết trực tiếp với `aria-live="polite"`, dòng thông báo bộ lọc đang chọn kèm nút "Xóa lọc", dropdown sắp xếp 2 tùy chọn ("Mới nhất" / "Cũ nhất").
      - Danh sách bài viết: 6 thẻ nằm ngang/trang với ảnh (`w-28 sm:w-52 aspect-square sm:aspect-[4/3]`), chuyên mục, ngày, H3, đoạn tóm tắt (ẩn trên mobile nhỏ để tối ưu không gian).
      - Khối rỗng nhẹ khi không có bài viết phù hợp kèm nút "Xem tất cả bài viết".
      - Phân trang D5: đầy đủ các nút «, ‹, số trang, ›, ». Tự động ẩn các nút biên « » trên màn hình hẹp < 400px.
      - Khối `<noscript>` dự phòng cho SEO bot và người dùng tắt JS.
    - **Cột phải (`lg:col-span-3`):**
      - Desktop (≥1024px): Hộp chuyên mục sticky cách đỉnh 96px (`top-[96px]`), danh sách nút Tất cả (12), Kiến thức (5), Hướng dẫn (3), Báo giá (2), Tin xưởng (2) kèm số lượng đếm tự động; Khối hỗ trợ kỹ thuật nhanh với nút "Chat Zalo".
      - Mobile/Tablet (<1024px): Hộp chuyên mục chuyển lên TRÊN danh sách bài viết thành hàng chip cuộn ngang mượt mà (`#mobile-category-chips`); khối Zalo được ẩn trên mobile.

---

## 3. TÀI NGUYÊN HÌNH ẢNH

- **Ảnh sử dụng trên trang:**
  - `../assets/images/tin-tuc-1.webp` (Bài viết 1, 4, 7, 12)
  - `../assets/images/tin-tuc-2.webp` (Bài viết 2, 5, 8, 10)
  - `../assets/images/tin-tuc-3.webp` (Bài viết 3, 6, 9, 11)
  - `../assets/images/logo.png`, `../assets/images/logo-white.png`, `../assets/images/favicon.png` (Header/Footer/Schema)
- **Ảnh thiếu / 404:** **0 ảnh** (Toàn bộ 100% hình ảnh đều tồn tại thực tế trên đĩa).

---

## 4. DỮ LIỆU MẪU CẦN THAY

1. **9 bài viết kiến thức mẫu trong `#posts-data`:**
   - 3 bài thật đã có URL riêng: `./bang-gia-ong-gio-tham-khao/`, `./chon-ong-gio-nha-xuong-kho-lanh/`, `./quy-trinh-thi-cong-ong-gio/`.
   - 9 bài viết kiến thức chung còn lại đang trỏ tạm URL về 3 bài thật trên. Cần khách hàng cung cấp nội dung bài viết nếu muốn xuất bản thêm trang chi tiết con.
2. **Khung giá gia công tham khảo:** Chờ khách hàng chốt công khai trên website hay chỉ báo giá theo bản vẽ bóc tách khối lượng.

---

## 5. CSS/JS COMPONENT LIỆT KÊ TÊN

- **`/* == COMPONENT: rail == */`** (Card rail D3 cuộn ngang 4 thẻ, scroll-snap-type: x mandatory, 4 thẻ vừa vặn trên desktop 1024px+, hỗ trợ swipe touch và phím mũi tên).
- **`/* == COMPONENT: pager == */`** (Phân trang D5 đầy đủ «, ‹, 1 … n, ›, », responsive ẩn nút biên dưới 400px).

---

## 6. SỐ LIỆU KIỂM THỬ THỰC TẾ (SELENIUM CHROME HEADLESS)

| Kích thước Viewport | `scrollWidth` | `innerWidth` | Tràn ngang (Overflow) | Trạng thái hiển thị |
|:---:|:---:|:---:|:---:|:---:|
| **375px (Mobile)** | 375px | 375px | **0px (Không tràn)** | Thẻ ngang co giãn mượt, chip cuộn ngang, pager không vỡ |
| **768px (Tablet)** | 753px | 768px | **0px (Không tràn)** | Hiện tóm tắt bài viết, rail hiện nút điều hướng ‹ › |
| **1024px (Desktop nhỏ)** | 1009px | 1024px | **0px (Không tràn)** | Bố cục 10 cột, sidebar chuyên mục sticky bên phải |
| **1280px (Desktop)** | 1265px | 1280px | **0px (Không tràn)** | Menu header đầy đủ, rail 4 cột thẳng hàng hoàn hảo |
| **1440px (Desktop lớn)** | 1425px | 1440px | **0px (Không tràn)** | Container căn giữa `max-w-container`, bố cục sắc nét |

- **Console Errors:** **0 lỗi** (Không có bất kỳ cảnh báo hoặc lỗi JS nào).
- **Độ chính xác bộ lọc & tìm kiếm:**
  - Mở URL `?cm=Kiến%20thức&p=1`: Hàng 1 `#doc-nhieu` tự động ẩn, danh sách lọc chính xác 5 bài viết Kiến thức.
  - Tìm kiếm không dấu "ong gio mem": Khớp chính xác bài viết "Khi nào nên dùng ống gió mềm trong hệ thống điều hòa?".
  - Nút xóa tìm kiếm (×): Hiển thị khi có chữ, bấm xóa trả lại danh sách 12 bài viết.
  - Phân trang: Bấm trang 2 hiển thị 6 bài viết còn lại, URL cập nhật `?p=2`, `#doc-nhieu` tự động ẩn.
  - Sắp xếp: Tùy chọn "Cũ nhất" sắp xếp đúng bài viết có ngày xuất bản đầu tiên (01/09/2026).
  - Trạng thái mặc định: Hiển thị đầy đủ Hàng 1 `#doc-nhieu`.

---

## 7. ĐỀ XUẤT ROUTES

Đề xuất cập nhật bản ghi route `tin-tuc` trong `tools/routes.json` khi agent tổng hợp tiến hành gộp:
- **`status`:** `"done"`
- **`description` (151 ký tự):**  
  `"Tin tức cơ điện MEP, cẩm nang chọn vật tư tôn mạ kẽm, tiêu chuẩn chống cháy EI và bảng giá gia công ống gió tham khảo tại xưởng Phúc Thịnh KG An Giang."`

---

HOÀN TẤT TIN-TUC
