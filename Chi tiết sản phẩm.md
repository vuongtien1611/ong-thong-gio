# PROMPT P9 – CHI TIẾT SẢN PHẨM (9 TRANG)
page-id: `chi-tiet-san-pham`.
- File `san-pham/<slug>/index.html` (ROOT `../../`), 9 slug: ong-gio-vuong, ong-gio-tron, ong-gio-ton, ong-gio-cach-nhiet, ong-gio-chong-chay, ong-gio-mem, van-gio, mieng-gio, mang-cap.
- Dùng chung `assets/css/pages/chi-tiet-san-pham.css` và `assets/js/pages/chi-tiet-san-pham.js`.
- Sinh 9 trang bằng `tools/build-san-pham.mjs` (dữ liệu nằm trong script). Script CHỈ ghi 9 file trên, giữ nguyên PARTIAL/META, chạy lại không đổi kết quả.

## BỐ CỤC
**1. Breadcrumb** (không hero):
- Dải `bg-mist border-b border-slate-200 py-4`: Trang chủ / Sản phẩm / {Nhóm} / {Tên}.
- Mobile: rút gọn bằng `truncate`, không xuống quá 2 dòng.

**2. Khối chính** (trắng, `py-8 md:py-12`), lưới `lg:grid-cols-10 gap-8 lg:gap-12`.

**Trái `lg:col-span-4` – gallery:**
- Ảnh lớn `aspect-square rounded-2xl border bg-white object-contain p-6`.
  - Bấm vào thì mở lightbox D4 (nhóm "sp") tại ảnh đang xem; con trỏ `zoom-in`.
  - Nút ‹ › 40px tròn nền trắng/90 viền, nằm giữa 2 mép, CHỈ hiện khi có > 1 ảnh.
  - Chỉ số "2 / 6" góc dưới phải `text-xs`.
  - Vuốt trên mobile để đổi ảnh.
- Dải thumbnail 1 hàng `mt-3 grid grid-cols-5 gap-2`:
  - Mỗi ô `aspect-square rounded-lg border overflow-hidden`; ô đang chọn `border-ocean ring-1 ring-ocean`.
  - Nếu ảnh > 5: ô thứ 5 hiện ảnh thứ 5 phủ lớp `bg-navy/60` + chữ "+n" trắng (n = số ảnh còn lại), bấm vào thì mở lightbox tại ảnh thứ 5.
  - Thumbnail là `<button>` có `aria-label="Xem ảnh 3"`.
- Ảnh mỗi sản phẩm: ảnh sản phẩm chính + ảnh minh họa có sẵn (`nang-luc-*`, `anh-nha-xuong-lon`, `dich-vu-*` phù hợp) để đủ 6–7 ảnh, ghi TODO "ảnh minh họa – chờ ảnh sản phẩm thật".

**Phải `lg:col-span-6 min-w-0` – thông tin:**
- Nhóm sản phẩm `text-xs font-bold uppercase tracking-[.16em] text-ink/55`.
- H1 `text-[26px] md:text-[34px] font-extrabold text-navy leading-tight`.
- Bảng meta nhỏ `dl` 2 cột `mt-4 border-y border-slate-200 divide-y` (mỗi hàng `flex justify-between py-3 text-sm`):
  - Mã sản phẩm: `[Đang cập nhật]`
  - Thương hiệu: `Phúc Thịnh KG` + TODO xác nhận
  - Xuất xứ: "Gia công tại xưởng An Giang"
  - Tình trạng: "Gia công theo đơn"
- Mô tả ngắn 2–3 câu `text-ink/70`.
- 3–4 điểm nổi bật `ul` có ✓ `text-ocean` (kiến thức chung về loại sản phẩm, không số liệu cam kết).
- Nhóm CTA `mt-6 grid sm:grid-cols-2 gap-3`:
  - `btn-primary` "Gọi 0903 995 595" (`tel:`) + icon điện thoại.
  - Nút Zalo "Chat Zalo" (viền, icon `zalo-icon.svg`).
  - Hàng dưới `sm:col-span-2`: nút viền "Nhận báo giá theo bản vẽ", `data-quote-product="<slug>"`, href `../../lien-he/?sp=<slug>#bao-gia`.

  Tất cả `whitespace-nowrap min-h-[48px] w-full`.
- Dòng phụ `text-sm text-ink/55 mt-4`: "Giao hàng khu vực An Giang & miền Tây."

**3. Khối Mô tả / Thông số `#chi-tiet`** (trắng, `pb-14`), hộp `rounded-2xl border border-slate-200`:
- **Desktop (`lg+`):** tab.
  - `div role="tablist"`, 2 `button role="tab"` "Mô tả sản phẩm" / "Thông số kỹ thuật", `aria-selected`, `aria-controls`. Tab active có gạch chân `border-b-2 border-ocean text-navy`.
  - Phím ← → chuyển tab.
  - Panel `role="tabpanel" p-6 md:p-8`.
- **Mobile / tablet (< `lg`):** không có tab.
  - Hai phần xếp chồng, ngăn bằng `border-t`. Nhãn mỗi phần là `<p class="text-base font-bold text-navy">` (KHÔNG dùng heading).
  - Mỗi phần thu gọn `max-h-[320px] overflow-hidden` + lớp mờ dần ở đáy + nút "Xem thêm ▾" / "Thu gọn ▴" (`aria-expanded`).
  - Phần ngắn hơn 320px thì không hiện nút.
- Cùng một DOM cho cả hai chế độ (JS đổi chế độ theo `matchMedia('(min-width:1024px)')`). Không nhân đôi nội dung.
- Nội dung Mô tả dùng `.prose-pt` (D7) – 300–500 từ kiến thức chung: cấu tạo, vật liệu, ứng dụng, lưu ý lựa chọn. Có thể có H3 bên trong.
- Thông số: bảng `.prose-pt table` 2 cột. Các hàng (tùy sản phẩm): Vật liệu, Độ dày, Kích thước, Kiểu kết nối, Bảo ôn, Bề mặt, Ứng dụng.
  - Chỉ điền giá trị dạng chung ("Tôn mạ kẽm / inox theo yêu cầu", "Theo bản vẽ").
  - Không chắc thì ghi `[Đang cập nhật]`.
  - KHÔNG bịa con số cụ thể.
  - Dưới bảng ghi "Thông số chi tiết theo bản vẽ và yêu cầu của từng công trình."

**4. Sản phẩm liên quan `#lien-quan`** (bg-mist):
- H2 "Sản phẩm liên quan" + nút rail ‹ › + link "Xem tất cả" → `../`.
- Rail D3 đúng 4 thẻ sản phẩm (ưu tiên cùng nhóm, không chứa sản phẩm đang xem), thẻ cùng kiểu P8: ảnh vuông `object-contain`, tên, link.

## SEO
- `Product` JSON-LD: name, image[], description, brand "Phúc Thịnh KG" (TODO), sku chưa có thì bỏ, manufacturer Organization. KHÔNG có `offers`, `aggregateRating`, `review`.
- `BreadcrumbList`.
- Đề xuất title/description 9 route trong báo cáo.

## KIỂM THỬ RIÊNG
- Gallery: ‹ › / thumbnail / vuốt đồng bộ chỉ số; ô "+n" mở đúng ảnh; lightbox chạy được bằng bàn phím.
- 1024px trở lên: tab chạy; < 1024: hai phần xếp chồng có "Xem thêm"; thay đổi cỡ cửa sổ qua lại không lỗi.
- 375px: 3 nút CTA không xuống dòng chữ, khung ảnh không tràn.
- `?sp=<slug>` sang Liên hệ chọn đúng sản phẩm (nếu `main.js` hỗ trợ).