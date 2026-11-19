# PROMPT P8 – TRANG SẢN PHẨM (DANH SÁCH)
page-id: `san-pham`. File: `san-pham/index.html` (ROOT `../`). KHÔNG sửa các trang chi tiết sản phẩm.

## HERO (giữ HERO TỐI đang có của trang con)
- Breadcrumb, eyebrow "SẢN PHẨM", H1 "Sản phẩm ống gió & phụ kiện", lead 1 câu (gia công theo bản vẽ, cung cấp miền Tây).
- KHÔNG đặt ô tìm kiếm trong hero (tìm kiếm nằm ở khu danh sách).

## DỮ LIỆU
`<script type="application/json" id="products-data">` – 9 sản phẩm `{slug, ten, nhom, thuTu, anh, moTaNgan}`:

| slug | ten | nhom |
|---|---|---|
| ong-gio-vuong | Ống gió vuông | Ống gió |
| ong-gio-tron | Ống gió tròn | Ống gió |
| ong-gio-ton | Ống gió tôn | Ống gió |
| ong-gio-cach-nhiet | Ống gió cách nhiệt | Ống gió |
| ong-gio-chong-chay | Ống gió chống cháy | Ống gió |
| ong-gio-mem | Ống gió mềm | Ống gió |
| van-gio | Van gió | Van & miệng gió |
| mieng-gio | Miệng gió | Van & miệng gió |
| mang-cap | Máng cáp | Máng cáp |

- Tên lấy theo `SITE.products` nếu khác bảng trên.
- `thuTu` 1..9 dùng cho "Mới nhất / Cũ nhất" (TODO ngày thật).
- Ảnh: file webp sản phẩm có sẵn.
- Mã sản phẩm: `[Đang cập nhật]`.

## BỐ CỤC `#danh-sach` (trắng, `py-12 md:py-16`) – lưới `lg:grid-cols-10 gap-8 lg:gap-10`

**Trái `lg:col-span-3`** – hộp danh mục (chỉ hiện từ `lg`):
- `rounded-2xl border border-slate-200 p-5`, sticky (bù header + 24px).
- Tiêu đề `<p class="font-bold text-navy">Danh mục sản phẩm</p>`.
- Danh sách nút có số đếm: Tất cả (9) · Ống gió (6) · Van & miệng gió (2) · Máng cáp (1). Dưới mục "Ống gió" có danh sách con thụt lề (6 sản phẩm, là link thẳng tới trang chi tiết, `text-sm`).
- Active: `text-ocean font-semibold`, `aria-pressed`.
- Dưới hộp: khối "Cần báo giá nhanh?" + nút "Gọi 0903 995 595" `w-full`.

**Phải `lg:col-span-7 min-w-0`:**
- Thanh công cụ `flex items-center gap-3 pb-5 border-b`:
  - Ô tìm kiếm `flex-1 min-w-0` (`type=search`, icon, `min-h-[44px]`, `label` ẩn "Tìm sản phẩm").
  - Nút "Bộ lọc" (icon + chữ, CHỈ hiện dưới `lg`, `whitespace-nowrap min-h-[44px]`).
  - `<select>` sắp xếp: Mới nhất · Cũ nhất · Tên A–Z · Tên Z–A. Dùng `localeCompare('vi')`. Trên mobile thu gọn `w-[120px]`.
- Dòng trạng thái `text-sm text-ink/55 mt-4` (`aria-live`): "Hiển thị 1–6 trên 9 sản phẩm" + chip bộ lọc đang áp dụng (có ×).
- Lưới thẻ `grid grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mt-6`, 6 sản phẩm/trang, phân trang D5 bên dưới.
- Thẻ sản phẩm `rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-slate-300`:
  - Ảnh `aspect-square bg-white object-contain p-4` (link chi tiết).
  - Thân `p-4 flex flex-col flex-1 min-w-0`:
    - nhóm `text-xs text-ink/55`
    - tên H3 `text-[15px] md:text-[17px] line-clamp-2`
    - "Mã: [Đang cập nhật]" `text-xs`
    - mô tả ngắn `text-sm line-clamp-2`, ẩn dưới `sm`
  - Chân thẻ `mt-auto pt-3 flex items-center justify-between gap-2`:
    - link "Xem chi tiết" `text-sm font-semibold text-ocean whitespace-nowrap`
    - nút icon báo giá 40×40 viền slate, `aria-label="Báo giá {tên}"`, `data-quote-product="<slug>"`, href `../lien-he/?sp=<slug>#bao-gia`
- Không có kết quả: "Không tìm thấy sản phẩm phù hợp." + "Xóa bộ lọc".

## PANEL BỘ LỌC (dưới `lg`)
- Panel trượt từ PHẢI: `role="dialog" aria-modal="true" aria-labelledby`, `w-[86%] max-w-sm h-full bg-white`, có lớp phủ `bg-navy/40`, `transform translate-x-full` → `0` (`transition` 250ms, tắt khi `reduced-motion`).
- Nội dung:
  - Đầu panel: "Bộ lọc" + nút đóng 44px.
  - Danh mục như hộp desktop (radio).
  - Chân panel cố định: "Xóa lọc" (viền) · "Áp dụng (n)" (primary), hai nút chia đôi.
- Esc / bấm lớp phủ thì đóng; giữ focus bên trong; khóa cuộn body; trả focus về nút "Bộ lọc".

## HÀNH VI
- Trạng thái `?q=&nhom=&sx=&p=` lưu bằng `history.replaceState`, mở trang đọc lại.
- Đổi lọc / tìm / sắp xếp thì về trang 1. Đổi trang thì cuộn tới đầu `#danh-sach` (bù header).
- Tìm không dấu như P4.
- `<noscript>` liệt kê 9 link sản phẩm.

## SAU DANH SÁCH
Dải kêu gọi nhẹ (bg-mist, như P2-S8): "Cần gia công theo kích thước riêng?" + "Gửi bản vẽ báo giá" · "Chat Zalo".

## JSON-LD
`CollectionPage` + `ItemList` 9 `Product` (name, url, image). KHÔNG khai báo `offers`/giá.

## KIỂM THỬ RIÊNG
- 375px: thanh công cụ 1 hàng không tràn (tìm kiếm co lại), thẻ 2 cột không vỡ.
- Panel: Tab không thoát ra ngoài.
- Mở `?nhom=Van%20%26%20mi%E1%BB%87ng%20gi%C3%B3` đúng 2 sản phẩm.
- Sắp xếp A–Z đúng thứ tự tiếng Việt.