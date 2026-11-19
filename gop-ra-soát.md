# PROMPT P10 – GỘP COMPONENT, RÀ SOÁT TOÀN SITE & CHUẨN BỊ DEPLOY
Chạy SAU khi P1–P9 đều có dòng `HOÀN TẤT …` trong báo cáo. Bạn là agent duy nhất lúc này, được sửa toàn site, TRỪ: `index.html`, `lien-he/index.html` (chỉ sửa nếu link hỏng, phải ghi rõ trong báo cáo).

## 1. ĐỌC
Đọc mọi `BAO-CAO-*.md`, `CHO-XAC-NHAN.md`, `tools/routes.json`, `assets/css/pages/*`, `assets/js/pages/*`.

## 2. GỘP COMPONENT
- Tách các khối `/* == COMPONENT: tên == */` trùng lặp (hero-slogan, hero-detail, rail, lightbox, pager, toc, prose-pt, offcanvas, tabs, toast, …) thành:
  - `assets/css/components.css` – mỗi component chỉ 1 bản; ưu tiên bản đúng spec PHẦN CHUNG D1–D7 nhất.
  - `assets/js/components.js` – IIFE, mỗi module tự khởi tạo theo selector (`.rail-wrap`, `[data-lightbox]`, `.toc`, `.pager` render helper `window.PTKG.renderPager`, …), tự thoát khi không có phần tử.
- Gắn `components.css` / `components.js` cho mọi trang con (qua partial/sync-layout nếu có cơ chế; không có thì chèn ngay sau META END / sau main.js).
- Xóa phần trùng trong file `pages/*`, chỉ giữ CSS/JS đặc thù trang. File trang rỗng thì xóa file và gỡ thẻ `<link>`/`<script>`.
- Không đổi tên class đang dùng trong HTML. Sau khi gộp, kiểm tra lại từng trang: giao diện y hệt trước (so ảnh chụp trong `_kiem-thu/`).

## 3. ROUTES & LAYOUT
- Áp dụng mọi "ĐỀ XUẤT ROUTES": status `done`, title, description 140–160 ký tự, không trùng nhau.
- `node tools/sync-layout.mjs` rồi `--check` = 0 lệch.
- Tạo lại `sitemap.xml` từ routes (bỏ 404). Kiểm tra `robots.txt`.
- Header: nút hotline không chạm mép phải ở 1024 / 1280 / 1440 (đã nêu trước). Menu "Sản phẩm" / "Thi công" trỏ đúng 9 + 5 trang. Mục active đúng `data-section`.
- Footer: link đầy đủ, không link chết.
- Hero: brand pages (giới thiệu, thi công, năng lực, dự án) dùng C1-S. Tin tức / Sản phẩm / Liên hệ dùng hero tối. Trang chi tiết dùng D2. Sửa trang nào lệch.

## 4. ĐỒNG BỘ LIÊN KẾT CHÉO
- Link mẫu trong P4 (bài mẫu), P3/P6 (dự án mẫu) trỏ tới trang có thật.
- Link sản phẩm ↔ dịch vụ ↔ bài viết hai chiều hợp lý.
- `?sp=` / `?dv=` / `?tinh=` sang Liên hệ: thử 9 sản phẩm + 5 dịch vụ. Lỗi do `main.js` thì sửa tối thiểu trong `main.js` (ghi diff).

## 5. RÀ SOÁT CHẤT LƯỢNG (mọi trang, 375 / 768 / 1024 / 1280 / 1440)
- 0 lỗi console; 0 tràn ngang; nút không xuống dòng; ảnh không 404; một H1/trang; heading không nhảy cấp; `alt` đủ; tương phản AA; Tab đi hết trang; `prefers-reduced-motion`.
- Crawl toàn bộ link nội bộ (gồm anchor `#id`) = 0 lỗi. Mọi đường dẫn tương đối, không có `/` đầu, không có `localhost`.
- Tìm chuỗi bịa: `24/7`, `ISO`, `năm kinh nghiệm`, số `%`, "Kiên Giang" hiển thị, giá tiền. Có thì sửa thành `[Đang cập nhật]`.
- Gộp mọi TODO trong HTML thành bảng trong `CHO-XAC-NHAN.md` (trang | nội dung | cần khách cung cấp), không trùng lặp.
- Chạy `tools/test-suite.py` và các script test có sẵn; cập nhật nếu cần cho trang mới.

## 6. DEPLOY
- Kiểm tra `.nojekyll`, `netlify.toml` (404, cache asset), `404.html` với `<base>` động.
- Thử chạy trong thư mục con (giả lập GitHub Pages `/<repo>/`) bằng server tĩnh: mọi trang, ảnh, CSS, JS tải đúng.
- Ghi hướng dẫn deploy ngắn (GitHub Pages + Netlify) trong báo cáo.

## 7. BÁO CÁO
`BAO-CAO-TONG-HOP.md` gồm:
- component đã gộp (trước / sau, dung lượng)
- file đã xóa
- routes đã cập nhật
- bảng kiểm thử theo trang × viewport
- lỗi đã sửa
- `CHO-XAC-NHAN` tổng hợp
- hướng dẫn deploy

Ảnh chụp toàn site `_kiem-thu/final-<page>-375.png` / `-1440.png`.

Dòng cuối: **"HOÀN TẤT – SẴN SÀNG DEPLOY"**.