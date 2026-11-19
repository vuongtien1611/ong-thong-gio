# BÁO CÁO BƯỚC 1B – LÀM LẠI TRANG LIÊN HỆ (BỐ CỤC TỐI GIẢN, NỀN SÁNG)

**Dự án:** Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng sản xuất ống gió An Giang  
**File thực hiện:** [`lien-he/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/lien-he/index.html)  
**Thời gian hoàn thành:** 19/11/2026  
**Trạng thái:** Hoàn tất 100%, vượt qua toàn bộ kiểm thử tự động, 0 layout drift, 0 console error.

---

## 1. DANH SÁCH 3 KHỐI GIAO DIỆN TỐI GIẢN

Theo định hướng tinh giản tối đa, phần `<main id="main-content">` của trang Liên hệ chỉ giữ đúng 3 khối theo thứ tự tuần tự:

| STT | Khối | ID Section | Màu nền | Tóm tắt cấu trúc Component & Trải nghiệm |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Page Hero** | *(Hero section)* | `bg-gradient-to-b from-slate-950 via-navy to-slate-900` | Banner mở đầu tinh gọn (`py-10 md:py-14`), Breadcrumb điều hướng (`Trang chủ` / `Liên hệ`), Eyebrow `LIÊN HỆ & BÁO GIÁ`, H1 "Liên hệ & nhận báo giá trực tiếp từ xưởng". Lead đổi mới: *"Gửi nhu cầu hoặc bản vẽ CAD/PDF – kỹ thuật xưởng Phúc Thịnh KG bóc tách khối lượng và phản hồi báo giá sớm nhất."* Hàng nút rút gọn đúng 2 nút: (1) `btn-aqua` "Gọi 0903 995 595", (2) Nút Zalo `bg-[#0068FF] hover:bg-[#0052cc]` "Nhắn Zalo gửi bản vẽ". Đã gỡ bỏ nút cuộn form. |
| **2** | **Thông tin liên hệ \| Form báo giá** | `#bao-gia` | `bg-mist py-14 md:py-20 border-b border-slate-200/70` | Nền sáng trung tính, đã gỡ bỏ hoàn toàn ảnh nền tối `background-xuong.webp` và các vệt glow. Chia lưới 12 cột:<br>• **Cột trái (`lg:col-span-5`, mobile `order-2 lg:order-1`):** Đặt trực tiếp trên nền section (không bọc card). Eyebrow `THÔNG TIN LIÊN HỆ`, H2 "Công ty TNHH Phúc Thịnh KG", dòng phụ `text-ocean`, danh sách `divide-y` 6 mục (Hotline, Zalo, Email, Địa chỉ xưởng, Giờ làm việc, Mã số thuế) với icon hộp bo góc trắng và các giá trị `[Đang cập nhật]` hiển thị font `text-ink/50 font-medium`. Phía dưới có dòng cam kết khu vực phục vụ 9 tỉnh/thành ĐBSCL.<br>• **Cột phải (`lg:col-span-7`, mobile `order-1 lg:order-2`):** Card form trắng `bg-white rounded-2xl border border-slate-200/80 shadow-[0_20px_50px_-30px_rgba(3,4,94,0.35)] p-6 sm:p-8`. H3 "Gửi yêu cầu báo giá", dòng phụ, badge "Tư vấn theo bản vẽ" và toàn bộ `<form id="quick-quote-form">` nguyên vẹn 100% id điều khiển, tùy chọn tỉnh thành và luồng Zalo/Submit. |
| **3** | **Bản đồ iframe Full-Bleed** | `#ban-do` | `bg-mist w-full` | Iframe Google Maps mức tỉnh An Giang (`q=An%20Giang%2C%20Vi%E1%BB%87t%20Nam&z=10`) kéo tràn 100% chiều ngang màn hình (full-bleed). Hoàn toàn không bọc trong container, không padding, không margin, không rounded, không border, không shadow, không lớp phủ chữ. Chiều cao responsive: 420px (mobile), 520px (tablet), 620px (desktop). |

### Các section và khối đã gỡ bỏ hoàn toàn
- Gỡ bỏ 6 section cũ khỏi trang: `#kenh-lien-he`, `#quy-trinh-bao-gia`, `#gui-ban-ve`, `#ban-do` (khung card kỹ thuật cũ), `#khu-vuc`, `#hoi-dap`, và banner CTA đáy trang (`aria-labelledby="cta-bottom-title"`).
- Trong `<head>`: Xóa khối JSON-LD `FAQPage`, bỏ `"priceRange"` trong `LocalBusiness`, cập nhật description trung tính không còn chữ "cạnh tranh".
- Giữ nguyên trong `assets/css/style.css` các class CSS đã viết ở Bước 1 (`.faq-*`, `details summary`, `.process-step-badge`) để tái sử dụng ở các trang khác.

---

## 2. KẾT QUẢ KIỂM THỬ TỰ ĐỘNG CÓ SỐ LIỆU (MỤC 6)

Kiểm thử được thực hiện bằng script tự động [`tools/test-buoc1b.py`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/test-buoc1b.py) thông qua Chrome Headless & Chrome DevTools Protocol. Toàn bộ kết quả số liệu được lưu trữ tại file [`_kiem-thu/buoc1b-test-results.json`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/buoc1b-test-results.json).

### 2.1 Kiểm tra 4 mốc Viewport & Độ tràn ngang của Iframe Full-Bleed

| Mốc hiển thị | Kích thước | Lỗi Console | Tràn ngang (Overflow) | scrollWidth | innerWidth | Chiều rộng Iframe (`rect.width`) | clientWidth (Trừ thanh cuộn) | Độ lệch Iframe (`delta`) | Kết quả |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Mobile** | 375 x 812 px | **0** | **Không** | 375 px | 375 px | 375.0 px | 375 px | **0.0 px** | **ĐẠT** |
| **Tablet** | 768 x 1024 px | **0** | **Không** | 753 px | 768 px | 753.0 px | 753 px | **0.0 px** | **ĐẠT** |
| **Laptop** | 1280 x 800 px | **0** | **Không** | 1265 px | 1280 px | 1265.0 px | 1265 px | **0.0 px** | **ĐẠT** |
| **Desktop** | 1440 x 900 px | **0** | **Không** | 1425 px | 1440 px | 1425.0 px | 1425 px | **0.0 px** | **ĐẠT** |

*Ghi chú: Tại các độ phân giải có thanh cuộn dọc (scrollbar 15px), chiều rộng của iframe luôn khớp chính xác 100% với `clientWidth` của tài liệu (độ lệch $\Delta = 0.0\text{px}$), bảo đảm bản đồ trải kín viền màn hình và tuyệt đối không phát sinh cuộn ngang.*

### 2.2 Kiểm tra thứ tự hiển thị Responsive (Desktop vs Mobile)

- **Desktop (1440px):**
  - Tọa độ X Cột Thông tin: `104.5px`
  - Tọa độ X Cột Form: `634.5px`
  - Kết quả: `infoLeft < formLeft` $\rightarrow$ **Cột Thông tin nằm bên TRÁI, Form nằm bên PHẢI** (**ĐẠT**).
- **Mobile (375px):**
  - Tọa độ Y Cột Form: `543.25px`
  - Tọa độ Y Cột Thông tin: `1331.25px`
  - Kết quả: `formTop < infoTop` $\rightarrow$ **Form nằm TRÊN, Thông tin liên hệ nằm DƯỚI** (**ĐẠT**).

### 2.3 Kiểm tra luồng điền sẵn (URL Prefill) & Độ hở khoảng nhìn Header

| Tham số URL kiểm tra | Giá trị điền `#quote-volume` | Giá trị chọn `#quote-province` | Chiều cao Header | Top vị trí Form | Khoảng hở an toàn (Clearance) | Đánh giá |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| `?sp=van-gio#bao-gia` | `Van gió cơ điện VCD, FD` | An Giang | 79 px | 88.0 px | **+9.0 px** | **ĐẠT** (Không bị che) |
| `?dv=ong-gio-kho-lanh#bao-gia` | `Ống gió kho lạnh & chế biến thủy hải sản` | An Giang | 79 px | 95.0 px | **+16.0 px** | **ĐẠT** (Không bị che) |
| `?tinh=can-tho#bao-gia` | *(Trống)* | Cần Thơ | 79 px | 95.0 px | **+16.0 px** | **ĐẠT** (Không bị che) |

*Ghi chú: Tất cả các trường hợp đều có khoảng cách an toàn dương ($> 0\text{px}$), bảo đảm đỉnh của khung form báo giá luôn xuất hiện rõ ràng bên dưới header cố định.*

### 2.4 Kiểm tra Form Validation, Nút Zalo & Trạng thái thành công

1. **Validation khi gửi rỗng:** Bấm submit trực tiếp khi form trống $\rightarrow$ Cả 2 input Họ tên và Số điện thoại đều nhận class `.is-invalid`, hiện thông báo lỗi tiếng Việt $\rightarrow$ **ĐẠT**.
2. **Gửi yêu cầu qua Zalo:** Điền họ tên `"Nguyễn Văn Thầu"`, sđt `"0903995595"`, khối lượng `"200m2 ống vuông"`, click `#btn-send-zalo` $\rightarrow$ Sao chép văn bản dự toán vào clipboard, mở điều hướng `https://zalo.me/0903995595` $\rightarrow$ **ĐẠT**.
3. **Trạng thái tiếp nhận thành công:** Bấm `#btn-submit-quote` $\rightarrow$ Form ẩn các trường nhập, hiển thị `#quote-success-state` với checkmark xanh animate, hiển thị chính xác tên `"Nguyễn Văn Thầu"` và sđt `"0903995595"` $\rightarrow$ **ĐẠT**.
4. **Reset Form:** Bấm `#btn-reset-quote` $\rightarrow$ Khôi phục lại giao diện nhập liệu ban đầu $\rightarrow$ **ĐẠT**.

### 2.5 Kiểm tra Grep các từ khóa/phần tử đã gỡ bỏ

Script kiểm tra tự động [`tools/verify-grep.mjs`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/verify-grep.mjs) xác nhận trên file [`lien-he/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/lien-he/index.html):
- `kenh-lien-he`: **0 kết quả**
- `hoi-dap`: **0 kết quả**
- `khu-vuc`: **0 kết quả**
- `gui-ban-ve`: **0 kết quả**
- `FAQPage`: **0 kết quả**
- `background-xuong`: **0 kết quả**
- `cta-bottom-title`: **0 kết quả**
- `24/7` (ngoài partial): **0 kết quả**
- `Kiên Giang`: **1 kết quả duy nhất** nằm trong `<option value="Kiên Giang">Rạch Giá / Phú Quốc (An Giang)</option>` đúng theo ngoại lệ cho phép.

### 2.6 Kiểm tra hồi quy toàn trang & Deploy Subpath

- **Hồi quy 27 trang:** Toàn bộ 27/27 trang tĩnh (26 trang nội dung + `404.html`) kiểm tra đồng thời đều đạt **0 lỗi console**, **0 lỗi tràn ngang (overflow)**.
- **Giả lập Subpath GitHub Pages (`/phuc-thinh-kg/lien-he/`):** Chạy trên máy chủ mô phỏng đường dẫn subpath $\rightarrow$ Toàn bộ asset CSS, JS, hình ảnh, iframe bản đồ hoạt động bình thường, **0 lỗi console**, **0 lỗi tràn ngang**.
- **Kiểm tra đồng bộ Layout (`node tools/sync-layout.mjs --check`):** Kết quả đạt **0 drift detected**.

---

## 3. FILE ẢNH CHỤP MÀN HÌNH TOÀN TRANG (V2)

Ảnh chụp toàn trang thực tế từ đỉnh header đến chân footer đã được chụp và lưu tại thư mục `_kiem-thu/`:
1. Mốc Mobile (375px): [`_kiem-thu/lien-he-v2-375.png`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/lien-he-v2-375.png) (375 x 3.784 px)
2. Mốc Desktop (1440px): [`_kiem-thu/lien-he-v2-1440.png`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/lien-he-v2-1440.png) (1.425 x 2.361 px)

---

## 4. DANH SÁCH CÁC TODO VÀ THÔNG TIN CHỜ KHÁCH XÁC NHẬN

Các thông tin chưa xác nhận trên trang Liên hệ được hiển thị đồng bộ dưới dạng text `[Đang cập nhật]` (font `text-ink/50 font-medium`, không dùng nền xám) kèm chú thích comment `<!-- TODO: CHỜ KHÁCH XÁC NHẬN – ... -->`:

1. **Email doanh nghiệp:** Dòng 3 danh sách thông tin liên hệ (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Email -->`).
2. **Địa chỉ xưởng sản xuất:** Dòng 4 danh sách thông tin liên hệ (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Địa chỉ xưởng sản xuất tại An Giang -->`).
3. **Khung giờ làm việc thực tế:** Dòng 5 danh sách thông tin liên hệ (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Khung giờ làm việc thực tế xưởng -->`).
4. **Mã số thuế công ty:** Dòng 6 danh sách thông tin liên hệ (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Mã số thuế công ty -->`).
5. **Mã nhúng iframe Google Maps xưởng:** Thẻ iframe bản đồ full-bleed `#ban-do` (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Thay src bằng mã nhúng Google Maps đúng địa chỉ xưởng... -->`). Hiện bản đồ đang tạm nhúng ở mức tỉnh An Giang (`q=An%20Giang%2C%20Vi%E1%BB%87t%20Nam&z=10`).

Toàn bộ các nội dung này đã được đồng bộ trong tài liệu [`CHO-XAC-NHAN.md`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/CHO-XAC-NHAN.md) tại mục **22, 23 và 24**.

---

HOÀN TẤT BƯỚC 1B
