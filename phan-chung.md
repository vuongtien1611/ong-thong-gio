# PHẦN CHUNG – DỰ ÁN WEBSITE "XƯỞNG SẢN XUẤT ỐNG GIÓ AN GIANG" (CÔNG TY TNHH PHÚC THỊNH KG)

Bạn là 1 trong nhiều agent chạy SONG SONG, mỗi agent dựng 1 trang. Tuân thủ tuyệt đối quyền sở hữu file để không đè việc của agent khác.

## A. QUYỀN SỞ HỮU FILE (BẮT BUỘC)
- CHỈ được tạo/sửa:
  1. file HTML của trang mình (ghi trong prompt trang)
  2. `assets/css/pages/<page-id>.css`
  3. `assets/js/pages/<page-id>.js`
  4. `BAO-CAO-<PAGE-ID>.md`
  5. ảnh chụp trong `_kiem-thu/`
  6. ghi thêm (append) vào `CHO-XAC-NHAN.md` dưới tiêu đề `## <PAGE-ID>`
- TUYỆT ĐỐI KHÔNG sửa: `index.html`, `lien-he/index.html`, `gioi-thieu/index.html`, `assets/js/main.js`, `assets/css/style.css`, `assets/js/tailwind.config.js`, `tools/partials/*`, `tools/routes.json`, `sitemap.xml`, mọi file của trang khác.
- KHÔNG sửa nội dung giữa marker `<!-- PARTIAL:* START/END -->` và `<!-- META START/END -->`. Gắn CSS riêng bằng `<link rel="stylesheet" href="{ROOT}assets/css/pages/<page-id>.css">` ngay SAU `<!-- META END -->`. Gắn JS riêng bằng `<script src="{ROOT}assets/js/pages/<page-id>.js" defer></script>` trước `</body>`, sau script `main.js`. `{ROOT}` = `""` / `"../"` / `"../../"` theo cấp thư mục.
- Cần cập nhật `routes.json` (status, description)? Ghi đề xuất vào báo cáo mục "ĐỀ XUẤT ROUTES", agent tổng hợp sẽ áp dụng.
- JS riêng: bọc IIFE, tự thoát nếu không thấy phần tử gốc; không khai báo biến toàn cục (trừ khi ghi rõ). Được dùng `window.SITE`, `window.prefillQuote` nếu có (kiểm tra tồn tại trước khi gọi).
- Trước khi sửa: đọc `KHAO-SAT.md`, `BAO-CAO-BUOC-0*.md`, `gioi-thieu/index.html` (mẫu hero tuyên ngôn, giọng văn), `lien-he/index.html` (mẫu form). Tìm code theo `id`/class, không theo số dòng.

## B. THƯƠNG HIỆU & NỘI DUNG
- Thương hiệu "Xưởng sản xuất ống gió An Giang" – CÔNG TY TNHH PHÚC THỊNH KG – phục vụ An Giang & miền Tây.
- Hotline/Zalo: 0903 995 595 (`tel:0903995595`, `https://zalo.me/0903995595`).
- Khu vực: An Giang, Cần Thơ, Đồng Tháp, Vĩnh Long, Cà Mau, Rạch Giá / Phú Quốc (An Giang). KHÔNG viết "Kiên Giang".
- KHÔNG BỊA: số năm, số dự án, %, ISO/chứng nhận, "24/7", thời gian giao hàng, tên dự án/khách hàng, địa chỉ, email, MST, lượt xem, giá.
  - Thông tin chưa có: hiển thị `[Đang cập nhật]` + `<!-- TODO: CHỜ KHÁCH XÁC NHẬN – ... -->`.
  - Dữ liệu minh họa (bài/dự án/ảnh mẫu): đánh dấu `<!-- TODO: DỮ LIỆU MẪU -->`, ghi vào `CHO-XAC-NHAN.md`.
- Mô tả kỹ thuật chỉ là kiến thức chung về hạng mục/vật tư; không khẳng định năng lực cụ thể của công ty.
- Văn phong: tiếng Việt, thân thiện, ngắn, rõ; câu ≤ 25 từ; không sáo rỗng.

## C. QUY CHUẨN GIAO DIỆN (60/30/10, TỐI GIẢN)
- Màu:
  - Nền: `white`, `bg-mist`.
  - Chữ: `text-navy` (tiêu đề), `text-ink` / `text-ink/70` (nội dung), `text-ink/55` (phụ).
  - `ocean` CHỈ dùng cho link, nút chính, icon nhỏ, trạng thái active. Không tô nền thẻ bằng màu chủ đạo.
  - Không gradient (trừ hero tối có sẵn), không `aqua` trên nền sáng, không `amber`.
- Phân tách khối bằng khoảng trắng và `border-slate-200`. Thẻ: `rounded-xl` / `rounded-2xl`, viền mảnh, không đổ bóng đậm (cùng lắm `hover:shadow-sm`).
- Container `max-w-container mx-auto px-5 md:px-8`. Section `py-14 md:py-20`.
- Chữ:
  - H2 `text-[26px] md:text-[34px] font-extrabold tracking-tight text-navy leading-tight [text-wrap:balance]`
  - H3 `text-[17px] font-bold text-navy`
  - Eyebrow `text-xs font-bold uppercase tracking-[.2em] text-ink/55`
  - Nội dung `text-[15px] md:text-base leading-relaxed text-ink/70`
- Chống vỡ (BẮT BUỘC):
  - Nút `inline-flex items-center justify-center whitespace-nowrap min-h-[44px] px-5`, nhãn ≤ 22 ký tự.
  - Nhóm nút: `flex flex-col sm:flex-row gap-3`; nút `w-full sm:w-auto` trên mobile.
  - Mọi con grid/flex chứa chữ có `min-w-0`. Tiêu đề thẻ `line-clamp-2`, mô tả `line-clamp-2` / `line-clamp-3`.
  - Ảnh trong khung `aspect-*` + `object-cover` (sản phẩm: `object-contain bg-white p-4`), có `width`/`height`/`alt`/`loading="lazy"` (trừ ảnh đầu trang).
  - Không `100vw`, không chiều rộng cố định > 320px trên mobile. Vùng chạm ≥ 44px.
  - Breakpoint: sm 640, md 768, lg 1024, xl 1280.
- Mọi section `aria-labelledby`. Một H1 duy nhất. Focus ring rõ ràng (`focus-visible:ring-2 ring-ocean/40`). Đủ chạy với `prefers-reduced-motion`.
- Bù header khi cuộn tới anchor: dùng giá trị đang có trong dự án (xem lien-he / gioi-thieu); nếu không có thì `scroll-margin-top: 96px`.
- Header có `data-header="solid"` như các trang con khác.

## D. COMPONENT DÙNG CHUNG – LÀM ĐÚNG TÊN CLASS ĐỂ AGENT TỔNG HỢP GỘP SAU
Viết CSS/JS của component trong file riêng của trang, nhưng ĐẶT ĐÚNG TÊN dưới đây, và đặt CSS/JS của mỗi component giữa comment `/* == COMPONENT: tên == */` … `/* == END == */`.

**D1. Hero tuyên ngôn C1-S** (trang thương hiệu). Nếu trang chưa có thì dựng đúng cấu trúc:
```html
<section class="hero-slogan relative overflow-hidden bg-mist border-b border-slate-200" aria-labelledby="page-title">
  <div class="hero-slogan-grid" aria-hidden="true"></div>
  <div class="relative max-w-container mx-auto px-5 md:px-8 pt-10 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
    <nav aria-label="Breadcrumb" class="text-sm text-ink/55">…</nav>
    <p class="mt-8 text-xs font-bold uppercase tracking-[.2em] text-ink/55">EYEBROW</p>
    <h1 id="page-title" class="mt-4 max-w-[20ch] text-[32px] sm:text-[42px] lg:text-[56px] xl:text-[60px] leading-[1.1] font-extrabold tracking-tight text-navy [text-wrap:balance]">… <span class="hl-slogan">cụm nổi bật</span> …</h1>
    <p class="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-ink/70">Lead</p>
    <nav aria-label="Nội dung trang" class="mt-10 pt-6 border-t border-slate-200"><ul class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">…link nhảy nhanh…</ul></nav>
  </div>
</section>
```
```css
.hero-slogan-grid{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(3,4,94,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(3,4,94,.045) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(ellipse 70% 80% at 80% 20%,#000 30%,transparent 75%);mask-image:radial-gradient(ellipse 70% 80% at 80% 20%,#000 30%,transparent 75%);}
.hl-slogan{color:var(--ocean,#0277B6);background-image:linear-gradient(rgba(2,119,182,.14),rgba(2,119,182,.14));background-repeat:no-repeat;background-position:0 88%;background-size:100% .32em;-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 .06em;}
@media (prefers-reduced-motion:no-preference){.hl-slogan{background-size:0% .32em;animation:hlSloganDraw .9s .25s cubic-bezier(.22,1,.36,1) forwards;}@keyframes hlSloganDraw{to{background-size:100% .32em}}}
```
Nếu `style.css` đã có các class này thì KHÔNG khai báo lại.

**D2. Hero chi tiết `.hero-detail`** (trang chi tiết bài viết, dự án, dịch vụ). Nền sáng, gọn:
- Thẻ: `section.hero-detail bg-mist border-b border-slate-200`, padding `pt-8 pb-10 md:pt-12 md:pb-12`.
- Nội dung:
  1. Breadcrumb (`text-sm text-ink/55`, mục cuối `aria-current="page"`, `truncate max-w-[60vw]`).
  2. Nhãn chuyên mục `text-xs font-bold uppercase tracking-[.2em] text-ocean` (một dòng chữ, không pill).
  3. H1 `mt-3 max-w-[28ch] text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.15] font-extrabold text-navy [text-wrap:balance]`.
  4. Dòng meta `mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/55`: `<time datetime>` + thời gian đọc / loại.

**D3. Card rail `.rail`** (1 hàng, mọi kích thước):
- Khung: `.rail-wrap{position:relative}`; tiêu đề + 2 nút ‹ › ở góc phải (`.rail-btn` tròn 40px, viền slate, ẩn dưới `md`, `disabled` ở đầu/cuối).
- Track: `.rail{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}` và `.rail::-webkit-scrollbar{display:none}`.
- Item: `.rail > *{scroll-snap-align:start;flex:0 0 78%}`; `sm` 46%; `md` 31%; `lg` `calc((100% - 48px)/4)` (đúng 4 thẻ hiện đủ trên desktop).
- JS: nút cuộn đúng 1 thẻ (`scrollBy` = chiều rộng item + gap), cập nhật `disabled` khi `scroll`, hỗ trợ bàn phím.

**D4. Lightbox `[data-lightbox="nhóm"]`**:
- Ảnh/nút có `data-lightbox="nhom"`, `data-src` (ảnh lớn), `data-caption`.
- Hộp thoại `role="dialog" aria-modal="true"`, nền `bg-navy/90`, ảnh giữa màn `max-h-[85vh] max-w-[92vw] object-contain`, chú thích + "3 / 8" phía dưới.
- Nút Đóng / ‹ / › (44px).
- Hành vi: Esc đóng; ← → chuyển ảnh; vuốt trên mobile; bấm nền thì đóng; giữ focus bên trong; trả focus về phần tử mở; khóa cuộn `body`.
- Tạo DOM 1 lần bằng JS; một trang có nhiều nhóm thì mỗi nhóm điều hướng riêng.

**D5. Phân trang đầy đủ `.pager`**:
- `nav aria-label="Phân trang"` chứa: « (đầu), ‹ (trước), số trang có rút gọn `1 … 4 5 6 … 12` (luôn hiện trang đầu, trang cuối, trang hiện tại ±1), › (sau), » (cuối).
- Nút 40×40, `rounded-lg border border-slate-200`. Trang hiện tại: `bg-navy text-white` + `aria-current="page"`. Nút không dùng được: `disabled opacity-40`.
- Mobile < 400px: ẩn « » để không xuống dòng (`flex-nowrap`, có thể cuộn ngang).

**D6. Mục lục `.toc`** (trang chi tiết):
- JS quét `h2, h3` trong `.prose-pt`, gán `id` = slug không dấu (đ→d, bỏ ký tự đặc biệt, trùng thì thêm `-2`), dựng danh sách lồng (h3 thụt vào `pl-4`).
- Hộp: `rounded-2xl border border-slate-200 bg-white p-5`, tiêu đề "Mục lục" (`<p>` đậm, không phải heading).
- Từ `md`: `position:sticky; top: <bù header> + 24px; max-h-[calc(100vh-140px)] overflow-auto`.
- Scrollspy bằng `IntersectionObserver`: mục đang đọc `text-ocean font-semibold`, viền trái `border-l-2 border-ocean`.
- Bấm vào mục: cuộn mượt, có bù header, cập nhật hash bằng `history.replaceState`.
- Mobile: hộp nằm TRƯỚC nội dung, là `<details open>` có thể thu gọn. Tablet (`md`) trở lên bố cục giống desktop.

**D7. Văn bản bài viết `.prose-pt`** (bài viết, dự án, dịch vụ, mô tả sản phẩm – phải giống hệt nhau):
```css
.prose-pt{color:rgb(15 23 42 / .8);font-size:16px;line-height:1.8;overflow-wrap:anywhere}
.prose-pt > * + *{margin-top:1.1em}
.prose-pt h2{font-size:24px;line-height:1.3;font-weight:800;color:#03045E;margin-top:2em;scroll-margin-top:110px}
.prose-pt h3{font-size:19px;line-height:1.4;font-weight:700;color:#03045E;margin-top:1.6em;scroll-margin-top:110px}
.prose-pt a{color:#0277B6;text-decoration:underline;text-underline-offset:3px}
.prose-pt ul,.prose-pt ol{padding-left:1.3em}.prose-pt ul{list-style:disc}.prose-pt ol{list-style:decimal}
.prose-pt li + li{margin-top:.4em}.prose-pt li::marker{color:#0277B6}
.prose-pt img,.prose-pt figure{border-radius:14px;border:1px solid #e2e8f0;width:100%;height:auto}
.prose-pt figcaption{font-size:14px;color:rgb(15 23 42 / .55);margin-top:.5em;text-align:center}
.prose-pt blockquote{border-left:3px solid #0277B6;padding:.2em 0 .2em 1em;color:#03045E;font-weight:600}
.prose-pt table{width:100%;border-collapse:collapse;font-size:15px;display:block;overflow-x:auto}
.prose-pt th,.prose-pt td{border:1px solid #e2e8f0;padding:10px 12px;text-align:left;vertical-align:top}
.prose-pt th{background:#f8fafc;color:#03045E;font-weight:700;white-space:nowrap}
@media (min-width:768px){.prose-pt{font-size:17px}.prose-pt h2{font-size:28px}.prose-pt h3{font-size:21px}}
```
Thay mã màu bằng biến/màu Tailwind của dự án nếu có sẵn.

**D8. Khối báo giá** (chỉ dùng khi prompt trang yêu cầu):
- CHÉP NGUYÊN VĂN `section#bao-gia` từ `lien-he/index.html` (chỉ đọc, KHÔNG sửa file gốc).
- Sửa đường dẫn tương đối cho đúng cấp. Giữ mọi `id` để `main.js` hoạt động. Chỉ đổi tiêu đề form theo prompt.

## E. KIỂM THỬ & BÁO CÁO (mọi trang)
- Kiểm ở 375 / 768 / 1024 / 1280 / 1440px:
  - 0 lỗi console, 0 tràn ngang (`document.documentElement.scrollWidth <= innerWidth`)
  - nút cao ≤ 48px (không xuống dòng)
  - không chữ bị cắt ngoài `line-clamp`
- Mọi link nội bộ trỏ tới file có thật. Ảnh không 404.
- `node tools/sync-layout.mjs --check` vẫn 0 lệch. `git diff --stat` chỉ gồm file mình được phép sửa.
- Chụp toàn trang: `_kiem-thu/<page-id>-375.png`, `_kiem-thu/<page-id>-1440.png`.
- `BAO-CAO-<PAGE-ID>.md` gồm:
  - file đã tạo/sửa
  - các section
  - ảnh dùng / ảnh thiếu
  - dữ liệu mẫu cần thay
  - CSS/JS component (liệt kê tên)
  - số liệu kiểm thử
  - ĐỀ XUẤT ROUTES (status, description 140–160 ký tự)
  - dòng cuối `HOÀN TẤT <PAGE-ID>`
- Commit tiền tố `<page-id>:`.