# Công Cụ Quản Lý & Đồng Bộ Giao Diện Đa Trang

Bộ công cụ bằng Node.js thuần (Zero Dependencies) phục vụ quản lý và đồng bộ layout cho website đa trang **CTY TNHH PHÚC THỊNH KG**.

## 1. Cấu trúc thư mục

```
tools/
├── routes.json          # Nguồn dữ liệu duy nhất (Single Source of Truth) định nghĩa 26 routes + 404
├── partials/            # Các khối giao diện dùng chung
│   ├── header.html      # Header, progress bar, search modal, mobile drawer
│   ├── footer.html      # Footer 4 cột, danh sách sản phẩm, bản đồ & copyright
│   └── floating.html    # Nút nổi Zalo, Hotline, Back-to-top, mobile bottom bar, toast
├── templates/
│   └── page-shell.html  # Khung trang con tiêu chuẩn
├── sync-layout.mjs      # Script đồng bộ partials, meta, sitemap.xml
├── scaffold.mjs         # Script tự động tạo các trang con mới từ routes.json
├── fix-stub-cta.mjs     # Script sửa nút báo giá và tiêu đề chuẩn cho các trang khung (stub)
└── README.md            # Hướng dẫn này
```

## 2. Các lệnh sử dụng

### Đồng bộ toàn bộ layout vào các trang HTML
```bash
node tools/sync-layout.mjs
```
Script sẽ:
- Nạp danh sách route từ `routes.json`.
- Thay thế nội dung nằm giữa các comment `<!-- PARTIAL:header START --> ... <!-- PARTIAL:header END -->`, `footer`, `floating`.
- Thay thế biến placeholder `{{ROOT}}` thành đường dẫn tương đối tương ứng (`""`, `"../"`, `"../../"`).
- Đánh dấu thuộc tính `data-page`, `data-section`, `data-root` trên thẻ `<body>`.
- Cập nhật thẻ meta & JSON-LD Breadcrumbs (nếu trang có `<!-- META START --> ... <!-- META END -->`).
- Tự động sinh mới file `sitemap.xml` chuẩn SEO ở thư mục gốc.

### Kiểm tra độ lệch layout (CI / Test Mode)
```bash
node tools/sync-layout.mjs --check
```
- Nếu không có file nào bị lệch: trả về mã thoát `0`.
- Nếu có file bị lệch layout hoặc chưa đồng bộ: cảnh báo danh sách file và trả về mã thoát `1`.

### Khởi tạo các trang con mới (Scaffold)
```bash
node tools/scaffold.mjs
```
- Quét danh sách 26 trang trong `routes.json`.
- Tự động tạo thư mục và file `index.html` nếu chưa có trên đĩa dựa trên mẫu `templates/page-shell.html`.
- Gọi hàm đồng bộ layout sau khi tạo xong.

### Chuẩn hóa CTA trên các trang stub
```bash
node tools/fix-stub-cta.mjs
```
- Quét các trang có `status: "stub"` trong `routes.json`.
- Thay nút báo giá cũ bằng nút chuẩn `data-quote-product` (cho sản phẩm `sp-*`), `data-quote-service` (cho dịch vụ `dv-*`) hoặc link tới `lien-he/#bao-gia` (cho các trang khác).
- Chuẩn hóa tiêu đề khung stub thành "Nội dung trang đang được hoàn thiện".

