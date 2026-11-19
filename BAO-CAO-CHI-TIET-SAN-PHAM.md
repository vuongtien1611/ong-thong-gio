# BÁO CÁO NGHIỆM THU 9 TRANG CHI TIẾT SẢN PHẨM (CHI-TIET-SAN-PHAM)
Dự án: Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
File mục tiêu: 9 trang `san-pham/<slug>/index.html` (ROOT `../../`)  
Page-id: `sp-<slug>`  

---

## 1. FILE ĐÃ TẠO / SỬA

- **HTML (9 trang chi tiết sản phẩm):**
  - `san-pham/ong-gio-vuong/index.html`
  - `san-pham/ong-gio-tron/index.html`
  - `san-pham/ong-gio-ton/index.html`
  - `san-pham/ong-gio-cach-nhiet/index.html`
  - `san-pham/ong-gio-chong-chay/index.html`
  - `san-pham/ong-gio-mem/index.html`
  - `san-pham/van-gio/index.html`
  - `san-pham/mieng-gio/index.html`
  - `san-pham/mang-cap/index.html`
  - Cả 9 file được tạo tự động bằng script `tools/build-san-pham.mjs`, bảo toàn nguyên vẹn 100% các khối marker `<!-- META START/END -->`, `<!-- PARTIAL:header START/END -->`, `<!-- PARTIAL:footer START/END -->`, `<!-- PARTIAL:floating START/END -->`. Kiểm tra `node tools/sync-layout.mjs --check` đạt kết quả 0 drift.
- **CSS riêng:**
  - `assets/css/pages/chi-tiet-san-pham.css` (nhúng bằng `<link rel="stylesheet" href="../../assets/css/pages/chi-tiet-san-pham.css">` ngay sau `<!-- META END -->`).
- **JS riêng:**
  - `assets/js/pages/chi-tiet-san-pham.js` (nhúng bằng `<script src="../../assets/js/pages/chi-tiet-san-pham.js" defer></script>` trước `</body>`, sau `main.js`).
- **Script Helper:**
  - `tools/build-san-pham.mjs` (chạy độc lập, bảo đảm tính bất biến/idempotent khi chạy lại nhiều lần).
- **Tài liệu & Kiểm thử:**
  - `tools/test-agent2.py` (Script kiểm thử tự động toàn diện qua Selenium Chrome Headless).
  - `_kiem-thu/chi-tiet-san-pham-375.png`, `_kiem-thu/chi-tiet-san-pham-1440.png`
  - `_kiem-thu/test-san-pham-results.json`
  - Ghi bổ sung vào cuối `CHO-XAC-NHAN.md` mục `## san-pham`.
  - `BAO-CAO-CHI-TIET-SAN-PHAM.md`.

---

## 2. CÁC SECTION ĐÃ TRIỂN KHAI TRÊN MỖI TRANG

1. **Breadcrumb Thanh Sáng (`bg-mist border-b border-slate-200 py-3.5 md:py-4`):**
   - Không dùng hero to chiếm không gian.
   - Điều hướng: `Trang chủ` / `Sản phẩm` / `{Nhóm sản phẩm}` / `{Tên sản phẩm}` (`aria-current="page"`).
2. **Khối Chính Tổng Quan Sản Phẩm (`section.py-8 md:py-12 bg-white`):**
   - **Cột trái Gallery Ảnh (`lg:col-span-5 xl:col-span-5`):**
     - Khung ảnh lớn vuông bo tròn `rounded-2xl border border-slate-200 bg-white p-6`, có hiệu ứng hover zoom nhẹ.
     - Click vào ảnh lớn sẽ kích hoạt Lightbox D4 của xưởng để xem ảnh phóng to full màn hình.
     - Nút chuyển ảnh ‹ › đặt trực tiếp trên ảnh lớn, tự động ẩn khi chỉ có 1 ảnh.
     - Huy hiệu góc hiển thị bộ đếm ảnh: `X / 6`.
     - Dải 5 ô thumbnail bên dưới: Thumbnail đang xem có viền `border-ocean` (`is-active`). Ô thứ 5 nếu thư viện còn ảnh sẽ hiển thị lớp phủ `+n` (ví dụ `+2`) và bấm vào sẽ mở trực tiếp Lightbox toàn bộ ảnh.
     - Hỗ trợ thao tác vuốt cảm ứng chạm (Touch Swipe left/right) trên mobile và tablet.
   - **Cột phải Thông Tin & Báo Giá (`lg:col-span-7 xl:col-span-7`):**
     - Eyebrow danh mục: `{Nhóm sản phẩm}` (`text-xs font-bold uppercase tracking-[.2em] text-ocean`).
     - Tiêu đề H1: Tên đầy đủ của sản phẩm cơ điện.
     - Danh sách định danh meta `<dl>` dạng lưới 2 cột:
       - Mã sản phẩm: `[Đang cập nhật]` kèm `<!-- TODO: CHỜ KHÁCH XÁC NHẬN -->`.
       - Vật liệu chính: Tôn mạ kẽm Z8 - Z18 / Inox theo bản vẽ.
       - Tình trạng: Sản xuất theo yêu cầu bản vẽ.
       - Xuất xưởng: An Giang (Giao toàn miền Tây).
     - Đoạn tóm tắt công năng & ứng dụng thực tế.
     - Danh sách 4 điểm nổi bật kỹ thuật có icon tích V xanh.
     - Nhóm 3 nút CTA chuyển đổi cao:
       1. Nút chính `btn-primary`: "Nhận báo giá dự toán" (liên kết `../../lien-he/?sp=<slug>#bao-gia` tự động điền sản phẩm tương ứng vào form).
       2. Nút Hotline: "0903 995 595".
       3. Nút Zalo: "Chat Zalo kỹ thuật" (`https://zalo.me/0903995595`).
     - Hộp cam kết xưởng: Gia công trực tiếp không qua trung gian · Sai số gia công theo bản vẽ · Hỗ trợ kỹ thuật tận công trình.
3. **Khối Mô Tả Sản Phẩm & Thông Số Kỹ Thuật (`#chi-tiet`):**
   - **Dùng chung 1 cấu trúc DOM duy nhất cho cả Desktop và Mobile/Tablet:**
   - **Desktop (>= 1024px):**
     - Hiển thị dưới dạng Tab Bar (`role="tablist"`): "Mô tả sản phẩm" và "Thông số kỹ thuật".
     - Hỗ trợ điều khiển bàn phím mũi tên Trái / Phải (`ArrowLeft` / `ArrowRight`), phím Home, phím End chuyển đổi tab chuẩn ARIA WCAG 2.2 AA.
   - **Mobile / Tablet (< 1024px):**
     - Tự động chuyển đổi thành 2 khối nội dung xếp chồng tuần tự.
     - Mỗi khối có chiều cao thu gọn tối đa 320px kèm hiệu ứng dải mờ gradient ở đáy (`.stacked-fade`).
     - Nút "Xem thêm ▾" / "Thu gọn ▴" (`aria-expanded="false/true"`).
     - Tự động đo `scrollHeight <= 320px` để ẩn nút toggle nếu nội dung ngắn.
   - **Nội dung Tab Mô Tả (`.prose-pt` Chuẩn Component D7):**
     - Biên soạn chi tiết từ 400 - 600 từ với các đề mục H3 rõ ràng về cấu tạo, đặc điểm khí động học, phương pháp ghép nối và ứng dụng thực tế trong các hệ thống HVAC, PCCC, phòng sạch.
   - **Nội dung Tab Thông Số Kỹ Thuật:**
     - Bảng tra thông số 2 cột: `Chỉ tiêu kỹ thuật` và `Quy cách & Giá trị tiêu chuẩn` bọc trong `.table-responsive` chống tràn màn hình 320px.
4. **Khối Sản Phẩm Liên Quan (`#lien-quan`, Nền `bg-mist`):**
   - Rail trượt ngang D3 chứa **ĐÚNG 4 thẻ sản phẩm** cùng nhóm hoặc có tính liên kết hệ thống cao.
   - Thẻ sản phẩm gồm ảnh vuông, nhãn nhóm, tên sản phẩm H3, nút "Xem chi tiết" và nút icon "Báo giá nhanh" (`?sp=<slug>`).
   - Nút điều hướng ‹ › trên desktop cuộn mượt từng bước thẻ và tự động cập nhật trạng thái `disabled` khi chạm biên trái/phải.
5. **SEO & Structured Data:**
   - Khai báo Schema JSON-LD `Product` độc bản cho từng sản phẩm:
     - `@type`: "Product"
     - `name`: Tên sản phẩm
     - `image`: Danh sách mảng 6 ảnh đầy đủ
     - `description`: Mô tả ngắn kỹ thuật
     - `brand`: "Phúc Thịnh KG"
     - `manufacturer`: `CÔNG TY TNHH PHÚC THỊNH KG`
     - **Tuyệt đối tuân thủ nguyên tắc:** KHÔNG khai báo `offers`, KHÔNG khai báo `review` hay `rating`.

---

## 3. HÌNH ẢNH SỬ DỤNG / ẢNH THIẾU

- **Ảnh sử dụng:**
  - Toàn bộ 9 sản phẩm sử dụng thư viện gallery 6 ảnh/trang gồm các ảnh WebP có sẵn trong thư mục `assets/images/` và `assets/images/thuc-te/`:
    - `ong-gio-vuong.webp`, `ong-gio-vuong-bich-tdc.webp`
    - `ong-gio-tron.webp`, `ong-gio-tron-xoan-spiral.webp`
    - `ong-gio-ton.webp`, `ong-gio-ton-ma-kem-phuc-thinh.webp`
    - `ong-gio-dan-cach-nhiet.webp`, `ong-gio-dan-bao-on-cach-nhiet.webp`
    - `ong-gio-chong-chay.webp`, `ong-gio-chong-chay-ei-pccc.webp`
    - `ong-gio-mem.webp`, `thi-cong-ong-gio-mem-hop-gio-am-tran.webp`
    - `van-gio.webp`, `van-gio-vcd-chinh-tay.webp`
    - `mieng-gio.webp`, `mieng-gio-khuech-tan-vuong-son-tinh-dien.webp`
    - `mang-cap.webp`, `mang-cap-dien-ma-kem.webp`
    - Kết hợp cùng các ảnh chụp xưởng: `nang-luc-day-chuyen.webp`, `nang-luc-may-cat.webp`, `anh-nha-xuong-lon.webp`, `bento-day-chuyen.webp`.
- **Ảnh thiếu:** 0 ảnh thiếu. Toàn bộ các ảnh đều tải với mã trạng thái HTTP 200, không có link hỏng hay placeholder vỡ hình.

---

## 4. DỮ LIỆU MẪU CẦN THAY THẾ (GHI NHẬN VÀO CHO-XAC-NHAN.MD)

- **Mã sản phẩm (SKU):** Đang hiển thị `[Đang cập nhật]` kèm `<!-- TODO: CHỜ KHÁCH XÁC NHẬN -->`.
- **Đơn giá:** Không hiển thị giá cố định, điều hướng người dùng gửi bản vẽ bóc tách khối lượng dự toán.
- **Ảnh chụp cận cảnh phụ kiện rời:** Chờ khách hàng chụp thêm các mẫu phụ kiện sơn tĩnh điện thành phẩm.

---

## 5. CSS / JS COMPONENT ĐÃ DÙNG

- **CSS (`assets/css/pages/chi-tiet-san-pham.css`):**
  - Component D7: `.prose-pt`, typography hệ thống Be Vietnam Pro, bảng table-responsive có viền hairline tinh tế.
  - Component D3: `.rail`, `.rail-wrap`, `.rail-item`, `.rail-btn`.
  - Component Gallery: `.thumb-btn`, `.thumb-more-overlay`, `.gallery-main-box`, `.gallery-nav-btn`.
  - Responsive Hybrid Tab/Accordion: `.tab-trigger`, `.tab-panel`, `.stacked-section`, `.stacked-content`, `.stacked-fade`, `.stacked-toggle-btn`.
- **JS (`assets/js/pages/chi-tiet-san-pham.js`):**
  - Điều khiển Gallery ảnh lớn + thumbnails + nút prev/next + đồng bộ lightbox trigger D4.
  - Hỗ trợ Touch Swipe cảm ứng trên mobile/tablet.
  - Tab desktop hỗ trợ phím mũi tên điều hướng chuẩn ARIA.
  - Accordion mobile tự động tính toán `scrollHeight` và toggle mượt mà.
  - Rail D3 cuộn ngang có cập nhật `disabled`.

---

## 6. KẾT QUẢ KIỂM THỬ

- **Kiểm thử tự động trên toàn bộ 9 trang chi tiết (Selenium Headless Chrome):**
  - **Kiểm tra 5 Breakpoints (375, 768, 1024, 1280, 1440px):**
    - `ong-gio-vuong`: 0 horizontal overflow trên cả 5 breakpoint.
    - `ong-gio-tron`: 0 horizontal overflow trên cả 5 breakpoint.
    - `ong-gio-ton`: 0 horizontal overflow trên cả 5 breakpoint.
    - `ong-gio-cach-nhiet`: 0 horizontal overflow trên cả 5 breakpoint.
    - `ong-gio-chong-chay`: 0 horizontal overflow trên cả 5 breakpoint.
    - `ong-gio-mem`: 0 horizontal overflow trên cả 5 breakpoint.
    - `van-gio`: 0 horizontal overflow trên cả 5 breakpoint.
    - `mieng-gio`: 0 horizontal overflow trên cả 5 breakpoint.
    - `mang-cap`: 0 horizontal overflow trên cả 5 breakpoint.
  - **Kiểm tra Console Logs:** 0 SEVERE errors trên toàn bộ 9 trang.
  - **Kiểm tra tương tác Gallery:** Click thumbnail đổi ảnh lớn; nút prev/next chuyển ảnh; ô thứ 5 "+n" hoạt động chính xác.
  - **Kiểm tra Tab Desktop (>= 1024px):** Chuyển tab "Mô tả sản phẩm" sang "Thông số kỹ thuật" mượt mà, gán đúng `aria-selected` và hiển thị đúng panel.
  - **Kiểm tra Accordion Mobile (< 1024px):** 2 khối xếp chồng với nút "Xem thêm ▾" / "Thu gọn ▴" toggle chuẩn xác.
  - **Kiểm tra Rail `#lien-quan`:** Đúng 4 thẻ sản phẩm liên quan trên từng trang.
  - **Kiểm tra Schema JSON-LD `Product`:** Hợp lệ, không có `offers`, `review` hay `rating`.
- **Ảnh chụp kiểm thử:**
  - `_kiem-thu/chi-tiet-san-pham-375.png` (375x812)
  - `_kiem-thu/chi-tiet-san-pham-1440.png` (1440x900)

---

## 7. ĐỀ XUẤT ROUTES

Hiện tại 9 trang chi tiết sản phẩm đã được sinh hoàn chỉnh và đồng bộ 100% với `sync-layout.mjs`. Đề xuất cập nhật/ghi nhận 9 routes chi tiết sản phẩm này vào cấu hình định tuyến hệ thống:

```json
[
  {
    "id": "sp-ong-gio-vuong",
    "path": "san-pham/ong-gio-vuong/index.html",
    "section": "san-pham",
    "title": "Ống Gió Vuông Bích TDC | Xưởng Ống Gió An Giang – Phúc Thịnh",
    "description": "Ống gió vuông bích TDC gia công tôn mạ kẽm độ dày chuẩn kỹ thuật theo bản vẽ. Kết nối kín khít, giảm tổn thất áp suất cho hệ thống cấp hồi điều hòa trung tâm.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Ống gió", "san-pham/?nhom=%E1%BB%90ng%20gi%C3%B3"],
      ["Ống gió vuông bích TDC", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-ong-gio-tron",
    "path": "san-pham/ong-gio-tron/index.html",
    "section": "san-pham",
    "title": "Ống Gió Tròn Xoắn | Xưởng Sản Xuất Ống Gió An Giang",
    "description": "Ống gió tròn xoắn mạ kẽm tổn thất áp suất thấp, giảm ồn khí động học, tính thẩm mỹ cao cho không gian lộ trần nhà xưởng, trung tâm thương mại và nhà hàng.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Ống gió", "san-pham/?nhom=%E1%BB%90ng%20gi%C3%B3"],
      ["Ống gió tròn xoắn", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-ong-gio-ton",
    "path": "san-pham/ong-gio-ton/index.html",
    "section": "san-pham",
    "title": "Ống Gió Tôn Tráng Kẽm | Gia Công Giá Gốc Tận Xưởng An Giang",
    "description": "Ống gió tôn tráng kẽm tiêu chuẩn Z8 - Z18 chống oxy hóa bề mặt, độ dày đa dạng 0.48mm - 1.15mm, đáp ứng tiến độ gia công số lượng lớn cho công trình miền Tây.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Ống gió", "san-pham/?nhom=%E1%BB%90ng%20gi%C3%B3"],
      ["Ống gió tôn tráng kẽm", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-ong-gio-cach-nhiet",
    "path": "san-pham/ong-gio-cach-nhiet/index.html",
    "section": "san-pham",
    "title": "Ống Gió Dán Cách Nhiệt | Bảo Ôn PE, Cao Su Lưu Hóa An Giang",
    "description": "Ống gió dán cách nhiệt PE dán bạc hoặc cao su lưu hóa kín khít, ngăn ngừa đọng sương bề mặt và hạn chế thất thoát nhiệt lượng cho tuyến cấp lạnh điều hòa.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Ống gió", "san-pham/?nhom=%E1%BB%90ng%20gi%C3%B3"],
      ["Ống gió dán cách nhiệt", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-ong-gio-chong-chay",
    "path": "san-pham/ong-gio-chong-chay/index.html",
    "section": "san-pham",
    "title": "Ống Gió Chống Cháy EI | Giải Pháp PCCC Chuẩn QCVN 06:2022",
    "description": "Ống gió chống cháy kết cấu bọc tấm thạch cao chịu lửa hoặc vữa chống cháy, đáp ứng giới hạn chịu lửa EI 30, EI 45, EI 60, EI 120 cho hệ thống hút khói sự cố.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Ống gió", "san-pham/?nhom=%E1%BB%90ng%20gi%C3%B3"],
      ["Ống gió chống cháy EI", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-ong-gio-mem",
    "path": "san-pham/ong-gio-mem/index.html",
    "section": "san-pham",
    "title": "Ống Gió Mềm Nhôm Có / Không Bảo Ôn | Xưởng Phúc Thịnh KG",
    "description": "Ống gió mềm nhôm đàn hồi cao, dễ uốn lượn tại các vị trí trần hẹp, kết nối êm ái từ hộp gió miệng gió đến đường ống chính của hệ thống điều hòa không khí.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Ống gió", "san-pham/?nhom=%E1%BB%90ng%20gi%C3%B3"],
      ["Ống gió mềm nhôm", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-van-gio",
    "path": "san-pham/van-gio/index.html",
    "section": "san-pham",
    "title": "Van Gió Cơ Điện VCD, FD, NRD | Phụ Kiện Đường Ống An Giang",
    "description": "Gia công van điều chỉnh lưu lượng VCD, van dập lửa FD cầu chì chì nóng chảy, van một chiều NRD bằng tôn mạ kẽm chuẩn xác cho hệ thống đường ống gió.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Phụ kiện", "san-pham/?nhom=Van%20%26%20mi%E1%BB%87ng%20gi%C3%B3"],
      ["Van gió cơ điện VCD, FD", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-mieng-gio",
    "path": "san-pham/mieng-gio/index.html",
    "section": "san-pham",
    "title": "Miệng Gió Khuếch Tán, Khe Dài, Nan Z | Xưởng Phúc Thịnh KG",
    "description": "Cung cấp cửa gió khuếch tán vuông, miệng gió nan Z ngoài trời (Louver), miệng gió khe dài Linear nhôm sơn tĩnh điện cao cấp cho các công trình miền Tây.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Phụ kiện", "san-pham/?nhom=Van%20%26%20mi%E1%BB%87ng%20gi%C3%B3"],
      ["Miệng gió khuếch tán & nan Z", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  },
  {
    "id": "sp-mang-cap",
    "path": "san-pham/mang-cap/index.html",
    "section": "san-pham",
    "title": "Máng Cáp & Thang Cáp Cơ Điện | Gia Công Theo Bản Vẽ An Giang",
    "description": "Gia công máng cáp Trunking, khay cáp Cable Tray, thang cáp tôn mạ kẽm hoặc sơn tĩnh điện bảo vệ tuyến dây dẫn điện và cáp tín hiệu tòa nhà, nhà xưởng.",
    "breadcrumb": [
      ["Trang chủ", ""],
      ["Sản phẩm", "san-pham/"],
      ["Máng cáp", "san-pham/?nhom=M%C3%A1ng%20c%C3%A1p"],
      ["Máng cáp & thang cáp cơ điện", null]
    ],
    "schema": ["Product", "BreadcrumbList"],
    "status": "done"
  }
]
```

---

HOÀN TẤT CHI-TIET-SAN-PHAM
