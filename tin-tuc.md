# PROMPT P4 – TRANG TIN TỨC (DANH SÁCH)
page-id: `tin-tuc`. File: `tin-tuc/index.html` (ROOT `../`). KHÔNG sửa các trang bài viết.

## HERO (giữ HERO TỐI đang có của trang con – không dùng C1-S)
- Giữ breadcrumb, eyebrow "TIN TỨC", H1 "Tin tức & kiến thức ống gió", lead 1 câu.
- Thêm ô tìm kiếm trong hero:
  - `form role="search"`, `max-w-xl mt-8`, `input type="search"` `min-h-[52px] rounded-xl pl-12 pr-4`, nền trắng, chữ ink, icon kính lúp bên trái; nút xóa (×) hiện khi có chữ.
  - `label` ẩn "Tìm bài viết".
  - Gõ chữ (debounce 250ms) hoặc Enter thì lọc danh sách.

## DỮ LIỆU
`<script type="application/json" id="posts-data">` – 12 bài `{slug, url, tieuDe, tomTat, chuyenMuc, ngay:"YYYY-MM-DD", anh, docNhieu:boolean}`:
- 3 bài thật:
  - `bang-gia-ong-gio-tham-khao` (Báo giá)
  - `chon-ong-gio-nha-xuong-kho-lanh` (Kiến thức)
  - `quy-trinh-thi-cong-ong-gio` (Hướng dẫn)
  - url `./<slug>/`, ảnh `tin-tuc-1..3`.
- 9 bài mẫu: tiêu đề kiến thức chung (vd. "Ống gió tròn và ống gió vuông khác nhau thế nào?", "Khi nào nên dùng ống gió mềm?", "Bảo ôn ống gió kho lạnh cần lưu ý gì?", "Van gió chặn lửa dùng ở đâu?", "Cách đọc bản vẽ ống gió cơ bản", "Vệ sinh, bảo trì ống gió định kỳ", "Miệng gió khuếch tán: chọn loại nào?", "Thông gió nhà xưởng mùa nắng nóng", "Tôn mạ kẽm hay inox cho ống gió?").
  - url trỏ tạm về bài thật gần chủ đề nhất + TODO, ảnh xoay vòng, ngày mẫu + TODO.
- 4 bài có `docNhieu: true`. KHÔNG hiển thị lượt xem.
- Chuyên mục: Kiến thức · Hướng dẫn · Báo giá · Tin xưởng.

## HÀNG 1 – `#doc-nhieu` (trắng, `pt-12 md:pt-16`)
- Tiêu đề hàng: H2 nhỏ "Đọc nhiều" + nút rail ‹ ›.
- Rail D3, 4 thẻ dọc: ảnh `aspect-[16/10] rounded-xl border`, chuyên mục (chữ nhỏ `text-ocean`), H3 `line-clamp-2`, ngày `text-sm text-ink/55`. Desktop hiện đủ 4, mobile vuốt.

## HÀNG 2 – `#tat-ca` (trắng, `py-12 md:py-16`)
Lưới `lg:grid-cols-10 gap-8 lg:gap-10`.

**Trái `lg:col-span-7 min-w-0`:**
- Thanh đầu `flex items-center justify-between gap-4 pb-4 border-b border-slate-200`:
  - H2 `text-[22px]` "Tất cả bài viết" + `<span>` đếm "(12)". Đang lọc thì thêm dòng phụ "Chuyên mục: Kiến thức · Từ khóa: "…"" kèm link "Xóa lọc".
  - Dropdown sắp xếp: `<select>` có `label` ẩn, `min-h-[44px] rounded-lg border px-3`, 2 tùy chọn "Mới nhất" / "Cũ nhất".
- Danh sách 6 thẻ NGANG/trang (`divide-y divide-slate-200`), mỗi thẻ `<a> flex gap-4 sm:gap-6 py-5`:
  - Ảnh `shrink-0 w-28 sm:w-52 aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden border`.
  - Chữ `min-w-0`: chuyên mục + ngày (`text-xs`), H3 `line-clamp-2`, tóm tắt `text-sm text-ink/70 line-clamp-2` (ẩn tóm tắt dưới `sm`).
- Phân trang D5 bên dưới.
- Không có kết quả: khối trống nhẹ "Không tìm thấy bài viết phù hợp." + nút "Xem tất cả bài viết".

**Phải `lg:col-span-3`** – hộp chuyên mục:
- Từ `lg`: `rounded-2xl border border-slate-200 p-5`, sticky (bù header + 24px). Tiêu đề `<p class="font-bold text-navy">Chuyên mục</p>`.
- Danh sách nút: Tất cả, Kiến thức, Hướng dẫn, Báo giá, Tin xưởng. Mỗi nút có tên + số bài bên phải (`text-ink/45`). Active: `text-ocean font-semibold` + `aria-pressed="true"`.
- Dưới hộp: khối nhỏ "Cần tư vấn nhanh?" + nút "Chat Zalo" `w-full`.
- Dưới `lg`: hộp chuyên mục chuyển LÊN TRÊN danh sách thành hàng chip cuộn ngang (cùng dữ liệu, dùng chung trạng thái). Khối Zalo ẩn trên mobile.

## HÀNH VI (KHÔNG TẢI LẠI TRANG)
- Trạng thái `{q, cm, sx, p}` lưu vào URL `?q=&cm=&sx=&p=` bằng `history.replaceState`; mở trang đọc lại trạng thái này.
- Đang ở trạng thái mặc định (không q, cm = tất cả, p = 1): HIỆN hàng 1.
- Khi bấm chuyên mục / đổi trang / tìm kiếm / sắp xếp:
  - ẨN hàng 1 (`hidden`)
  - cuộn mượt tới đầu `#tat-ca` (có bù header)
  - chuyển focus về H2 của hàng 2 (`tabindex="-1"`)
- Về lại mặc định (bấm "Tất cả" khi không có từ khóa) thì hiện lại hàng 1.
- Tìm kiếm không phân biệt dấu/hoa thường (`normalize('NFD')`, bỏ dấu, đ→d), tìm trên tiêu đề + tóm tắt.
- Cập nhật vùng đếm bằng `aria-live="polite"`.
- `<noscript>`: danh sách link 12 bài.

## JSON-LD
`Blog` / `CollectionPage` + `ItemList` của 3 bài thật.

## KIỂM THỬ RIÊNG
- Mở `?cm=Kiến%20thức&p=1`: hàng 1 ẩn, đúng bài.
- Tìm "ong gio mem" khớp "ống gió mềm".
- 375px: thẻ ngang không tràn, phân trang không xuống dòng.
- Thứ tự Tab hợp lý.