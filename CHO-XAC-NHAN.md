# BẢNG KHO HÀNG MỤC CHỜ KHÁCH HÀNG XÁC NHẬN (PHÚC THỊNH KG)

> **Dự án:** Website Đa Trang CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
> **Hotline:** 0903 995 595 | **Zalo:** https://zalo.me/0903995595  
> **Tài liệu tạo tại:** Bước 0 – Dựng khung đa trang  
> **Trạng thái:** Chờ xác nhận từ Ban Giám Đốc / Kỹ sư phụ trách  

---

## 1. MỤC ĐÍCH & NGUYÊN TẮC XỬ LÝ

Toàn bộ thông tin kỹ thuật ngành chung (quy cách tôn Z8 - Z18, bích TDC, tiêu chuẩn hút khói, ống mềm, van gió, miệng gió) đã được đội ngũ lập trình viên biên soạn chuẩn xác. 

Tuy nhiên, các **thông tin định danh doanh nghiệp**, **số liệu nội bộ**, **chứng chỉ pháp lý** và **dự án thực tế** hiện đang được gắn cờ `<!-- TODO: CHỜ KHÁCH XÁC NHẬN -->` hoặc để nhãn `[Đang cập nhật]`. Bảng dưới đây tổng hợp chi tiết từng hạng mục cần khách hàng cung cấp trước khi website chính thức bàn giao hoặc chạy quảng cáo.

---

## 2. BẢNG TỔNG HỢP HẠNG MỤC CẦN XÁC NHẬN

| STT | Hạng mục | Vị trí (File & Section) | Nội dung hiện tại (Placeholder) | Đề xuất giải pháp / Câu hỏi gửi khách | Mức độ ưu tiên |
|:---:|:---|:---|:---|:---|:---:|
| **1** | **Địa chỉ xưởng sản xuất chính thức** | `tools/partials/footer.html`, `index.html` (Schema & Footer), `lien-he/` | `[Đang cập nhật - An Giang]` | Cung cấp số nhà, đường, ấp/khóm, xã/phường, thị xã/thành phố tại An Giang để nhúng Google Maps chính xác. | **Cao** |
| **2** | **Email nhận báo giá doanh nghiệp** | `tools/partials/footer.html`, `index.html` (#bao-gia, Footer), `lien-he/` | `[Đang cập nhật]` | Cung cấp email chính thức (ví dụ: `onggiophucthinhkg@gmail.com` hoặc `kinhdoanh@phucthinhkg.com`). | **Cao** |
| **3** | **Mã số thuế & ĐKKD** | `gioi-thieu/`, `lien-he/`, Footer | Chưa hiển thị | Cung cấp Mã số thuế (MST), ngày cấp, nơi cấp của CÔNG TY TNHH PHÚC THỊNH KG để tăng uy tín pháp lý. | **Cao** |
| **4** | **Số năm kinh nghiệm** | `index.html` (#top Hero Stats: `data-target="8"`) | `8+ Năm kinh nghiệm` | Xác nhận chính xác năm bắt đầu hoạt động của xưởng để hiển thị số năm chuẩn xác. | Trung bình |
| **5** | **Số lượng công trình hoàn thành** | `index.html` (#top Hero Stats: `data-target="250"`) | `250+ Công trình hoàn thành` | Khách hàng xác nhận con số ước tính (ví dụ: 150+, 300+, 500+) để điều chỉnh con số tin cậy. | Trung bình |
| **6** | **Diện tích nhà xưởng thực tế** | `index.html` (#nang-luc: `data-target="2500"`), `nang-luc-san-xuat/` | `2.500 m² Diện tích xưởng` | Xác nhận diện tích mặt bằng xưởng thật (m²) tại An Giang. | Trung bình |
| **7** | **Số lượng & Danh mục máy móc** | `index.html` (#nang-luc: `data-target="15"`), `nang-luc-san-xuat/` | `15+ Máy (CNC Plasma, bẻ bích TDC...)` | Cung cấp danh sách các dòng máy đang có (Máy cắt Plasma CNC, máy bẻ bích TDC đúc liền, máy lốc tròn xoắn, máy chạy mí...). | Trung bình |
| **8** | **Công suất sản xuất thực tế** | `index.html` (#nang-luc: `data-target="12000"`), `nang-luc-san-xuat/` | `12.000 m² / tháng` | Xác nhận sản lượng trung bình hàng tháng của xưởng (m² ống gió/tháng). | Trung bình |
| **9** | **Quy mô nhân sự kỹ thuật & thợ** | `index.html` (#nang-luc: `data-target="35"`), `nang-luc-san-xuat/` | `35+ Kỹ sư & thợ cơ điện` | Xác nhận tổng số thợ gia công xưởng và đội ngũ thợ cơ động thi công công trình. | Trung bình |
| **10** | **Tên & Hình ảnh dự án tiêu biểu thật** | `index.html` (#du-an: 4 thẻ), `du-an/`, `du-an/du-an-mau/` | Demo: Nhà máy chế biến TP, Tòa nhà Cần Thơ, Kho Kiên Giang, Resort Phú Quốc | Cung cấp 3–6 tên công trình thật đã cấp hàng / lắp đặt tại miền Tây kèm 1–2 hình ảnh chụp thực tế. | **Cao** |
| **11** | **File Hồ sơ năng lực (Catalog PDF)** | `index.html` (#catalog-mockup), `nang-luc-san-xuat/` | Đang hiện Toast: "Hồ sơ đang cập nhật, vui lòng liên hệ Zalo" | Gửi file thiết kế Profile / Catalog PDF nếu có để nhúng nút tải trực tiếp cho các nhà thầu tải về. | Thấp |
| **12** | **Chứng nhận kiểm định PCCC ống EI** | `san-pham/ong-gio-chong-chay/`, `tin-tuc/` | Đang viện dẫn QCVN 06:2022/BXD | Nếu xưởng đã có giấy chứng nhận mẫu đốt thử nghiệm đạt chuẩn EI30, EI60, EI120 của Cục PCCC thì cung cấp số hiệu/hình ảnh chụp. | **Cao** |
| **13** | **Bảng giá gia công tham khảo** | `tin-tuc/bang-gia-ong-gio-tham-khao/` | Đang để mức tham khảo ngành chung | Xác nhận đơn giá trung bình (VNĐ/m²) hoặc giữ thông điệp "Báo giá theo bản vẽ dự toán thực tế". | Trung bình |

---

## 3. CHI TIẾT TỪNG NHÓM HẠNG MỤC

### Nhóm 1: Thông tin pháp lý & Liên hệ
- **Vấn đề hiện tại:** Trụ sở xưởng chỉ ghi chung chung `An Giang`. Email liên hệ đang để `[Đang cập nhật]`.
- **Đề xuất:** Cung cấp thông tin đăng ký kinh doanh chính xác.
  - Tên đầy đủ: CÔNG TY TNHH PHÚC THỊNH KG
  - Địa chỉ xưởng: ...
  - Văn phòng giao dịch (nếu có): ...
  - Mã số doanh nghiệp: ...
  - Email kinh doanh: ...

### Nhóm 2: Năng lực xưởng & Thiết bị gia công
- **Vấn đề hiện tại:** Các con số (2.500m², 15+ máy, 12.000m²/tháng, 35+ thợ) là số liệu ước tính để hiển thị giao diện.
- **Đề xuất:** Khách hàng chốt thông số thực tế để khi đối tác cơ điện lớn (nhà thầu Coteccons, Ricons, Vingroup...) khảo sát hồ sơ sẽ hoàn toàn trùng khớp và tăng độ tin cậy.

### Nhóm 3: Tiêu chuẩn chống cháy EI & Vật liệu
- **Vấn đề hiện tại:** Hiện tại trang sản phẩm ống gió chống cháy EI đang mô tả theo chuẩn quy định QCVN 06:2022/BXD và tiêu chuẩn bọc vữa cách nhiệt / thạch cao.
- **Đề xuất:** Nếu xưởng có giấy chứng nhận kiểm định hoặc mẫu đốt thử nghiệm thực tế, vui lòng scan hoặc chụp ảnh để lập trình viên tạo khu vực "Chứng chỉ kiểm định thực tế".

### Nhóm 4: Danh mục công trình tiêu biểu
- **Vấn đề hiện tại:** Hình ảnh đang sử dụng ảnh thực tế chất lượng cao của xưởng nhưng tên dự án là tên mô phỏng đại diện cho 4 tỉnh: An Giang, Cần Thơ, Kiên Giang, Phú Quốc.
- **Đề xuất:** Khách hàng chọn 4 đến 8 công trình tâm đắc nhất đã cấp hàng (ví dụ: Bệnh viện Đa khoa..., Nhà máy chế biến thủy sản Minh Phú..., Khách sạn Đông Xuyên...) kèm vị trí để cập nhật bản đồ mạng lưới.

---

## 4. HƯỚNG DẪN BÀN GIAO THÔNG TIN
Quý khách có thể phản hồi các nội dung trên qua một trong các hình thức thuận tiện nhất:
1. Gửi trực tiếp qua Zalo Kỹ thuật: **0903 995 595**
2. Soạn email gửi danh sách thông tin kèm ảnh chụp xưởng/công trình.
3. Cung cấp file Word / Excel tổng hợp.

Lập trình viên sẽ tiến hành nạp ngay các thông tin chính thức vào toàn bộ 26 trang chỉ trong một lệnh đồng bộ `node tools/sync-layout.mjs`.
