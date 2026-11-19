# PROMPT P2 – TRANG NĂNG LỰC SẢN XUẤT
page-id: `nang-luc`. File: `nang-luc-san-xuat/index.html` (ROOT `../`).

## HERO (C1-S)
- Breadcrumb: Trang chủ / Năng lực sản xuất.
- Eyebrow: "NĂNG LỰC SẢN XUẤT".
- H1: "Gia công ống gió <span class="hl-slogan">ngay tại xưởng</span> An Giang".
- Lead: "Chủ động gia công ống gió, phụ kiện theo bản vẽ ngay tại xưởng, rút ngắn khâu trung gian cho công trình khu vực miền Tây."
- Link nhảy nhanh: Nhà xưởng (#nha-xuong) · Máy móc (#may-moc) · Quy trình (#quy-trinh-san-xuat) · Chất lượng (#chat-luong) · Hồ sơ năng lực (#ho-so).

## BỐ CỤC (toàn nền sáng, không section tối)

**S2 `#nha-xuong` (trắng)** – `lg:grid-cols-12 gap-10 items-center`.
- Trái `lg:col-span-6`:
  - Eyebrow "NHÀ XƯỞNG", H2 "Xưởng sản xuất đặt tại An Giang".
  - 2 đoạn ngắn: xưởng gia công trực tiếp; thuận tiện vận chuyển đi các tỉnh miền Tây.
  - Danh sách 3 dòng có dấu ✓ nét mảnh `text-ocean`: Gia công theo bản vẽ · Chủ động vật tư · Giao hàng đến công trình.
  - Hàng thông số 3 cột có hairline (`divide-x divide-slate-200 border-y border-slate-200 py-5`): Diện tích xưởng / Công suất / Đội ngũ. Mỗi ô có nhãn nhỏ + giá trị `[Đang cập nhật]` + TODO. KHÔNG điền số.
- Phải `lg:col-span-6`: ảnh `anh-nha-xuong-lon` (nếu không có thì `hero-nha-xuong`), `aspect-[4/3] rounded-2xl border`.

**S3 `#may-moc` (bg-mist)**
- Eyebrow "MÁY MÓC", H2 "Thiết bị gia công chính", lead 1 câu.
- Lưới `sm:grid-cols-2 lg:grid-cols-3 gap-6`. Mỗi thẻ: `bg-white rounded-2xl border p-0 overflow-hidden`, ảnh `aspect-[16/10]` + phần chữ `p-5` (H3, 1–2 câu công dụng `line-clamp-2`). KHÔNG ghi số lượng, hãng, model.
- 6 thẻ (ảnh có thì dùng, thiếu thì dùng `img-placeholder` + TODO):
  1. Dây chuyền ống gió tự động – `nang-luc-day-chuyen`
  2. Máy cắt plasma CNC – `nang-luc-may-cat`
  3. Máy chấn, gấp mép
  4. Máy cuốn ống tròn
  5. Máy viền, ghép mí
  6. Máy đột, dập bích
- Ghi chú dưới lưới `text-sm text-ink/55`: "Danh mục thiết bị đang được cập nhật theo thực tế xưởng."

**S4 `#quy-trinh-san-xuat` (trắng)**
- Eyebrow "QUY TRÌNH", H2 "Quy trình gia công tại xưởng".
- 6 bước, dạng danh sách đánh số 2 cột từ `md` (`md:grid-cols-2 gap-x-12`), mỗi bước `flex gap-4 py-5 border-b border-slate-200`. Số dùng `font-mono text-sm font-bold text-ink/45 w-8`. H3 + 1 câu.
  1. Tiếp nhận bản vẽ – kiểm tra kích thước, vật tư.
  2. Bóc tách & lập lệnh sản xuất.
  3. Cắt tôn theo kích thước.
  4. Chấn, gấp, ghép mí tạo hình.
  5. Lắp bích, gioăng, phụ kiện.
  6. Kiểm tra, đóng gói, giao hàng.

**S5 `#cung-ung` (bg-mist)**
- H2 "Năng lực cung ứng".
- 3 cột `md:grid-cols-3 md:divide-x divide-slate-200`, mỗi cột `md:px-8` (cột đầu sát lề trái), dưới `md` ngăn bằng `border-b`. Mỗi cột: icon nét 24px `text-ocean`, H3, 2 câu.
  1. Vật tư đa dạng – tôn mạ kẽm, inox, vật liệu bảo ôn theo yêu cầu.
  2. Gia công theo bản vẽ – kích thước đặc thù từng công trình.
  3. Giao hàng khu vực miền Tây – An Giang, Cần Thơ, Đồng Tháp, Vĩnh Long, Cà Mau, Rạch Giá / Phú Quốc (An Giang).

**S6 `#chat-luong` (trắng)** – `lg:grid-cols-12 gap-10`.
- Trái `col-span-5`: eyebrow "CHẤT LƯỢNG", H2 "Kiểm soát trong từng công đoạn", 1 đoạn.
- Phải `col-span-7`: checklist `ul` 2 cột từ `sm`, mỗi dòng `flex gap-3 py-3 border-b`:
  - Kiểm tra vật tư đầu vào
  - Đối chiếu kích thước theo bản vẽ
  - Kiểm tra mối ghép, độ kín
  - Kiểm tra bích, gioăng
  - Vệ sinh, đóng gói
  - Ghi nhận trước khi giao

  Không nhắc tiêu chuẩn hay chứng nhận cụ thể.

**S7 `#ho-so` (bg-mist)** – `lg:grid-cols-12 gap-10 items-center`.
- Trái `col-span-5`: mô hình cuốn sách 3D bằng CSS (ảnh `ho-so-nang-luc` hoặc placeholder):
  - Trạng thái nghỉ: `perspective`, xoay `rotateY(-18deg)`, gáy sách là một dải nền navy mảnh.
  - Hover: xoay về `-8deg`.
  - `prefers-reduced-motion`: bỏ chuyển động.
- Phải `col-span-7`: eyebrow "HỒ SƠ NĂNG LỰC", H2 "Tải hồ sơ năng lực", 1 câu, rồi nhóm 2 nút:
  - `btn-primary` "Tải hồ sơ (PDF)". File chưa có nên bấm vào hiện toast nhỏ góc dưới (`role="status"`, tự ẩn sau 3,5 giây): "Hồ sơ đang được cập nhật, vui lòng liên hệ Zalo để nhận bản mới nhất." + TODO đường dẫn PDF.
  - Nút viền "Nhận qua Zalo" → zalo.
- Dưới cùng: hàng 3 ô chứng nhận `aspect-[3/4] rounded-xl border border-dashed` chứa chữ `[Đang cập nhật]` (`sm:grid-cols-3`, mobile `grid-cols-3 gap-3`).

**S8 dải kêu gọi (trắng, `border-t`)**
- `flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-12`.
- H2 nhỏ (`text-[24px] md:text-[28px]`) "Cần gia công ống gió theo bản vẽ?" + 1 câu.
- Nhóm nút: `btn-primary` "Gửi bản vẽ báo giá" → `../lien-he/#bao-gia` · nút viền "Gọi 0903 995 595".

## JSON-LD
`AboutPage` (name, url tương đối + TODO, `about`: Organization "CÔNG TY TNHH PHÚC THỊNH KG", `areaServed`).

## KIỂM THỬ RIÊNG
- Hàng thông số 3 ô không xuống dòng xấu ở 375px. Nếu chật thì xếp thành `grid-cols-3` với chữ `text-xs`.
- Toast đọc được bằng trình đọc màn hình.
- Sách 3D không tràn ở 375px.