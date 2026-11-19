# PROMPT P7 – CHI TIẾT DỊCH VỤ (5 TRANG)
page-id: `dich-vu`.
- File `thi-cong/<slug>/index.html` (ROOT `../../`), slug: `ong-gio-dieu-hoa`, `thong-gio-hut-khoi`, `chong-chay-tao-ap`, `ong-gio-kho-lanh`, `bao-tri-cai-tao`.
- Dùng chung `assets/css/pages/dich-vu.css` và `assets/js/pages/dich-vu.js`.
- Nên tạo 1 khuôn rồi sinh 5 trang bằng script `tools/build-dich-vu.mjs`. Script CHỈ ghi vào 5 file trên, giữ nguyên các khối PARTIAL/META đang có của từng file: đọc file cũ, thay phần `<main>` và chèn link CSS/JS.

## BỐ CỤC (giống trang chi tiết)
1. **Hero D2:**
   - Breadcrumb: Trang chủ / Thi công / {Tên dịch vụ}.
   - Nhãn "DỊCH VỤ THI CÔNG".
   - H1 = tên dịch vụ.
   - Meta "Cập nhật: [Đang cập nhật]" · "Phục vụ: An Giang & miền Tây".
   - Thêm nhóm 2 nút dưới meta: `btn-primary` "Nhận báo giá" (`data-quote-service="<slug>"`, href `../../lien-he/?dv=<slug>#bao-gia`) · nút viền "Chat Zalo".
2. **Thân 7/3** – prose-pt + mục lục D6 (như P5). Ảnh đầu bài `dich-vu-N.webp` (`aspect-[16/9]`). Các H2 cho mỗi dịch vụ:
   1. "Tổng quan" – dịch vụ là gì, dùng cho công trình nào.
   2. "Phạm vi công việc" – `ul` 5–7 mục.
   3. "Vật tư & phụ kiện thường dùng" – bảng 2 cột Vật tư | Ứng dụng (kiến thức chung).
   4. "Quy trình triển khai" – 5 bước rút gọn, link `../#quy-trinh`.
   5. "Lưu ý kỹ thuật" – 2–3 H3.
   6. "Sản phẩm liên quan" – link tới 2–3 trang `../../san-pham/<slug>/` phù hợp.

   Nội dung riêng từng dịch vụ (500–800 từ):
   - **ong-gio-dieu-hoa** (dich-vu-1): ống cấp/hồi, miệng gió, bảo ôn, giảm ồn. Liên quan: ong-gio-vuong, ong-gio-cach-nhiet, mieng-gio.
   - **thong-gio-hut-khoi** (dich-vu-2): cấp khí tươi, hút khí nóng nhà xưởng, quạt, chụp hút. Liên quan: ong-gio-tron, ong-gio-ton, van-gio.
   - **chong-chay-tao-ap** (dich-vu-3): hút khói hành lang, tạo áp cầu thang, ống gió chống cháy, van chặn lửa. Ghi "theo yêu cầu thiết kế PCCC được phê duyệt", KHÔNG nêu số giờ chịu lửa cụ thể. Liên quan: ong-gio-chong-chay, van-gio.
   - **ong-gio-kho-lanh** (dich-vu-4): bảo ôn, chống đọng sương, kín khít. Liên quan: ong-gio-cach-nhiet, ong-gio-vuong.
   - **bao-tri-cai-tao** (dich-vu-5): kiểm tra rò rỉ, vệ sinh, thay thế, cân chỉnh lưu lượng (TAB). Liên quan: van-gio, mieng-gio, ong-gio-mem.

   Cuối bài: hộp kêu gọi như P5, link báo giá có `?dv=<slug>`.
3. **Dịch vụ khác `#lien-quan`** (bg-mist): H2 "Dịch vụ thi công khác" + rail D3 gồm đúng 4 dịch vụ còn lại (ảnh `dich-vu-N` 16:10, số thứ tự, tên, 1 câu mô tả), link `../<slug>/`.
4. **Dải kêu gọi cuối** (trắng, `border-t`, như P2-S8): "Cần thi công {tên ngắn}?" + nút "Nhận báo giá" (`?dv=<slug>`) · "Gọi 0903 995 595".

## SEO
- `Service` JSON-LD: name, description, provider Organization, areaServed các tỉnh, url tương đối + TODO.
- `BreadcrumbList`.
- Đề xuất description cho 5 route trong báo cáo.

## KIỂM THỬ RIÊNG
- Mở `lien-he/?dv=<slug>#bao-gia` từ mỗi trang thì form chọn đúng dịch vụ (nếu `main.js` hỗ trợ; nếu không, ghi lại trong báo cáo).
- Rail mỗi trang có đúng 4 thẻ và không chứa chính trang đó.
- Chạy lại script lần 2 không làm thay đổi file (idempotent).