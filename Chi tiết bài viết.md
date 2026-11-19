# PROMPT P5 – CHI TIẾT BÀI VIẾT (3 TRANG)
page-id: `bai-viet`.
- File:
  - `tin-tuc/bang-gia-ong-gio-tham-khao/index.html`
  - `tin-tuc/chon-ong-gio-nha-xuong-kho-lanh/index.html`
  - `tin-tuc/quy-trinh-thi-cong-ong-gio/index.html`
  - ROOT `../../`
- Ba trang dùng chung `assets/css/pages/bai-viet.css` và `assets/js/pages/bai-viet.js`.

## BỐ CỤC
1. **Hero D2:**
   - Breadcrumb: Trang chủ / Tin tức / {Tiêu đề rút gọn}.
   - Nhãn chuyên mục.
   - H1.
   - Meta: `<time>` ngày (mẫu + TODO) · "Khoảng N phút đọc" (JS tính theo số từ /200).
2. **Thân bài `#noi-dung`** (trắng, `py-10 md:py-14`). Lưới `md:grid-cols-10 gap-8 lg:gap-12`:
   - `article.prose-pt md:col-span-7 min-w-0`
   - `aside` mục lục D6 `md:col-span-3`, `order-first md:order-none` (mobile: mục lục lên trước).
   - Đầu bài: ảnh bìa `figure` `aspect-[16/9]` (`tin-tuc-1..3`), `loading="eager"`.
   - Cuối bài:
     - Hộp tác giả/nguồn nhẹ: "Biên soạn: Kỹ thuật Xưởng ống gió An Giang" (`border-t pt-6 text-sm`).
     - Hàng chia sẻ: Copy link (toast "Đã sao chép liên kết"), Zalo, Facebook share URL. Nút icon 40px viền slate.
     - Hộp kêu gọi `rounded-2xl border border-slate-200 p-6` (không tô màu): "Cần báo giá theo bản vẽ?" + 2 nút "Gửi yêu cầu báo giá" (`../../lien-he/#bao-gia`) · "Chat Zalo".
3. **Bài liên quan `#lien-quan`** (bg-mist, `py-12 md:py-16`): H2 "Bài viết liên quan" + rail D3 4 thẻ (2 bài thật còn lại + 2 thẻ mẫu, có TODO), cùng kiểu thẻ "Đọc nhiều" ở trang Tin tức.

## NỘI DUNG (kiến thức chung, 700–1.000 từ/bài, có 4–6 H2 và vài H3; KHÔNG giá, KHÔNG số liệu công ty)

**1. `bang-gia-ong-gio-tham-khao`** – "Bảng giá ống gió tham khảo: các yếu tố ảnh hưởng chi phí". Chuyên mục Báo giá. KHÔNG đưa con số giá.
- Nội dung chính:
  - Giá ống gió phụ thuộc gì: vật liệu, độ dày tôn, kích thước, hình dạng, bảo ôn, phụ kiện, khối lượng, vị trí thi công.
  - Bảng khung các yếu tố, cột "Mức độ ảnh hưởng" ghi Cao / Trung bình.
  - Cách tính khối lượng m² cơ bản (công thức chu vi × chiều dài, kiến thức chung).
  - Cần chuẩn bị gì để nhận báo giá nhanh.
  - Box: "Bảng giá chi tiết: [Đang cập nhật] – liên hệ để nhận báo giá theo bản vẽ".

**2. `chon-ong-gio-nha-xuong-kho-lanh`** – "Chọn ống gió cho nhà xưởng và kho lạnh". Chuyên mục Kiến thức.
- Nội dung chính:
  - Đặc thù nhà xưởng (thông gió, hút nhiệt) và kho lạnh (bảo ôn, chống đọng sương).
  - So sánh vuông / tròn / cách nhiệt (bảng).
  - Vật liệu: tôn mạ kẽm, inox.
  - Lưu ý lắp đặt.
  - Link nội bộ tới `../../san-pham/ong-gio-cach-nhiet/` và `../../thi-cong/ong-gio-kho-lanh/`.

**3. `quy-trinh-thi-cong-ong-gio`** – "Quy trình thi công ống gió từ A đến Z". Chuyên mục Hướng dẫn.
- 5 bước (khảo sát, báo giá & phương án, gia công, lắp đặt, kiểm tra bàn giao), mỗi bước là H2 với 1–2 H3 con.
- Checklist nghiệm thu dạng `ul`.
- Link tới `../../thi-cong/`.

Mỗi bài có ít nhất 1 ảnh trong thân (dùng `dich-vu-*`, `nang-luc-*`) kèm `figcaption` chung chung, bấm mở lightbox D4.

## SEO
- `Article` JSON-LD: headline, datePublished (mẫu + TODO), image, author Organization, publisher, mainEntityOfPage.
- `BreadcrumbList`.
- Nếu routes.json chưa có title/description cho bài: đề xuất trong báo cáo.

## KIỂM THỬ RIÊNG
- Mục lục sinh đúng số H2/H3, slug không dấu, không trùng; scrollspy đúng; bấm không bị header che.
- 375px: mục lục `<details>` ở trên; bảng cuộn ngang trong khung, không tràn trang.
- Copy link có fallback khi trình duyệt không có `navigator.clipboard`.