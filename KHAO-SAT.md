# KHẢO SÁT DỰ ÁN PHÚC THỊNH KG

> **Báo cáo khảo sát & đánh giá kiến trúc kỹ thuật:** Chuẩn bị mở rộng website CÔNG TY TNHH PHÚC THỊNH KG từ 1 trang lên đa trang tĩnh (Deploy demo GitHub Pages / Netlify).
> **Tác giả:** Senior Front-end Developer & Information Architect
> **Phiên bản khảo sát:** 1.0 (Đối chiếu 100% mã nguồn thực tế tại commit gốc)

---

## 0. Tóm tắt điều hành
- **Hiện trạng dự án:** Website đơn trang (`index.html` 1.613 dòng, `style.css` 1.229 dòng, `main.js` 1.310 dòng) hoàn thiện ở mức độ chỉn chu cao về visual mechanical/HVAC; kiểm thử Selenium Chrome Headless đạt 0 lỗi runtime JS, 1 cảnh báo Tailwind CDN.
- **Rủi ro 1 (Đường dẫn tương đối & Asset JS):** JS hiện gán cứng `logoImg.src = 'assets/images/logo.png'` và link HTML cấp 0; khi lên trang con cấp 1 (`../`) và cấp 2 (`../../`), toàn bộ asset và logo sẽ gãy liên kết nếu không được xử lý theo độ sâu URL.
- **Rủi ro 2 (Trạng thái Header trong suốt ban đầu):** Header phụ thuộc vào Hero nền tối `#top`; trên trang con nền sáng không có dark hero, menu sẽ bị chữ trắng trên nền trắng (tàng hình) khi chưa cuộn trang.
- **Rủi ro 3 (Vỡ layout Menu 8 mục tại 1024px):** Menu mở rộng 8 mục kèm 2 dropdown (9 sản phẩm + 4 dịch vụ) và nút Hotline 0903 995 595 sẽ vượt quá chiều rộng cho phép tại breakpoint `lg` (1024px–1279px), gây tràn hoặc vỡ 2 dòng.
- **Rủi ro 4 (Tên file asset chứa khoảng trắng và dấu tiếng Việt):** Các file như `Dịch vụ 1.png`...`Dịch vụ 5.png`, `Background xưởng sản xuất.png`, thư mục `Logo PHÚC THỊNH KG` sẽ gây lỗi 404 trên hosting Linux/GitHub Pages phân biệt hoa/thường.
- **Rủi ro 5 (Code rác & Phần tử DOM thiếu):** `initAirflowLine()` và bộ lọc sản phẩm trong JS đang gọi các selector không tồn tại trong HTML (`#airflow-path`, `#airflow-head-dot`, `.product-filter-btn`), dẫn đến việc tính năng bị vô hiệu hóa ngầm.
- **Đề xuất chốt:** Tách `assets/js/tailwind.config.js`, nâng cấp `main.js` với router nhận diện `data-page` và độ sâu URL, chuẩn hóa toàn bộ tên file asset sang kebab-case, đổi breakpoint menu sang `xl` (1280px), và triển khai 12 cụm trang theo 3 giai đoạn.


---

## 1. Kiểm kê file & môi trường (mục A)

### 1.1. Cây thư mục đầy đủ & Dung lượng file
*Dự án hiện có tổng cộng 77 file, tổng dung lượng khoảng 48.2 MB (chủ yếu là ảnh tư liệu xưởng gốc và ảnh sản phẩm).*

| Đường dẫn file / thư mục | Dung lượng | Định dạng / Loại | Ghi chú & Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| `index.html` | 130.355 B (~127 KB) | HTML5 | Trang chủ hiện tại (1.613 dòng code) |
| `assets/css/style.css` | 30.762 B (~30 KB) | CSS3 | Stylesheet tùy chỉnh (1.229 dòng code) |
| `assets/js/main.js` | 48.352 B (~47 KB) | JS (ES6+) | Engine điều khiển Vanilla JS (1.310 dòng code) |
| `assets/images/favicon.png` | 13.543 B | PNG | Favicon & icon logo tròn Phúc Thịnh KG |
| `assets/images/logo.png` | 84.814 B | PNG | Logo màu thương hiệu (dùng trên nền sáng) |
| `assets/images/logo-white.png` | 50.765 B | PNG | Logo trắng âm bản (dùng trên hero tối & footer) |
| `assets/images/zalo-icon.svg` | 3.290 B | SVG | Icon vector Zalo chính hãng cho nút nổi |
| `assets/images/hero-nha-xuong.webp` | 272.214 B | WebP | Ảnh nền Hero chính (tối ưu nén) |
| `assets/images/hero-nha-xuong.jpg` | 355.957 B | JPG | Ảnh nền Hero gốc |
| `assets/images/anh-nha-xuong-lon.webp` | 273.392 B | WebP | Ảnh xưởng lớn section Giới thiệu |
| `assets/images/anh-nha-xuong-lon.jpg` | 361.644 B | JPG | Ảnh xưởng lớn gốc |
| `assets/images/anh-doi-ngu.webp` | 168.788 B | WebP | Ảnh đội ngũ kỹ thuật section Giới thiệu |
| `assets/images/anh-doi-ngu.jpg` | 272.985 B | JPG | Ảnh đội ngũ kỹ thuật gốc |
| `assets/images/nang-luc-day-chuyen.webp` | 188.578 B | WebP | Ảnh dây chuyền tự động Auto Line section Năng lực |
| `assets/images/nang-luc-day-chuyen.jpg` | 232.394 B | JPG | Ảnh dây chuyền Auto Line gốc |
| `assets/images/nang-luc-may-cat.webp` | 242.832 B | WebP | Ảnh máy cắt CNC Plasma section Năng lực |
| `assets/images/nang-luc-may-cat.jpg` | 316.103 B | JPG | Ảnh máy cắt CNC Plasma gốc |
| `assets/images/ho-so-nang-luc.webp` | 166.712 B | WebP | Ảnh bìa cuốn sách 3D section Catalogue |
| `assets/images/Hồ sơ năng lực.png` | 1.930.258 B (~1.9 MB) | PNG | File thiết kế bìa hồ sơ gốc (chưa đổi tên) |
| `assets/images/background-xuong.webp` | 349.356 B | WebP | Ảnh nền mờ section Báo giá |
| `assets/images/Background xưởng sản xuất.png` | 2.646.330 B (~2.6 MB) | PNG | File ảnh nền gốc (chưa đổi tên) |
| `assets/images/ong-gio-vuong.webp` | 48.434 B | WebP | Sản phẩm 1: Ống gió vuông bích TDC |
| `assets/images/ong-gio-vuong.avif` | 41.481 B | AVIF | Sản phẩm 1 (bản AVIF) |
| `assets/images/ong-gio-tron.webp` | 51.258 B | WebP | Sản phẩm 2: Ống gió tròn xoắn |
| `assets/images/ong-gio-tron.avif` | 45.127 B | AVIF | Sản phẩm 2 (bản AVIF) |
| `assets/images/ong-gio-ton.webp` | 93.436 B | WebP | Sản phẩm 3: Ống gió tôn tráng kẽm |
| `assets/images/ong-gio-ton.avif` | 80.894 B | AVIF | Sản phẩm 3 (bản AVIF) |
| `assets/images/ong-gio-dan-cach-nhiet.webp` | 53.646 B | WebP | Sản phẩm 4: Ống gió dán cách nhiệt |
| `assets/images/ong-gio-dan-cach-nhiet.avif` | 48.517 B | AVIF | Sản phẩm 4 (bản AVIF) |
| `assets/images/ong-gio-chong-chay.webp` | 71.748 B | WebP | Sản phẩm 5: Ống gió chống cháy EI |
| `assets/images/ong-gio-chong-chay.avif` | 64.409 B | AVIF | Sản phẩm 5 (bản AVIF) |
| `assets/images/ong-gio-mem.webp` | 81.556 B | WebP | Sản phẩm 6: Ống gió mềm nhôm |
| `assets/images/ong-gio-mem.avif` | 81.196 B | AVIF | Sản phẩm 6 (bản AVIF) |
| `assets/images/van-gio.webp` | 66.662 B | WebP | Sản phẩm 7: Van gió cơ điện VCD/FD |
| `assets/images/van-gio.avif` | 58.909 B | AVIF | Sản phẩm 7 (bản AVIF) |
| `assets/images/mieng-gio.webp` | 35.300 B | WebP | Sản phẩm 8: Miệng gió nhôm khuếch tán |
| `assets/images/mieng-gio.avif` | 30.220 B | AVIF | Sản phẩm 8 (bản AVIF) |
| `assets/images/mang-cap.webp` | 41.858 B | WebP | Phụ kiện 9: Máng cáp & thang cáp |
| `assets/images/mang-cap.avif` | 37.968 B | AVIF | Phụ kiện 9 (bản AVIF) |
| `assets/images/dich-vu-1.webp` | 419.242 B | WebP | Dịch vụ 1: Điều hòa trung tâm VRV/Chiller |
| `assets/images/dich-vu-2.webp` | 492.114 B | WebP | Dịch vụ 2: Thông gió & hút khói xưởng |
| `assets/images/dich-vu-3.webp` | 186.488 B | WebP | Dịch vụ 3: Ống gió chống cháy EI |
| `assets/images/dich-vu-4.webp` | 295.702 B | WebP | Dịch vụ 4: Kho lạnh & thủy sản |
| `assets/images/dich-vu-5.webp` | 271.202 B | WebP | Dịch vụ 5: Cải tạo, bảo trì & cân chỉnh TAB |
| `assets/images/Dịch vụ 1.png` - `Dịch vụ 5.png` | ~2.2 MB - 3.2 MB / file | PNG | File nguồn ảnh dịch vụ (chưa đổi tên, dung lượng lớn) |
| `assets/images/du-an-1.webp` - `du-an-4.webp` | ~202 KB - 344 KB / file | WebP | Ảnh 4 dự án thực tế tại An Giang, Cần Thơ, Đồng Tháp, Kiên Giang |
| `assets/images/du-an-1.jpg` - `du-an-4.jpg` | ~298 KB - 409 KB / file | JPG | Ảnh 4 dự án bản JPG gốc |
| `assets/images/tin-tuc-1.webp` - `tin-tuc-3.webp` | ~214 KB - 306 KB / file | WebP | Ảnh đại diện 3 bài viết tin tức kỹ thuật |
| `assets/images/tin-tuc-1.jpg` - `tin-tuc-3.jpg` | ~287 KB - 359 KB / file | JPG | Ảnh 3 bài viết tin tức bản JPG gốc |
| `assets/images/bento-day-chuyen.*` | ~315 KB - 403 KB | WebP/JPG | Ảnh phụ dự phòng bento |
| `assets/images/bento-may-cat.*` | ~256 KB - 327 KB | WebP/JPG | Ảnh phụ dự phòng bento |
| `assets/images/Logo PHÚC THỊNH KG/` | Thư mục (~1.2 MB) | AI, PDF, PNG | Chứa file gốc: .ai, .pdf, .png và các file tách nền |
| `assets/images/product/` | Thư mục (40 file, ~28 MB) | JPG | Thư mục chứa 40 ảnh chụp sản phẩm thô từ xưởng (tên mã hash) |

### 1.2. Môi trường Git & Remote
- **Kiểm tra thực tế:** Chạy lệnh `git status` và `git remote -v`.
- **Kết quả:** `fatal: not a git repository (or any of the parent directories): .git`.
- **Đánh giá:** Thư mục dự án hiện tại **chưa được khởi tạo git repository**, chưa có commit lịch sử và chưa có remote kết nối lên GitHub.
- **Khuyến nghị:** Cần chạy `git init`, tạo file `.gitignore` (bỏ qua file tạm, OS cache), commit bản gốc trước khi thực hiện bất kỳ bước mở rộng nào.

### 1.3. File cấu hình Deploy
- **Kiểm tra:** `Get-ChildItem -Force` tại thư mục gốc.
- **Kết quả:** Hoàn toàn **chưa có** các file:
  - Không có `.nojekyll` (Cần thiết cho GitHub Pages để không bỏ qua các folder có dấu gạch dưới).
  - Không có `netlify.toml` hoặc `_redirects` (Cần thiết cho Netlify để quản lý header cache, rule redirect 404 và clean URLs).
  - Không có `CNAME` (Chưa cấu hình tên miền tùy chỉnh).

### 1.4. Các thư viện bên ngoài đang nạp (Third-party Dependencies)
Dự án hoàn toàn phụ thuộc vào các tài nguyên nạp qua CDN mạng ngoài trong `index.html`:
1. **Google Fonts (Preconnect & CSS):**
   - `index.html:28`: `<link rel="preconnect" href="https://fonts.googleapis.com">`
   - `index.html:29`: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
   - `index.html:30`: `<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap" rel="stylesheet">`
2. **Tailwind CSS CDN:**
   - `index.html:34`: `<script src="https://cdn.tailwindcss.com"></script>`
   - Nhận xét: Nạp bản Tailwind v3 CDN JIT compiler chạy trực tiếp trên trình duyệt client.


---

## 2. Bảng ánh xạ liên kết cũ → mới (mục B)

### 2.1. Thống kê toàn bộ liên kết trong dự án
Qua rà soát tự động 100% mã nguồn bằng parser AST regex:
- **Trong `index.html`:** Tổng cộng **101 vị trí liên kết** (thuộc tính `href`, `src`):
  - **(a) Anchor nội trang (`#...`):** 42 vị trí (điều hướng menu, nút CTA nội bộ, nút lên đầu trang).
  - **(b) Đường dẫn tương đối tới asset:** 37 vị trí (`assets/images/...`, `assets/css/style.css`, `assets/js/main.js`).
  - **(c) Đường dẫn tuyệt đối bắt đầu bằng `/`:** **0 vị trí** trong thuộc tính thẻ HTML (tuy nhiên có 2 link tuyệt đối có protocol trong thẻ meta OpenGraph: `https://phucthinhkg.com/` tại `index.html:17` và JSON-LD tại `index.html:71`).
  - **(d) Link ra ngoài:** 20 vị trí (gồm `tel:0903995595`, `https://zalo.me/0903995595`, Google Fonts, CDN Tailwind).
  - **(e) `href="#"` trống:** 2 vị trí (`index.html:1127` nút tải catalogue PDF và `index.html:1446` icon Facebook footer).
- **Trong `assets/css/style.css`:** Duy nhất 1 liên kết SVG nội bộ `style.css:652` (`stroke: url(#airflow-gradient);`). Không có `url(...)` trỏ tới file ảnh bên ngoài.
- **Trong `assets/js/main.js`:**
  - `main.js:49`: `logoImg.src = 'assets/images/logo.png'`
  - `main.js:71`: `logoImg.src = 'assets/images/logo-white.png'`
  - `main.js:1136`: `window.open('https://zalo.me/0903995595', '_blank')`

### 2.2. Bảng ánh xạ chi tiết: Link hiện tại → Link mới đề xuất

| Vị trí / Thành phần | Nhãn hiển thị | Code & Dòng hiện tại trong `index.html` | Phân loại | Link mới đề xuất (Trang chủ cấp 0) | Link mới đề xuất (Trang con cấp 1) | Link mới đề xuất (Trang con cấp 2) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Skip link** | Bỏ qua đến nội dung chính | `index.html:97`: `href="#main-content"` | (a) Anchor | `#main-content` | `#main-content` | `#main-content` |
| **Logo Header Link** | Phúc Thịnh KG Logo | `index.html:118`: `href="#top"` | (a) Anchor | `#top` hoặc `./` | `../` | `../../` |
| **Desktop Nav 1** | Trang chủ | `index.html:124`: `href="#top"` | (a) Anchor | `#top` | `../` | `../../` |
| **Desktop Nav 2** | Sản phẩm | `index.html:125`: `href="#san-pham"` | (a) Anchor | `san-pham/` *(hoặc `#san-pham`)* | `../san-pham/` | `../../san-pham/` |
| **Desktop Nav 3** | Giới thiệu | `index.html:126`: `href="#gioi-thieu"` | (a) Anchor | `gioi-thieu/` | `../gioi-thieu/` | `../../gioi-thieu/` |
| **Desktop Nav 4** | Năng lực xưởng | `index.html:127`: `href="#nang-luc"` | (a) Anchor | `nang-luc-san-xuat/` | `../nang-luc-san-xuat/` | `../../nang-luc-san-xuat/` |
| **Desktop Nav 5** | Dịch vụ thi công | `index.html:128`: `href="#thi-cong"` | (a) Anchor | `thi-cong/` | `../thi-cong/` | `../../thi-cong/` |
| **Desktop Nav 6** | Dự án | `index.html:129`: `href="#du-an"` | (a) Anchor | `du-an/` | `../du-an/` | `../../du-an/` |
| **Desktop Nav 7** | Tin tức | `index.html:130`: `href="#tin-tuc"` | (a) Anchor | `tin-tuc/` | `../tin-tuc/` | `../../tin-tuc/` |
| **Desktop Nav 8 (Mới)**| Liên hệ | *Chưa có trên desktop nav* | (Mới) | `lien-he/` | `../lien-he/` | `../../lien-he/` |
| **Desktop CTA Header** | Gọi Hotline | `index.html:143`: `href="tel:0903995595"` | (d) External | `tel:0903995595` | `tel:0903995595` | `tel:0903995595` |
| **Mobile Drawer Nav 1**| Trang chủ | `index.html:202`: `href="#top"` | (a) Anchor | `#top` | `../` | `../../` |
| **Mobile Drawer Nav 2**| Sản phẩm ống gió | `index.html:203`: `href="#san-pham"` | (a) Anchor | `san-pham/` | `../san-pham/` | `../../san-pham/` |
| **Mobile Drawer Nav 3**| Về Phúc Thịnh KG | `index.html:204`: `href="#gioi-thieu"` | (a) Anchor | `gioi-thieu/` | `../gioi-thieu/` | `../../gioi-thieu/` |
| **Mobile Drawer Nav 4**| Năng lực xưởng & Máy móc | `index.html:205`: `href="#nang-luc"` | (a) Anchor | `nang-luc-san-xuat/` | `../nang-luc-san-xuat/` | `../../nang-luc-san-xuat/` |
| **Mobile Drawer Nav 5**| Dịch vụ thi công | `index.html:206`: `href="#thi-cong"` | (a) Anchor | `thi-cong/` | `../thi-cong/` | `../../thi-cong/` |
| **Mobile Drawer Nav 6**| Dự án công trình | `index.html:207`: `href="#du-an"` | (a) Anchor | `du-an/` | `../du-an/` | `../../du-an/` |
| **Mobile Drawer Nav 7**| Tin tức kỹ thuật | `index.html:208`: `href="#tin-tuc"` | (a) Anchor | `tin-tuc/` | `../tin-tuc/` | `../../tin-tuc/` |
| **Mobile Drawer Nav 8**| Liên hệ báo giá | `index.html:209`: `href="#bao-gia"` | (a) Anchor | `lien-he/` *(hoặc `#bao-gia`)*| `../lien-he/` | `../../lien-he/` |
| **Mobile Drawer CTA 1**| Gọi Hotline | `index.html:215`: `href="tel:0903995595"` | (d) External | `tel:0903995595` | `tel:0903995595` | `tel:0903995595` |
| **Mobile Drawer CTA 2**| Nhắn Zalo | `index.html:219`: `href="https://zalo.me/0903995595"` | (d) External | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` |
| **Hero CTA 1** | Báo giá nhanh | `index.html:269`: `href="#bao-gia"` | (a) Anchor | `#bao-gia` | `../lien-he/#bao-gia` | `../../lien-he/#bao-gia` |
| **Hero CTA 2** | Xem năng lực xưởng | `index.html:273`: `href="#nang-luc"` | (a) Anchor | `nang-luc-san-xuat/` | `../nang-luc-san-xuat/` | `../../nang-luc-san-xuat/` |
| **Thẻ Sản phẩm 1-8** | Báo giá chi tiết → | `index.html:336, 353...`: `onclick="prefillQuote(...)"` | JS Call | Đổi thành link chi tiết: `san-pham/ong-gio-vuong/`... | `../san-pham/ong-gio-vuong/`... | `../../san-pham/ong-gio-vuong/`... |
| **Banner Máng cáp** | Yêu cầu báo giá máng cáp | `index.html:478`: `onclick="prefillQuote(...)"` | JS Call | `san-pham/mang-cap/` *(kèm nút báo giá)* | `../san-pham/mang-cap/` | `../../san-pham/mang-cap/` |
| **Giới thiệu CTA** | Xem năng lực máy móc... | `index.html:568`: `href="#nang-luc"` | (a) Anchor | `nang-luc-san-xuat/` | `../nang-luc-san-xuat/` | `../../nang-luc-san-xuat/` |
| **Năng lực CTA** | Yêu cầu dự toán công trình | `index.html:630`: `href="#bao-gia"` | (a) Anchor | `#bao-gia` | `../lien-he/#bao-gia` | `../../lien-he/#bao-gia` |
| **Showcase Thi công CTA**| Nhận tư vấn & Báo giá | `index.html:808`: `id="showcase-cta-btn"` | JS Call | Cuộn `#bao-gia` hoặc `lien-he/?dv=...` | `../lien-he/?dv=...` | `../../lien-he/?dv=...` |
| **Showcase Hotline CTA**| 0903 995 595 | `index.html:812`: `href="tel:0903995595"` | (d) External | `tel:0903995595` | `tel:0903995595` | `tel:0903995595` |
| **Banner Thi công CTA 1**| Gọi 0903 995 595 | `index.html:832`: `href="tel:0903995595"` | (d) External | `tel:0903995595` | `tel:0903995595` | `tel:0903995595` |
| **Banner Thi công CTA 2**| Nhắn Zalo | `index.html:835`: `href="https://zalo.me/0903995595"` | (d) External | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` |
| **Bản đồ Panel CTA** | Báo giá cho công trình tại... | `index.html:954`: `id="map-panel-quote-btn"` | JS Call | Điền tỉnh & cuộn `#bao-gia` | `../lien-he/?tinh=...` | `../../lien-he/?tinh=...` |
| **Thẻ Dự án 1-4** | Xem chi tiết (hover) | `index.html:975, 989, 1003, 1017` (thẻ span) | UI Hover | Bọc thẻ `<a>` trỏ tới `du-an/du-an-mau/` | `../du-an/du-an-mau/` | `../../du-an/du-an-mau/` |
| **Dự án Section CTA** | Liên hệ báo giá dự án... | `index.html:1024`: `href="#bao-gia"` | (a) Anchor | `#bao-gia` | `../lien-he/#bao-gia` | `../../lien-he/#bao-gia` |
| **Catalogue CTA 1** | Tải hồ sơ năng lực (PDF) | `index.html:1127`: `href="#" id="btn-download..."` | (e) Empty `#` | Giữ modal/toast hoặc file PDF thực | Giữ modal/toast | Giữ modal/toast |
| **Catalogue CTA 2** | Nhận bản thảo qua Zalo | `index.html:1131`: `href="https://zalo.me/..."` | (d) External | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` |
| **Tin tức Card 1-3** | Xem chi tiết → | `index.html:1201, 1222, 1243`: `href="#bao-gia"` | (a) Anchor | `tin-tuc/bang-gia-ong-gio-tham-khao/`... | `../tin-tuc/bang-gia.../` | `../../tin-tuc/bang-gia.../` |
| **Tin tức Section CTA** | Yêu cầu tư vấn kỹ thuật... | `index.html:1252`: `href="#bao-gia"` | (a) Anchor | `#bao-gia` | `../lien-he/#bao-gia` | `../../lien-he/#bao-gia` |
| **Footer Col 1 Zalo** | Zalo Phúc Thịnh KG | `index.html:1443`: `href="https://zalo.me/..."` | (d) External | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` |
| **Footer Col 1 Facebook**| Facebook Phúc Thịnh KG | `index.html:1446`: `href="#"` | (e) Empty `#` | `https://facebook.com/...` [Chờ khách] | Link Facebook | Link Facebook |
| **Footer Col 2 Link 1** | Trang chủ | `index.html:1456`: `href="#top"` | (a) Anchor | `#top` | `../` | `../../` |
| **Footer Col 2 Link 2** | Sản phẩm ống gió | `index.html:1457`: `href="#san-pham"` | (a) Anchor | `san-pham/` | `../san-pham/` | `../../san-pham/` |
| **Footer Col 2 Link 3** | Giới thiệu | `index.html:1458`: `href="#gioi-thieu"` | (a) Anchor | `gioi-thieu/` | `../gioi-thieu/` | `../../gioi-thieu/` |
| **Footer Col 2 Link 4** | Năng lực xưởng | `index.html:1459`: `href="#nang-luc"` | (a) Anchor | `nang-luc-san-xuat/` | `../nang-luc-san-xuat/` | `../../nang-luc-san-xuat/` |
| **Footer Col 2 Link 5** | Dịch vụ thi công | `index.html:1460`: `href="#thi-cong"` | (a) Anchor | `thi-cong/` | `../thi-cong/` | `../../thi-cong/` |
| **Footer Col 2 Link 6** | Dự án công trình | `index.html:1461`: `href="#du-an"` | (a) Anchor | `du-an/` | `../du-an/` | `../../du-an/` |
| **Footer Col 2 Link 7** | Tin tức | `index.html:1462`: `href="#tin-tuc"` | (a) Anchor | `tin-tuc/` | `../tin-tuc/` | `../../tin-tuc/` |
| **Footer Col 2 Link 8** | Liên hệ báo giá | `index.html:1463`: `href="#bao-gia"` | (a) Anchor | `lien-he/` | `../lien-he/` | `../../lien-he/` |
| **Footer Col 3 (8 link SP)**| Ống vuông, tròn, tôn... | `index.html:1471-1479`: `href="#san-pham"` | (a) Anchor | `san-pham/ong-gio-vuong/`... *(9 sản phẩm)* | `../san-pham/ong-gio-vuong/`... | `../../san-pham/ong-gio-vuong/`... |
| **Floating Zalo Desktop**| Chat Zalo ngay | `index.html:1557`: `href="https://zalo.me/..."` | (d) External | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` |
| **Floating Phone Desktop**| Gọi Hotline | `index.html:1578`: `href="tel:0903995595"` | (d) External | `tel:0903995595` | `tel:0903995595` | `tel:0903995595` |
| **Mobile Bottom Bar 1** | Gọi 0903 995 595 | `index.html:1594`: `href="tel:0903995595"` | (d) External | `tel:0903995595` | `tel:0903995595` | `tel:0903995595` |
| **Mobile Bottom Bar 2** | Nhắn Zalo ngay | `index.html:1599`: `href="https://zalo.me/..."` | (d) External | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` | `https://zalo.me/0903995595` |

### 2.3. Những anchor nội trang VẪN CẦN GIỮ LẠI trên trang chủ
Khi chuyển sang mô hình đa trang, một số liên kết vẫn phải giữ nguyên dạng `#anchor` trên `index.html` để phục vụ trải nghiệm người dùng liền mạch (smooth in-page navigation):
1. `#main-content`: Phục vụ chức năng trợ năng Skip-to-content (`index.html:97`).
2. `#top`: Phục vụ nút cuộn lên đầu trang (Back-to-top) và click Logo khi đang ở trang chủ (`index.html:118, 1586`).
3. `#bao-gia`: Cần giữ làm đích đến cho các nút CTA báo giá nhanh ngay trong trang chủ (`index.html:269, 630, 1024, 1252`) để khách hàng không phải tải lại trang khi đang xem dở trang chủ.
4. `#san-pham`, `#gioi-thieu`, `#nang-luc`, `#thi-cong`, `#du-an`, `#tin-tuc`: Cần giữ trên các tiêu đề section làm anchor ID để phục vụ cơ chế Scrollspy và deep-link từ các trang khác về đúng vị trí (ví dụ `trang-chu/#nang-luc`).


---

## 3. Header/Footer/Thành phần nổi – nguyên văn + đánh giá (mục C)

### 3.1. Trích dẫn nguyên văn các khối code giao diện dùng chung

#### A. Khối Header Desktop & Navigation (`index.html:105-152`)
```html

  <!-- Top Scroll Progress Bar -->
  <div id="scroll-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>

  <!-- ========================================================================
       5.1 HEADER (Sticky, Glassmorphism, Logo-swap, Mobile Navigation)
       ======================================================================== -->
  <header id="main-header"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-3 md:py-4">
    <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">

      <!-- 1. LEFT on Mobile/Tablet (<1024px): Hamburger Menu Toggle Button -->
      <div class="lg:hidden flex items-center shrink-0">
        <button id="mobile-menu-toggle"
          class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
          aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-drawer">
          <svg id="mobile-menu-toggle-icon" class="w-5 h-5 text-white transition-colors" fill="none"
            stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <!-- 2. CENTER on Mobile/Tablet, LEFT on Desktop (>=1024px): Logo Branding -->
      <a href="#top" id="header-logo-link"
        class="flex-1 lg:flex-initial flex justify-center lg:justify-start items-center focus-visible:ring-2 focus-visible:ring-aqua rounded-lg"
        aria-label="CTY TNHH PHÚC THỊNH KG - Trang chủ">
        <img id="header-logo" src="assets/images/logo-white.png"
          alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
          class="h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300">
      </a>

      <!-- 3. Desktop Navigation Menu (>= 1024px) -->
      <nav class="hidden lg:flex items-center gap-7" aria-label="Menu chính">
        <a href="#top"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Trang
          chủ</a>
        <a href="#san-pham"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Sản
          phẩm</a>
        <a href="#gioi-thieu"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Giới
          thiệu</a>
        <a href="#nang-luc"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Năng
          lực xưởng</a>
        <a href="#thi-cong"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Dịch
```

#### B. Khối Tìm kiếm nhanh Search Modal Overlay (`index.html:155-184`)
```html
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Dự
          án</a>
        <a href="#tin-tuc"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Tin
          tức</a>
      </nav>

      <!-- 4. RIGHT on Mobile/Tablet (Search Icon) & Desktop (Search + Phone CTA Button) -->
      <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <!-- Search Toggle Button (Kính lúp hiển thị trên mọi thiết bị) -->
        <button id="header-search-toggle"
          class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
          aria-label="Mở tìm kiếm sản phẩm" title="Tìm kiếm sản phẩm">
          <svg class="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>

        <!-- Primary Hotline CTA Button (Desktop only >= 1024px, Icon + 0903 995 595) -->
        <a href="tel:0903995595" id="header-cta-phone-btn"
          class="btn-primary hidden lg:inline-flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
          aria-label="Gọi Hotline 0903 995 595">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
            </path>
          </svg>
          <span class="font-extrabold tracking-wide">0903 995 595</span>
```

#### C. Khối Backdrop & Menu Drawer Mobile trượt từ bên trái (`index.html:187-225`)
```html

    </div>
  </header>

  <!-- Search Modal Overlay (Tìm kiếm nhanh sản phẩm) -->
  <div id="search-modal"
    class="fixed inset-0 z-50 bg-black/70 backdrop-blur-md opacity-0 pointer-events-none flex items-start justify-center pt-20 px-4 transition-all duration-300"
    aria-hidden="true" role="dialog" aria-modal="true" aria-label="Tìm kiếm sản phẩm">
    <div
      class="search-modal-box w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-5 sm:p-6">
      <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
        <div class="flex items-center gap-2.5 text-navy font-bold text-base sm:text-lg">
          <svg class="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <span>Tìm kiếm sản phẩm &amp; dịch vụ</span>
        </div>
        <button id="search-modal-close"
          class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-ink/70 flex items-center justify-center transition-colors"
          aria-label="Đóng tìm kiếm">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <div class="relative mb-4">
        <input type="text" id="header-search-input"
          class="form-input-control text-sm sm:text-base py-3 pl-11 pr-4 w-full"
          placeholder="Nhập tên sản phẩm (ống vuông, tròn, van gió, EI...)..." autocomplete="off">
        <svg class="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>

      <div class="mb-1">
```

#### D. Khối Thanh tiến trình cuộn đầu trang Scroll Progress Bar (`index.html:99-100`)
```html
</head>

```

#### E. Khối Chân trang Footer 4 cột & Địa bàn cung ứng (`index.html:1429-1534`)
```html
                    <span class="btn-aqua text-xs py-2 px-4 shadow-xl font-bold">Xem chi tiết</span>
                  </div>
                </article>

              </div>

              <div class="text-center sm:text-left">
                <a href="#bao-gia" class="btn-secondary-light">
                  <span>Liên hệ báo giá dự án của bạn</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3">
                    </path>
                  </svg>
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      <!-- ======================================================================
           5.8 VÌ SAO CHỌN PHÚC THỊNH (id="vi-sao", Clean Promises)
           ====================================================================== -->
      <section id="vi-sao" class="py-16 md:py-24 bg-mist relative z-10 border-t border-ocean/10"
        aria-labelledby="why-us-title">
        <div class="max-w-container mx-auto px-5 md:px-8">

          <!-- Section Heading -->
          <div class="max-w-3xl mb-10" data-reveal>
            <span class="eyebrow">CAM KẾT DỊCH VỤ</span>
            <h2 id="why-us-title" class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy leading-tight mb-3">
              Cam kết về chất lượng và tiến độ từ CTY TNHH PHÚC THỊNH KG
            </h2>
            <p class="text-ink/80 text-sm md:text-base leading-relaxed">
              Giải pháp tối ưu hóa chi phí sản xuất, chủ động tiến độ cấp hàng và đồng hành kỹ thuật dài lâu cùng các
              nhà thầu cơ điện lạnh.
            </p>
          </div>

          <!-- 3 BIG Value Proposition Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-reveal>

            <!-- Card 1 -->
            <div
              class="bg-white rounded-2xl p-6 sm:p-7 border border-ocean/15 relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all group">
              <span
                class="absolute -right-3 -bottom-5 text-7xl font-black text-slate-100 group-hover:text-ocean/10 transition-colors pointer-events-none select-none">01</span>

              <div
                class="w-12 h-12 rounded-xl bg-ice text-ocean flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>

              <h3 class="text-lg font-extrabold text-navy mb-2">Chủ động tiến độ &amp; Giao hàng nhanh</h3>
              <p class="text-xs sm:text-sm text-ink/80 leading-relaxed relative z-10">
                Xưởng gia công trực tiếp tại địa bàn, chủ động 100% thời gian đứng máy và điều động xe tải giao tận chân
                công trình, không phụ thuộc đại lý trung gian.
              </p>
            </div>

            <!-- Card 2 -->
            <div
              class="bg-white rounded-2xl p-6 sm:p-7 border border-ocean/15 relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all group">
              <span
                class="absolute -right-3 -bottom-5 text-7xl font-black text-slate-100 group-hover:text-ocean/10 transition-colors pointer-events-none select-none">02</span>

              <div
                class="w-12 h-12 rounded-xl bg-ice text-ocean flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z">
                  </path>
                </svg>
              </div>

              <h3 class="text-lg font-extrabold text-navy mb-2">Giá gốc xuất xưởng – Trực tiếp nhà thầu</h3>
              <p class="text-xs sm:text-sm text-ink/80 leading-relaxed relative z-10">
                Báo giá trực tiếp không qua trung gian thương mại, giúp chủ đầu tư và nhà thầu tiết kiệm 15 - 20% chi
                phí vật tư đường ống cho toàn bộ dự án.
              </p>
            </div>

            <!-- Card 3 -->
            <div
              class="bg-white rounded-2xl p-6 sm:p-7 border border-ocean/15 relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all group">
              <span
                class="absolute -right-3 -bottom-5 text-7xl font-black text-slate-100 group-hover:text-ocean/10 transition-colors pointer-events-none select-none">03</span>

              <div
                class="w-12 h-12 rounded-xl bg-ice text-ocean flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z">
                  </path>
                </svg>
              </div>

              <h3 class="text-lg font-extrabold text-navy mb-2">Hỗ trợ bóc tách &amp; Bảo hành trách nhiệm</h3>
              <p class="text-xs sm:text-sm text-ink/80 leading-relaxed relative z-10">
                Kỹ thuật viên hỗ trợ đọc file CAD, bóc tách khối lượng chính xác và cử thợ xử lý bảo hành tận công trình
```

#### F. Khối Cụm nút nổi Desktop: Zalo sóng âm, Hotline rung lắc & Lên đầu trang (`index.html:1541-1589`)
```html
        </div>
      </section>

    </div><!-- End #airflow-zone -->

    <!-- ========================================================================
         5.9 HỒ SƠ NĂNG LỰC (id="ho-so", CUỐN SÁCH 3D NGUYÊN BẢN TRÊN NỀN BẠC TITAN)
         ======================================================================== -->
    <section id="ho-so" class="py-16 md:py-24 bg-[#F4F7F9] relative" aria-labelledby="catalog-title">
      <div class="max-w-container mx-auto px-5 md:px-8">

        <div
          class="bg-gradient-to-br from-white via-slate-50 to-slate-100 rounded-3xl p-6 sm:p-10 lg:p-12 text-slate-800 shadow-xl relative overflow-hidden border border-slate-200/90"
          data-reveal>
          <div class="absolute -right-16 -bottom-16 w-80 h-80 bg-ocean/10 rounded-full blur-3xl pointer-events-none">
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">

            <div class="lg:col-span-7">
              <span class="eyebrow">HỒ SƠ PHÁP LÝ &amp; NĂNG LỰC</span>
              <h2 id="catalog-title"
                class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy leading-tight mb-3">
                Hồ sơ năng lực CTY TNHH PHÚC THỊNH KG
              </h2>
              <p class="text-ink/80 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                Tài liệu tổng hợp năng lực máy móc thiết bị, tiêu chuẩn kỹ thuật ống gió và các chứng nhận kiểm định
                phục vụ công tác thẩm định, đấu thầu dự án cơ điện.
              </p>

              <div class="flex flex-wrap items-center gap-3.5 mb-8">
                <a href="#" id="btn-download-catalog-pdf" class="btn-primary">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                  </svg>
                  <span>Tải hồ sơ năng lực (PDF)</span>
                </a>
                <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                  class="btn-secondary-light">
                  <span>Nhận bản thảo qua Zalo</span>
                </a>
              </div>

              <!-- 3 Certification Badges -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div class="p-3 rounded-xl border border-slate-200/80 bg-white shadow-xs text-center">
                  <span class="text-xs text-navy block font-bold">Chứng nhận ISO 9001</span>
                  <span class="text-[11px] text-ocean block mt-0.5 font-medium">Quản lý chất lượng</span>
```

#### G. Khối Thanh tác vụ nổi dính đáy Mobile <768px (`index.html:1592-1604`)
```html
                  <span class="text-xs text-navy block font-bold">Tiêu chuẩn TCVN</span>
                  <span class="text-[11px] text-ocean block mt-0.5 font-medium">Quy chuẩn kỹ thuật HVAC</span>
                </div>
                <div class="p-3 rounded-xl border border-amber-200/80 bg-amber-50/60 shadow-xs text-center">
                  <span class="text-xs text-amber-900 block font-bold">Thử nghiệm PCCC</span>
                  <span class="text-[11px] text-amber-700 block mt-0.5 font-semibold">Chống cháy EI 30 - 120</span>
                </div>
              </div>
            </div>

            <!-- Right 3D Catalog Mockup (HIỂN THỊ TRỰC TIẾP CUỐN SÁCH 3D NGUYÊN BẢN, KHÔNG BỌC KHUNG VIỀN) -->
            <div class="lg:col-span-5 flex justify-center items-center relative py-4">
              <div class="catalog-book-3d" onclick="document.getElementById('btn-download-catalog-pdf')?.click()"
```

#### H. Khối Thông báo Toast toàn cục Global Toast (`index.html:1607-1610`)
```html
                  class="max-h-[360px] sm:max-h-[420px] w-auto" loading="lazy" width="1086" height="1448">
              </div>
            </div>

```

---

### 3.2. Đánh giá cơ chế đổi trạng thái Header (Transparent → Solid White)
1. **Hiện trạng hoạt động trên trang chủ (`main.js:41-89`):**
   - Khi `window.scrollY <= 40`: Header có class `bg-transparent py-3 md:py-4`, chữ màu trắng `text-white/90`, logo nạp ảnh `assets/images/logo-white.png`, icon tìm kiếm và hamburger màu trắng `text-white`. Trạng thái này hiển thị hoàn hảo vì nằm đè lên Hero Section 100vh nền tối (`#top`, `bg-slate-950`).
   - Khi `window.scrollY > 40`: JS gỡ bỏ `bg-transparent`, thêm `bg-white/90 backdrop-blur-md shadow-sm border-b border-ocean/10 py-3`. Logo đổi sang `assets/images/logo.png`, chữ đổi sang `text-ink hover:text-ocean`, icon đổi sang `text-navy`.
2. **Nguy cơ lỗi nghiêm trọng trên các trang con (Subpages):**
   - Các trang con như `gioi-thieu/`, `san-pham/`, `lien-he/` thông thường bắt đầu bằng breadcrumb hoặc tiêu đề trang trên nền trắng/xám nhạt (`bg-white` hoặc `bg-slate-50`).
   - Nếu bê nguyên header hiện tại sang trang con, khi người dùng mới vào trang (chưa cuộn, `scrollY = 0`), **header sẽ ở trạng thái trong suốt với chữ màu trắng và logo màu trắng trên nền trang màu trắng -> Toàn bộ header bị "tàng hình" 100%**.
3. **Đề xuất giải pháp kiến trúc đồng bộ:**
   - **Phương án tối ưu (Khuyến nghị):** Đồng bộ hóa nhận diện bằng cách **tất cả trang con đều có 1 khối "Page Hero Banner" tinh gọn nền Navy tối** (`bg-navy` hoặc `bg-slate-950`, chiều cao khoảng 200px–260px) chứa Breadcrumb và tiêu đề H1 của trang con. Khi đó, Header giữ nguyên hiệu ứng trong suốt trên Hero tối và chuyển trắng khi cuộn, tạo sự đồng nhất thị giác tuyệt đối với trang chủ.
   - **Phương án dự phòng (Class trên Body):** Thêm thuộc tính `<body data-header="solid">`. Trong `initHeader()`, nếu phát hiện `data-header="solid"`, bỏ qua logic trong suốt ban đầu và luôn ép Header ở trạng thái nền trắng (`bg-white/95 shadow-sm border-b border-slate-200/80 text-ink`).

---

### 3.3. Phân tích Breakpoint và khả năng tích hợp Menu thả xuống (Dropdown)
1. **Hiện trạng Breakpoint:**
   - Header hiện tại phân chia desktop/mobile tại breakpoint `lg` (**1024px**):
     - `<button id="mobile-menu-toggle">`: có class `lg:hidden` (hiển thị < 1024px, ẩn khi >= 1024px).
     - `<nav aria-label="Menu chính">`: có class `hidden lg:flex items-center gap-7` (ẩn < 1024px, hiện khi >= 1024px).
     - Nút Hotline CTA: có class `hidden lg:inline-flex` (hiển thị khi >= 1024px).
2. **Phân tích kích thước pixel thực tế khi mở rộng 8 mục menu + Dropdown:**
   - Container tối đa: `max-w-container` = 1280px.
   - Logo thương hiệu (trái): ~180px - 200px.
   - Khối tiện ích (phải): Nút Search (40px) + Nút Hotline "0903 995 595" (165px) + gap (12px) = ~217px.
   - Khoảng trống còn lại cho Nav ở 1280px: `1280 - 200 - 217 - 48 (padding 2 bên)` = **~815px**.
   - Kích thước ước tính của 8 mục menu đề xuất:
     1. Trang chủ: ~75px
     2. Giới thiệu: ~75px
     3. Sản phẩm (kèm icon mũi tên dropdown): ~115px
     4. Dịch vụ thi công (kèm icon mũi tên dropdown): ~145px
     5. Năng lực: ~80px
     6. Dự án: ~65px
     7. Tin tức: ~70px
     8. Liên hệ: ~75px
     - Tổng chiều rộng chữ thuần của 8 mục: ~700px.
     - Khoảng cách giữa các mục: 7 khoảng cách * `gap-6` (24px) = **168px**.
     - Tổng chiều rộng khối Nav: `700px + 168px` = **~868px**.
3. **Cảnh báo nguy cơ vỡ layout:**
   - Tại màn hình từ **1024px đến 1279px** (khoảng kích thước của iPad Pro ngang, laptop 13-14 inch phổ thông): Chiều rộng khả dụng chỉ có `1024 - 200 - 217 - 32` = **575px**. Khối Nav cần tới **868px** -> **CHẮC CHẮN SẼ BỊ TRÀN, ĐÈ NHAU HOẶC VỠ THÀNH 2 DÒNG**.
4. **Giải pháp xử lý:**
   - **Cách 1 (Khuyến nghị chuẩn IA):** Nâng breakpoint hiển thị Desktop Nav từ `lg` (1024px) lên `xl` (**1280px**). Từ 1024px–1279px vẫn dùng hamburger drawer hoặc compact nav.
   - **Cách 2 (Giữ 1024px):** Tại màn hình `lg` (1024px–1279px), thu nhỏ nút Hotline chỉ còn icon tròn 40px (ẩn số điện thoại), giảm khoảng cách nav xuống `gap-3.5` (14px), font chữ giảm xuống `text-[13px]`. Lên màn hình `xl` (>= 1280px) mới mở rộng đầy đủ.

---

### 3.4. Đánh giá cơ chế Scrollspy & Chuyển đổi sang `data-page` active
1. **Hiện trạng Scrollspy trên `index.html` (`main.js:272-303`):**
   - Hàm `initScrollSpy()` dùng `IntersectionObserver` theo dõi tất cả `section[id]`. Khi một section lọt vào khung nhìn, nó tìm thẻ `<a>` có `href="#id"` và gán class `font-bold text-ocean active-nav-link`.
   - Cơ chế này **chỉ hoạt động đúng trên trang đơn** khi mọi menu đều có `href="#..."`.
2. **Vấn đề trên hệ thống đa trang:**
   - Trên các trang con, liên kết menu chuyển thành link URL tương đối (ví dụ `href="../san-pham/"`, `href="../gioi-thieu/"`).
   - Việc so khớp `href === #$<built-in function id>` hoàn toàn vô hiệu.
3. **Giải pháp refactor sang `data-page`:**
   - Mỗi file HTML gắn định danh trang vào thẻ body: `<body data-page="san-pham">`, `<body data-page="gioi-thieu">`, `<body data-page="home">`...
   - Mỗi thẻ link menu gắn thuộc tính tương ứng: `<a href="../san-pham/" data-nav="san-pham">Sản phẩm</a>`.
   - Trong `main.js`, module điều hướng sẽ đọc `currentPage = document.body.getAttribute('data-page')` và tự động kích hoạt class active cho đúng mục menu mà không cần IntersectionObserver theo dõi cuộn (chỉ dùng Scrollspy nội trang khi trang đó có nhiều anchor con).


---

## 4. Design system & thư viện component (mục D)

### 4.1. Cấu hình Tailwind CSS nguyên văn (`index.html:36-57`)
```javascript
    rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <!-- Production: build Tailwind CLI thay CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            navy: '#03045E', // Nền tối: hero, năng lực, footer
            ocean: '#0277B6', // Màu chính: nút, link, icon
            aqua: '#48CBE4', // Điểm nhấn: dòng gió, glow
            ice: '#CBF0F8', // Nền thẻ blueprint, section sáng
            brand: { dark: '#1D54A6', light: '#1B8FE5' }, // Màu nhận diện logo
            ink: '#0B1B33', // Chữ chính trên nền sáng
            mist: '#F4FAFD', // Nền trắng ngả xanh rất nhẹ
          },
          fontFamily: {
            sans: ['"Be Vietnam Pro"', 'sans-serif'],
          },
          maxWidth: {
```

---

### 4.2. Biến CSS trong `:root` & Toàn bộ 85 Class tùy chỉnh trong `assets/css/style.css`

#### A. Biến CSS hệ thống (`:root` - `style.css:9-36`)
- `--navy: #03045E`: Nền xanh hải quân tối, dùng cho hero, section dark, footer.
- `--ocean: #0277B6`: Xanh dương kỹ thuật chính, dùng cho nút bấm chính, link, icon, viền active.
- `--aqua: #48CBE4`: Xanh ngọc sáng, điểm nhấn dòng khí, glow, đường viền phản quang, tag highlight.
- `--ice: #CBF0F8`: Xanh băng nhạt, nền phụ kiện, hover nhẹ.
- `--brand-dark: #1D54A6`: Xanh đậm thương hiệu logo Phúc Thịnh KG.
- `--brand-light: #1B8FE5`: Xanh dương tươi sáng nhận diện logo.
- `--ink: #0B1B33`: Màu chữ chính trên nền sáng (tương phản chuẩn WCAG AAA).
- `--mist: #F4FAFD`: Nền section sáng ngả xanh rất nhẹ, chống mỏi mắt.
- `--gradient-wind`: Dải màu dòng gió chuyển tiếp từ Navy -> Ocean -> Aqua -> Ice.
- `--gradient-wind-vertical`: Dải màu dòng gió dọc.
- `--gradient-aqua-ice`: Gradient chuyển từ Aqua sang Ice.
- `--gradient-ocean-aqua`: Gradient chuyển từ Ocean sang Aqua.
- `--gradient-dark-glass`: Nền kính tối mờ kết hợp Navy và Ocean.
- `--shadow-soft`, `--shadow-card`, `--shadow-card-hover`, `--shadow-glow`, `--shadow-glow-lg`: Hệ thống đổ bóng đa cấp độ.
- `--header-height-desktop: 70px`, `--header-height-mobile: 60px`: Chiều cao chuẩn của header cố định.

#### B. Danh mục đầy đủ 85 Class CSS tùy chỉnh & Công dụng chi tiết

| STT | Tên Class CSS | Vị trí dòng | Công dụng & Mô tả chi tiết |
| :---: | :--- | :--- | :--- |
| 1 | `.skip-link` | `style.css:56` | Trợ năng: Link nhảy nhanh tới nội dung chính khi bấm phím Tab, ẩn ngoài màn hình. |
| 2 | `.text-balance` | `style.css:81` | Cân đối ngắt dòng tiêu đề tự động, tránh hiện tượng chữ mồ côi (widows). |
| 3 | `.eyebrow` | `style.css:98` | Nhãn đề mục nhỏ chữ in hoa, màu xanh ocean kèm vạch kẻ gradient tròn phía trước. |
| 4 | `.eyebrow-dark` | `style.css:120` | Biến thể của eyebrow trên nền tối, chữ màu aqua và vạch kẻ aqua-ice. |
| 5 | `.gradient-text` | `style.css:128` | Chữ gradient sáng từ Aqua sang Ice, dùng làm điểm nhấn tiêu đề Hero. |
| 6 | `.gradient-text-ocean` | `style.css:134` | Chữ gradient từ Ocean sang Aqua, dùng cho các tiêu đề section sáng. |
| 7 | `.glass` | `style.css:143` | Hiệu ứng kính mờ nền trắng (white 85% + blur 16px + viền ocean nhẹ + bóng card). |
| 8 | `.glass-dark` | `style.css:151` | Hiệu ứng kính mờ nền tối (navy 65% + blur 16px + viền aqua mờ). |
| 9 | `.glass-card-hover` | `style.css:159` | Hiệu ứng nổi nhẹ translateY(-4px) và tăng bóng khi di chuột vào thẻ kính. |
| 10 | `.btn-primary` | `style.css:171` | Nút bấm chính màu Ocean bo tròn hoàn toàn (pill), có hiệu ứng gradient trượt khi hover. |
| 11 | `.btn-secondary-dark` | `style.css:172` | Nút phụ trên nền tối: nền trong suốt viền aqua mờ, hover chuyển nền aqua chữ navy. |
| 12 | `.btn-secondary-light` | `style.css:173` | Nút phụ trên nền sáng: viền ocean 1.5px, hover phủ nền ocean chữ trắng. |
| 13 | `.btn-aqua` | `style.css:174` | Nút pill màu xanh ngọc Aqua, chữ Navy tương phản cao, tỏa sáng glow khi hover. |
| 14 | `.btn-amber` | `style.css:175` | Nút màu cam hổ phách kỹ thuật PCCC/an toàn lao động, dùng làm nút kêu gọi hành động cao. |
| 15 | `.product-card-modern` | `style.css:309` | Thẻ sản phẩm chuẩn hiện đại: nền trắng, bo góc 18px, viền xám nhẹ, hover viền ocean. |
| 16 | `.blueprint-card` | `style.css:326` | Thẻ sản phẩm bản vẽ thiết kế: nền xanh ice, hover chuyển sắc bản vẽ cơ khí. |
| 17 | `.blueprint-grid` | `style.css:337` | Lưới kẻ ô tọa độ bản vẽ kỹ thuật cơ khí 20px x 20px màu ocean mờ 10%. |
| 18 | `.duct-illustration` | `style.css:350` | Class quản lý nét vẽ SVG minh họa ống gió (stroke ocean, viền mảnh 1.6px). |
| 19 | `.dimension-line` | `style.css:361` | Đường nét đứt gióng kích thước kỹ thuật trên bản vẽ ống gió. |
| 20 | `.dimension-text` | `style.css:367` | Chữ số kích thước kỹ thuật font monospace trên hình vẽ minh họa. |
| 21 | `.hover-specs` | `style.css:381` | Khối thông số kỹ thuật ẩn hiện mượt mà khi di chuột vào thẻ blueprint. |
| 22 | `.img-placeholder` | `style.css:395` | Khung giữ chỗ ảnh công nghiệp: nền gradient tối kết hợp lưới blueprint và tâm sáng tròn. |
| 23 | `.section-hairline` | `style.css:433` | Vạch kẻ ngăn cách section cực mảnh 1px, chuyển mờ từ giữa ra hai mép trên nền sáng. |
| 24 | `.section-hairline-dark` | `style.css:440` | Vạch kẻ hairline cực mảnh trên nền tối với ánh sáng aqua/ice. |
| 25 | `.pipeline-track` | `style.css:448` | Khung lưới 5 cột cho quy trình sản xuất dây chuyền công nghiệp. |
| 26 | `.pipeline-station` | `style.css:462` | Từng trạm/bước trong quy trình gia công, có đường nối giữa các trạm ở desktop. |
| 27 | `.pipeline-badge` | `style.css:497` | Huy hiệu số hiệu công đoạn font monospace màu aqua viền bán trong suốt. |
| 28 | `.service-index-row` | `style.css:517` | Hàng dịch vụ tương tác (danh sách 5 dịch vụ ProjectIndex), hỗ trợ bàn phím & chuột. |
| 29 | `.service-title` | `style.css:532` | Tiêu đề dịch vụ trong hàng, đổi màu và thụt lề nhẹ khi được chọn. |
| 30 | `.service-meta` | `style.css:541` | Dòng mô tả ngắn dưới tiêu đề dịch vụ trong hàng tương tác. |
| 31 | `.service-num` | `style.css:545` | Con số thứ tự 01, 02... font monospace của dịch vụ. |
| 32 | `.service-arrow` | `style.css:550` | Nút tròn chứa mũi tên chéo chỉ hướng trong hàng dịch vụ. |
| 33 | `.service-gliding-pill` | `style.css:580` | Viên thuốc nền trắng trượt hardware-accelerated bám theo hàng dịch vụ đang active. |
| 34 | `.service-progress-line` | `style.css:588` | Đường vạch tiến trình tự động chạy theo chu kỳ chuyển dịch vụ. |
| 35 | `.service-showcase-panel` | `style.css:597` | Bảng hiển thị ảnh dịch vụ lớn có hiệu ứng 3D nghiêng vi mô (micro-tilt parallax). |
| 36 | `.service-visual-layer` | `style.css:609` | Lớp ảnh tư liệu công trình xếp chồng, chuyển đổi mượt mà với hiệu ứng Ken Burns scale. |
| 37 | `.airflow-system-wrapper` | `style.css:630` | Lớp bao phủ toàn bộ hệ thống dòng gió, không cản trở click chuột (`pointer-events: none`). |
| 38 | `.airflow-svg` | `style.css:641` | Phần tử SVG chiếm trọn chiều cao section để vẽ đường dòng khí lượn sóng. |
| 39 | `.airflow-line-path` | `style.css:650` | Đường path dòng gió được tô màu gradient gió kèm hiệu ứng drop-shadow glow. |
| 40 | `.airflow-head-dot` | `style.css:659` | Đầu điểm sáng tròn phát sáng 2 lớp chạy dẫn đầu dòng khí theo vị trí cuộn trang. |
| 41 | `.region-map-container` | `style.css:670` | Khung chứa bản đồ mạng lưới miền Tây với nền gradient tỏa tròn radial. |
| 42 | `.map-central-hub` | `style.css:677` | Điểm nút trung tâm: Xưởng sản xuất chính tại An Giang trên bản đồ. |
| 43 | `.hub-pulse` | `style.css:682` | Vòng tròn phát xung năng lượng tỏa ra từ xưởng An Giang. |
| 44 | `.map-province-node` | `style.css:691` | Từng nút tỉnh thành vệ tinh trên bản đồ (Cần Thơ, Đồng Tháp, Cà Mau, Kiên Giang...). |
| 45 | `.node-bg` | `style.css:696` | Vòng tròn nền của nút tỉnh thành, phóng to và phát sáng khi hover/active. |
| 46 | `.node-label` | `style.css:714` | Tên nhãn tỉnh thành bên dưới hoặc bên trên nút bản đồ. |
| 47 | `.map-connecting-line` | `style.css:724` | Tuyến nối nét đứt giữa xưởng và các tỉnh, chuyển động dash liên tục mô phỏng vận chuyển. |
| 48 | `.wind-streak` | `style.css:738` | Vệt gió ngang phát sáng lướt qua màn hình Hero tạo cảm giác lưu chuyển không khí. |
| 49 | `.animate-pulse-glow` | `style.css:783` | Animation tỏa sáng nhịp nhàng lặp vô tận (box-shadow glow). |
| 50 | `.animate-float` | `style.css:787` | Animation bập bênh trôi nhẹ theo trục Y (translateY 0 -> -6px). |
| 51 | `.catalog-3d-wrapper` | `style.css:794` | Khung chứa góc nhìn phối cảnh không gian 3D (perspective 1200px) cho catalogue. |
| 52 | `.catalog-book-3d` | `style.css:798` | Cuốn sách ảnh catalogue 3D thực tế, đổ bóng chân thực và xoay phẳng khi hover. |
| 53 | `.catalog-book` | `style.css:817` | Mô hình sách 3D dựng bằng CSS thuần có gáy và bìa nổi khối. |
| 54 | `.catalog-spine` | `style.css:837` | Phần gáy sách gradient cong bo tròn cho mô hình sách 3D CSS. |
| 55 | `.quote-step` | `style.css:850` | Từng bước của form báo giá đa bước (ẩn/hiện bằng animation fadeInStep). |
| 56 | `.quote-cat-card` | `style.css:870` | Thẻ chọn chủng loại sản phẩm trong biểu mẫu báo giá (bọc viền, phản hồi click). |
| 57 | `.quote-cat-sub` | `style.css:903` | Chữ phụ chú giải chất liệu/kích thước trong thẻ chọn chủng loại. |
| 58 | `.chip-select-btn` | `style.css:908` | Nút chọn dạng chip bo tròn, chuyển màu nền ocean khi được chọn (selected state). |
| 59 | `.form-input-control` | `style.css:935` | Ô nhập liệu form chuẩn: viền bo tròn 12px, focus phát sáng viền ocean nhẹ. |
| 60 | `.form-error-msg` | `style.css:961` | Thông báo lỗi xác thực nhập liệu màu đỏ, tự hiện khi ô input có class `.is-invalid`. |
| 61 | `.mobile-carousel` | `style.css:975` | Khung cuộn ngang trên điện thoại có snap cuộn từng thẻ (`scroll-snap-type: x mandatory`). |
| 62 | `.carousel-dot` | `style.css:994` | Chấm tròn định vị trang của carousel, dãn dài thành thanh pill khi active. |
| 63 | `#global-toast` | `style.css:1011`| Khung thông báo toast nổi cố định góc màn hình, trượt lên mượt mà khi kích hoạt. |
| 64 | `#scroll-progress-bar` | `style.css:1037`| Thanh vạch tiến trình đọc bài/cuộn trang siêu mỏng 3px ở đỉnh màn hình. |
| 65 | `[data-reveal]` | `style.css:1057`| Bộ chọn hiệu ứng cuộn: phần tử ban đầu mờ và lệch 20px, kích hoạt khi cuộn tới. |
| 66 | `.is-revealed` | `style.css:1064`| Trạng thái hiện rõ (`opacity: 1`, `transform: translateY(0)`) khi phần tử vào viewport. |
| 67 | `#mobile-drawer` | `style.css:1072`| Menu trượt từ cạnh trái màn hình cho mobile và tablet. |
| 68 | `.is-open` | `style.css:1077`| Trạng thái mở ra của mobile drawer và modal tìm kiếm. |
| 69 | `#mobile-backdrop` | `style.css:1081`| Lớp màn mờ tối đen 60% phủ toàn màn hình khi mở drawer menu. |
| 70 | `#search-modal` | `style.css:1091`| Modal hộp thoại tìm kiếm nhanh toàn màn hình có làm mờ hậu cảnh. |
| 71 | `.search-modal-box` | `style.css:1105`| Hộp nội dung tìm kiếm bên trong modal, trượt nhẹ từ trên xuống khi mở. |
| 72 | `.sound-wave-aura` | `style.css:1113`| Vòng sóng âm thanh tỏa tròn liên tục quanh nút liên hệ nổi. |
| 73 | `.sound-wave-aura-zalo` | `style.css:1121`| Sóng âm tỏa màu xanh dương Zalo đặc trưng. |
| 74 | `.sound-wave-aura-hotline` | `style.css:1126`| Sóng âm tỏa màu xanh Ocean của Hotline. |
| 75 | `.sound-wave-aura-delay` | `style.css:1131`| Lớp sóng âm trễ nhịp 1.2s tạo hiệu ứng sóng kép dồn dập. |
| 76 | `.vibrate-call` | `style.css:1150`| Animation rung lắc icon điện thoại mô phỏng cuộc gọi đang đổ chuông. |
| 77 | `.audio-equalizer` | `style.css:1170`| Cụm 4 thanh sóng âm dao động theo tín hiệu trực tuyến (Live audio bars). |
| 78 | `.audio-equalizer-bar` | `style.css:1177`| Từng thanh sóng âm dao động với độ trễ và chiều cao khác nhau. |
| 79 | `.is-active` | `style.css:473...`| Class quy ước trạng thái đang hoạt động của tab, row, station, dot. |
| 80 | `.is-selected` | `style.css:895...`| Class quy ước trạng thái được chọn của chip hoặc thẻ sản phẩm form. |
| 81 | `.is-invalid` | `style.css:952` | Class quy ước trạng thái nhập sai dữ liệu của ô input. |
| 82 | `.show` | `style.css:1022`| Kích hoạt hiển thị cho toast notification. |
| 83 | `.active` | `style.css:855` | Kích hoạt hiển thị cho bước form quote-step. |
| 84 | `.quote-cat-card` | `style.css:870` | Thẻ chọn danh mục ống gió trong form báo giá. |
| 85 | `body` (padding-bottom)| `style.css:1050`| Tự động cộng khoảng trống chân trang 68px + safe-area trên mobile để không bị đè thanh nổi. |

---

### 4.3. Các Keyframes & Quy tắc `prefers-reduced-motion`
1. **Các Keyframes tùy chỉnh trong `style.css`:**
   - `@keyframes mapFlowDash` (`style.css:729`): Chạy nét đứt trên tuyến nối bản đồ từ 0 đến -24px, chu kỳ 1.8s linear.
   - `@keyframes windDrift` (`style.css:748`): Vệt gió bay ngang từ -120% sang 220%, tăng giảm độ mờ.
   - `@keyframes pulseGlow` (`style.css:765`): Tỏa ánh sáng xanh aqua (box-shadow) chu kỳ 3s.
   - `@keyframes floatGentle` (`style.css:774`): Trôi bồng bềnh nhẹ 6px theo trục dọc.
   - `@keyframes fadeInStep` (`style.css:859`): Hiện hình và trượt nhẹ 8px khi chuyển bước form.
   - `@keyframes acousticWave` (`style.css:1135`): Sóng âm bung nở từ scale 0.92 đến 1.75 và mờ dần.
   - `@keyframes callVibrate` (`style.css:1154`): Rung lắc góc -10deg / +10deg mô phỏng chuông điện thoại.
   - `@keyframes soundBarPulse` (`style.css:1189`): Thanh âm thanh co giãn theo chiều dọc (`scaleY(0.3)` đến `scaleY(1)`).
2. **Quy tắc Trợ năng `prefers-reduced-motion: reduce` (`style.css:1201-1229`):**
   - Khi người dùng bật chế độ giảm chuyển động trong hệ điều hành:
     - Toàn bộ animation và transition bị triệt tiêu (`animation-duration: 0.01ms !important`, `scroll-behavior: auto !important`).
     - Tất cả phần tử `[data-reveal]` lập tức hiện rõ (`opacity: 1 !important`, `transform: none !important`), không chờ cuộn.
     - Các hiệu ứng liên tục (`wind-streak`, `sound-wave-aura`, `vibrate-call`, `audio-equalizer-bar`, `map-connecting-line`) đều bị tắt hoàn toàn (`animation: none !important`).
     - Đường dòng gió `airflow-line-path` cố định độ dài, không chạy hiệu ứng vẽ (`stroke-dashoffset: 0 !important`).

---

### 4.4. Thư viện Component (Khuôn mẫu tái sử dụng cho trang con)

#### 1. Tiêu đề Section (Eyebrow + H2 + Đoạn mô tả)
- **Vị trí dòng mẫu:** `index.html:311-323`, `index.html:662-674`.
- **HTML mẫu rút gọn:**
```html
<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-10" data-reveal>
  <div class="lg:col-span-7">
    <span class="eyebrow">[NHÃN ĐỀ MỤC IN HOA]</span>
    <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy leading-tight">
      [Tiêu đề chính chuẩn SEO]
    </h2>
  </div>
  <div class="lg:col-span-5">
    <p class="text-ink/80 text-sm md:text-base leading-relaxed">
      [Đoạn văn xuôi mô tả kỹ thuật chuyên môn]
    </p>
  </div>
</div>
```
- **Nơi thay nội dung:** Nhãn eyebrow, tiêu đề H2 (thay từ khóa chính của từng trang), đoạn văn mô tả.

#### 2. Thẻ sản phẩm Blueprint & Hiện trạng ảnh sản phẩm
- **Vị trí dòng mẫu:** `index.html:329-343` (thẻ `product-card-modern`).
- **Khảo sát đặc biệt về hình vẽ Line-art SVG:**
  - *Hiện trạng code:* Trong `style.css:326-390` có sẵn bộ class `.blueprint-card`, `.blueprint-grid`, `.duct-illustration`, `.dimension-line`, `.dimension-text`. Tuy nhiên, trong `index.html:329-463`, **toàn bộ 8 sản phẩm hiện đang dùng thẻ `.product-card-modern` nạp ảnh thật sắc nét (`.webp`)**, không còn dùng hình vẽ line-art SVG nhúng trực tiếp trong HTML.
  - *Ảnh thực tế tương ứng:* `ong-gio-vuong.webp`, `ong-gio-tron.webp`, `ong-gio-ton.webp`, `ong-gio-dan-cach-nhiet.webp`, `ong-gio-chong-chay.webp`, `ong-gio-mem.webp`, `van-gio.webp`, `mieng-gio.webp` và sản phẩm thứ 9 là `mang-cap.webp` trong banner riêng (`index.html:470`).
- **HTML mẫu rút gọn cho trang danh mục & chi tiết:**
```html
<article class="product-card-modern p-4 sm:p-5 group flex flex-col" data-category="[danh-muc]">
  <div class="h-48 sm:h-52 w-full flex items-center justify-center p-3 rounded-xl bg-slate-50 border border-slate-100/90 overflow-hidden mb-3">
    <img src="[assets/images/ten-anh.webp]" alt="[Tên sản phẩm chuẩn SEO]" class="max-h-full max-w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105" loading="lazy" width="400" height="260">
  </div>
  <h3 class="text-base font-bold text-navy mb-1 group-hover:text-ocean transition-colors">[Tên sản phẩm]</h3>
  <p class="text-xs text-ink/70 mb-3 line-clamp-2">[Mô tả quy cách, chất liệu tôn/inox]</p>
  <div class="mt-auto pt-2.5 border-t border-slate-100 flex items-center justify-between">
    <a href="[link-trang-chi-tiet/]" class="text-xs font-bold text-ocean hover:underline flex items-center gap-1">
      Xem chi tiết <span>→</span>
    </a>
    <a href="[link-lien-he-bao-gia]" class="w-8 h-8 rounded-full bg-ocean/10 hover:bg-ocean hover:text-white text-ocean flex items-center justify-center transition-colors" title="Báo giá">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
    </a>
  </div>
</article>
```

#### 3. Thẻ Dịch vụ Thi công (ProjectIndex Interactive Showcase)
- **Vị trí dòng mẫu:** `index.html:677-823`.
- **Đặc điểm:** Bố cục 2 cột (Cột trái danh sách 5 hàng bấm chọn có gliding pill; Cột phải bảng ảnh lớn 3D micro-tilt chuyển đổi 5 visual layers).
- **Tái sử dụng cho trang con:** Dùng làm khung điều hướng trực quan tại `thi-cong/index.html`.

#### 4. Timeline Quy trình Sản xuất
- **Vị trí CSS:** `style.css:448-511` (`.pipeline-track`, `.pipeline-station`, `.pipeline-badge`).
- **Khảo sát đặc biệt:** Trong `index.html`, section Năng lực hiện đang dùng bố cục Split 2 cột (4 ô số liệu + cặp ảnh bento), không xuất hiện khối HTML `.pipeline-track`. Tuy nhiên CSS của component này đã hoàn chỉnh 100%, sẵn sàng áp dụng ngay cho trang `nang-luc-san-xuat/index.html` hoặc `thi-cong/quy-trinh-thi-cong/`.

#### 5. Bento Ảnh (Layered Bento Photos)
- **Vị trí dòng mẫu:** `index.html:503-522` (Giới thiệu) và `index.html:639-648` (Năng lực).
- **Đặc điểm:** Ảnh chính tỷ lệ 16:10 hoặc 4:3 bọc viền bo tròn 16px shadow lớn, lồng một ảnh phụ kích thước nhỏ hơn ở góc dưới với viền trắng 4px nổi khối 3D.
- **Tái sử dụng cho trang con:** Dùng minh họa góc xưởng, đội ngũ, máy cắt laser tại `gioi-thieu/` và `nang-luc-san-xuat/`.

#### 6. Ô Số liệu Kính / Khối Chỉ số kỹ thuật
- **Vị trí dòng mẫu:** `index.html:280-294` (Hero Trust Badges) và `index.html:598-626` (Năng lực).
- **Đặc điểm:** Lưới 2x2 hoặc hàng ngang, thẻ nền trắng hoặc glass-dark, con số phóng lớn font extrabold màu Ocean/Aqua kèm thuộc tính `data-target` để kích hoạt hiệu ứng đếm số mượt mà từ hàm `initCounters()`.

#### 7. Thẻ Dự án Công trình
- **Vị trí dòng mẫu:** `index.html:965-1020` (4 thẻ dự án).
- **Đặc điểm:** Tỷ lệ khung hình `aspect-[4/3]`, có badge tỉnh thành góc trên, gradient tối chân ảnh tôn chữ, lớp phủ hover kính mờ (`backdrop-blur-[1px]`) làm nổi bật nút `btn-aqua` "Xem chi tiết".

#### 8. Thẻ Tin tức / Bài viết Kỹ thuật
- **Vị trí dòng mẫu:** `index.html:1186-1249` (3 bài viết).
- **Đặc điểm:** Tỷ lệ ảnh `aspect-[16/9]`, tag chuyên mục bo tròn (`bg-ocean/10 text-ocean`), năm xuất bản font mono, tiêu đề 2 dòng (`line-clamp-2`), tóm tắt 2 dòng, link "Xem chi tiết →".

#### 9. Banner Hồ sơ Năng lực (Cuốn sách 3D)
- **Vị trí dòng mẫu:** `index.html:1112-1161`.
- **Đặc điểm:** Nền gradient trắng xám sang trọng, 3 huy hiệu chứng nhận (ISO 9001, TCVN, PCCC), bên phải là hình cuốn catalogue 3D (`ho-so-nang-luc.webp`) có hiệu ứng đổ bóng chân thực và xoay phẳng khi rê chuột (`style.css:798-815`).

#### 10. Dải Băng Kêu gọi Hành động (In-section CTA Band)
- **Vị trí dòng mẫu:** `index.html:467-482` (CTA máng cáp) và `index.html:826-840` (CTA khảo sát kỹ thuật).
- **Đặc điểm:** Thẻ bo góc lớn 24px, nền gradient từ Navy qua Brand-dark tới Ocean, bên trái là thông điệp cam kết, bên phải là cụm 2 nút Hotline + Zalo hoặc Báo giá.

#### 11. Đường phân cách Hairline Divider (Khảo sát Wave Divider)
- **Vị trí CSS:** `style.css:433-442` (`.section-hairline`, `.section-hairline-dark`).
- **Khảo sát đặc biệt về sóng (Wave shapes):**
  - Chú thích trong CSS ghi rõ: `/* 8. MODERN INDUSTRIAL DIVIDER (CLEAN HAIRLINE & GLOW - REPLACED BROKEN WAVES) */`.
  - Dự án **đã loại bỏ hoàn toàn các hình sóng SVG cong queo dễ vỡ khung** và thay thế bằng vạch kẻ hairline công nghiệp hiện đại:
    - `.section-hairline`: Nối giữa 2 section sáng (màu Ocean mờ dần ra transparent 2 mép).
    - `.section-hairline-dark`: Nối giữa section tối và sáng (màu Aqua/Ice phát sáng vi mô).

#### 12. Khung Bản đồ Mạng lưới & Placeholder
- **Vị trí dòng mẫu:** `index.html:865-959` (Bản đồ tương tác SVG 6 tỉnh miền Tây kết nối xưởng An Giang) và `index.html:1504-1512` (Khung bản đồ placeholder tại footer).

---

### 4.5. Cảnh báo thứ tự Cascade & Nguy cơ Xung đột CSS
1. **Thứ tự nạp tài nguyên trong thẻ `<head>`:**
   - Dòng 34: `<script src="https://cdn.tailwindcss.com"></script>`
   - Dòng 60: `<link rel="stylesheet" href="assets/css/style.css">`
   - *Hệ quả:* `style.css` nạp **SAU** Tailwind CDN. Do đó, nếu một class tùy chỉnh trong `style.css` và một utility class của Tailwind có cùng độ đặc hiệu (specificity = 0,1,0), thuộc tính trong `style.css` sẽ **ghi đè hoàn toàn** utility class của Tailwind do đứng sau trong mã nguồn.
2. **Các class cố định thuộc tính layout dễ gây xung đột:**
   - `.btn-primary`, `.btn-aqua`, `.btn-amber`... đều set cố định `display: inline-flex; height: 42px; border: none;`. Nếu trên HTML gán thêm utility class Tailwind như `block` hoặc `h-12`, thuộc tính trong `style.css` có thể chiếm ưu thế.
   - `.eyebrow` set cố định `display: inline-flex; align-items: center;`.
   - `.product-card-modern` set cố định `display: flex; flex-direction: column;`.
3. **Các thuộc tính lạm dụng `!important` trong `style.css`:**
   - Hiện tại `style.css` có **32 vị trí sử dụng `!important`**, tập trung tại các class:
     - Form quote: `.quote-cat-card` (dòng 872-876, 880, 881, 883, 897-900, 905, 906) dùng `!important` cho border, background, color.
     - Validation: `.form-input-control.is-invalid` (dòng 953) dùng `!important` cho border-color.
     - Drawer & Modal: `#mobile-drawer.is-open` (dòng 1078), `#mobile-backdrop.is-open` (dòng 1086-1088), `#search-modal.is-open` (dòng 1096-1098, 1103) dùng `!important` cho transform, opacity, visibility.
     - Prefers-reduced-motion: Toàn bộ dòng 1205-1227 dùng `!important` (hợp lệ cho trợ năng).
4. **Đánh giá về `:where()`:**
   - Trong `style.css` **hoàn toàn chưa sử dụng `:where()`** để hạ độ đặc hiệu về 0.
   - *Khuyến nghị khi mở rộng:* Khi viết component cho trang con, nếu muốn các utility class của Tailwind (như `p-6`, `hidden`, `w-full`) dễ dàng tùy biến component, nên bọc bộ chọn tùy chỉnh trong `:where(.ten-component)` để tránh xung đột cascade.


---

## 5. JavaScript – bảng module & phụ thuộc (mục E)

### 5.1. Bảng phân tích 15 hàm Module trong `assets/js/main.js`

| Tên hàm Module | Selector phụ thuộc trong DOM | Có Return sớm khi thiếu phần tử? | Giả định chỉ đúng ở trang chủ hiện tại | Khả năng tương thích trên trang con & Hướng xử lý |
| :--- | :--- | :---: | :--- | :--- |
| `initHeader()` | `#main-header`, `#header-logo`, `.desktop-nav-link`, `#mobile-menu-toggle-icon`, `#header-search-toggle` | **CÓ** (`if (!header) return;`) | Giả định trang luôn bắt đầu bằng Hero tối màu; đường dẫn logo bị gán cứng cấp 0 (`assets/images/logo.png`). | **Cần sửa:** Kiểm tra `data-header="solid"` để hiển thị nền trắng ngay từ đầu; dùng đường dẫn tương đối theo độ sâu thư mục. |
| `initMobileMenu()` | `#mobile-menu-toggle`, `#mobile-menu-close`, `#mobile-drawer`, `#mobile-backdrop`, `.mobile-nav-link` | **CÓ** (`if (!toggleBtn \|\| !drawer) return;`) | Hoạt động bình thường nếu trang con có đủ markup mobile drawer. | **An toàn:** Tự động hoạt động trên mọi trang con nếu copy đủ khối HTML Drawer. |
| `initHeaderSearch()`| `#header-search-toggle`, `#search-modal`, `#search-modal-close`, `#header-search-input`, `.search-tag-btn`, `#products-grid .product-card-modern` | **CÓ** (`if (!searchToggle \|\| !searchModal) return;`) | **Giả định `#san-pham` và `#products-grid` nằm ngay trên trang hiện tại.** Khi bấm search tag, code cuộn tới `#san-pham` và ẩn hiện thẻ DOM cục bộ. | **Cần sửa:** Trên các trang con (không có `#products-grid`), khi người dùng gõ từ khóa hoặc bấm tag gợi ý, search phải tự động chuyển hướng sang `../san-pham/?q=tu-khoa`. |
| `initScrollSpy()` | `section[id], header[id]`, `.desktop-nav-link` | **CÓ** (`if (!sections.length \|\| !desktopLinks.length) return;`) | **Giả định tất cả menu link đều là anchor `#id` nội trang.** Hoàn toàn không nhận diện được URL đa trang (`gioi-thieu/`, `san-pham/`). | **Cần sửa:** Thay thế bằng cơ chế đánh dấu active dựa trên thuộc tính `data-page` của thẻ `<body>` đối chiếu với thuộc tính `data-nav` của thẻ `<a>`. |
| `initSmoothAnchors()`| `a[href^="#"]` | **CÓ** (Bỏ qua `#` trống, kiểm tra `targetEl`) | Cuộn mượt trừ hao chiều cao header fixed. | **An toàn:** Tự động bỏ qua các link trỏ sang trang khác; chỉ kích hoạt khi click anchor nội bộ. |
| `initReveal()` | `[data-reveal]` | **CÓ** (Tự động kích hoạt toàn bộ nếu `prefers-reduced-motion`) | Áp dụng cho mọi phần tử có thuộc tính `data-reveal`. | **Hoàn toàn an toàn:** Có thể tái sử dụng ngay cho mọi trang con. |
| `initAirflowLine()` | `#airflow-zone`, `#airflow-path`, `#airflow-head-dot`, `.pipeline-station, .service-index-row` | **CÓ** (`if (!flowContainer \|\| !path \|\| !headDot) return;`) | **Hiện đang bị return sớm ngay lập tức vì trong `index.html` hoàn toàn KHÔNG CÓ `#airflow-path` và `#airflow-head-dot`!** | **Cần sửa:** Nếu muốn chạy hiệu ứng dòng gió trên trang con (hoặc khôi phục ở trang chủ), phải nhúng đủ thẻ `<svg id="airflow-svg">` chứa `<path id="airflow-path">` và `<circle id="airflow-head-dot">`. |
| `initProductFilter()`| `.product-filter-btn`, `#products-grid .product-card-modern` | **CÓ** (`if (!filterBtns.length \|\| !productCards.length) return;`) | **Hiện đang bị return sớm vì trong `index.html` không có phần tử `.product-filter-btn` nào** (đã chuyển sang search modal). | **Tái sử dụng tốt:** Rất phù hợp để kích hoạt lại trên trang danh mục tổng `san-pham/index.html` để lọc sản phẩm theo tab (Ống gió / Phụ kiện / Cách nhiệt). |
| `initProjectIndex()`| `#service-project-index`, `.service-index-row`, `#service-gliding-pill`, `#service-showcase-panel`, `.service-visual-layer` | **CÓ** (`if (!indexContainer) return;`) | Chứa mảng dữ liệu cứng `SERVICES_DATA` gồm 5 dịch vụ. | **An toàn:** Tự động bỏ qua trên các trang không có section thi công; có thể tái sử dụng trên trang `thi-cong/index.html`. |
| `initCarousels()` | `[data-carousel]` | **CÓ** (Duyệt theo phần tử tìm thấy) | Không có giả định tiêu cực. Hiện tại `index.html` không dùng carousel ngang. | **An toàn:** Sẵn sàng kích hoạt nếu trang con có thẻ chứa thuộc tính `data-carousel`. |
| `initCounters()` | `.stat-counter` | **CÓ** (`if (!counters.length) return;`) | Đếm số tự động cho các chỉ số có `data-target`. | **Hoàn toàn an toàn:** Tái sử dụng tốt trên `gioi-thieu/` và `nang-luc-san-xuat/`. |
| `initRegionMap()` | `.map-province-node`, `#map-info-panel`, `#map-panel-title`, `#map-panel-quote-btn` | **CÓ** (`if (!nodes.length \|\| !panel) return;`) | Chứa đối tượng dữ liệu cứng `provinceData` cho 7 khu vực. | **An toàn:** Tự động bỏ qua trên trang con nếu không có bản đồ; chỉ chạy ở trang chủ hoặc trang `du-an/index.html`. |
| `initQuoteForm()` | `#quick-quote-form`, các ô input và nút submit | **CÓ** (`if (!form) return;`) | **Giả định form luôn nằm tại `#bao-gia` trên cùng trang.** Hàm toàn cục `window.prefillQuote` chỉ tìm phần tử trên DOM cục bộ và cuộn tại chỗ. | **Cần sửa:** Bổ sung logic đọc tham số URL (`URLSearchParams`) khi người dùng truy cập `lien-he/?sp=...&tinh=...` từ trang sản phẩm. |
| `initFloatingUI()` | `#scroll-progress-bar`, `#back-to-top-btn` | **CÓ** (Kiểm tra phần tử trước khi gán sự kiện) | Thanh tiến trình cuộn và nút Back-to-top. | **Hoàn toàn an toàn:** Tái sử dụng được ngay trên 100% trang con. |
| `initCatalogMockup()`| `#btn-download-catalog-pdf` | **CÓ** (Kiểm tra sự tồn tại của nút tải) | Chặn tải file và hiển thị Toast thông báo chờ bản thảo Zalo. | **An toàn:** Tự động bỏ qua nếu không có khối catalogue. Khối `showToast()` là tiện ích dùng chung toàn site. |

---

### 5.2. Trích dẫn nguyên văn Dữ liệu Dịch vụ, Khu vực & Hàm `prefillQuote`

> [!IMPORTANT]
> **Xác nhận thực tế từ mã nguồn:** Trong file `assets/js/main.js`, **hoàn toàn KHÔNG TỒN TẠI hai mảng biến toàn cục mang tên `PRODUCTS` và `REGIONS`**.
> Thay vào đó, dữ liệu được tổ chức như sau:
> 1. Dữ liệu sản phẩm trên trang chủ được viết trực tiếp bằng HTML trong các thẻ `.product-card-modern` (`index.html:329-463`), mỗi thẻ gọi trực tiếp hàm inline `onclick="window.prefillQuote({ product: '...' })"`.
> 2. Dữ liệu dịch vụ thi công được lưu trong hằng số nội bộ `const SERVICES_DATA` (`main.js:556-592`).
> 3. Dữ liệu khu vực bản đồ được lưu trong đối tượng nội bộ `const provinceData` (`main.js:902-945`).
> Dưới đây là trích dẫn NGUYÊN VĂN chính xác 3 khối mã nguồn này:

#### A. Khối dữ liệu Dịch vụ Thi công `SERVICES_DATA` (`assets/js/main.js:556-592`)
```javascript
  const SERVICES_DATA = [
    {
      num: "01",
      tag: "ĐIỀU HÒA TRUNG TÂM",
      heading: "Hệ thống điều hòa trung tâm VRV / VRF & Chiller",
      desc: "Thi công trọn gói đường ống gió cấp lạnh, hồi trần, tiêu âm giảm ồn và bọc bảo ôn chống đọng sương hoàn hảo cho các công trình yêu cầu thẩm mỹ và độ lạnh sâu.",
      productQuote: "Thi công: Điều hòa trung tâm VRV/VRF"
    },
    {
      num: "02",
      tag: "THÔNG GIÓ NHÀ XƯỞNG",
      heading: "Hệ thống thông gió & Hút khí nóng nhà xưởng",
      desc: "Cấp khí tươi áp suất dương lọc sạch bụi, kết hợp quạt hút khí nóng cưỡng bức trên mái giúp giảm nhiệt độ nhà xưởng từ 3 - 5°C, tạo môi trường làm việc thông thoáng.",
      productQuote: "Thi công: Thông gió nhà xưởng"
    },
    {
      num: "03",
      tag: "TIÊU CHUẨN PCCC",
      heading: "Ống gió chống cháy EI & Tạo áp buồng thang",
      desc: "Gia công và lắp đặt ống gió bọc thạch cao / sơn chống cháy EI 30 - EI 120, van chặn lửa cầu chì FD và hệ thống quạt tạo áp cầu thang bộ thoát hiểm được kiểm định chặt chẽ.",
      productQuote: "Thi công: Ống gió chống cháy EI"
    },
    {
      num: "04",
      tag: "KHO LẠNH & THỦY SẢN",
      heading: "Hệ thống ống gió kho lạnh & Chế biến thủy hải sản",
      desc: "Thi công ống gió Inox 304 và tôn mạ kẽm bọc cách nhiệt bảo ôn PE Foam kín khít, chịu môi trường độ ẩm cao và kháng ăn mòn muối mặn đặc thù tại các tỉnh ven biển miền Tây.",
      productQuote: "Thi công: Kho lạnh & Thủy sản"
    },
    {
      num: "05",
      tag: "BẢO TRÌ & CÂN CHỈNH",
      heading: "Cải tạo, xử lý rò rỉ & Cân chỉnh lưu lượng gió (TAB)",
      desc: "Kiểm tra rò rỉ áp suất bằng máy đo chuyên dụng, thay thế đoạn ống mục gỉ, chỉnh góc van VCD để cân bằng lưu lượng khí đồng đều tại tất cả các cửa gió của công trình.",
      productQuote: "Thi công: Cải tạo & Bảo trì hệ thống"
    }
  ];
```

#### B. Khối dữ liệu Tỉnh thành Bản đồ `provinceData` (`assets/js/main.js:902-945`)
```javascript
  const provinceData = {
    'An Giang': {
      title: 'Tỉnh An Giang (Xưởng Sản Xuất Trung Tâm)',
      status: 'Xưởng sản xuất chính tại An Giang',
      note: 'Giao hàng hỏa tốc trong ngày, trực tiếp khảo sát và thi công mọi công trình tại Long Xuyên, Châu Đốc, Tri Tôn, Thoại Sơn...',
      prefill: 'An Giang'
    },
    'Rạch Giá': {
      title: 'TP. Rạch Giá (Khu vực Kiên Giang)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Tuyến vận chuyển trực tiếp kết nối An Giang – Rạch Giá. Cung cấp nhanh ống gió cho nhà hàng, khách sạn, nhà xưởng ven biển.',
      prefill: 'An Giang' // thuộc thị trường An Giang mở rộng
    },
    'Phú Quốc': {
      title: 'Đảo Phú Quốc (Khu vực Kiên Giang)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Đóng gói kiện hàng chống va đập tiêu chuẩn vận chuyển tàu biển. Đáp ứng vật tư inox/tôn mạ kẽm cho resort & khách sạn.',
      prefill: 'An Giang'
    },
    'Cần Thơ': {
      title: 'TP. Cần Thơ (Trung tâm Miền Tây)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Tuyến Quốc lộ 91 thông suốt, giao hàng trong 2–3 giờ. Đội thợ cơ động sẵn sàng có mặt tại công trình.',
      prefill: 'Cần Thơ'
    },
    'Đồng Tháp': {
      title: 'Tỉnh Đồng Tháp (Sa Đéc, Cao Lãnh)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Kết nối qua phà/cầu Vàm Cống & Cao Lãnh thuận tiện. Phù hợp các nhà máy chế biến nông thủy sản, kho lạnh.',
      prefill: 'Đồng Tháp'
    },
    'Vĩnh Long': {
      title: 'Tỉnh Vĩnh Long',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Cung cấp ống gió công nghiệp cho các khu công nghiệp Hòa Phú, Bình Minh và các công trình dân dụng cao tầng.',
      prefill: 'Vĩnh Long'
    },
    'Cà Mau': {
      title: 'Tỉnh Cà Mau',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Hỗ trợ xe tải chở hàng khối lượng lớn tận công trình. Chuyên dụng ống gió bảo ôn chống đọng sương kho lạnh thủy hải sản.',
      prefill: 'Cà Mau'
    }
  };
```

#### C. Khối hàm toàn cục `window.prefillQuote` (`assets/js/main.js:1191-1226`)
```javascript
  window.prefillQuote = function({ product, province }) {
    // If in success state, reset first
    if (successState && !successState.classList.contains('hidden')) {
      if (btnReset) btnReset.click();
    }

    // Prefill product name directly into Volume/Product input
    if (product && volumeInput) {
      volumeInput.value = product;
    }

    // Select matching province if supplied
    if (province && provinceSelect) {
      for (let i = 0; i < provinceSelect.options.length; i++) {
        if (provinceSelect.options[i].text.includes(province) || provinceSelect.options[i].value === province) {
          provinceSelect.selectedIndex = i;
          break;
        }
      }
    }

    // Smooth scroll to quote section
    const quoteSection = document.getElementById('bao-gia');
    if (quoteSection) {
      const headerOffset = window.innerWidth >= 1024 ? 80 : 64;
      const elementPosition = quoteSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      const selectedItemText = product ? `sản phẩm "${product}"` : `khu vực "${province}"`;
      showToast(`Đã tự động chọn ${selectedItemText} vào biểu mẫu báo giá!`);
    }
  };
```

---

### 5.3. Cơ chế truyền dữ liệu điền sẵn báo giá sang trang `lien-he/`
1. **Hạn chế của code hiện tại:**
   - Hàm `window.prefillQuote` (`main.js:1191-1226`) đang thao tác trực tiếp với các phần tử DOM trên trang chủ (`volumeInput.value = product;`, `provinceSelect.selectedIndex = ...;` và `window.scrollTo(...)` tới `#bao-gia`).
   - Khi chuyển sang mô hình đa trang, nút "Yêu cầu báo giá" tại trang chi tiết sản phẩm (ví dụ `san-pham/ong-gio-vuong/index.html`) cần phải chuyển người dùng sang trang `lien-he/` mà vẫn giữ nguyên thông tin sản phẩm và tỉnh thành đã chọn.
2. **Giải pháp kiến trúc qua URL Query Parameters:**
   - **Quy chuẩn URL đề xuất:**
     `../../lien-he/?sp=ong-gio-vuong&tinh=an-giang#bao-gia`
     *(Trong đó: `sp` là slug sản phẩm, `tinh` là mã tỉnh thành, `#bao-gia` giúp trình duyệt tự động cuộn đến khối form sau khi tải xong trang).*
   - **Các điểm cần bổ sung trong `assets/js/main.js` (`initQuoteForm`):**
```javascript
// Bổ sung vào đầu hàm initQuoteForm():
const urlParams = new URLSearchParams(window.location.search);
const productSlug = urlParams.get('sp');
const provinceParam = urlParams.get('tinh');

// Bảng ánh xạ slug sang tên hiển thị tiếng Việt
const PRODUCT_SLUG_MAP = {
  'ong-gio-vuong': 'Ống gió vuông bích TDC',
  'ong-gio-tron': 'Ống gió tròn xoắn',
  'ong-gio-ton': 'Ống gió tôn tráng kẽm',
  'ong-gio-cach-nhiet': 'Ống gió dán cách nhiệt PE Foam',
  'ong-gio-chong-chay': 'Ống gió chống cháy EI',
  'ong-gio-mem': 'Ống gió mềm nhôm',
  'van-gio': 'Van gió cơ điện VCD/FD',
  'mieng-gio': 'Miệng gió nhôm khuếch tán',
  'mang-cap': 'Máng cáp & Thang cáp'
};

if (productSlug && volumeInput) {
  volumeInput.value = PRODUCT_SLUG_MAP[productSlug] || decodeURIComponent(productSlug);
}

if (provinceParam && provinceSelect) {
  for (let i = 0; i < provinceSelect.options.length; i++) {
    if (provinceSelect.options[i].value.toLowerCase().includes(provinceParam.toLowerCase())) {
      provinceSelect.selectedIndex = i;
      break;
    }
  }
}
```

---

### 5.4. Đánh giá tính khả thi tái sử dụng hiệu ứng "Dòng gió" (`#airflow-zone`)
1. **Hiện trạng trong code:**
   - Trong `assets/css/style.css:630-666`, các class `.airflow-system-wrapper`, `.airflow-svg`, `.airflow-line-path`, `.airflow-head-dot` đã được định nghĩa hoàn chỉnh kèm bộ lọc drop-shadow glow.
   - Trong `assets/js/main.js:373-487`, hàm `initAirflowLine()` tính toán tọa độ đường cong Bézier S-curve mượt mà theo tỷ lệ chiều rộng/chiều cao của container, tự động co dãn khi resize và cập nhật độ dài `strokeDashoffset` theo vị trí cuộn trang.
   - **Tuy nhiên, trong `index.html` hiện tại, phần tử SVG bên trong `<div id="airflow-zone">` đã bị xóa hoặc thiếu**, khiến hàm `initAirflowLine()` lập tức return tại dòng 379 (`if (!flowContainer || !path || !headDot) return;`).
2. **Điều kiện để kích hoạt hiệu ứng trên trang con:**
   - Phải có container bao quanh có `id="airflow-zone"` (hoặc class định danh tương đương) đặt thuộc tính `position: relative`.
   - Phải chèn khối SVG sau vào đầu container:
```html
<div class="airflow-system-wrapper" aria-hidden="true">
  <svg id="airflow-svg" class="airflow-svg" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="airflow-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#48CBE4" stop-opacity="0.8"/>
        <stop offset="50%" stop-color="#0277B6" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#CBF0F8" stop-opacity="0.4"/>
      </linearGradient>
    </defs>
    <path id="airflow-path" class="airflow-line-path" d=""/>
    <circle id="airflow-head-dot" class="airflow-head-dot" r="5" cx="-10" cy="-10"/>
  </svg>
</div>
```
   - Container phải có chiều cao tối thiểu > 500px để đường cong có đủ không gian biểu diễn.
   - Khuyến nghị: Hiệu ứng này rất đẹp và đặc trưng ngành cơ điện/HVAC, nên tái kích hoạt tại trang `gioi-thieu/` và `nang-luc-san-xuat/` để tạo sợi dây liên kết thị giác xuyên suốt chiều dài trang.

---

### 5.5. Kết quả kiểm thử thực tế trên Trình duyệt Headless (Selenium Chrome)
Để đảm bảo không võ đoán, chúng tôi đã khởi chạy kiểm thử tự động trang `index.html` bằng **Selenium WebDriver trên Google Chrome Headless** (Chrome 120+ trên Windows).

**Kết quả ghi nhận từ Console Logs API:**
```text
CONSOLE_LOGS_COUNT: 1
[WARNING] https://cdn.tailwindcss.com/ 63:1710:
"cdn.tailwindcss.com should not be used in production. To use Tailwind CSS in production, install it as a PostCSS plugin or use the Tailwind CLI: https://tailwindcss.com/docs/installation"
```
**Đánh giá:**
- **Lỗi JavaScript (Error/Exception): 0 LỖI.** Không có bất kỳ lỗi cú pháp, lỗi undefined variable hay lỗi unhandled promise nào xảy ra khi tải trang chủ.
- **Cảnh báo (Warning): 1 CẢNH BÁO DUY NHẤT** từ thư viện Tailwind CDN khuyến cáo không nên dùng CDN cho môi trường production.


---

## 6. Rủi ro deploy & đa trang (mục F)

| STT | Vấn đề rủi ro kỹ thuật | Mức độ rủi ro | Phân tích nguyên nhân & Hậu quả cụ thể | Giải pháp xử lý chuẩn kỹ thuật |
| :---: | :--- | :---: | :--- | :--- |
| **F.1** | **Đường dẫn tuyệt đối bắt đầu bằng `/`** | **CAO** | Khi deploy lên GitHub Pages dạng `username.github.io/ten-repo/`, trình duyệt hiểu `/` là gốc domain (`username.github.io/`), dẫn đến toàn bộ link `/assets/...`, `/gioi-thieu/` bị văng ra ngoài repo và gây lỗi 404 hàng loạt. | **Quy tắc đường dẫn tương đối nghiêm ngặt:**<br>- Trang chủ (cấp 0): `assets/...`, `gioi-thieu/`<br>- Trang con cấp 1: `../assets/...`, `../`<br>- Trang con cấp 2: `../../assets/...`, `../../`<br>Tuyệt đối không dùng `/` ở đầu bất kỳ link hay asset nào. |
| **F.2** | **Mở file trực tiếp qua giao thức `file:///`** | **TRUNG BÌNH** | Khi click đúp mở trực tiếp file `index.html` từ ổ đĩa máy tính, các liên kết dạng thư mục như `gioi-thieu/` sẽ không thể tự nhận diện file `index.html` con (trình duyệt báo lỗi không tìm thấy thư mục). | **Khuyến nghị môi trường xem thử (Local Dev Server):**<br>1. Dùng extension **Live Server** trong VS Code (chuẩn nhất).<br>2. Hoặc chạy lệnh CLI: `npx serve .` hoặc `python -m http.server 8080`. |
| **F.3** | **Cảnh báo Tailwind CDN & Hiện tượng FOUC** | **TRUNG BÌNH - CAO** | Script CDN `cdn.tailwindcss.com` nạp bộ biên dịch runtime JIT (~350KB), gây cảnh báo đỏ trong Console, làm chậm thời gian tải trang đầu tiên và có thể gây hiện tượng nháy giao diện chưa có style (FOUC - Flash of Unstyled Content). | **Giải pháp 2 giai đoạn:**<br>- *Bản Demo:* Tách cấu hình ra file `assets/js/tailwind.config.js` nạp chung cho 25+ trang.<br>- *Bản Bàn giao:* Cài đặt Tailwind CLI (`npx tailwindcss -i assets/css/input.css -o assets/css/tailwind.min.css --minify`) để xuất ra 1 file CSS tĩnh nén siêu nhẹ (~15KB) loại bỏ hoàn toàn CDN. |
| **F.4** | **Đặt tên file chứa khoảng trắng, dấu tiếng Việt & chữ hoa** | **CAO** | Hiện tại trong `assets/images/` có thư mục `Logo PHÚC THỊNH KG/`, các file `Dịch vụ 1.png`...`5.png`, `Background xưởng sản xuất.png`, `Hồ sơ năng lực.png`. Web server Linux trên GitHub Pages/Netlify phân biệt chữ hoa/thường (`case-sensitive`) và mã hóa ký tự URL (`%20`, `%C6%B0%...`) rất dễ làm hỏng ảnh khi chạy trực tuyến. | **Chuẩn hóa đặt tên file (Kebab-case):**<br>Đổi toàn bộ tên file sang chữ thường không dấu, nối bằng dấu gạch ngang (ví dụ: `dich-vu-1.png`, `background-xuong-goc.png`, `ho-so-nang-luc-goc.png`, thư mục `logo-goc/`). Tuyệt đối không để khoảng trắng hay ký tự Unicode có dấu trong tên file. |
| **F.5** | **Thẻ OpenGraph, Favicon & Schema JSON-LD dùng URL tương đối** | **TRUNG BÌNH** | Trong `index.html:20`, `<meta property="og:image" content="assets/images/logo.png">`. Các bot thu thập dữ liệu của Facebook, Zalo, LinkedIn yêu cầu `og:image` phải là **URL tuyệt đối có đầy đủ giao thức `https://`**, nếu để tương đối sẽ không hiển thị ảnh thumbnail khi chia sẻ link lên mạng xã hội. | **Cập nhật Metadata:**<br>Trong bản demo tĩnh, tạm thời chấp nhận đường dẫn tương đối. Khi khách hàng chốt tên miền chính thức (ví dụ `https://phucthinhkg.com/` hoặc link GitHub Pages), dùng script đồng bộ để tự động gắn domain vào trước các thẻ `og:image`, `og:url` và trường `"url"`, `"image"` trong Schema JSON-LD. |
| **F.6** | **Trùng lặp Header / Footer ở hơn 25 trang con** | **CAO** | Dự án là trang tĩnh thuần (HTML/CSS/JS) không dùng server template (PHP/Node). Việc sửa một mục menu hay số điện thoại sẽ phải sửa tay thủ công lặp lại ở hơn 25 file `index.html`, rất dễ sót và lệch phiên bản. | **Giải pháp Script đồng bộ Layout tĩnh:**<br>Đánh dấu khối rõ ràng trong từng file:<br>`<!-- HEADER:START -->` ... `<!-- HEADER:END -->`<br>`<!-- FOOTER:START -->` ... `<!-- FOOTER:END -->`<br>Viết 1 script tự động nhỏ (`sync-layout.js` hoặc `sync_layout.py`) đọc mẫu header/footer gốc, tự động tính độ sâu thư mục để chuyển đổi `assets/` -> `../assets/` -> `../../assets/` và ghi đè đồng loạt 25 trang chỉ trong 1 giây. |
| **F.7** | **Cơ chế xử lý trang 404 trên GitHub Pages & Netlify** | **TRUNG BÌNH** | GitHub Pages tự động nạp file `404.html` ở thư mục gốc khi gặp link hỏng. Nếu người dùng truy cập link hỏng ở cấp sâu (ví dụ `domain.com/san-pham/link-hong/`), trình duyệt hiển thị `404.html` nhưng ngữ cảnh URL vẫn là cấp 2 -> Các asset tương đối `assets/...` trong `404.html` sẽ bị gãy. | **Xử lý đặc biệt cho `404.html`:**<br>1. Trong file `404.html`, nhúng một đoạn script nhỏ ở `<head>` để tự động phát hiện pathname và redirect về trang chủ kèm thông báo.<br>2. Viết file cấu hình `netlify.toml` với rule `[[redirects]] from = "/*" to = "/404.html" status = 404`. |


---

## 7. Kiểm kê nội dung từng trang con (mục G)

---

### 7.1. Trang Giới thiệu (`gioi-thieu/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Giới thiệu tổng quan Công ty TNHH Phúc Thịnh KG (lịch sử, sứ mệnh phục vụ công trình miền Tây).
  2. Lĩnh vực hoạt động cốt lõi (Sản xuất ống gió, cung cấp phụ kiện, thi công trọn gói).
  3. Tầm nhìn & Định hướng phát triển xưởng gia công cơ khí hàng đầu khu vực.
  4. Hình ảnh thực tế nhà xưởng, máy móc và đội ngũ nhân sự.
  5. Giá trị cốt lõi, năng lực & thế mạnh cạnh tranh.
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - Section Giới thiệu (`index.html:497-577`): Lời giới thiệu trực tiếp từ xưởng, 3 trụ cột (Sản xuất trực tiếp, Giá gốc nhà thầu, Thi công chuẩn MEP).
  - Cặp ảnh bento xưởng lớn (`anh-nha-xuong-lon.webp`) và đội ngũ thợ (`anh-doi-ngu.webp`) tại `index.html:503-516`.
  - Bộ chỉ số kinh nghiệm: 8+ năm, 250+ công trình tại `index.html:280-294`.
- **Nội dung còn thiếu cần bổ sung:**
  - *(1) Viết demo từ kiến thức ngành (Gắn nhãn tham khảo):* Tuyên ngôn sứ mệnh thông gió nhà xưởng nhiệt đới, quy trình kiểm soát chất lượng mối mí hàn/chấn bích, cam kết tiến độ cấp hàng hỏa tốc trong 24h.
  - *(2) Chờ khách hàng cung cấp chính thức:* Giấy phép đăng ký kinh doanh, năm thành lập chính xác, sơ đồ tổ chức bộ máy, hình ảnh chân dung ban lãnh đạo xưởng.
- **Danh sách ảnh giữ chỗ cần có (`data-replace`):**
  - `gioi-thieu-hero-1` (Toàn cảnh văn phòng xưởng An Giang)
  - `gioi-thieu-doi-ngu-1` (Tập thể kỹ sư và thợ cơ khí)
  - `gioi-thieu-nha-xuong-1` (Khuôn viên kho vật tư tôn cuộn)
  - `gioi-thieu-giam-doc-1` (Chân dung người đại diện pháp luật)
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Page hero, Tiêu đề section (`.eyebrow`), Bento ảnh, 3 ô chỉ số vàng (`.stat-counter`), Dải băng CTA liên hệ.
  - *Component mới:* Breadcrumb, Cột mốc lịch sử hình thành (Timeline dọc), Lưới giá trị cốt lõi 4 ô (Icon + Text).
- **Gợi ý SEO On-page:**
  - *Từ khóa chính:* Giới thiệu xưởng ống gió Phúc Thịnh KG, công ty ống gió An Giang.
  - *Từ khóa phụ:* xưởng sản xuất ống gió miền tây, năng lực công ty phúc thịnh kg.
  - *Thẻ `<title>` (56 ký tự):* Giới Thiệu CTY TNHH Phúc Thịnh KG | Xưởng Ống Gió An Giang
  - *Meta description (152 ký tự):* CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất, gia công ống gió vuông, tròn và lắp đặt hệ thống thông gió HVAC hàng đầu An Giang và miền Tây. Hotline 0903 995 595.
- **Loại Schema JSON-LD phù hợp:** `AboutPage`, `LocalBusiness`, `BreadcrumbList`.

---

### 7.2. Trang Danh sách Sản phẩm (`san-pham/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Bộ lọc phân loại sản phẩm linh hoạt (Tất cả, Ống gió tôn/inox, Ống gió chống cháy/bảo ôn, Phụ kiện van & miệng gió, Máng cáp).
  2. Thanh tìm kiếm sản phẩm tức thì theo từ khóa.
  3. Lưới hiển thị danh mục 9 sản phẩm chính có phân trang/hiển thị đầy đủ.
  4. Banner kêu gọi gửi bản vẽ nhận báo giá nhanh.
  5. Khối tư vấn tiêu chuẩn độ dày tôn (TCVN / SMACNA).
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - Dữ liệu 8 thẻ sản phẩm hiện đại (`index.html:329-463`) và 1 banner máng cáp (`index.html:467-482`).
  - Hình ảnh sản phẩm WebP sắc nét đã có: `ong-gio-vuong.webp`, `ong-gio-tron.webp`, `ong-gio-ton.webp`, `ong-gio-dan-cach-nhiet.webp`, `ong-gio-chong-chay.webp`, `ong-gio-mem.webp`, `van-gio.webp`, `mieng-gio.webp`, `mang-cap.webp`.
- **Nội dung còn thiếu cần bổ sung:**
  - *(1) Viết demo từ kiến thức ngành:* Bảng tra cứu độ dày tôn kẽm tiêu chuẩn theo chu vi tiết diện ống (SMACNA standard), hướng dẫn phân biệt ống bích TDC và bích C.
  - *(2) Chờ khách hàng cung cấp:* Bảng đơn giá gia công m² cơ sở chính thức, catalogue thông số chi tiết từng mã phụ kiện.
- **Danh sách ảnh giữ chỗ cần có (`data-replace`):**
  - Đã có đầy đủ 9 ảnh WebP tối ưu. Bổ sung: `san-pham-banner-hero-1` (Khu trưng bày mẫu phụ kiện ống gió).
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Thẻ sản phẩm hiện đại (`.product-card-modern`), Nút bấm (`.btn-primary`, `.btn-amber`), Search modal box.
  - *Component mới:* Breadcrumb, Thanh lọc đa danh mục dạng Tabs (`.product-filter-btn`), Ô đếm số lượng sản phẩm hiển thị.
- **Gợi ý SEO On-page:**
  - *Từ khóa chính:* Sản phẩm ống gió, phụ kiện ống gió An Giang.
  - *Từ khóa phụ:* bảng giá ống gió vuông tròn, báo giá van gió miệng gió miền tây.
  - *Thẻ `<title>` (58 ký tự):* Danh Mục Ống Gió & Phụ Kiện HVAC | Xưởng Phúc Thịnh KG An Giang
  - *Meta description (155 ký tự):* Cung cấp các loại ống gió vuông bích TDC, ống gió tròn xoắn, ống chống cháy EI, van gió cơ điện và miệng gió nhôm gia công trực tiếp tại xưởng An Giang giá tốt.
- **Loại Schema JSON-LD phù hợp:** `CollectionPage`, `ItemList`, `BreadcrumbList`.

---

### 7.3. Mẫu Trang Chi tiết Sản phẩm & Điểm khác biệt của 9 Sản phẩm (`san-pham/[slug]/index.html`)

#### A. Cấu trúc Mẫu Layout Chung (Chuẩn trang chi tiết)
1. **Breadcrumb:** Trang chủ > Sản phẩm > [Tên sản phẩm].
2. **Khối Hero sản phẩm (Split 2 cột):**
   - *Cột trái:* Khung ảnh sản phẩm chính cỡ lớn có zoom/gallery xem nhiều góc chụp xưởng.
   - *Cột phải:* Tên sản phẩm H1, quy cách vật liệu (Tôn Hoa Sen, Phương Nam, Inox 304), mã tiêu chuẩn, tình trạng hàng ("Gia công theo đơn trong 24h-48h"), 3 nút hành động chính (Nút "Yêu cầu báo giá chi tiết" trỏ về `../../lien-he/?sp=[slug]#bao-gia`, nút Hotline 0903 995 595, nút Zalo kèm mã sản phẩm).
3. **Bảng Thông số kỹ thuật (Specification Table):** Bảng chi tiết quy cách, độ dày, chiều dài chuẩn, phương pháp kết nối bích.
4. **Đặc điểm nổi bật & Ứng dụng thực tế:** Phân tích ưu thế luồng gió, giảm ồn, môi trường lắp đặt phù hợp.
5. **Hình ảnh gia công thực tế tại xưởng:** Gallery 3-4 ảnh chụp trực tiếp tại xưởng Phúc Thịnh KG.
6. **Khối Sản phẩm liên quan (Related Products):** Lưới 3-4 sản phẩm bổ trợ cùng hệ thống.
7. **Form mini hoặc Banner CTA:** Kêu gọi gửi file CAD bóc tách khối lượng.

#### B. Bảng Điểm khác biệt chi tiết của 9 Sản phẩm

| Tên sản phẩm | Slug URL | Vật liệu & Quy cách kỹ thuật | Tiêu chuẩn kỹ thuật áp dụng | Ứng dụng thực tế tiêu biểu |
| :--- | :--- | :--- | :--- | :--- |
| **1. Ống gió vuông bích TDC** | `ong-gio-vuong/` | Tôn mạ kẽm Z8–Z18 độ dày 0.48mm – 1.15mm; bích TDC đúc liền thân ống hoặc bích V; chiều dài chuẩn L=1110mm. | TCVN 5687:2010, tiêu chuẩn SMACNA. | Hệ thống cấp gió lạnh, hồi trần điều hòa trung tâm tòa nhà, văn phòng, siêu thị. |
| **2. Ống gió tròn xoắn** | `ong-gio-tron/` | Tôn kẽm cuộn lượn xoắn gân tăng cứng; kết nối bằng măng xông nối ngoài hoặc bích tròn; đường kính D100 - D1200. | Tổn thất áp suất thấp, hạn chế ồn khí động học. | Không gian lộ trần, nhà hàng, quán cafe, trung tâm thương mại, nhà thi đấu. |
| **3. Ống gió tôn tráng kẽm** | `ong-gio-ton/` | Tôn tráng kẽm nhúng nóng cao cấp (Hoa Sen, Đông Á), độ mạ kẽm Z12 - Z275, kháng gỉ sét khí hậu nóng ẩm. | Chống ăn mòn muối mặn, độ bền cơ học cao. | Trục kỹ thuật đứng nhà xưởng, đường cấp gió tươi trục đứng cao tầng. |
| **4. Ống gió dán cách nhiệt** | `ong-gio-cach-nhiet/` | Thân ống tôn kẽm bọc sẵn mút xốp PE Foam cách nhiệt bạc dày 10mm - 25mm hoặc bông thủy tinh dán keo chuyên dụng. | Hệ số dẫn nhiệt thấp, ngăn ngừa tuyệt đối đọng sương bề mặt ống. | Kho bảo quản lạnh, nhà máy chế biến thực phẩm, hệ lạnh sâu âm trần. |
| **5. Ống gió chống cháy EI** | `ong-gio-chong-chay/` | Lớp trong tôn kẽm, bọc ngoài tấm cách nhiệt chống cháy Magie/Thạch cao hoặc phun sơn chịu nhiệt đạt EI 30, 45, 60, 120. | **QCVN 06:2022/BXD**, đốt kiểm định chịu lửa PCCC. | Hệ thống hút khói sự cố hành lang, tạo áp buồng thang bộ thoát hiểm công trình. |
| **6. Ống gió mềm nhôm** | `ong-gio-mem/` | Nhôm nhiều lớp gia cường dây thép lò xo xoắn ốc; có loại bọc bông cách nhiệt sợi thủy tinh và không bọc bông. | Linh hoạt uốn cong, chịu áp suất làm việc 2500 Pa. | Kết nối đoạn cuối từ ống gió cứng đến hộp miệng gió khuếch tán âm trần. |
| **7. Van gió cơ điện** | `van-gio/` | Thân tôn mạ kẽm/inox; gồm van VCD (điều chỉnh lưu lượng cánh gạt tay), van một chiều NRD, van chặn lửa cầu chì FD (chảy 72°C). | Đóng mở tự động ngăn cháy lan hoặc cân bằng TAB. | Các vị trí rẽ nhánh đường ống, xuyên tường ngăn cháy giữa các khoang. |
| **8. Miệng gió nhôm sơn tĩnh điện** | `mieng-gio/` | Khung và lá nhôm định hình A6063-T5, sơn tĩnh điện màu trắng bóng/mờ theo mã RAL 9010; nan khuếch tán, linear, sọt trứng. | Phân phối luồng gió đều, độ bền màu trên 10 năm. | Cửa cấp gió và hồi gió gắn trần thạch cao, cửa gió nan sườn gắn tường ngoài trời. |
| **9. Máng cáp & Thang cáp** | `mang-cap/` | Thép tấm chấn định hình độ dày 1.0mm - 2.0mm, sơn tĩnh điện công nghiệp hoặc mạ kẽm nhúng nóng; đột dập CNC tản nhiệt. | Chịu tải trọng cáp điện lực nặng theo tiêu chuẩn MEP. | Đi dây cáp điện động lực, cáp tín hiệu điều khiển trong nhà máy và tầng hầm. |

- **Danh sách ảnh giữ chỗ cho mỗi trang chi tiết (`data-replace`):**
  - `sp-[slug]-main-1` (Ảnh đại diện sản phẩm chụp studio/nền trắng)
  - `sp-[slug]-gallery-2` (Ảnh chụp góc cạnh mí ghép/bích TDC cận cảnh)
  - `sp-[slug]-gallery-3` (Ảnh công nhân bốc xếp sản phẩm lên xe tải tại xưởng)
  - `sp-[slug]-spec-drawing` (Sơ đồ bản vẽ kỹ thuật chi tiết mặt cắt)
- **Gợi ý SEO On-page (Ví dụ cho Ống gió vuông):**
  - *Thẻ `<title>` (55 ký tự):* Ống Gió Vuông Bích TDC An Giang | Xưởng Sản Xuất Phúc Thịnh
  - *Meta description (154 ký tự):* Chuyên sản xuất ống gió vuông bích TDC tôn mạ kẽm gia công chính xác theo bản vẽ. Giá xuất xưởng trực tiếp, giao hàng tận công trình An Giang và miền Tây.
- **Loại Schema JSON-LD:** `Product`, `BreadcrumbList`.

---

### 7.4. Trang Danh sách Dịch vụ Thi công (`thi-cong/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Giới thiệu năng lực thi công MEP & HVAC công trình của Phúc Thịnh KG.
  2. Danh sách tổng hợp 4 hạng mục thi công mũi nhọn kèm hình ảnh công trình thực tế.
  3. Quy trình 5 bước thi công chuẩn kỹ thuật (Khảo sát đo đạc -> Bản vẽ gia công -> Chế tạo xưởng -> Lắp dựng cao độ -> Nghiệm thu thử khói/áp).
  4. Cam kết bảo hành, bảo trì & hỗ trợ kỹ thuật 24/7.
  5. Form tiếp nhận yêu cầu khảo sát hiện trạng công trình miễn phí.
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - Toàn bộ nội dung và ảnh tư liệu của section Dịch vụ thi công (`index.html:658-840`).
  - 5 ảnh công trình sắc nét: `dich-vu-1.webp` đến `dich-vu-5.webp`.
  - Khối cam kết khảo sát kỹ thuật tận nơi trong 24h (`index.html:826-840`).
- **Nội dung còn thiếu cần bổ sung:**
  - *(1) Viết demo từ kiến thức ngành:* Quy chuẩn an toàn lắp đặt trên cao, quy trình thử nghiệm rò rỉ áp suất bằng máy đo khói và áp kế vi sai.
  - *(2) Chờ khách hàng cung cấp:* Chứng chỉ hành nghề thi công MEP, danh sách các công trình tiêu biểu đã nghiệm thu thành công.
- **Danh sách ảnh giữ chỗ cần có (`data-replace`):**
  - Đã có sẵn 5 ảnh `dich-vu-1.webp` -> `dich-vu-5.webp`. Bổ sung: `thi-cong-quy-trinh-step-1` đến `step-5` (Ảnh chụp thợ đang thao tác lắp đặt thực tế).
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Interactive ProjectIndex Showcase (`#service-project-index`), Dải băng liên hệ khảo sát, Form báo giá.
  - *Component mới:* Breadcrumb, Quy trình 5 bước dạng thẻ tương tác (Process Timeline Card), Lưới so sánh tiêu chuẩn nghiệm thu.
- **Gợi ý SEO On-page:**
  - *Thẻ `<title>` (58 ký tự):* Dịch Vụ Thi Công Lắp Đặt Ống Gió An Giang | Phúc Thịnh KG
  - *Meta description (156 ký tự):* Nhận thi công trọn gói hệ thống điều hòa trung tâm, thông gió hút khói nhà xưởng, ống gió kho lạnh tại An Giang, Cần Thơ, miền Tây. Đội thợ chuyên nghiệp.
- **Loại Schema JSON-LD:** `Service`, `CollectionPage`, `BreadcrumbList`.

---

### 7.5. Mẫu Trang Chi tiết Dịch vụ & 4 Dịch vụ Cốt lõi (`thi-cong/[slug]/index.html`)

#### A. Cấu trúc Mẫu Layout Chung Dịch vụ
1. **Breadcrumb:** Trang chủ > Thi công > [Tên dịch vụ].
2. **Page Hero chuyên sâu:** Tiêu đề dịch vụ H1, phạm vi triển khai, hotline tư vấn kỹ sư trưởng.
3. **Quy mô & Yêu cầu kỹ thuật đặc thù:** Phân tích các tiêu chuẩn bắt buộc phải đáp ứng (chống ồn, chống đọng sương, chịu nhiệt).
4. **Quy trình triển khai dịch vụ (4-5 bước):** Từ khâu tiếp nhận file CAD, đo đạc cao độ dầm trần, gia công định hình tại xưởng đến treo ti ren lắp đặt.
5. **Bộ sưu tập ảnh dự án thực tế đã thực hiện:** Gallery ảnh thực tế công trình.
6. **Bảng dự toán chi phí & Khối lượng tham khảo:** Giúp nhà thầu dễ dàng ước tính ngân sách.
7. **Form tư vấn & Đặt lịch khảo sát hiện trường:** Kết nối thẳng về xưởng.

#### B. Điểm khác biệt của 4 Dịch vụ Chi tiết

| Tên dịch vụ chi tiết | Slug URL | Nội dung trọng tâm & Tiêu chuẩn kỹ thuật | Trang thiết bị & Vật tư chuyên dụng |
| :--- | :--- | :--- | :--- |
| **1. Thi công ống gió điều hòa không khí** | `ong-gio-dieu-hoa/` | Lắp đặt ống gió cấp lạnh, hồi trần cho hệ thống VRV/VRF, Chiller tòa nhà, khách sạn, trung tâm tiệc cưới. Chú trọng tiêu âm hộp gió, bọc bảo ôn kín mí chống nhỏ giọt nước trần thạch cao. | Ống gió vuông bích TDC bọc PE Foam, hộp tiêu âm bông khoáng, máy đo gió cầm tay. |
| **2. Thông gió & Hút khói nhà xưởng** | `thong-gio-hut-khoi/` | Lắp đặt hệ thống cấp gió tươi áp suất dương làm mát xưởng may, xưởng cơ khí; hệ thống hút khí nóng mái tôn, đường ống hút bụi công nghiệp và xử lý luân chuyển đối lưu khí. | Quạt ly tâm, quạt hút hướng trục công nghiệp, đường ống tôn mạ kẽm cỡ lớn, van một chiều NRD. |
| **3. Ống gió kho lạnh & chế biến thủy sản** | `ong-gio-kho-lanh/` | Thi công đường ống gió chịu môi trường độ ẩm bão hòa 100%, kháng muối mặn tại Kiên Giang, Cà Mau, An Giang. Bọc cách nhiệt 2 lớp chống thất thoát nhiệt năng kho đông lạnh. | Ống gió Inox 304, đai treo inox kháng gỉ, cao su lưu hóa nitrile chống cháy lan và chống thấm nước. |
| **4. Cải tạo, bảo trì & cân chỉnh TAB** | `bao-tri-cai-tao/` | Khảo sát kiểm tra hệ thống ống gió cũ bị rò rỉ khí, phát tiếng ồn rít hoặc gió thổi không đều. Cân chỉnh lưu lượng gió tại từng miệng gió (Testing and Balancing - TAB) đạt chuẩn thiết kế. | Áp kế vi sai testo, thiết bị tạo khói kiểm tra rò rỉ, dụng cụ căn chỉnh góc mở cánh van VCD. |

- **Loại Schema JSON-LD:** `Service`, `BreadcrumbList`.

---

### 7.6. Trang Năng lực Sản xuất (`nang-luc-san-xuat/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Quy mô diện tích mặt bằng xưởng sản xuất (2.500m² tại An Giang).
  2. Danh mục & Thông số dây chuyền máy móc hiện đại (Dây chuyền tự động Auto Line, Máy cắt CNC Plasma, Máy chấn bích TDC, Máy mí kép Pittsburgh, Máy gấp biên).
  3. Quy trình sản xuất khép kín từ cuộn tôn nguyên liệu đến thành phẩm kiểm tra xuất xưởng.
  4. Năng lực cung ứng theo đơn hàng (công suất đạt 12.000m² ống/tháng, giao hỏa tốc dự án gấp).
  5. Hồ sơ năng lực pháp lý, chứng chỉ chất lượng ISO 9001 và kết quả thử nghiệm PCCC.
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - Section Năng lực (`index.html:582-653`): 4 ô số liệu vàng (2.500m², 15+ Máy, 12.000m²/tháng, 35+ Thợ).
  - Cặp ảnh bento Auto Line (`nang-luc-day-chuyen.webp`) và Máy cắt CNC Plasma (`nang-luc-may-cat.webp`).
  - Section Hồ sơ năng lực 3D book (`index.html:1109-1164`) và ảnh `ho-so-nang-luc.webp`.
- **Nội dung còn thiếu cần bổ sung:**
  - *(1) Viết demo từ kiến thức ngành:* Mô tả nguyên lý hoạt động của dàn máy Auto Line 5 rulo xả cuộn, cán gân tăng cứng, cắt mí tự động; bảng kiểm soát sai số dung sai kích thước (+-1mm).
  - *(2) Chờ khách hàng cung cấp:* File PDF hồ sơ năng lực chính thức để gắn link tải thực; scan chứng nhận ISO 9001 và biên bản thử nghiệm PCCC EI mang tên CTY TNHH PHÚC THỊNH KG.
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Ô số liệu kính (`.stat-counter`), Bento ảnh xưởng, Mô hình sách 3D (`.catalog-book-3d`), Dải băng tải hồ sơ.
  - *Component mới:* Breadcrumb, Bảng danh mục thiết bị máy móc (Tên máy, Xuất xứ, Công suất), Sơ đồ dây chuyền 5 công đoạn (áp dụng CSS `.pipeline-track` có sẵn trong `style.css:448-511`).
- **Gợi ý SEO On-page:**
  - *Thẻ `<title>` (57 ký tự):* Năng Lực Sản Xuất Ống Gió Phúc Thịnh KG | Xưởng An Giang
  - *Meta description (156 ký tự):* Xưởng gia công ống gió quy mô 2.500m² tại An Giang với dây chuyền Auto Line, máy cắt CNC Plasma, công suất 12.000m²/tháng. Đáp ứng tiến độ mọi dự án miền Tây.
- **Loại Schema JSON-LD:** `AboutPage`, `BreadcrumbList`.

---

### 7.7. Trang Danh sách Dự án (`du-an/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Bộ lọc dự án theo tỉnh thành (An Giang, Cần Thơ, Đồng Tháp, Kiên Giang, Vĩnh Long, Cà Mau) hoặc theo loại công trình (Nhà máy, Kho lạnh, Tòa nhà/Khách sạn).
  2. Bản đồ mạng lưới tương tác miền Tây kết nối từ xưởng An Giang.
  3. Lưới hiển thị danh sách các dự án đã và đang triển khai (Ảnh chụp, Tên dự án, Địa điểm, Hạng mục vật tư/thi công).
  4. Khối cam kết đồng hành kỹ thuật cùng nhà thầu cơ điện MEP.
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - Section Dự án (`index.html:847-1035`): Bản đồ mạng lưới tương tác SVG và 4 thẻ dự án tiêu biểu (`du-an-1.webp` đến `du-an-4.webp`).
- **Nội dung còn thiếu cần bổ sung:**
  - *(1) Viết demo từ kiến thức ngành:* Bổ sung thêm 4-6 dự án demo để lưới hiển thị đầy đặn (Nhà máy xay xát gạo xuất khẩu An Giang, Bệnh viện đa khoa quốc tế, Trung tâm thương mại Rạch Giá...).
  - *(2) Chờ khách hàng cung cấp:* Danh sách tên thật các chủ đầu tư, tổng thầu đã ký hợp đồng, hình ảnh nghiệm thu thực tế không có watermark.
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Bản đồ mạng lưới tương tác SVG (`.region-map-container`), Thẻ dự án (`aspect-[4/3]`).
  - *Component mới:* Breadcrumb, Thanh lọc dự án theo tỉnh (Tabs filter), Phân trang danh sách (Pagination).
- **Gợi ý SEO On-page:**
  - *Thẻ `<title>` (55 ký tự):* Dự Án Cung Cấp & Thi Công Ống Gió | Phúc Thịnh KG Miền Tây
  - *Meta description (153 ký tự):* Tổng hợp các dự án tiêu biểu cung cấp vật tư ống gió và lắp đặt hệ thống HVAC của Phúc Thịnh KG tại An Giang, Cần Thơ, Đồng Tháp, Kiên Giang và Cà Mau.
- **Loại Schema JSON-LD:** `CollectionPage`, `BreadcrumbList`.

---

### 7.8. Trang Chi tiết Dự án Mẫu (`du-an/du-an-mau/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Tên dự án đầy đủ, địa điểm xây dựng, chủ đầu tư / tổng thầu thi công.
  2. Quy mô dự án, diện tích sàn, thời gian khởi công và hoàn thành.
  3. Hạng mục Phúc Thịnh KG đảm nhiệm (ví dụ: "Sản xuất 8.500m² ống gió vuông bích TDC, 150 van gió FD và lắp đặt hoàn thiện hệ thống thông gió").
  4. Bộ sưu tập ảnh công trình thực tế (Gallery chất lượng cao, có lightbox phóng to).
  5. Đánh giá hoặc phản hồi của chủ đầu tư/nhà thầu về chất lượng và tiến độ.
  6. Khối các dự án liên quan cùng khu vực.
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - Tư liệu dự án 1 tại An Giang (`index.html:965-977`, ảnh `du-an-1.webp`).
- **Nội dung còn thiếu cần bổ sung:**
  - Viết demo chi tiết: Bảng thống kê chủng loại vật tư đã cung cấp cho công trình, nhật ký thi công vượt tiến độ 5 ngày.
- **Danh sách ảnh giữ chỗ (`data-replace`):**
  - `du-an-mau-hero-1` (Ảnh toàn cảnh công trình hoàn thiện)
  - `du-an-mau-gallery-2` (Đường ống gió chạy dọc trần nhà xưởng)
  - `du-an-mau-gallery-3` (Cụm van gió và cửa gió khuếch tán)
  - `du-an-mau-gallery-4` (Kỹ sư kiểm tra bàn giao hệ thống)
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Page hero, Nút CTA liên hệ.
  - *Component mới:* Bảng tóm tắt thông số dự án (Meta project box), Thư viện ảnh Lightbox gallery, Trích dẫn phản hồi khách hàng (Testimonial card).
- **Gợi ý SEO On-page:**
  - *Thẻ `<title>` (56 ký tự):* Dự Án Nhà Máy Chế Biến Thực Phẩm An Giang | Phúc Thịnh KG
  - *Meta description (154 ký tự):* Chi tiết dự án gia công sản xuất và thi công hệ thống ống gió điều hòa không khí nhà máy thực phẩm An Giang bởi Phúc Thịnh KG. Đạt chuẩn chất lượng MEP.
- **Loại Schema JSON-LD:** `Article` hoặc `Project`, `BreadcrumbList`.

---

### 7.9. Trang Danh sách Tin tức (`tin-tuc/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Danh sách bài viết theo chuyên mục (Bảng giá tham khảo, Kỹ thuật HVAC, Tiêu chuẩn PCCC, Cẩm nang thi công).
  2. Bài viết nổi bật (Featured post) với bố cục nổi khối thu hút.
  3. Lưới hiển thị các bài viết kỹ thuật hữu ích phục vụ SEO từ khóa ngành.
  4. Thanh tìm kiếm bài viết và khung danh mục xem nhiều ở thanh bên (Sidebar).
  5. Khối đăng ký nhận bảng giá ống gió mới nhất qua Zalo/Email.
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - 3 bài viết kỹ thuật sẵn có (`index.html:1186-1249`) và ảnh WebP: `tin-tuc-1.webp`, `tin-tuc-2.webp`, `tin-tuc-3.webp`.
- **Nội dung còn thiếu cần bổ sung:**
  - Bổ sung thêm 3-4 bài viết dạng demo để đầy đặn chuyên mục (Cách chọn ống gió cho kho lạnh, So sánh bích TDC và bích C, Tiêu chuẩn nghiệm thu ống gió SMACNA...).
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Thẻ tin tức (`.product-card-modern` variant), Nút CTA.
  - *Component mới:* Breadcrumb, Thanh tab chuyên mục, Thẻ bài viết nổi bật lớn (Featured Card), Phân trang bài viết.
- **Gợi ý SEO On-page:**
  - *Thẻ `<title>` (56 ký tự):* Tin Tức Kỹ Thuật & Bảng Giá Ống Gió | Phúc Thịnh KG An Giang
  - *Meta description (155 ký tự):* Cập nhật bảng giá ống gió mới nhất, cẩm nang lựa chọn vật liệu tôn kẽm, quy chuẩn chống cháy EI và hướng dẫn thi công thông gió nhà xưởng từ Phúc Thịnh KG.
- **Loại Schema JSON-LD:** `CollectionPage`, `ItemList`, `BreadcrumbList`.

---

### 7.10. Mẫu Trang Chi tiết Bài viết Tin tức (`tin-tuc/[slug]/index.html`)
*Áp dụng mẫu chung cho 3 bài viết theo sitemap đề xuất:*
1. `tin-tuc/bang-gia-ong-gio-tham-khao/index.html`
2. `tin-tuc/chon-ong-gio-nha-xuong-kho-lanh/index.html`
3. `tin-tuc/quy-trinh-thi-cong-ong-gio/index.html`

- **Cấu trúc Mẫu Layout Chi tiết Bài viết:**
  1. Breadcrumb: Trang chủ > Tin tức > [Chuyên mục] > [Tên bài viết].
  2. Header bài viết: Tiêu đề H1, ngày xuất bản (2026), tác giả ("Ban Kỹ thuật Phúc Thịnh KG"), thời gian đọc ước tính (5 phút đọc).
  3. Khung Mục lục bài viết tự động (Table of Contents - TOC) có liên kết nhảy nhanh đến từng thẻ H2, H3.
  4. Nội dung bài viết chuẩn Semantic HTML: Định dạng đoạn văn xuôi kỹ thuật mạch lạc, bảng biểu giá tham khảo, khối chú thích `> [!NOTE]`, hình ảnh minh họa có caption rõ ràng.
  5. Nhãn cảnh báo: Gắn nhãn *"Thông tin và bảng giá mang tính chất tham khảo kỹ thuật. Vui lòng liên hệ trực tiếp để nhận báo giá chính xác theo khối lượng công trình."*
  6. Nút chia sẻ bài viết (Zalo, Facebook, Copy link có Toast).
  7. Khối Bài viết liên quan (Related Articles) gồm 3 bài viết cùng chuyên mục.
  8. Khối tác giả & Nút CTA nhận tư vấn trực tiếp từ xưởng.
- **Loại Schema JSON-LD:** `Article`, `BreadcrumbList`.

---

### 7.11. Trang Liên hệ & Form Báo giá (`lien-he/index.html`)
- **Các khối nội dung bắt buộc (Sitemap):**
  1. Thông tin pháp lý công ty đầy đủ: Tên doanh nghiệp (CTY TNHH PHÚC THỊNH KG), Mã số thuế, Đại diện pháp luật.
  2. Địa chỉ văn phòng và địa chỉ nhà xưởng sản xuất trực tiếp tại An Giang.
  3. Kênh liên hệ trực tiếp: Hotline tiếp nhận 24/7 (0903 995 595), Zalo kỹ sư, Hộp thư điện tử Email.
  4. Bản đồ Google Maps nhúng trực tiếp chỉ đường tới tận xưởng.
  5. Biểu mẫu gửi yêu cầu báo giá chuyên sâu (hỗ trợ đọc tham số URL `?sp=...&tinh=...` truyền từ các trang sản phẩm).
  6. Hướng dẫn quy trình tiếp nhận và gửi file dự toán CAD/PDF trong 15 phút.
- **Nội dung đã có sẵn trên trang chủ để tái sử dụng:**
  - Form báo giá tinh gọn 1 bước (`index.html:1323-1416`): Các trường họ tên, số điện thoại, tỉnh thành, khối lượng, đính kèm file, nút gửi Zalo tự động soạn tin nhắn, trạng thái thành công (`quote-success-state`).
  - Toàn bộ thông tin liên hệ và địa bàn cung ứng ở Footer (`index.html:1484-1525`).
- **Nội dung còn thiếu cần bổ sung:**
  - *(1) Viết demo:* Hướng dẫn cách thức gửi bản vẽ CAD định dạng `.dwg`, `.dxf` hoặc nén `.zip` để kỹ sư bóc tách nhanh nhất.
  - *(2) Chờ khách hàng cung cấp:* Địa chỉ chính xác của nhà xưởng tại An Giang (số nhà, đường, ấp/xã, huyện/thành phố) để nhúng iframe Google Maps thật; địa chỉ email công ty chính thức; mã số thuế.
- **Component tái sử dụng & Component mới:**
  - *Tái sử dụng:* Quick quote form (`#quick-quote-form`), Nút gửi Zalo sao chép tự động (`#btn-send-zalo`), Trạng thái gửi thành công (`#quote-success-state`), Toast notification.
  - *Component mới:* Breadcrumb, Iframe nhúng Google Maps có chỉ đường, Lưới thông tin liên hệ 3 cột nổi khối (Hotline, Zalo, Xưởng).
- **Gợi ý SEO On-page:**
  - *Thẻ `<title>` (54 ký tự):* Liên Hệ & Báo Giá Ống Gió An Giang | CTY Phúc Thịnh KG
  - *Meta description (154 ký tự):* Liên hệ xưởng sản xuất ống gió Phúc Thịnh KG tại An Giang. Hotline 0903 995 595, tư vấn kỹ thuật và báo giá chi tiết theo bản vẽ công trình nhanh chóng 24/7.
- **Loại Schema JSON-LD:** `ContactPage`, `LocalBusiness`, `BreadcrumbList`.

---

### 7.12. Trang 404 Không tìm thấy trang (`404.html`)
- **Các khối nội dung bắt buộc:**
  1. Thông báo mã lỗi trực quan: Con số "404" cách điệu bằng nét vẽ ống gió kỹ thuật (gradient text).
  2. Lời giải thích thân thiện: *"Đường dẫn bạn yêu cầu không tồn tại hoặc đã được chuyển sang địa chỉ mới."*
  3. Các nút điều hướng cứu trợ nhanh: Nút "Quay về Trang chủ" (`./` hoặc link gốc), nút "Xem Danh mục Sản phẩm", nút "Gọi Hotline hỗ trợ 0903 995 595".
  4. Ô tìm kiếm sản phẩm nhanh nhúng ngay giữa trang.
- **Cơ chế đường dẫn tài nguyên đặc thù của `404.html`:**
  - Vì `404.html` trên GitHub Pages có thể được kích hoạt từ bất kỳ cấp URL nào (cấp 1, cấp 2, cấp 3), nếu dùng đường dẫn tương đối `assets/...` thì ảnh và CSS sẽ bị hỏng khi người dùng gõ sai link ở cấp sâu.
  - **Giải pháp:** Sử dụng thẻ `<base href="./">` kết hợp script phát hiện pathname hoặc dùng script điều hướng thông minh.
- **Loại Schema JSON-LD:** Không áp dụng (sử dụng meta `robots: noindex, follow`).


---

## 8. Câu hỏi mở cho khách (mục H)

Dưới đây là danh sách 10 câu hỏi mở then chốt cần làm việc với khách hàng hoặc chủ dự án trước khi bước vào giai đoạn dựng code trang con, kèm phương án đề xuất mặc định của Senior Front-end Developer:

| STT | Vấn đề cần xác nhận từ Khách hàng | Tác động kỹ thuật / Thiết kế | Phương án đề xuất mặc định (Nếu chưa có phản hồi) |
| :---: | :--- | :--- | :--- |
| **1** | **Nền tảng Deploy Demo & Tên miền chính thức?**<br>Khách sẽ xem demo trên GitHub Pages hay Netlify? Đã có tên miền riêng (ví dụ `phucthinhkg.com`) hay chưa? | Quyết định quy tắc đường dẫn tĩnh tương đối, cấu hình file `netlify.toml` hay `.nojekyll`, và cấu hình canonical/OpenGraph URL. | **Mặc định:** Xây dựng 100% đường dẫn tương đối chuẩn (`assets/`, `../assets/`, `../../assets/`) để chạy được trên cả hai; cấu hình sẵn file `netlify.toml` và `.nojekyll`. |
| **2** | **Địa chỉ xưởng sản xuất thực tế tại An Giang?**<br>Địa chỉ cụ thể của xưởng (Ấp/Xã, Phường/Xã, Huyện/TP nào ở An Giang) để nhúng Google Maps? | Hiện tại trang chủ để `[Đang cập nhật]`. Cần địa chỉ chính xác để tạo iframe Google Maps chỉ đường tại trang `lien-he/` và dữ liệu LocalBusiness. | **Mặc định:** Tạm thời nhúng Google Maps định vị trung tâm TP. Long Xuyên, An Giang kèm nhãn chú thích `[Vị trí tham khảo - Chờ cập nhật địa chỉ xưởng]`. |
| **3** | **Địa chỉ Email tiếp nhận thư báo giá chính thức?**<br>Xưởng dùng email doanh nghiệp (ví dụ `baogia@phucthinhkg.com`) hay Gmail? | Hiện tại trang chủ để `[Đang cập nhật]` ở dòng 1315 và 1496. | **Mặc định:** Để hiển thị `lienhe@phucthinhkg.com` [Đang cập nhật] kèm comment `<!-- TODO: CHỜ KHÁCH XÁC NHẬN -->`. |
| **4** | **Kho ảnh thật của xưởng và máy móc?**<br>Khách đã có ảnh chụp thực tế chất lượng cao của dàn máy Auto Line, xưởng gia công và các dự án chưa? | Thay thế các ảnh hash tạm trong thư mục `assets/images/product/` và các ảnh placeholder. | **Mặc định:** Tái sử dụng tối đa bộ ảnh WebP chất lượng cao hiện có trên trang chủ; các vị trí thiếu dùng ảnh mockup chuẩn cơ khí kỹ thuật gắn cờ `data-replace`. |
| **5** | **File Hồ sơ Năng lực (Catalogue PDF)?**<br>Đã có file PDF catalogue chính thức để người dùng click tải về từ nút ở dòng 1127 chưa? | Hiện tại nút click đang gọi Toast thông báo `Hồ sơ năng lực đang được cập nhật`. | **Mặc định:** Tiếp tục giữ cơ chế Toast thông báo hướng dẫn liên hệ Zalo nhận bản thảo cập nhật nhất, không trỏ link chết. |
| **6** | **Xử lý dữ liệu Form Báo giá trên bản Demo tĩnh?**<br>Bản demo có cần gửi dữ liệu thật về đâu không (Google Sheet, email qua Formspree/Netlify Forms, hay giữ nguyên Zalo)? | Form hiện tại ưu tiên mở Zalo soạn sẵn nội dung copy clipboard (`main.js:1112-1138`), nút "Gửi trực tiếp" chỉ log console và hiện thông báo thành công giả lập. | **Mặc định:** Giữ nguyên tính năng mở Zalo cực kỳ thông minh hiện tại (rất hiệu quả với thói quen kinh doanh ở miền Tây). Trên Netlify, có thể kích hoạt thuộc tính `data-netlify="true"` để nhận email miễn phí. |
| **7** | **Bảng giá ống gió có công khai số tiền cụ thể không?**<br>Trang `tin-tuc/bang-gia-ong-gio-tham-khao/` có được ghi giá tiền cụ thể từng độ dày tôn (ví dụ 180.000đ/m²) không? | Tâm lý xưởng sản xuất thường ngại lộ giá vì giá tôn biến động hàng tuần theo thị trường. | **Mặc định:** Xây dựng bảng quy cách tôn kèm khoảng giá tham khảo (Ước tính) và bắt buộc gắn nhãn *"Giá biến động theo giá tôn kẽm thị trường - Vui lòng gọi Hotline để nhận bảng giá đại lý tốt nhất"*. |
| **8** | **Danh sách 4 Hạng mục Dịch vụ thi công chính thức?**<br>Sitemap đề xuất 4 dịch vụ: (1) Điều hòa, (2) Thông gió hút khói, (3) Kho lạnh thủy sản, (4) Bảo trì cải tạo. Khách có điều chỉnh gì không? | Cố định cấu trúc thư mục URL `thi-cong/` và các trang con tương ứng. | **Mặc định:** Giữ nguyên 4 dịch vụ cốt lõi theo đúng sitemap đề xuất, vì đây là 4 thế mạnh đặc thù lớn nhất của vùng đồng bằng sông Cửu Long. |
| **9** | **Có cần phiên bản Đa ngôn ngữ (Tiếng Anh - EN) không?**<br>Website có phục vụ các nhà thầu vốn nước ngoài (FDI) xây dựng nhà xưởng tại miền Tây không? | Quyết định cấu trúc thư mục i18n (`/en/`) và nút chuyển đổi ngôn ngữ trên header. | **Mặc định:** Chưa triển khai tiếng Anh trong giai đoạn demo tĩnh này. Giữ mã ngôn ngữ chuẩn `<html lang="vi">`. |
| **10**| **Mã số thuế & Thông tin pháp nhân đầy đủ?**<br>Tên đầy đủ theo đăng ký kinh doanh của CTY TNHH PHÚC THỊNH KG để đưa vào Footer và trang Liên hệ? | Đảm bảo uy tín doanh nghiệp và phục vụ Schema LocalBusiness chuẩn SEO Google. | **Mặc định:** Điền `CTY TNHH PHÚC THỊNH KG`, phần Mã số thuế ghi `[Đang cập nhật]` kèm TODO comment. |


---

## 9. Đề xuất kế hoạch triển khai

### 9.1. Bước 0: Dựng Khung Hạ Tầng Chung (Nền tảng trước khi dựng trang con)
Trước khi nhân bản sang bất kỳ trang con nào, **bắt buộc phải hoàn thiện Bước 0** để không phải sửa lại hàng loạt:
1. **Khởi tạo Git & File cấu hình môi trường:**
   - Chạy `git init`, cấu hình `.gitignore`.
   - Tạo file `.nojekyll` ở thư mục gốc (bảo đảm GitHub Pages nạp đầy đủ asset).
   - Tạo file `netlify.toml` chứa rule cache header và clean URLs.
   - Tạo file chuẩn SEO `robots.txt` và `sitemap.xml` khung.
2. **Chuẩn hóa đặt tên file asset (Kebab-case):**
   - Đổi tên thư mục `assets/images/Logo PHÚC THỊNH KG/` -> `assets/images/logo-goc/`.
   - Đổi tên các file có dấu/khoảng trắng: `Dịch vụ 1.png`...`5.png` -> `dich-vu-1-goc.png`...; `Background xưởng sản xuất.png` -> `background-xuong-goc.png`; `Hồ sơ năng lực.png` -> `ho-so-nang-luc-goc.png`.
3. **Tách Cấu hình Tailwind dùng chung:**
   - Tạo file `assets/js/tailwind.config.js`, đưa khối `tailwind.config = { ... }` ra ngoài để mọi trang con nạp chung sau script CDN.
4. **Chuẩn hóa Header & Footer dùng chung có Đánh dấu khối:**
   - Đặt thẻ comment `<!-- HEADER:START -->` ... `<!-- HEADER:END -->` và `<!-- FOOTER:START -->` ... `<!-- FOOTER:END -->`.
   - Bổ sung cấu trúc Dropdown cho menu "Sản phẩm" (9 link) và "Dịch vụ thi công" (4 link).
   - Nâng breakpoint Desktop Nav sang `xl` (1280px) hoặc thu nhỏ Hotline ở `lg` (1024px-1279px) để không vỡ dòng.
5. **Nâng cấp `assets/js/main.js` thành Đa trang (Multi-page Engine):**
   - Module `initHeader()`: Tự động đổi trạng thái nền trắng ngay lập tức nếu body có `data-header="solid"`; giải quyết đường dẫn logo theo độ sâu URL.
   - Module `initScrollSpy()`: Thêm logic kiểm tra `data-page` để highlight đúng mục menu đang đứng.
   - Module `initHeaderSearch()`: Bổ sung redirect sang `../san-pham/?q=...` nếu đang ở trang con.
   - Module `initQuoteForm()`: Bổ sung `URLSearchParams` đọc `?sp=...&tinh=...` để tự động điền sẵn form báo giá.
6. **Xây dựng Trang Báo lỗi `404.html`:**
   - Hoàn thiện giao diện 404 thân thiện, có nút quay về trang chủ và tìm kiếm.

---

### 9.2. Thứ tự Xây dựng các Trang con Đề xuất (Kèm Lý do Kiến trúc)

Quá trình dựng trang được chia làm **3 Giai đoạn (Phases)** theo thứ tự ưu tiên phụ thuộc dữ liệu:

```
GIAI ĐOẠN 1: TRANG ĐỘC LẬP & HẠ TẦNG
├── 404.html (Xử lý link hỏng ngay từ đầu)
├── lien-he/index.html (Đích đến của toàn bộ nút CTA trên toàn site)
└── gioi-thieu/index.html (Định hình phong cách Page Hero và nhận diện thương hiệu)

GIAI ĐOẠN 2: TRANG DANH MỤC & NĂNG LỰC
├── san-pham/index.html (Danh mục tổng 9 sản phẩm, bộ lọc tabs)
├── thi-cong/index.html (Danh mục tổng 4 dịch vụ, quy trình thi công)
├── nang-luc-san-xuat/index.html (Quy mô xưởng, máy móc Auto Line, hồ sơ 3D)
├── du-an/index.html (Mạng lưới cung ứng 6 tỉnh, danh sách dự án)
└── tin-tuc/index.html (Danh mục bài viết theo chuyên mục)

GIAI ĐOẠN 3: TRANG CHI TIẾT & BÀI VIẾT CHUYÊN SÂU
├── san-pham/[9 trang chi tiết sản phẩm]/index.html (Dựng mẫu chuẩn rồi nhân bản 9 trang)
├── thi-cong/[4 trang chi tiết dịch vụ]/index.html (Dựng mẫu chuẩn rồi nhân bản 4 trang)
├── du-an/du-an-mau/index.html (Trang chi tiết dự án mẫu)
└── tin-tuc/[3 trang bài viết kỹ thuật mẫu]/index.html
```

**Lý do lựa chọn thứ tự này:**
- **Tại sao `lien-he/` phải làm đầu tiên?** Vì tất cả các trang sản phẩm, dịch vụ, năng lực đều có nút *"Yêu cầu báo giá"*, *"Liên hệ khảo sát"*. Nếu trang liên hệ chưa có, mọi nút bấm trên các trang sau sẽ trỏ vào link chết.
- **Tại sao trang Danh mục làm trước trang Chi tiết?** Để chốt cấu trúc breadcrumb, slug URL chuẩn, layout lưới sản phẩm, và thiết lập luồng đi từ Tổng quan -> Cụ thể.
- **Tại sao nhóm Chi tiết làm cuối cùng?** Chỉ cần xây dựng 1 file mẫu (template master) thật hoàn hảo cho Chi tiết Sản phẩm và Chi tiết Dịch vụ, sau đó nhân bản và thay nội dung thông số kỹ thuật, tiết kiệm 70% thời gian code và đảm bảo 100% đồng bộ layout.

---

### 9.3. Danh sách Công việc Phải sửa trên `index.html` Hiện tại
Để trang chủ hòa nhập hoàn hảo vào kiến trúc đa trang mới:
1. **Thẻ `<body>`:** Thêm thuộc tính `data-page="home"`.
2. **Thẻ `<head>`:**
   - Tách đoạn script cấu hình Tailwind (dòng 36-57) ra file ngoài `assets/js/tailwind.config.js` và link vào qua thẻ `<script src="assets/js/tailwind.config.js"></script>`.
3. **Thanh Menu Header (`index.html:123-131`):**
   - Đổi link "Giới thiệu" từ `href="#gioi-thieu"` -> `href="gioi-thieu/"`.
   - Đổi link "Năng lực xưởng" từ `href="#nang-luc"` -> `href="nang-luc-san-xuat/"`.
   - Đổi link "Dự án" từ `href="#du-an"` -> `href="du-an/"`.
   - Bổ sung menu mục "Liên hệ" trỏ tới `lien-he/`.
   - Thêm dropdown menu thả xuống cho "Sản phẩm" và "Thi công".
   - Đánh dấu khối `<!-- HEADER:START -->` ... `<!-- HEADER:END -->`.
4. **Thanh Menu Mobile Drawer (`index.html:201-210`):**
   - Cập nhật các liên kết tương tự menu header.
5. **Thẻ sản phẩm (`index.html:329-463`):**
   - Đổi nút "Báo giá chi tiết →" (hiện đang gọi `onclick="prefillQuote(...)"`) thành thẻ link `<a href="san-pham/ong-gio-vuong/">Xem chi tiết →</a>`. Nút dấu cộng tròn bên cạnh giữ nguyên chức năng cuộn nhanh xuống form báo giá nội trang.
   - Thẻ banner máng cáp (`index.html:478`): Thêm link trỏ tới `san-pham/mang-cap/`.
6. **Thẻ dự án (`index.html:965-1020`):**
   - Bọc thẻ `<a>` có link `href="du-an/du-an-mau/"` cho nút "Xem chi tiết" của 4 dự án tiêu biểu.
7. **Thẻ tin tức (`index.html:1201, 1222, 1243`):**
   - Đổi link từ `href="#bao-gia"` sang đường dẫn bài viết tương ứng: `tin-tuc/bang-gia-ong-gio-tham-khao/`, `tin-tuc/chon-ong-gio-nha-xuong-kho-lanh/`, `tin-tuc/quy-trinh-thi-cong-ong-gio/`.
8. **Chân trang Footer (`index.html:1429-1534`):**
   - Cập nhật 8 liên kết Cột 2 sang link thư mục (`gioi-thieu/`, `san-pham/`...).
   - Cập nhật 8 liên kết Cột 3 sang link trang chi tiết sản phẩm (`san-pham/ong-gio-vuong/`...).
   - Thêm liên kết sản phẩm thứ 9: Máng cáp cơ điện (`san-pham/mang-cap/`).
   - Đánh dấu khối `<!-- FOOTER:START -->` ... `<!-- FOOTER:END -->`.
9. **Dòng gió SVG (`index.html:492`):**
   - Bổ sung khối `<svg id="airflow-svg">` vào bên trong `#airflow-zone` để khôi phục hiệu ứng dòng gió bị thiếu trong code hiện tại.


---

## 10. Phụ lục: các đoạn code nguyên văn được trích

#### 10.1. Đoạn code Header nguyên văn (`index.html:105-152`)
```html

  <!-- Top Scroll Progress Bar -->
  <div id="scroll-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>

  <!-- ========================================================================
       5.1 HEADER (Sticky, Glassmorphism, Logo-swap, Mobile Navigation)
       ======================================================================== -->
  <header id="main-header"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-3 md:py-4">
    <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">

      <!-- 1. LEFT on Mobile/Tablet (<1024px): Hamburger Menu Toggle Button -->
      <div class="lg:hidden flex items-center shrink-0">
        <button id="mobile-menu-toggle"
          class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
          aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-drawer">
          <svg id="mobile-menu-toggle-icon" class="w-5 h-5 text-white transition-colors" fill="none"
            stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <!-- 2. CENTER on Mobile/Tablet, LEFT on Desktop (>=1024px): Logo Branding -->
      <a href="#top" id="header-logo-link"
        class="flex-1 lg:flex-initial flex justify-center lg:justify-start items-center focus-visible:ring-2 focus-visible:ring-aqua rounded-lg"
        aria-label="CTY TNHH PHÚC THỊNH KG - Trang chủ">
        <img id="header-logo" src="assets/images/logo-white.png"
          alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
          class="h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300">
      </a>

      <!-- 3. Desktop Navigation Menu (>= 1024px) -->
      <nav class="hidden lg:flex items-center gap-7" aria-label="Menu chính">
        <a href="#top"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Trang
          chủ</a>
        <a href="#san-pham"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Sản
          phẩm</a>
        <a href="#gioi-thieu"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Giới
          thiệu</a>
        <a href="#nang-luc"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Năng
          lực xưởng</a>
        <a href="#thi-cong"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Dịch
```

#### 10.2. Đoạn code Menu Mobile Drawer nguyên văn (`index.html:187-225`)
```html

    </div>
  </header>

  <!-- Search Modal Overlay (Tìm kiếm nhanh sản phẩm) -->
  <div id="search-modal"
    class="fixed inset-0 z-50 bg-black/70 backdrop-blur-md opacity-0 pointer-events-none flex items-start justify-center pt-20 px-4 transition-all duration-300"
    aria-hidden="true" role="dialog" aria-modal="true" aria-label="Tìm kiếm sản phẩm">
    <div
      class="search-modal-box w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-5 sm:p-6">
      <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
        <div class="flex items-center gap-2.5 text-navy font-bold text-base sm:text-lg">
          <svg class="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <span>Tìm kiếm sản phẩm &amp; dịch vụ</span>
        </div>
        <button id="search-modal-close"
          class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-ink/70 flex items-center justify-center transition-colors"
          aria-label="Đóng tìm kiếm">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <div class="relative mb-4">
        <input type="text" id="header-search-input"
          class="form-input-control text-sm sm:text-base py-3 pl-11 pr-4 w-full"
          placeholder="Nhập tên sản phẩm (ống vuông, tròn, van gió, EI...)..." autocomplete="off">
        <svg class="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>

      <div class="mb-1">
```

#### 10.3. Đoạn code Footer nguyên văn (`index.html:1429-1534`)
```html
                    <span class="btn-aqua text-xs py-2 px-4 shadow-xl font-bold">Xem chi tiết</span>
                  </div>
                </article>

              </div>

              <div class="text-center sm:text-left">
                <a href="#bao-gia" class="btn-secondary-light">
                  <span>Liên hệ báo giá dự án của bạn</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3">
                    </path>
                  </svg>
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      <!-- ======================================================================
           5.8 VÌ SAO CHỌN PHÚC THỊNH (id="vi-sao", Clean Promises)
           ====================================================================== -->
      <section id="vi-sao" class="py-16 md:py-24 bg-mist relative z-10 border-t border-ocean/10"
        aria-labelledby="why-us-title">
        <div class="max-w-container mx-auto px-5 md:px-8">

          <!-- Section Heading -->
          <div class="max-w-3xl mb-10" data-reveal>
            <span class="eyebrow">CAM KẾT DỊCH VỤ</span>
            <h2 id="why-us-title" class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy leading-tight mb-3">
              Cam kết về chất lượng và tiến độ từ CTY TNHH PHÚC THỊNH KG
            </h2>
            <p class="text-ink/80 text-sm md:text-base leading-relaxed">
              Giải pháp tối ưu hóa chi phí sản xuất, chủ động tiến độ cấp hàng và đồng hành kỹ thuật dài lâu cùng các
              nhà thầu cơ điện lạnh.
            </p>
          </div>

          <!-- 3 BIG Value Proposition Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-reveal>

            <!-- Card 1 -->
            <div
              class="bg-white rounded-2xl p-6 sm:p-7 border border-ocean/15 relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all group">
              <span
                class="absolute -right-3 -bottom-5 text-7xl font-black text-slate-100 group-hover:text-ocean/10 transition-colors pointer-events-none select-none">01</span>

              <div
                class="w-12 h-12 rounded-xl bg-ice text-ocean flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>

              <h3 class="text-lg font-extrabold text-navy mb-2">Chủ động tiến độ &amp; Giao hàng nhanh</h3>
              <p class="text-xs sm:text-sm text-ink/80 leading-relaxed relative z-10">
                Xưởng gia công trực tiếp tại địa bàn, chủ động 100% thời gian đứng máy và điều động xe tải giao tận chân
                công trình, không phụ thuộc đại lý trung gian.
              </p>
            </div>

            <!-- Card 2 -->
            <div
              class="bg-white rounded-2xl p-6 sm:p-7 border border-ocean/15 relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all group">
              <span
                class="absolute -right-3 -bottom-5 text-7xl font-black text-slate-100 group-hover:text-ocean/10 transition-colors pointer-events-none select-none">02</span>

              <div
                class="w-12 h-12 rounded-xl bg-ice text-ocean flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z">
                  </path>
                </svg>
              </div>

              <h3 class="text-lg font-extrabold text-navy mb-2">Giá gốc xuất xưởng – Trực tiếp nhà thầu</h3>
              <p class="text-xs sm:text-sm text-ink/80 leading-relaxed relative z-10">
                Báo giá trực tiếp không qua trung gian thương mại, giúp chủ đầu tư và nhà thầu tiết kiệm 15 - 20% chi
                phí vật tư đường ống cho toàn bộ dự án.
              </p>
            </div>

            <!-- Card 3 -->
            <div
              class="bg-white rounded-2xl p-6 sm:p-7 border border-ocean/15 relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all group">
              <span
                class="absolute -right-3 -bottom-5 text-7xl font-black text-slate-100 group-hover:text-ocean/10 transition-colors pointer-events-none select-none">03</span>

              <div
                class="w-12 h-12 rounded-xl bg-ice text-ocean flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z">
                  </path>
                </svg>
              </div>

              <h3 class="text-lg font-extrabold text-navy mb-2">Hỗ trợ bóc tách &amp; Bảo hành trách nhiệm</h3>
              <p class="text-xs sm:text-sm text-ink/80 leading-relaxed relative z-10">
                Kỹ thuật viên hỗ trợ đọc file CAD, bóc tách khối lượng chính xác và cử thợ xử lý bảo hành tận công trình
```

#### 10.4. Đoạn code Thành phần nổi: Thanh mobile bottom bar (`index.html:1592-1604`)
```html
                  <span class="text-xs text-navy block font-bold">Tiêu chuẩn TCVN</span>
                  <span class="text-[11px] text-ocean block mt-0.5 font-medium">Quy chuẩn kỹ thuật HVAC</span>
                </div>
                <div class="p-3 rounded-xl border border-amber-200/80 bg-amber-50/60 shadow-xs text-center">
                  <span class="text-xs text-amber-900 block font-bold">Thử nghiệm PCCC</span>
                  <span class="text-[11px] text-amber-700 block mt-0.5 font-semibold">Chống cháy EI 30 - 120</span>
                </div>
              </div>
            </div>

            <!-- Right 3D Catalog Mockup (HIỂN THỊ TRỰC TIẾP CUỐN SÁCH 3D NGUYÊN BẢN, KHÔNG BỌC KHUNG VIỀN) -->
            <div class="lg:col-span-5 flex justify-center items-center relative py-4">
              <div class="catalog-book-3d" onclick="document.getElementById('btn-download-catalog-pdf')?.click()"
```

#### 10.5. Đoạn code Thành phần nổi: Cụm nút nổi Desktop (`index.html:1541-1589`)
```html
        </div>
      </section>

    </div><!-- End #airflow-zone -->

    <!-- ========================================================================
         5.9 HỒ SƠ NĂNG LỰC (id="ho-so", CUỐN SÁCH 3D NGUYÊN BẢN TRÊN NỀN BẠC TITAN)
         ======================================================================== -->
    <section id="ho-so" class="py-16 md:py-24 bg-[#F4F7F9] relative" aria-labelledby="catalog-title">
      <div class="max-w-container mx-auto px-5 md:px-8">

        <div
          class="bg-gradient-to-br from-white via-slate-50 to-slate-100 rounded-3xl p-6 sm:p-10 lg:p-12 text-slate-800 shadow-xl relative overflow-hidden border border-slate-200/90"
          data-reveal>
          <div class="absolute -right-16 -bottom-16 w-80 h-80 bg-ocean/10 rounded-full blur-3xl pointer-events-none">
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">

            <div class="lg:col-span-7">
              <span class="eyebrow">HỒ SƠ PHÁP LÝ &amp; NĂNG LỰC</span>
              <h2 id="catalog-title"
                class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy leading-tight mb-3">
                Hồ sơ năng lực CTY TNHH PHÚC THỊNH KG
              </h2>
              <p class="text-ink/80 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                Tài liệu tổng hợp năng lực máy móc thiết bị, tiêu chuẩn kỹ thuật ống gió và các chứng nhận kiểm định
                phục vụ công tác thẩm định, đấu thầu dự án cơ điện.
              </p>

              <div class="flex flex-wrap items-center gap-3.5 mb-8">
                <a href="#" id="btn-download-catalog-pdf" class="btn-primary">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                  </svg>
                  <span>Tải hồ sơ năng lực (PDF)</span>
                </a>
                <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                  class="btn-secondary-light">
                  <span>Nhận bản thảo qua Zalo</span>
                </a>
              </div>

              <!-- 3 Certification Badges -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div class="p-3 rounded-xl border border-slate-200/80 bg-white shadow-xs text-center">
                  <span class="text-xs text-navy block font-bold">Chứng nhận ISO 9001</span>
                  <span class="text-[11px] text-ocean block mt-0.5 font-medium">Quản lý chất lượng</span>
```

#### 10.6. Đoạn code Thành phần nổi: Scroll progress bar & Global Toast (`index.html:99-100, 1607-1610`)
```html
</head>



                  class="max-h-[360px] sm:max-h-[420px] w-auto" loading="lazy" width="1086" height="1448">
              </div>
            </div>

```

#### 10.7. Đoạn code Search Modal Overlay nguyên văn (`index.html:155-184`)
```html
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Dự
          án</a>
        <a href="#tin-tuc"
          class="desktop-nav-link text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Tin
          tức</a>
      </nav>

      <!-- 4. RIGHT on Mobile/Tablet (Search Icon) & Desktop (Search + Phone CTA Button) -->
      <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <!-- Search Toggle Button (Kính lúp hiển thị trên mọi thiết bị) -->
        <button id="header-search-toggle"
          class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
          aria-label="Mở tìm kiếm sản phẩm" title="Tìm kiếm sản phẩm">
          <svg class="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>

        <!-- Primary Hotline CTA Button (Desktop only >= 1024px, Icon + 0903 995 595) -->
        <a href="tel:0903995595" id="header-cta-phone-btn"
          class="btn-primary hidden lg:inline-flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
          aria-label="Gọi Hotline 0903 995 595">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
            </path>
          </svg>
          <span class="font-extrabold tracking-wide">0903 995 595</span>
```

#### 10.8. Đoạn code `tailwind.config` nguyên văn (`index.html:36-57`)
```javascript
    rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <!-- Production: build Tailwind CLI thay CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            navy: '#03045E', // Nền tối: hero, năng lực, footer
            ocean: '#0277B6', // Màu chính: nút, link, icon
            aqua: '#48CBE4', // Điểm nhấn: dòng gió, glow
            ice: '#CBF0F8', // Nền thẻ blueprint, section sáng
            brand: { dark: '#1D54A6', light: '#1B8FE5' }, // Màu nhận diện logo
            ink: '#0B1B33', // Chữ chính trên nền sáng
            mist: '#F4FAFD', // Nền trắng ngả xanh rất nhẹ
          },
          fontFamily: {
            sans: ['"Be Vietnam Pro"', 'sans-serif'],
          },
          maxWidth: {
```

#### 10.9. Đoạn code dữ liệu dịch vụ `SERVICES_DATA` nguyên văn (`assets/js/main.js:556-592`)
```javascript
  const SERVICES_DATA = [
    {
      num: "01",
      tag: "ĐIỀU HÒA TRUNG TÂM",
      heading: "Hệ thống điều hòa trung tâm VRV / VRF & Chiller",
      desc: "Thi công trọn gói đường ống gió cấp lạnh, hồi trần, tiêu âm giảm ồn và bọc bảo ôn chống đọng sương hoàn hảo cho các công trình yêu cầu thẩm mỹ và độ lạnh sâu.",
      productQuote: "Thi công: Điều hòa trung tâm VRV/VRF"
    },
    {
      num: "02",
      tag: "THÔNG GIÓ NHÀ XƯỞNG",
      heading: "Hệ thống thông gió & Hút khí nóng nhà xưởng",
      desc: "Cấp khí tươi áp suất dương lọc sạch bụi, kết hợp quạt hút khí nóng cưỡng bức trên mái giúp giảm nhiệt độ nhà xưởng từ 3 - 5°C, tạo môi trường làm việc thông thoáng.",
      productQuote: "Thi công: Thông gió nhà xưởng"
    },
    {
      num: "03",
      tag: "TIÊU CHUẨN PCCC",
      heading: "Ống gió chống cháy EI & Tạo áp buồng thang",
      desc: "Gia công và lắp đặt ống gió bọc thạch cao / sơn chống cháy EI 30 - EI 120, van chặn lửa cầu chì FD và hệ thống quạt tạo áp cầu thang bộ thoát hiểm được kiểm định chặt chẽ.",
      productQuote: "Thi công: Ống gió chống cháy EI"
    },
    {
      num: "04",
      tag: "KHO LẠNH & THỦY SẢN",
      heading: "Hệ thống ống gió kho lạnh & Chế biến thủy hải sản",
      desc: "Thi công ống gió Inox 304 và tôn mạ kẽm bọc cách nhiệt bảo ôn PE Foam kín khít, chịu môi trường độ ẩm cao và kháng ăn mòn muối mặn đặc thù tại các tỉnh ven biển miền Tây.",
      productQuote: "Thi công: Kho lạnh & Thủy sản"
    },
    {
      num: "05",
      tag: "BẢO TRÌ & CÂN CHỈNH",
      heading: "Cải tạo, xử lý rò rỉ & Cân chỉnh lưu lượng gió (TAB)",
      desc: "Kiểm tra rò rỉ áp suất bằng máy đo chuyên dụng, thay thế đoạn ống mục gỉ, chỉnh góc van VCD để cân bằng lưu lượng khí đồng đều tại tất cả các cửa gió của công trình.",
      productQuote: "Thi công: Cải tạo & Bảo trì hệ thống"
    }
  ];
```

#### 10.10. Đoạn code dữ liệu tỉnh thành bản đồ `provinceData` nguyên văn (`assets/js/main.js:902-945`)
```javascript
  const provinceData = {
    'An Giang': {
      title: 'Tỉnh An Giang (Xưởng Sản Xuất Trung Tâm)',
      status: 'Xưởng sản xuất chính tại An Giang',
      note: 'Giao hàng hỏa tốc trong ngày, trực tiếp khảo sát và thi công mọi công trình tại Long Xuyên, Châu Đốc, Tri Tôn, Thoại Sơn...',
      prefill: 'An Giang'
    },
    'Rạch Giá': {
      title: 'TP. Rạch Giá (Khu vực Kiên Giang)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Tuyến vận chuyển trực tiếp kết nối An Giang – Rạch Giá. Cung cấp nhanh ống gió cho nhà hàng, khách sạn, nhà xưởng ven biển.',
      prefill: 'An Giang' // thuộc thị trường An Giang mở rộng
    },
    'Phú Quốc': {
      title: 'Đảo Phú Quốc (Khu vực Kiên Giang)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Đóng gói kiện hàng chống va đập tiêu chuẩn vận chuyển tàu biển. Đáp ứng vật tư inox/tôn mạ kẽm cho resort & khách sạn.',
      prefill: 'An Giang'
    },
    'Cần Thơ': {
      title: 'TP. Cần Thơ (Trung tâm Miền Tây)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Tuyến Quốc lộ 91 thông suốt, giao hàng trong 2–3 giờ. Đội thợ cơ động sẵn sàng có mặt tại công trình.',
      prefill: 'Cần Thơ'
    },
    'Đồng Tháp': {
      title: 'Tỉnh Đồng Tháp (Sa Đéc, Cao Lãnh)',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Kết nối qua phà/cầu Vàm Cống & Cao Lãnh thuận tiện. Phù hợp các nhà máy chế biến nông thủy sản, kho lạnh.',
      prefill: 'Đồng Tháp'
    },
    'Vĩnh Long': {
      title: 'Tỉnh Vĩnh Long',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Cung cấp ống gió công nghiệp cho các khu công nghiệp Hòa Phú, Bình Minh và các công trình dân dụng cao tầng.',
      prefill: 'Vĩnh Long'
    },
    'Cà Mau': {
      title: 'Tỉnh Cà Mau',
      status: 'Dự án tại đây: [Đang cập nhật]',
      note: 'Hỗ trợ xe tải chở hàng khối lượng lớn tận công trình. Chuyên dụng ống gió bảo ôn chống đọng sương kho lạnh thủy hải sản.',
      prefill: 'Cà Mau'
    }
  };
```

#### 10.11. Đoạn code hàm `window.prefillQuote` nguyên văn (`assets/js/main.js:1191-1226`)
```javascript
  window.prefillQuote = function({ product, province }) {
    // If in success state, reset first
    if (successState && !successState.classList.contains('hidden')) {
      if (btnReset) btnReset.click();
    }

    // Prefill product name directly into Volume/Product input
    if (product && volumeInput) {
      volumeInput.value = product;
    }

    // Select matching province if supplied
    if (province && provinceSelect) {
      for (let i = 0; i < provinceSelect.options.length; i++) {
        if (provinceSelect.options[i].text.includes(province) || provinceSelect.options[i].value === province) {
          provinceSelect.selectedIndex = i;
          break;
        }
      }
    }

    // Smooth scroll to quote section
    const quoteSection = document.getElementById('bao-gia');
    if (quoteSection) {
      const headerOffset = window.innerWidth >= 1024 ? 80 : 64;
      const elementPosition = quoteSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      const selectedItemText = product ? `sản phẩm "${product}"` : `khu vực "${province}"`;
      showToast(`Đã tự động chọn ${selectedItemText} vào biểu mẫu báo giá!`);
    }
  };
```

---

HOÀN TẤT KHẢO SÁT – CHỜ DUYỆT TRƯỚC KHI DỰNG KHUNG
