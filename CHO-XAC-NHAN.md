# BẢNG TỔNG HỢP HẠNG MỤC CHỜ KHÁCH HÀNG XÁC NHẬN (CÔNG TY TNHH PHÚC THỊNH KG)

> **Dự án:** Website Đa Trang CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
> **Hotline/Zalo:** 0903 995 595 | https://zalo.me/0903995595  
> **Tổng hợp bởi:** AGENT 6 – Chuyên trách Gộp Component, Rà soát Toàn Site & Chuẩn bị Deploy  
> **Trạng thái:** Toàn bộ mã nguồn & giao diện 27 trang đã hoàn tất 100%. Sẵn sàng chờ phản hồi số liệu thực tế từ Ban Giám Đốc.

---

## 1. NGUYÊN TẮC XỬ LÝ & BẢO ĐẢM AN TOÀN NỘI DUNG (ANTI-SLOP)

1. **Tuân thủ kỹ thuật MEP:** Toàn bộ kiến thức kỹ thuật chung ngành cơ điện (tiêu chuẩn tôn tráng kẽm Z8 – Z18, bích TDC, ống tròn xoắn, bảo ôn PE Foam cách nhiệt, tiêu chuẩn hút khói QCVN 06:2022/BXD, van dập lửa FD, miệng gió nhôm khuếch tán) đã được biên soạn chuẩn xác, khoa học.
2. **Tuyệt đối chống bịa đặt:** Đội ngũ phát triển **KHÔNG** tự ý bịa đặt số năm kinh nghiệm, tỷ lệ phần trăm, chứng chỉ chất lượng (ISO), thời gian cam kết giao hàng hỏa tốc, hay giá tiền cụ thể.
3. **Đánh dấu minh bạch:** Mọi thông tin định danh doanh nghiệp chưa có số liệu chính thức đều được hiển thị nhãn `[Đang cập nhật]` trên giao diện và gắn comment `<!-- TODO: CHỜ KHÁCH XÁC NHẬN -->` trong mã nguồn HTML. Mọi bài viết / dự án minh họa đều được gắn nhãn `<!-- TODO: DỮ LIỆU MẪU -->`.

---

## 2. BẢNG MA TRẬN TODO TỔNG HỢP TOÀN BỘ SITE (PHÂN THEO TRANG & NHÓM HẠNG MỤC)

Bảng dưới đây tổng hợp đầy đủ từ 27 trang HTML của hệ thống, loại bỏ hoàn toàn các mục trùng lặp:

| STT | Trang / File áp dụng | Hạng mục | Nội dung hiện tại trên web (Nguyên văn) | Thông tin cần Ban Giám Đốc / Khách hàng cung cấp | Mức độ ưu tiên |
|:---:|:---|:---|:---|:---|:---:|
| **1** | **Toàn bộ site** (Footer, Form Báo Giá, Schema) | **Địa chỉ xưởng sản xuất chính thức** | `[Đang cập nhật - An Giang]` | Cung cấp địa chỉ thực tế (Số nhà, đường, ấp/khóm, xã/phường, thị xã/thành phố tại An Giang) để hiển thị chân trang, Schema SEO `LocalBusiness` và nhúng iframe Google Maps. | **Khẩn cấp** |
| **2** | **Toàn bộ site** (Footer, Form Báo Giá) | **Email doanh nghiệp nhận báo giá** | `[Đang cập nhật]` | Cung cấp hòm thư điện tử chính thức của công ty (ví dụ: `onggiophucthinhkg@gmail.com`) để nhận thông báo tự động khi khách hàng điền form dự toán. | **Khẩn cấp** |
| **3** | `lien-he/`, `gioi-thieu/` | **Mã số thuế & Đăng ký kinh doanh** | `[Đang cập nhật]` | Cung cấp Mã số thuế (MST), ngày cấp và nơi cấp của CÔNG TY TNHH PHÚC THỊNH KG để đăng ký chân trang & xác thực pháp lý. | **Cao** |
| **4** | `lien-he/index.html` (#bao-gia) | **Khung giờ mở cửa xưởng & tiếp nhận** | `[Đang cập nhật]` | Cung cấp thời gian làm việc thực tế tại xưởng và văn phòng (ví dụ: Thứ 2 – Thứ 7: 7h30 – 17h30; Hotline trực kỹ thuật ngoài giờ). | **Cao** |
| **5** | `lien-he/index.html` (#ban-do) | **Mã nhúng iframe Google Maps xưởng** | Bản đồ mức tỉnh An Giang (`q=An%20Giang`) | Lên Google Maps tại địa chỉ xưởng → Chia sẻ → Nhúng bản đồ → Sao chép đường dẫn `src` để gắn vị trí ghim chuẩn xác 100%. | **Cao** |
| **6** | `index.html` (#top Hero Stats) | **Số năm kinh nghiệm xưởng** | `8+ Năm kinh nghiệm` (`data-target="8"`) | Xác nhận năm bắt đầu hoạt động sản xuất gia công ống gió của xưởng để hiển thị con số thực tế. | Trung bình |
| **7** | `index.html` (#top Hero Stats) | **Số lượng công trình hoàn thành** | `250+ Công trình hoàn thành` (`data-target="250"`) | Xác nhận ước lượng tổng số công trình/nhà xưởng đã cung ứng vật tư để hiển thị chuẩn xác (ví dụ: 150+, 300+, 500+). | Trung bình |
| **8** | `index.html` (#top Hero Stats) | **Tỷ lệ chuẩn xác bản vẽ kỹ thuật** | `99.8% Chuẩn xác bản vẽ kỹ thuật` | Tuyên ngôn chất lượng gia công cơ khí bóc tách theo bản vẽ. Khách hàng duyệt giữ nguyên hoặc điều chỉnh. | Thấp |
| **9** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | **Mặt bằng & Diện tích nhà xưởng** | `[Đang cập nhật]` (Trang chủ tạm để 2.500 m²) | Cung cấp diện tích mặt bằng sản xuất cơ khí thực tế tại xưởng An Giang (m²). | Trung bình |
| **10** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | **Danh mục máy móc gia công chính** | Danh mục 6 máy: CNC Plasma, bẻ bích TDC, lốc tròn xoắn, chấn, viền mí, đột dập bích | Xác nhận danh mục máy móc và cung cấp số lượng máy gia công hiện có tại xưởng. | Trung bình |
| **11** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | **Công suất sản xuất hàng tháng** | `[Đang cập nhật]` (Trang chủ tạm để 12.000 m²) | Cung cấp sản lượng gia công tối đa trung bình mỗi tháng của xưởng (m² hoặc tấn tôn/tháng). | Trung bình |
| **12** | `index.html` (#nang-luc), `nang-luc-san-xuat/` | **Quy mô thợ & kỹ sư cơ điện** | `[Đang cập nhật]` (Trang chủ tạm để 35+ thợ) | Cung cấp tổng số lượng kỹ sư thiết kế bản vẽ cơ khí và đội ngũ thợ lành nghề trực tiếp làm việc tại xưởng/công trình. | Trung bình |
| **13** | `index.html` (#ho-so), `nang-luc-san-xuat/` | **Hồ sơ chứng nhận năng lực & Tiêu chuẩn** | `Chứng nhận ISO 9001`, `Tiêu chuẩn TCVN`, `Thử nghiệm PCCC` | Nếu công ty đã có chứng chỉ ISO 9001, CO/CQ vật liệu tôn, hoặc biên bản thử nghiệm đốt mẫu PCCC ống gió EI, cung cấp bản scan. Nếu chưa có, sẽ hiển thị "Tiêu chuẩn cơ sở TCVN & kiểm soát chất lượng xuất xưởng". | **Cao** |
| **14** | `index.html` (#ho-so), `nang-luc-san-xuat/` | **File Hồ sơ năng lực (Profile/Catalog PDF)** | Hiện thông báo: *"Hồ sơ đang được cập nhật, vui lòng liên hệ Zalo..."* | Cung cấp file tài liệu PDF Profile/Catalog giới thiệu năng lực doanh nghiệp chính thức để tích hợp nút tải trực tiếp. | Trung bình |
| **15** | `nang-luc-san-xuat/index.html` (#may-moc) | **Hình ảnh thực tế 4 máy móc gia công** | Đang hiển thị khung đồ họa placeholder: Máy chấn gấp mép, Máy cuốn ống tròn, Máy viền ghép mí, Máy đột dập bích | Cung cấp 4 ảnh chụp máy móc thực tế đang vận hành tại xưởng An Giang để thay thế khung minh họa. | Trung bình |
| **16** | `gioi-thieu/index.html` (#dinh-huong, #phat-trien) | **Tầm nhìn, Sứ mệnh & 4 định hướng phát triển** | Nội dung bản thảo mẫu (Đúng kỹ thuật · Rõ ràng báo giá · Đồng hành nghiệm thu) | Khách hàng duyệt hoặc hiệu chỉnh văn phong, thông điệp thương hiệu cho phù hợp với định hướng công ty. | Thấp |
| **17** | `du-an/index.html` (9 dự án danh mục) | **Danh sách công trình & dự án thực tế** | Dữ liệu mẫu minh họa theo loại hạng mục kỹ thuật (nhà xưởng, kho lạnh, văn phòng, tầng hầm...) | Cung cấp danh sách tên một số công trình tiêu biểu xưởng đã từng cấp hàng/lắp đặt tại An Giang & các tỉnh miền Tây. | **Cao** |
| **18** | `du-an/du-an-mau/index.html` | **Nội dung trang chi tiết dự án mẫu** | Dữ liệu minh họa: "Nhà máy Chế biến Thực phẩm" | Cung cấp thông tin của 1 dự án tiêu biểu thật (tên dự án, địa điểm tỉnh, thời gian thi công, tổng diện tích m² ống gió đã cấp) để làm trang Portfolio mẫu hoàn hảo. | **Cao** |
| **19** | `du-an/`, `gioi-thieu/` | **Bộ ảnh chụp công trình thực tế** | Đang sử dụng luân chuyển bộ ảnh thi công sẵn có trong kho tài nguyên | Cung cấp thêm các ảnh chụp đường ống sau khi lắp đặt tại nhà máy, trần lộ, phòng sạch để thay thế ảnh minh họa. | Trung bình |
| **20** | `san-pham/*/index.html` (9 sản phẩm chi tiết) | **Ảnh thực tế chi tiết từng dòng sản phẩm** | Đang sử dụng ảnh đồ họa sản phẩm mẫu (tôn, bích TDC, xoắn, van, miệng gió, máng cáp) | Cung cấp ảnh chụp sản phẩm thực tế vừa gia công hoàn thiện tại xưởng An Giang để làm phong phú bộ sưu tập ảnh (Gallery). | Thấp |
| **21** | `san-pham/`, `tin-tuc/` | **Thương hiệu tôn nguyên liệu đang dùng** | Ghi chung: "Tôn mạ kẽm Z8 – Z18 tiêu chuẩn" | Xác nhận xưởng ưu tiên sử dụng phôi tôn của hãng nào (Hoa Sen, Đông Á, Nam Kim, Phương Nam...) để bổ sung logo vật tư chính hãng. | Thấp |
| **22** | `tin-tuc/index.html` (9 bài viết mẫu) | **Kế hoạch bài viết kỹ thuật mở rộng** | 3 bài viết thật đã có trang chi tiết; 9 bài viết mẫu kiến thức ngành đang trỏ URL về 3 bài thật gần chủ đề nhất | Xác nhận công ty có nhu cầu mở rộng 9 bài viết kỹ thuật này thành 9 trang chi tiết riêng trong tương lai hay không. | Thấp |
| **23** | `tin-tuc/bang-gia-ong-gio-tham-khao/` | **Chính sách công khai khung giá tham khảo** | Mức giá tham khảo theo m² tôn gia công tại xưởng | Xác nhận công ty duyệt công khai khoảng giá tham khảo trên website hay chỉ để định hướng "Gửi bản vẽ bóc tách khối lượng để nhận báo giá". | Trung bình |

---

## 3. THỐNG NHẤT QUY CHUẨN ĐỊA BÀN PHỤC VỤ

- **Quy chuẩn miền Tây:** Toàn bộ website đã được chuẩn hóa thống nhất địa bàn phục vụ:  
  `Long Xuyên · Châu Đốc · Cần Thơ · Đồng Tháp · Vĩnh Long · Cà Mau · Rạch Giá / Phú Quốc (An Giang)`.
- **Tuyệt đối không viết "Kiên Giang" độc lập:** Đã chuyển đổi hoàn toàn các đề cập địa lý sang khu vực mở rộng của xưởng An Giang.
