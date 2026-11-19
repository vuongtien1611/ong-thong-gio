# BÁO CÁO TRIỂN KHAI TRANG DỰ ÁN TỔNG (DANH SÁCH) - `du-an/index.html`

> **Mã trang (page-id):** `du-an`  
> **Tệp chính:** `du-an/index.html` (ROOT: `../`)  
> **Thời điểm thực hiện:** 2026-11-19  
> **Người thực hiện:** AGENT 3 - CHUYÊN TRÁCH TRANG DỰ ÁN TỔNG  

---

## 1. FILE ĐÃ TẠO VÀ CHỈNH SỬA

| STT | Tệp tin | Thao tác | Mô tả |
|:---:|:---|:---:|:---|
| 1 | `du-an/index.html` | Cập nhật | Giữ nguyên 100% Hero C1-S có ảnh nền `du-an-1.webp`; thay thế phần stub container thành các khối S2, S3, S4; nhúng CSS/JS riêng và Schema JSON-LD |
| 2 | `assets/css/pages/du-an.css` | Tạo mới | Định kiểu component phân trang D5 (`.pager`, `.pager-btn`, `.pager-btn-jump`), thanh chip cuộn ngang, bù header `scroll-margin-top: 96px` |
| 3 | `assets/js/pages/du-an.js` | Tạo mới | Quản lý state lọc loại công trình, phân trang D5 (6 thẻ/trang), đồng bộ URL qua `history.replaceState`, cuộn mượt bù header, hỗ trợ `popstate` |
| 4 | `_kiem-thu/du-an-375.png` | Tạo mới | Ảnh chụp toàn màn hình viewport mobile 375px (375x5765px) |
| 5 | `_kiem-thu/du-an-1440.png` | Tạo mới | Ảnh chụp toàn màn hình viewport desktop 1440px (1440x3319px) |
| 6 | `CHO-XAC-NHAN.md` | Bổ sung | Ghi chú mục `## du-an` về 9 dữ liệu dự án mẫu và hình ảnh công trình chờ khách hàng cung cấp dữ liệu thật |
| 7 | `BAO-CAO-DU-AN.md` | Tạo mới | Báo cáo chi tiết các hạng mục triển khai, số liệu kiểm thử và đề xuất routes |

*Ghi chú tuân thủ ranh giới:* Tuyệt đối không chỉnh sửa `du-an/du-an-mau/**`, `index.html`, `lien-he/index.html`, `gioi-thieu/index.html`, `san-pham/**`, `thi-cong/**`, `tin-tuc/**`, `nang-luc-san-xuat/**`, `assets/css/style.css`, `assets/js/main.js`, `tools/routes.json`, `tools/partials/*`, `sitemap.xml`.

---

## 2. CÁC SECTION TRÊN TRANG

### 2.1. Hero C1-S (GIỮ NGUYÊN HOÀN TOÀN)
- **Cấu trúc:** Giữ nguyên vẹn markup `<section class="hero-slogan relative ...">` gồm breadcrumb, eyebrow `DỰ ÁN – CÔNG TRÌNH`, H1 "Đồng hành cùng <span class="hl-slogan">công trình miền Tây</span>", đoạn lead giới thiệu và khối hình ảnh nền bên phải `hero-slogan-media` (`du-an-1.webp` kèm lớp phủ gradient làm mờ êm dịu chuyển tiếp sang trái).

### 2.2. S2: `#danh-sach` (Nền trắng)
- **Đầu khối:** Tiêu đề H2 "Dự án tiêu biểu", nhãn phụ `DANH MỤC CÔNG TRÌNH`, ghi chú minh họa `<!-- TODO: DỮ LIỆU MẪU -->` ("Hình ảnh và nội dung đang là dữ liệu minh họa."), badge đếm số lượng hiển thị ("Hiển thị 9 dự án" có `aria-live="polite"`).
- **Thanh chip lọc loại công trình:** 1 hàng cuộn ngang mượt mà trên mobile (`scrollbar-none`), gồm 6 chip:
  1. Tất cả (`data-loai="all"`)
  2. Nhà xưởng (`data-loai="nha-xuong"`)
  3. Kho lạnh (`data-loai="kho-lanh"`)
  4. Văn phòng – Tòa nhà (`data-loai="van-phong-toa-nha"`)
  5. Nhà hàng – Khách sạn (`data-loai="nha-hang-khach-san"`)
  6. Bệnh viện – Trường học (`data-loai="benh-vien-truong-hoc"`)
- **Lưới dự án:** Responsive `grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10`, hiển thị tối đa 6 thẻ/trang. Thẻ dự án bọc bằng link `<a>` toàn diện, hover phóng nhẹ ảnh `scale-[1.03]`, đổi màu tiêu đề sang `text-ocean`, link "Xem dự án →" trỏ `./du-an-mau/`.
- **Dữ liệu JSON `#du-an-data`:** Chứa 9 dự án mẫu tuân thủ nghiêm ngặt quy tắc không bịa tên chủ đầu tư/địa chỉ (chỉ đặt tên theo loại hạng mục kỹ thuật).
- **Trạng thái rỗng (`#du-an-empty`):** Hiển thị khi danh mục lọc không có thẻ, kèm nút "Xem tất cả dự án" để reset bộ lọc.
- **Phân trang D5 (`.pager`):** Nút kích thước 40x40px, hiển thị « (đầu), ‹ (trước), số trang có rút gọn (`1 2`), › (sau), » (cuối). Tự động ẩn trên mobile hẹp < 400px đối với nút « » để tránh rớt dòng.
- **Noscript Fallback:** Khối `<noscript>` cung cấp sẵn danh sách dự án cho bot tìm kiếm và người dùng tắt JavaScript.

### 2.3. S3: `#hang-muc` (Nền `bg-mist`)
- **Nội dung:** Tiêu đề H2 "Hạng mục thường triển khai", đoạn lead giới thiệu.
- **Danh sách 5 hàng dịch vụ:** Bố cục `divide-y divide-slate-200 border-y bg-white rounded-2xl`, mỗi hàng gồm số thứ tự `01`–`05` + H3 tên dịch vụ + liên kết "Xem dịch vụ →" trỏ tới các trang con `thi-cong/`:
  1. `01` Thi công ống gió điều hòa → `../thi-cong/ong-gio-dieu-hoa/`
  2. `02` Hệ thống thông gió & hút khói → `../thi-cong/thong-gio-hut-khoi/`
  3. `03` Chống cháy tạo áp cầu thang → `../thi-cong/chong-chay-tao-ap/`
  4. `04` Ống gió kho lạnh & chế biến → `../thi-cong/ong-gio-kho-lanh/`
  5. `05` Bảo trì & cải tạo hệ thống → `../thi-cong/bao-tri-cai-tao/`
- **Chống vỡ mobile:** Ẩn nhãn chữ "Xem dịch vụ" trên màn hình nhỏ `<640px`, chỉ giữ lại icon mũi tên để bảo toàn dòng không bị ngắt quãng.

### 2.4. S4: `#lien-he-du-an` (Nền trắng, viền `border-t`)
- **Nội dung:** Tiêu đề H2 "Bạn có công trình cần tư vấn?", eyebrow `KẾT NỐI KỸ THUẬT`, đoạn mô tả ngắn gọn rõ ràng.
- **Hành động CTA:**
  - Nút chính "Gửi yêu cầu báo giá" (`btn-primary`) trỏ tới `../lien-he/#bao-gia`.
  - Nút phụ "Chat Zalo" (`btn-zalo-ptkg`) trỏ tới `https://zalo.me/0903995595`.

### 2.5. Cấu trúc dữ liệu có cấu trúc (Schema JSON-LD)
- Nhúng `CollectionPage` kết hợp `ItemList` liệt kê 9 dự án mẫu đặt ngay sau `<!-- META END -->` trong thẻ `<head>`.

---

## 3. HÌNH ẢNH SỬ DỤNG & TÌNH TRẠNG ẢNH

- **Ảnh sử dụng trên trang:**
  - `../assets/images/du-an-1.webp`: Dùng cho Hero media layer và Dự án 1 (Hệ thống thông gió nhà xưởng sản xuất).
  - `../assets/images/du-an-2.webp`: Dự án 2 (Ống gió bảo ôn kho lạnh thủy sản).
  - `../assets/images/du-an-3.webp`: Dự án 3 (Ống gió điều hòa văn phòng).
  - `../assets/images/du-an-4.webp`: Dự án 4 (Hút khói – tạo áp cầu thang tòa nhà).
  - `../assets/images/dich-vu-1.webp`: Dự án 5 (Ống gió bếp nhà hàng).
  - `../assets/images/dich-vu-2.webp`: Dự án 6 (Thông gió tầng hầm).
  - `../assets/images/dich-vu-3.webp`: Dự án 7 (Cải tạo hệ thống ống gió hiện hữu).
  - `../assets/images/dich-vu-4.webp`: Dự án 8 (Ống gió phòng sạch).
  - `../assets/images/dich-vu-5.webp`: Dự án 9 (Ống gió khu khám bệnh).
- **Ảnh thiếu (404):** **0** ảnh thiếu. Tất cả 9 tệp ảnh đều có thật trong `assets/images/` với tỷ lệ khung hình 4:3 chuẩn xác.

---

## 4. DỮ LIỆU MẪU CẦN KHÁCH HÀNG THAY THẾ (TODO)

Đã ghi chú trực tiếp trong mã nguồn HTML bằng comment `<!-- TODO: DỮ LIỆU MẪU ... -->` và cập nhật vào `CHO-XAC-NHAN.md`:
1. **Dữ liệu 9 công trình dự án:** Hiện đang dùng dữ liệu kỹ thuật giả định (không có tên chủ đầu tư/địa chỉ cụ thể). Cần khách hàng cung cấp danh sách công trình thực tế đã cung cấp vật tư/thi công tại An Giang và miền Tây.
2. **Hình ảnh công trình thực tế:** Đang tận dụng các ảnh chất lượng cao có sẵn. Khách hàng có thể bổ sung ảnh chụp thực tế tại công trình để nâng cao tính trực quan.

---

## 5. CSS/JS COMPONENT ĐÃ DỰNG

- **`/* == COMPONENT: pager == */`**:
  - CSS trong `assets/css/pages/du-an.css`: Quy chuẩn nút phân trang kích thước cố định 40x40px, trạng thái active (`bg-navy text-white`), disabled (`opacity-40 pointer-events-none`), dấu ba chấm rút gọn `.pager-ellipsis`, media query ẩn nút nhảy « » trên mobile hẹp <400px.
  - JS trong `assets/js/pages/du-an.js`: Tự động tính toán số trang, thuật toán rút gọn dải trang (luôn hiện trang 1, trang cuối và trang hiện tại ±1), điều phối chuyển trang mượt mà kết hợp cuộn bù header `scroll-margin-top: 96px`.

---

## 6. SỐ LIỆU KIỂM THỬ THỰC TẾ

Đã chạy qua hai bộ kiểm thử tự động độc lập: bộ kiểm thử chuyên sâu `test_du_an.py` và bộ kiểm thử hồi quy toàn trang `test-hero-slogan.py`.

| Tiêu chí kiểm thử | Kích thước / Kịch bản | Kết quả | Trạng thái |
|:---|:---:|:---:|:---:|
| **Console Errors** | 375, 768, 1024, 1280, 1440px | 0 lỗi SEVERE | **ĐẠT** |
| **Tràn ngang màn hình** | 375px (`scrollWidth: 375` vs `innerWidth: 375`) | Không tràn ngang | **ĐẠT** |
| **Tràn ngang màn hình** | 768px (`scrollWidth: 753` vs `innerWidth: 768`) | Không tràn ngang | **ĐẠT** |
| **Tràn ngang màn hình** | 1024px (`scrollWidth: 1009` vs `innerWidth: 1024`) | Không tràn ngang | **ĐẠT** |
| **Tràn ngang màn hình** | 1280px (`scrollWidth: 1265` vs `innerWidth: 1280`) | Không tràn ngang | **ĐẠT** |
| **Tràn ngang màn hình** | 1440px (`scrollWidth: 1425` vs `innerWidth: 1440`) | Không tràn ngang | **ĐẠT** |
| **Chiều cao nút bấm** | Nút CTA, Chip, Pager (toàn bộ các breakpoint) | Chiều cao <= 48px, không rớt dòng | **ĐẠT** |
| **Tương tác Phân trang D5** | Bấm trang 2 (3 thẻ còn lại) | Render 3 thẻ, URL thành `?p=2` | **ĐẠT** |
| **Tương tác Lọc chip** | Bấm chip "Văn phòng – Tòa nhà" (3 thẻ) | Render đúng 3 thẻ, ẩn pager, URL `?loai=van-phong-toa-nha` | **ĐẠT** |
| **Tương tác Lọc chip** | Bấm chip "Kho lạnh" (1 thẻ) | Render đúng 1 thẻ, ẩn pager | **ĐẠT** |
| **Reset bộ lọc** | Bấm chip "Tất cả" | Render lại 6 thẻ trang 1, URL reset sạch | **ĐẠT** |
| **Truy cập trực tiếp URL** | Mở trực tiếp `?loai=nha-xuong` | Tự động kích hoạt chip Nhà xưởng, hiện 2 thẻ | **ĐẠT** |
| **Liên kết Hạng mục S3** | 5 hàng dịch vụ trỏ `../thi-cong/<slug>/` | Cả 5 slug đều trỏ tới tệp/thư mục có thật | **ĐẠT** |
| **Liên kết CTA S4** | Nút Báo giá & Nút Chat Zalo | Trỏ đúng `../lien-he/#bao-gia` và Zalo | **ĐẠT** |
| **Kiểm tra Layout Sync** | `node tools/sync-layout.mjs --check` | 0 file lệch drift | **ĐẠT** |
| **Kiểm tra Hồi quy Hero** | `python tools/test-hero-slogan.py` | 100% Passed (4 trang) | **ĐẠT** |

---

## 7. ĐỀ XUẤT ROUTES

Đề xuất cập nhật trạng thái của tuyến đường `du-an/index.html` trong `tools/routes.json`:

```json
{
  "path": "du-an/index.html",
  "status": "ready",
  "description": "Danh mục các dự án ống gió, thông gió và kho lạnh tiêu biểu do xưởng Phúc Thịnh KG cung cấp, thi công tại An Giang và các tỉnh thành miền Tây."
}
```
*(Độ dài description: 151 ký tự - nằm trong tiêu chuẩn 140–160 ký tự).*

---

HOÀN TẤT DU-AN
