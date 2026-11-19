# BẢNG KHO HÀNG MỤC CHỜ KHÁCH HÀNG XÁC NHẬN (CÔNG TY TNHH PHÚC THỊNH KG)

> **Dự án:** Website Đa Trang CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
> **Hotline:** 0903 995 595 | **Zalo:** https://zalo.me/0903995595  
> **Tài liệu tạo tại:** Bước 0 – Dựng khung đa trang (Đã hoàn thiện & bổ sung toàn diện)  
> **Trạng thái:** Chờ xác nhận từ Ban Giám Đốc / Kỹ sư phụ trách  

---

## 1. MỤC ĐÍCH & NGUYÊN TẮC XỬ LÝ

Toàn bộ thông tin kỹ thuật ngành chung (quy cách tôn mạ kẽm Z8 - Z18, bích TDC, tiêu chuẩn hút khói, ống mềm nhôm, van gió cơ điện, miệng gió khuếch tán) đã được đội ngũ lập trình viên biên soạn chuẩn xác theo tài liệu kỹ thuật MEP.

Tuy nhiên, các **thông tin định danh doanh nghiệp**, **số liệu nội bộ xưởng**, **chứng chỉ pháp lý**, **cam kết thương mại** và **hình ảnh/tên dự án thực tế** hiện đang được gắn comment `<!-- TODO: CHỜ KHÁCH XÁC NHẬN -->` hoặc để nhãn `[Đang cập nhật]`. Bảng dưới đây rà soát toàn bộ 27 file HTML và `main.js` để khách hàng kiểm tra và phản hồi số liệu chính xác.

---

## 2. BẢNG TỔNG HỢP TOÀN BỘ HẠNG MỤC CẦN XÁC NHẬN

| STT | Hạng mục | Vị trí (File & Section) | Nội dung hiện tại trên web (Nguyên văn) | Câu hỏi & Đề xuất giải pháp gửi khách | Mức độ ưu tiên |
|:---:|:---|:---|:---|:---|:---:|
| **1** | **Địa chỉ xưởng sản xuất chính thức** | `tools/partials/footer.html`, `index.html` (Schema & Footer), `lien-he/` | `[Đang cập nhật - An Giang]`, Schema: `"streetAddress": "Đang cập nhật"` | Cung cấp số nhà, đường, ấp/khóm, xã/phường, thị xã/thành phố tại An Giang để nhúng Google Maps và xác thực Schema SEO. | **Cao** |
| **2** | **Email nhận báo giá doanh nghiệp** | `tools/partials/footer.html`, `index.html` (#bao-gia, Footer), `lien-he/` | `[Đang cập nhật]` | Cung cấp email chính thức nhận thông báo dự toán (ví dụ: `onggiophucthinhkg@gmail.com`). | **Cao** |
| **3** | **Mã số thuế & Đăng ký kinh doanh** | `gioi-thieu/`, `lien-he/`, Footer | Chưa hiển thị mã số thuế | Cung cấp Mã số thuế (MST), ngày cấp, cơ quan cấp của CÔNG TY TNHH PHÚC THỊNH KG để đăng ký chân trang & Schema Organization. | **Cao** |
| **4** | **Số năm kinh nghiệm** | `index.html` (#top Hero Stats) | `8+ Năm kinh nghiệm` (`data-target="8"`) | Xác nhận năm bắt đầu hoạt động của xưởng để hiển thị số năm kinh nghiệm thật. | Trung bình |
| **5** | **Số lượng công trình hoàn thành** | `index.html` (#top Hero Stats) | `250+ Công trình hoàn thành` (`data-target="250"`) | Xác nhận con số ước tính (ví dụ: 150+, 250+, 500+) để tạo độ tin cậy chuẩn xác. | Trung bình |
| **6** | **Tỷ lệ chuẩn xác bản vẽ** | `index.html` (#top Hero Stats) | `99.8% Chuẩn xác bản vẽ kỹ thuật` | Con số định vị năng lực gia công cơ khí. Khách hàng duyệt giữ nguyên hoặc điều chỉnh. | Thấp |
| **7** | **Diện tích nhà xưởng thực tế** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | `2.500 m² Diện tích xưởng` (`data-target="2500"`) | Xác nhận diện tích mặt bằng sản xuất thật tại An Giang (m²). | Trung bình |
| **8** | **Số lượng & Dây chuyền máy CNC** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | `15+ Máy Dây chuyền máy (CNC Plasma, bẻ bích TDC)` (`data-target="15"`) | Cung cấp danh mục máy móc chính (máy cắt Plasma CNC, máy bẻ bích TDC, máy lốc tròn xoắn, máy chạy mí...) và số lượng thực tế. | Trung bình |
| **9** | **Công suất sản xuất / tháng** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | `12.000 m² Công suất / tháng` (`data-target="12000"`) | Xác nhận sản lượng gia công tối đa trung bình mỗi tháng của xưởng (m²). | Trung bình |
| **10** | **Quy mô đội ngũ kỹ thuật & thợ** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | `35+ Thợ Đội ngũ kỹ thuật` (`data-target="35"`) | Xác nhận tổng số lượng kỹ sư thiết kế bản vẽ và thợ cơ khí trực tiếp làm việc tại xưởng/công trình. | Trung bình |
| **11** | **Mức tiết kiệm chi phí trung gian** | `index.html` (#vi-sao), `gioi-thieu/` | `"tiết kiệm 15 - 20% chi phí vật tư đường ống gió"` | Xác nhận tuyên bố giá gốc tận xưởng tối ưu 15–20% chi phí trung gian so với các đại lý phân phối. | Trung bình |
| **12** | **Bộ huy hiệu năng lực (#ho-so)** | `index.html` (#ho-so) | `"Chứng nhận ISO 9001"`, `"Tiêu chuẩn TCVN"`, `"Thử nghiệm PCCC"` | Nếu xưởng đã có chứng chỉ ISO 9001 hoặc biên bản thí nghiệm PCCC chính thức, cung cấp bản scan. Nếu chưa có, sẽ điều chỉnh thành "Quy trình kiểm soát chất lượng ISO" và "Tiêu chuẩn cơ sở TCVN". | **Cao** |
| **13** | **Cam kết thời gian & Tiến độ giao hàng** | `index.html` (#du-an Region Map), `assets/js/main.js` (`provinceData`) | `"Giao hàng hỏa tốc trong ngày"`, `"giao hàng trong 2–3 giờ"`, `"tiến độ 24h–48h"` | Khách hàng chốt cam kết thời gian giao hàng thực tế cho từng tuyến tỉnh (An Giang: trong ngày; Cần Thơ: 2–4h; Cà Mau: 24h...). | Trung bình |
| **14** | **Thương hiệu tôn nguyên liệu đang dùng** | `san-pham/`, `tin-tuc/`, `CHO-XAC-NHAN.md` | Hiện chỉ ghi chung `"Tôn mạ kẽm Z8 - Z18"` | Khách hàng xác nhận xưởng dùng phôi tôn của hãng nào (Hoa Sen, Đông Á, Nam Kim, Phương Nam...) để bổ sung logo tăng độ uy tín vật liệu. | Thấp |
| **15** | **Tên KCN trong ghi chú vùng phục vụ** | `assets/js/main.js` (`provinceData` Vĩnh Long) | `"các khu công nghiệp Hòa Phú, Bình Minh"` | Khách hàng xác nhận có từng cấp hàng cho KCN Hòa Phú, Bình Minh hay công trình nào khác tại Vĩnh Long không. | Thấp |
| **16** | **Tên 4 công trình tiêu biểu trên trang chủ** | `index.html` (#du-an: 4 thẻ) | Demo: Nhà máy Chế biến Thực phẩm (An Giang), Tòa nhà VP Cần Thơ, Kho Kiên Giang, Resort Phú Quốc | Cung cấp tên 4 dự án thật (ví dụ: Bệnh viện Đa khoa..., Nhà máy chế biến thủy sản Minh Phú...) kèm hình ảnh chụp thực tế tại công trình. | **Cao** |
| **17** | **Nội dung trang chi tiết dự án mẫu** | `du-an/du-an-mau/index.html` | `"Dự án Nhà máy Chế biến Thực phẩm"` | Cung cấp 1 dự án mẫu hoàn chỉnh (chủ đầu tư, quy mô diện tích, khối lượng ống gió m², hệ thống điều hòa/hút khói đã lắp đặt) để dựng trang Portfolio mẫu. | **Cao** |
| **18** | **File Hồ sơ năng lực (Catalog PDF)** | `index.html` (#ho-so), `nang-luc-san-xuat/` | Đang hiện Toast: `"Hồ sơ năng lực đang được cập nhật..."` | Cung cấp file Profile/Catalog PDF nếu có để nhúng link tải trực tiếp. | Thấp |
| **19** | **Chứng nhận kiểm định PCCC ống gió EI** | `san-pham/ong-gio-chong-chay/`, `tin-tuc/` | Đang trích dẫn theo QCVN 06:2022/BXD | Cung cấp số hiệu kết quả thử nghiệm đốt mẫu chịu lửa (EI 30, EI 45, EI 60, EI 120) nếu xưởng đã thực hiện tại Viện IBST/Cục PCCC. | **Cao** |
| **20** | **Bảng giá gia công tham khảo** | `tin-tuc/bang-gia-ong-gio-tham-khao/` | Mức giá tham khảo ngành tôn mạ kẽm 0.58mm - 1.15mm | Khách hàng xác nhận có công khai đơn giá ước tính theo m² tôn không, hay giữ định hướng "Báo giá theo bóc tách bản vẽ kỹ thuật". | Trung bình |
| **21** | **Cam kết thời gian trực tuyến / phản hồi (Floating Tooltip)** | `tools/partials/floating.html` | `"0903 995 595 (24/7)"`, `"Đang online sẵn sàng hỗ trợ"` | Xác nhận khung giờ trực Zalo và Hotline thực tế của kỹ sư xưởng (có hỗ trợ 24/7 không hay từ 7h00 - 18h00). Không dùng các từ cam kết chưa xác nhận trên trang Liên hệ. | **Cao** |
| **22** | **Giờ làm việc xưởng sản xuất & văn phòng** | `lien-he/index.html` (#bao-gia cột trái) | `[Đang cập nhật]` (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Khung giờ làm việc thực tế xưởng -->`) | Cung cấp khung giờ mở xưởng (ví dụ: Thứ 2 – Thứ 7: 7h30 – 17h30, Chủ Nhật: Kỹ thuật trực hotline) để hiển thị trong danh sách thông tin liên hệ. | **Cao** |
| **23** | **Mã số thuế hiển thị trên trang Liên hệ** | `lien-he/index.html` (#bao-gia cột trái) | `[Đang cập nhật]` (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Mã số thuế công ty -->`) | Cung cấp mã số thuế để điền vào danh sách thông tin liên hệ và cấu trúc Schema `LocalBusiness` / `ContactPage`. | **Cao** |
| **24** | **Vị trí ghim và iframe Google Maps xưởng** | `lien-he/index.html` (#ban-do) | Đang nhúng iframe Google Maps full-bleed mức tỉnh An Giang (`q=An%20Giang%2C%20Vi%E1%BB%87t%20Nam&z=10`) + `<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Thay src bằng mã nhúng Google Maps đúng địa chỉ xưởng... -->` | Cung cấp link Google Maps hoặc mã nhúng theo địa chỉ chính xác của xưởng tại An Giang (Google Maps → Chia sẻ → Nhúng bản đồ → lấy src) để thay thế src iframe. | **Cao** |
| **25** | **Nội dung Tầm nhìn / Sứ mệnh / Giá trị / Định hướng trang Giới thiệu là demo – chờ khách duyệt** | `gioi-thieu/index.html` (#dinh-huong, #phat-trien) | Đang hiển thị bản thảo demo: Tầm nhìn ("Xưởng ống gió tin cậy miền Tây"), Sứ mệnh ("Đúng bản vẽ · Đúng tiến độ"), Giá trị cốt lõi ("Làm đúng kỹ thuật · Rõ ràng trong báo giá · Đồng hành đến khi bàn giao") và 4 định hướng phát triển (01–04) kèm comment `<!-- TODO: CHỜ KHÁCH DUYỆT NỘI DUNG – demo -->` | Khách hàng duyệt hoặc hiệu chỉnh thông điệp định vị thương hiệu, tầm nhìn và 4 bước phát triển doanh nghiệp cho phù hợp với thực tế. | Trung bình |
| **26** | **Hình ảnh thực tế bổ sung cho bộ sưu tập nhà xưởng & đội ngũ** | `gioi-thieu/index.html` (#hinh-anh) | Đang dùng 5 ảnh thực tế có sẵn (`anh-nha-xuong-lon.webp`, `anh-doi-ngu.webp`, `nang-luc-day-chuyen.webp`, `nang-luc-may-cat.webp`, `hero-nha-xuong.webp`) | Cung cấp thêm ảnh chụp độ phân giải cao chụp cận cảnh máy CNC, quy trình bẻ bích TDC và xe chở hàng xuất xưởng để cập nhật bộ sưu tập hình ảnh. | Thấp |

> **Ghi chú Bước 1B:** Trang Liên hệ đã được tinh giản thành đúng 3 khối (Hero, Thông tin & Form báo giá nền sáng, Bản đồ iframe full-bleed). Các khối cũ `#kenh-lien-he`, `#quy-trinh-bao-gia`, `#gui-ban-ve`, `#khu-vuc`, `#hoi-dap` và banner CTA đáy đã được gỡ bỏ hoàn toàn khỏi trang.

> **Ghi chú Trang Giới thiệu:** Trang Giới thiệu (`gioi-thieu/index.html`) đã được xây dựng hoàn thiện theo bố cục 7 section tối giản, chuẩn màu trắng / mist xen kẽ, tích hợp lightbox xem ảnh phóng to, chuẩn SEO schema `AboutPage` và không chứa bất kỳ số liệu cam kết chưa được kiểm chứng nào.

---

## 3. CẬP NHẬT ĐỒNG BỘ ĐỊA BÀN KIÊN GIANG (T9.5)

Theo định hướng thống nhất với bản đồ mạng lưới:
- **Đã cập nhật thống nhất:** Đổi toàn bộ các văn bản tham chiếu từ `"Kiên Giang"` thành `"Rạch Giá / Phú Quốc (An Giang)"` hoặc `"Rạch Giá / Phú Quốc (Khu vực mở rộng An Giang)"`.
- **Vị trí đã cập nhật:**
  - `index.html` (Mục giới thiệu mạng lưới `#du-an`, Alt ảnh công trình, Menu chọn tỉnh form `#bao-gia`).
  - `lien-he/index.html` (Menu chọn tỉnh form `#bao-gia`).
  - `tools/partials/footer.html` (Dải địa bàn phục vụ: `Long Xuyên · Châu Đốc · Cần Thơ · Đồng Tháp · Vĩnh Long · Cà Mau · Rạch Giá / Phú Quốc (An Giang)`).
  - `assets/js/main.js` (`provinceData`: Rạch Giá và Phú Quốc được ghi nhận thuộc thị trường mở rộng giao hàng trực tiếp từ xưởng An Giang).

---

## 4. HIỆU ỨNG DÒNG GIÓ (AIRFLOW LINE) TRÊN TRANG CHỦ

- **Trạng thái:** **ĐÃ KHÔI PHỤC VÀ HOẠT ĐỘNG HOÀN TOÀN.**
- **Cấu trúc kỹ thuật:** Đã thêm thẻ `<svg id="airflow-svg">` chứa `<linearGradient id="airflow-gradient">`, `<path id="airflow-path">`, và `<circle id="airflow-head-dot">` vào vùng chứa `#airflow-zone`.
- **Hành vi thực tế:** Khi người dùng cuộn chuột qua các section Giới thiệu, Năng lực, Dịch vụ thi công, hàm `initAirflowLine()` trong `main.js` tự động tính toán tọa độ đường cong mượt mà theo kích thước thực tế của vùng chứa (`flowContainer.offsetWidth`, `flowContainer.offsetHeight`) và di chuyển điểm sáng đầu luồng khí (`#airflow-head-dot`) tương ứng với vị trí cuộn trang.
- **Kiểm thử tự động:** Script kiểm tra `tools/test-suite.py` xác nhận đường dẫn SVG được gán thuộc tính tọa độ `d` hợp lệ và không gây bất kỳ lỗi console nào.

---

## du-an

### Hạng mục dữ liệu mẫu & Chờ xác nhận thực tế tại trang `du-an/index.html`

1. **Dữ liệu 9 công trình dự án tiêu biểu (`#du-an-data`):**
   - **Hiện trạng:** Đang sử dụng 9 dự án mẫu với tiêu đề mô tả loại hạng mục kỹ thuật (Hệ thống thông gió nhà xưởng sản xuất, Ống gió bảo ôn kho lạnh thủy sản, Ống gió điều hòa văn phòng, Hút khói – tạo áp cầu thang tòa nhà, Ống gió bếp nhà hàng, Thông gió tầng hầm, Cải tạo hệ thống ống gió hiện hữu, Ống gió phòng sạch, Ống gió khu khám bệnh). Toàn bộ link trỏ về trang chi tiết mẫu `./du-an-mau/`.
   - **Ghi chú markup:** Có ghi rõ dòng `<!-- TODO: DỮ LIỆU MẪU – Chờ khách xác nhận hình ảnh và thông tin dự án thật -->` và nhãn hiển thị `"Hình ảnh và nội dung đang là dữ liệu minh họa."`.
   - **Yêu cầu xác nhận từ khách hàng:** Cung cấp danh sách các dự án thực tế tiêu biểu (tên công trình, loại hạng mục ống gió đã thi công, địa điểm tại An Giang hoặc các tỉnh miền Tây) để cập nhật thay thế dữ liệu mẫu.

2. **Hình ảnh công trình thực tế:**
   - **Hiện trạng:** Đang dùng xoay vòng 9 ảnh thực tế sẵn có trong kho tài nguyên (`du-an-1.webp` đến `du-an-4.webp` và `dich-vu-1.webp` đến `dich-vu-5.webp`).
   - **Yêu cầu xác nhận từ khách hàng:** Bổ sung thêm ảnh chụp tại công trình thực tế (ống gió sau khi lắp đặt tại nhà xưởng, trần tòa nhà, khu chế biến kho lạnh) để tăng tính xác thực cho từng dự án cụ thể.

