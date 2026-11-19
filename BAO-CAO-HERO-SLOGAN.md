# BÁO CÁO TRIỂN KHAI COMPONENT C1-S "HERO TUYÊN NGÔN" (SLOGAN) CHO CÁC TRANG THƯƠNG HIỆU

> **Dự án:** Website Đa Trang CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
> **Hotline:** 0903 995 595 | **Zalo:** https://zalo.me/0903995595  
> **Thời điểm hoàn thành:** 2026-11-19  
> **Trạng thái:** Hoàn tất 100% – Đã thay thế hero cho 4 trang thương hiệu, bổ sung CSS & animation nét vẽ highlight, kiểm thử tự động toàn diện và chụp ảnh trên các viewport  

---

## 1. MARKUP COMPONENT C1-S (CHÉP NGUYÊN VĂN)

```html
<!-- COMPONENT: C1-S Hero tuyên ngôn -->
<section class="hero-slogan relative overflow-hidden bg-mist border-b border-slate-200" aria-labelledby="page-title">
  <div class="hero-slogan-grid" aria-hidden="true"></div>
  <div class="relative max-w-container mx-auto px-5 md:px-8 pt-10 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
    <!-- Breadcrumb sáng -->
    <nav aria-label="Breadcrumb" class="text-sm text-ink/65 flex items-center gap-1.5 flex-wrap">
      <a href="../" class="hover:text-ocean transition-colors flex items-center gap-1">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
        </svg>
        <span>Trang chủ</span>
      </a>
      <span class="text-ink/40" aria-hidden="true">/</span>
      <span aria-current="page" class="text-navy font-medium">Tên trang</span>
    </nav>

    <!-- Nhãn trang -->
    <p class="mt-8 text-xs font-bold uppercase tracking-[.2em] text-ink/65">EYEBROW</p>

    <!-- Slogan = H1 -->
    <h1 id="page-title" class="mt-4 max-w-[20ch] text-[32px] sm:text-[42px] lg:text-[56px] xl:text-[60px] leading-[1.1] font-extrabold tracking-tight text-navy [text-wrap:balance]">
      Phần thường <span class="hl-slogan">cụm từ nổi bật</span> phần thường
    </h1>

    <p class="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-ink/70">
      Lead 1–2 câu.
    </p>

    <!-- Link nhảy nhanh trong trang -->
    <nav aria-label="Nội dung trang" class="mt-10 pt-6 border-t border-slate-200">
      <ul class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
        <li><a href="#..." class="text-ink/70 hover:text-navy transition-colors">Mục 1</a></li>
      </ul>
    </nav>
  </div>
</section>
```

---

## 2. MÃ NGUỒN CSS MỚI BỔ SUNG ([assets/css/style.css](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/assets/css/style.css))

Đặt ở cuối file dưới comment `/* === C1-S HERO TUYÊN NGÔN === */`:

```css
/* === C1-S HERO TUYÊN NGÔN === */
.hero-slogan-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(rgba(3, 4, 94, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(3, 4, 94, 0.045) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse 70% 80% at 80% 20%, #000 30%, transparent 75%);
          mask-image: radial-gradient(ellipse 70% 80% at 80% 20%, #000 30%, transparent 75%);
}

.hl-slogan {
  color: var(--ocean, #0277B6);
  background-image: linear-gradient(rgba(2, 119, 182, 0.14), rgba(2, 119, 182, 0.14));
  background-repeat: no-repeat;
  background-position: 0 88%;
  background-size: 100% 0.32em;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  padding: 0 0.06em;
}

@media (prefers-reduced-motion: no-preference) {
  .hl-slogan {
    background-size: 0% 0.32em;
    animation: hlSloganDraw 0.9s 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  @keyframes hlSloganDraw {
    to {
      background-size: 100% 0.32em;
    }
  }
}
```

---

## 3. BẢNG NỘI DUNG 4 TRANG THƯƠNG HIỆU

| Trang | File HTML | Eyebrow | H1 Slogan (Cụm `hl-slogan` in đậm) | Lead | Link nhảy nhanh nội bộ |
|---|---|---|---|---|---|
| **Giới thiệu** | [gioi-thieu/index.html](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/gioi-thieu/index.html) | `GIỚI THIỆU · CÔNG TY TNHH PHÚC THỊNH KG` | Xưởng ống gió **của người miền Tây** | Sản xuất, cung cấp và thi công hệ thống ống gió tại An Giang – gia công theo bản vẽ, phục vụ công trình khắp miền Tây. | Về chúng tôi (`#ve-chung-toi`) · Định hướng (`#dinh-huong`) · Phát triển (`#phat-trien`) · Hình ảnh (`#hinh-anh`) · Thế mạnh (`#the-manh`) |
| **Thi công** | [thi-cong/index.html](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/index.html) | `DỊCH VỤ THI CÔNG` | Thi công ống gió **trọn gói**, từ bản vẽ đến bàn giao | Khảo sát, gia công tại xưởng và lắp đặt hệ thống ống gió điều hòa, thông gió, hút khói, kho lạnh cho công trình miền Tây. | (Trang khung) Liên hệ báo giá (`../lien-he/#bao-gia`) |
| **Năng lực sản xuất** | [nang-luc-san-xuat/index.html](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/nang-luc-san-xuat/index.html) | `NĂNG LỰC SẢN XUẤT` | Gia công ống gió **ngay tại xưởng** An Giang | Từ cắt tôn, chấn, ghép mí đến kiểm tra và đóng gói – đáp ứng đơn hàng theo bản vẽ của từng công trình. | (Trang khung) Liên hệ báo giá (`../lien-he/#bao-gia`) |
| **Dự án** | [du-an/index.html](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/du-an/index.html) | `DỰ ÁN – CÔNG TRÌNH` | Đồng hành cùng **công trình miền Tây** | Hình ảnh và thông tin các công trình Phúc Thịnh KG cung cấp ống gió và thi công (đang cập nhật). | (Trang khung) Liên hệ báo giá (`../lien-he/#bao-gia`) |

* **Hiệu chỉnh đặc biệt trên trang Giới thiệu:** Đã đổi H2 của Section 2 (`#ve-chung-toi`) từ *"Xưởng ống gió của người miền Tây"* thành **"Về Công ty TNHH Phúc Thịnh KG"** để đảm bảo không bị trùng lặp với H1 slogan mới. Đã thêm thuộc tính `scroll-mt-20 md:scroll-mt-24` vào tất cả các section đích `#ve-chung-toi`, `#dinh-huong`, `#phat-trien`, `#hinh-anh`, `#the-manh` để khi cuộn tới luôn có khoảng hở an toàn cách mép dưới của header 16px.

---

## 4. KẾT QUẢ ĐO HEADER & NÚT HOTLINE (MỤC 5)

Thực hiện đo đạc tự động bằng Selenium trên Chrome headless đối với phần tử nút điện thoại `#header-cta-phone-btn` và khung chứa container `max-w-container mx-auto px-4 sm:px-6 md:px-8`:

| Kích thước Viewport | Tọa độ mép phải nút (`btnRight`) | Khoảng cách tới mép phải Viewport (`distToVpRight`) | Khoảng cách tới mép phải Container (`distToContainerRight`) | Padding phải Container (`containerPaddingRight`) | Nút bo góc trọn vẹn (Pill intact) | Tiêu chí $\ge 32\text{px}$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1280px** | 1233 px | **47 px** | **32 px** | 32 px | Có | **ĐẠT** |
| **1366px** | 1284 px | **83 px** | **32 px** | 32 px | Có | **ĐẠT** |
| **1440px** | 1321 px | **120 px** | **32 px** | 32 px | Có | **ĐẠT** |
| **1536px** | 1369 px | **168 px** | **32 px** | 32 px | Có | **ĐẠT** |
| **1600px** | 1401 px | **200 px** | **32 px** | 32 px | Có | **ĐẠT** |
| **1920px** | 1561 px | **360 px** | **32 px** | 32 px | Có | **ĐẠT** |

### Phân tích nguyên nhân & cơ chế hiển thị an toàn:
- Khung chứa container sử dụng class `max-w-container` (giới hạn bề rộng tối đa 1280px) căn giữa bằng `mx-auto` và có sẵn padding `md:px-8` (tương đương 32px mỗi bên).
- Tại kích thước 1280px, với thanh cuộn dọc (scrollbar) tiêu chuẩn 15px của Windows Chrome, bề rộng hiển thị thực tế của viewport là 1265px. Khoảng cách từ mép phải nút bấm đến thanh cuộn đạt đúng **32px** (và tới mép tuyệt đối của cửa sổ là **47px**).
- Tại các màn hình rộng hơn (1366px đến 1920px), do container được neo ở giữa, khoảng cách tới mép phải viewport tăng dần từ 83px đến 360px, nút Hotline luôn giữ nguyên bo tròn dạng viên thuốc (rounded-full) 46px hoàn chỉnh, không bao giờ bị xén mép hay chạm sát viền màn hình.

---

## 5. SỐ LIỆU KIỂM THỬ TỰ ĐỘNG TOÀN DIỆN ([tools/test-hero-slogan.py](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/test-hero-slogan.py))

### A. Kiểm thử 4 Trang x 5 Viewports
| Trang | 375px (Mobile) | 768px (Tablet) | 1024px (Laptop) | 1280px (Desktop) | 1440px (Wide) |
|---|:---:|:---:|:---:|:---:|:---:|
| `gioi-thieu/` | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow |
| `thi-cong/` | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow |
| `nang-luc-san-xuat/` | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow |
| `du-an/` | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow | 0 error, 0 overflow |

- **Kiểm tra từ mồ côi (Orphan word check) ở 375px:** Thuộc tính `max-w-[20ch]` kết hợp `[text-wrap:balance]` phân bổ dòng cân đối; không có dòng nào bị rớt lại chỉ duy nhất 1 từ đơn lẻ. Cụm highlight `.hl-slogan` xuống dòng mượt mà, vệt gạch chân hiển thị clone đồng nhất.
- **Tương phản văn bản:** Nhãn trang và breadcrumb trên nền `bg-mist` sử dụng `text-ink/65` đạt độ tương phản **5.29:1** (vượt chuẩn WCAG AA 4.5:1).

### B. Kiểm thử Liên kết Nhảy nhanh (Quick-links Clearance trên `gioi-thieu/`)
Chiều cao Header cố định khi cuộn là 79px. Khi nhấp vào các liên kết nhảy nhanh trong hero:
- `#ve-chung-toi`: Vị trí sau cuộn `top = 95.0px` $\rightarrow$ Khoảng trống cách mép dưới header = **+16.0 px** (Không bị che).
- `#dinh-huong`: Vị trí sau cuộn `top = 95.2px` $\rightarrow$ Khoảng trống cách mép dưới header = **+16.2 px** (Không bị che).
- `#phat-trien`: Vị trí sau cuộn `top = 95.2px` $\rightarrow$ Khoảng trống cách mép dưới header = **+16.2 px** (Không bị che).
- `#hinh-anh`: Vị trí sau cuộn `top = 95.0px` $\rightarrow$ Khoảng trống cách mép dưới header = **+16.0 px** (Không bị che).
- `#the-manh`: Vị trí sau cuộn `top = 95.0px` $\rightarrow$ Khoảng trống cách mép dưới header = **+16.0 px** (Không bị che).

### C. Kiểm thử Giảm chuyển động (Prefers-reduced-motion)
- Khi kích hoạt `prefers-reduced-motion: reduce`: Thuộc tính `animationName` của `.hl-slogan` chuyển ngay sang `none`, `backgroundSize` đạt `100% 19.2px` ngay lập tức, vệt sáng hiển thị đầy đủ tức thì mà không chạy hoạt cảnh.

### D. Kiểm tra Hồi quy Toàn site & Không làm biến động trang khác
- Lệnh `node tools/sync-layout.mjs --check`: **0 file bị lệch** (`Drift detected: 0`).
- Lệnh an toàn `git diff --stat lien-he/index.html index.html`: **0 thay đổi** (2 trang này hoàn toàn giữ nguyên, không bị ảnh hưởng).

---

## 6. DANH MỤC ẢNH CHỤP MÀN HÌNH ĐẦU TRANG (ABOVE-THE-FOLD SCREENSHOTS)

Các ảnh chụp màn hình phần đầu trang (viewport đầu tiên) của cả 4 trang ở 2 kích thước 375px và 1440px đã được lưu đầy đủ vào thư mục `_kiem-thu/`:

1. [_kiem-thu/hero-slogan-gioi-thieu-375.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-gioi-thieu-375.png) – Trang Giới thiệu (Mobile 375px)
2. [_kiem-thu/hero-slogan-gioi-thieu-1440.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-gioi-thieu-1440.png) – Trang Giới thiệu (Desktop 1440px)
3. [_kiem-thu/hero-slogan-thi-cong-375.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-thi-cong-375.png) – Trang Dịch vụ thi công (Mobile 375px)
4. [_kiem-thu/hero-slogan-thi-cong-1440.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-thi-cong-1440.png) – Trang Dịch vụ thi công (Desktop 1440px)
5. [_kiem-thu/hero-slogan-nang-luc-san-xuat-375.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-nang-luc-san-xuat-375.png) – Trang Năng lực sản xuất (Mobile 375px)
6. [_kiem-thu/hero-slogan-nang-luc-san-xuat-1440.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-nang-luc-san-xuat-1440.png) – Trang Năng lực sản xuất (Desktop 1440px)
7. [_kiem-thu/hero-slogan-du-an-375.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-du-an-375.png) – Trang Dự án – Công trình (Mobile 375px)
8. [_kiem-thu/hero-slogan-du-an-1440.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/hero-slogan-du-an-1440.png) – Trang Dự án – Công trình (Desktop 1440px)

---

HOÀN TẤT HERO TUYÊN NGÔN

