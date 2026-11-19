# PROMPT P3 – TRANG DỰ ÁN (DANH SÁCH)
page-id: `du-an`. File: `du-an/index.html` (ROOT `../`). KHÔNG sửa `du-an/du-an-mau/`.

## HERO (C1-S)
- Breadcrumb: Trang chủ / Dự án.
- Eyebrow "DỰ ÁN".
- H1 "Đồng hành cùng <span class="hl-slogan">công trình miền Tây</span>".
- Lead: "Một số hạng mục ống gió, thông gió và kho lạnh tiêu biểu do xưởng gia công và thi công."
- Link nhảy nhanh: Danh sách dự án (#danh-sach) · Hạng mục (#hang-muc) · Báo giá (#lien-he-du-an).

## S2 `#danh-sach` (trắng)
- Đầu khối `flex flex-col md:flex-row md:items-end justify-between gap-4`:
  - Trái: H2 "Dự án tiêu biểu" + dòng `text-sm text-ink/55` "Hình ảnh và nội dung đang là dữ liệu minh họa." (TODO).
  - Phải: số kết quả "Hiển thị n dự án".
- Thanh lọc loại công trình (chip, 1 hàng, cuộn ngang trên mobile, `flex gap-2 overflow-x-auto`):
  - Chip: `whitespace-nowrap min-h-[40px] px-4 rounded-full border border-slate-200 text-sm font-semibold`. Chip active: `bg-navy text-white border-navy`.
  - Các chip: Tất cả · Nhà xưởng · Kho lạnh · Văn phòng – Tòa nhà · Nhà hàng – Khách sạn · Bệnh viện – Trường học.
- Lưới `sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10`, 6 thẻ/trang, phân trang D5 bên dưới.
- Dữ liệu: `<script type="application/json" id="du-an-data">`, 9 dự án mẫu `{id, loai, tieuDe, moTa, anh, url:"./du-an-mau/"}`.
  - Tiêu đề mô tả loại hạng mục, KHÔNG tên chủ đầu tư/địa điểm. Ví dụ: "Hệ thống thông gió nhà xưởng sản xuất", "Ống gió bảo ôn kho lạnh thủy sản", "Ống gió điều hòa văn phòng", "Hút khói – tạo áp cầu thang tòa nhà", "Ống gió bếp nhà hàng", "Thông gió tầng hầm", "Cải tạo hệ thống ống gió hiện hữu", "Ống gió phòng sạch", "Ống gió khu khám bệnh".
  - Ảnh xoay vòng `du-an-1..4`, `dich-vu-1..5`.
- Thẻ dự án (cả thẻ là `<a>`):
  - Ảnh `aspect-[4/3] rounded-xl overflow-hidden border`, hover `scale-[1.03]`.
  - Loại `mt-4 text-xs font-bold uppercase tracking-[.16em] text-ink/55`.
  - H3 `mt-2 line-clamp-2`, hover `text-ocean`.
  - Mô tả `text-sm text-ink/70 line-clamp-2`.
  - "Xem dự án →" `text-sm font-semibold text-ocean`.
- Hành vi lọc/phân trang:
  - Không tải lại trang. Lưu trạng thái `?loai=&p=` bằng `history.replaceState`; đọc lại khi mở trang.
  - Đổi bộ lọc thì về trang 1 và cuộn tới đầu `#danh-sach` (có bù header).
  - Khi rỗng: dòng "Chưa có dự án thuộc nhóm này." + link "Xem tất cả".
- Có `<noscript>` liệt kê link dự án.

## S3 `#hang-muc` (bg-mist)
- H2 "Hạng mục thường triển khai".
- Danh sách 5 dịch vụ dạng hàng (`divide-y divide-slate-200 border-y`), mỗi hàng `flex items-center justify-between gap-4 py-5`: số `01`–`05` + tên dịch vụ (H3) + "Xem dịch vụ →".
  - Link `../thi-cong/<slug>/`, slug: ong-gio-dieu-hoa, thong-gio-hut-khoi, chong-chay-tao-ap, ong-gio-kho-lanh, bao-tri-cai-tao.
  - Trên mobile ẩn chữ "Xem dịch vụ", chỉ giữ mũi tên.

## S4 `#lien-he-du-an` (trắng, `border-t`)
- Dải kêu gọi như P2-S8.
- H2 "Bạn có công trình cần tư vấn?".
- Nút "Gửi yêu cầu báo giá" → `../lien-he/#bao-gia` · "Chat Zalo".

## JSON-LD
`CollectionPage` + `ItemList` các dự án mẫu (TODO thay dữ liệu thật).