# PROMPT P6 – CHI TIẾT DỰ ÁN
page-id: `chi-tiet-du-an`. File: `du-an/du-an-mau/index.html` (ROOT `../../`).

## BỐ CỤC
1. **Hero D2:**
   - Breadcrumb: Trang chủ / Dự án / Dự án mẫu.
   - Nhãn "DỰ ÁN · NHÀ XƯỞNG".
   - H1 "Hệ thống thông gió và ống gió nhà xưởng sản xuất" (TODO dữ liệu mẫu).
   - Meta: Thời gian `[Đang cập nhật]` · Khu vực `[Đang cập nhật]`.
2. **Ảnh lớn đầu trang** (trắng, `pt-8`): ảnh `du-an-1` `aspect-[21/9] md:aspect-[21/8] rounded-2xl border`, mở lightbox nhóm "du-an".
3. **Thân `#noi-dung`** – lưới 7/3 y như P5 (prose-pt + mục lục D6, mobile mục lục lên trước). Nội dung:
   - H2 "Thông tin dự án": bảng 2 cột (Hạng mục, Loại công trình, Khu vực, Thời gian thi công, Khối lượng, Vật tư chính). Giá trị chưa có ghi `[Đang cập nhật]` + TODO; riêng "Loại công trình: Nhà xưởng".
   - H2 "Yêu cầu của công trình" – đoạn mô tả chung về nhu cầu thông gió nhà xưởng (kiến thức chung).
   - H2 "Giải pháp triển khai" + 3 H3: Thiết kế tuyến ống · Gia công tại xưởng · Lắp đặt & cân chỉnh.
   - H2 "Hình ảnh thi công": lưới ảnh `grid-cols-2 md:grid-cols-3 gap-3` (`du-an-1..4`, `dich-vu-1..2`), ảnh `aspect-square rounded-xl`, lightbox D4 nhóm "du-an" (ảnh lớn đầu trang là ảnh số 1).
   - H2 "Kết quả bàn giao" – chung chung, không số liệu.
   - Hộp kêu gọi như P5.
4. **Dự án liên quan `#lien-quan`** (bg-mist): H2 "Dự án khác" + rail D3, 4 thẻ mẫu (kiểu thẻ trang Dự án: ảnh 4:3, loại, tiêu đề), link `../du-an-mau/` + TODO; nút "Xem tất cả dự án" → `../`.

## SEO
`Article` (hoặc `CreativeWork`) + `BreadcrumbList`; ghi TODO dữ liệu mẫu.

## KIỂM THỬ RIÊNG
- Lightbox đi qua đủ 7 ảnh, thứ tự đúng.
- Bảng thông tin không tràn ở 375px (cột nhãn `whitespace-nowrap`, cột giá trị xuống dòng tự nhiên).