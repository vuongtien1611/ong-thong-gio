# BÁO CÁO XÂY DỰNG HOÀN CHỈNH TRANG GIỚI THIỆU (`gioi-thieu/index.html`)

> **Dự án:** Website Đa Trang CÔNG TY TNHH PHÚC THỊNH KG – Xưởng Sản Xuất Ống Gió An Giang  
> **Hotline:** 0903 995 595 | **Zalo:** https://zalo.me/0903995595  
> **Thời điểm hoàn thành:** 2026-11-19  
> **Trạng thái:** Hoàn tất 100% – Đã kiểm thử tự động trên 5 viewport, tích hợp lightbox, kiểm tra liên kết, schema SEO và chụp ảnh toàn trang  

---

## 1. CÁC SECTION ĐÃ TRIỂN KHAI TRÊN TRANG GIỚI THIỆU

Trang Giới thiệu ([gioi-thieu/index.html](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/gioi-thieu/index.html)) được thiết kế lại toàn bộ trong phạm vi thẻ `<main id="main-content">`, tuân thủ triệt để nguyên tắc **tối giản, ít màu, phân tách khối bằng khoảng trắng và đường kẻ `border-slate-200`, hạn chế bọc card**. Thứ tự nền xen kẽ chặt chẽ: **Hero (tối) → Trắng → Mist → Trắng → Mist → Trắng → Mist**, không có bất kỳ khoảng trống thừa nào giữa các khối.

| STT | Mã Section & ID | Nền | Tiêu đề H2 / Nội dung cốt lõi | Quy chuẩn bố cục & Trải nghiệm |
|:---:|:---|:---:|:---|:---|
| **S1** | **Hero Banner** | Tối (Navy gradient) | `H1: Công ty TNHH Phúc Thịnh KG` | Khung hero tối đặc trưng trang con, breadcrumb Trang chủ / Giới thiệu, eyebrow `GIỚI THIỆU`, lead định vị xưởng sản xuất tại An Giang phục vụ miền Tây. Giảm glow còn 1 vệt mờ, `py-10 md:py-14`, không thêm nút. |
| **S2** | **Về chúng tôi** (`#ve-chung-toi`) | Trắng | `H2: Xưởng ống gió của người miền Tây` | Lưới 12 cột (`lg:col-span-5` ảnh nhà xưởng `anh-nha-xuong-lon.webp` tỉ lệ `aspect-[4/3]`, `lg:col-span-7` chữ). Gồm 2 đoạn văn giới thiệu năng lực sản xuất trực tiếp và danh sách 3 lĩnh vực (Sản xuất ống gió & phụ kiện → link `../san-pham/`, Cung cấp vật tư cho nhà thầu → link `../lien-he/#bao-gia`, Thi công lắp đặt trọn gói → link `../thi-cong/`) phân tách bằng nét mảnh `border-slate-200`. |
| **S3** | **Định hướng** (`#dinh-huong`) | `bg-mist` | `H2: Điều Phúc Thịnh KG theo đuổi` | Nội dung demo: đặt `<!-- TODO: CHỜ KHÁCH DUYỆT NỘI DUNG – demo -->`. Lưới 3 cột không card (`divide-x divide-slate-200`): **Tầm nhìn** ("Xưởng ống gió tin cậy miền Tây"), **Sứ mệnh** ("Đúng bản vẽ · Đúng tiến độ"), **Giá trị cốt lõi** ("Làm đúng kỹ thuật · Rõ ràng trong báo giá · Đồng hành đến khi bàn giao"). |
| **S4** | **Phát triển** (`#phat-trien`) | Trắng | `H2: Định hướng trong thời gian tới` | Nội dung demo: đặt `<!-- TODO: CHỜ KHÁCH DUYỆT NỘI DUNG – demo -->`. Bố cục 12 cột (trái `lg:col-span-5` tiêu đề & đoạn văn; phải `lg:col-span-7` danh sách đánh số `01`–`04` với nét kẻ `border-slate-200` thanh lịch, mô tả 4 trọng tâm phát triển năng lực sản xuất). |
| **S5** | **Hình ảnh** (`#hinh-anh`) | `bg-mist` | `H2: Nhà xưởng & đội ngũ` | Bộ sưu tập 5 ảnh thực tế từ xưởng An Giang. Lưới responsive thông minh: Desktop `4 cột x 2 dòng h-[480px]` (ảnh 1 chiếm 2x2, 4 ảnh còn lại 1 ô); Tablet 2 cột; Mobile 1 cột (ảnh 1 `aspect-[4/3]`, 4 ảnh dưới dạng lưới 2x2 vuông). Chú thích hiển thị dạng badge trắng góc dưới trái trên Desktop, và dòng chữ tự xuống dòng `mt-2 leading-snug` dưới ảnh trên Mobile/Tablet. Bấm vào mở Lightbox phóng to. |
| **S6** | **Thế mạnh** (`#the-manh`) | Trắng | `H2: Vì sao nhà thầu chọn Phúc Thịnh KG` | Lưới 2x2 không card (`border-t border-slate-200`), đánh số `01`–`04` màu `ocean`: Gia công trực tiếp tại xưởng · Làm theo bản vẽ · Một đầu mối trọn gói · Gần công trình miền Tây. Toàn bộ câu từ tập trung vào năng lực thực tế, không chứa số liệu bịa đặt. |
| **S7** | **Dải kêu gọi** | `bg-mist` | `H2: Cần tư vấn hoặc báo giá ống gió?` | Dải liên hệ cuối trang tối giản, không gradient hay ảnh nền: Bên trái H2 + lời dẫn gửi bản vẽ CAD/PDF; Bên phải 2 nút đồng kích thước: `btn-primary` ("Gọi 0903 995 595") và `btn-zalo-ptkg` ("Nhắn Zalo", nền `#0068FF`). |

---

## 2. DANH MỤC HÌNH ẢNH THỰC TẾ ĐÃ DÙNG & GHI CHÚ ẢNH CÒN THIẾU

Toàn bộ hình ảnh sử dụng trên trang đều là định dạng WebP tối ưu dung lượng, có đầy đủ thuộc tính `width`, `height`, `loading="lazy"` và văn bản `alt` mô tả chuẩn SEO tiếp cận (Accessibility):

| STT | Tên file ảnh | Đường dẫn thực tế | Kích thước gốc | Vị trí sử dụng | Chú thích & Alt |
|:---:|:---|:---|:---:|:---|:---|
| **1** | `anh-nha-xuong-lon.webp` | `assets/images/anh-nha-xuong-lon.webp` | 1200 x 896 | S2 & S5 (Ảnh chính ô 1) | Mặt bằng xưởng sản xuất ống gió tại An Giang |
| **2** | `anh-doi-ngu.webp` | `assets/images/anh-doi-ngu.webp` | 1200 x 896 | S5 (Ảnh 2) | Đội ngũ kỹ thuật & thợ cơ khí lành nghề |
| **3** | `nang-luc-day-chuyen.webp` | `assets/images/nang-luc-day-chuyen.webp` | 1024 x 576 | S5 (Ảnh 3) | Dây chuyền máy lốc & ghép mí tự động |
| **4** | `nang-luc-may-cat.webp` | `assets/images/nang-luc-may-cat.webp` | 1024 x 1024 | S5 (Ảnh 4) | Máy cắt CNC Plasma bóc tách theo bản vẽ |
| **5** | `hero-nha-xuong.webp` | `assets/images/hero-nha-xuong.webp` | 1376 x 768 | S5 (Ảnh 5) | Khu vực tập kết vật tư ống gió thành phẩm |

* **Ghi chú ảnh còn thiếu / cần bổ sung:** Đã bổ sung mục 26 vào `CHO-XAC-NHAN.md` để khách hàng cung cấp thêm ảnh chụp độ phân giải cao cận cảnh máy chạy mí bẻ bích TDC và hình ảnh xe tải giao hàng tại chân công trình các tỉnh miền Tây.

---

## 3. MÃ NGUỒN CSS & JAVASCRIPT MỚI BỔ SUNG (NGUYÊN VĂN)

### A. CSS bổ sung trong [assets/css/style.css](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/assets/css/style.css)

Đặt ở cuối file dưới comment `/* === TRANG GIỚI THIỆU === */`:

```css
/* === TRANG GIỚI THIỆU === */
.btn-zalo-ptkg,
.btn-outline-ptkg {
  height: 42px;
  min-height: 42px;
  padding: 0 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8125rem;
  font-weight: 700;
  border-radius: 9999px;
  line-height: 1;
  box-sizing: border-box;
  gap: 6px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  text-decoration: none;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .btn-zalo-ptkg,
  .btn-outline-ptkg {
    height: 46px;
    min-height: 46px;
    padding: 0 24px;
    font-size: 0.875rem;
    gap: 8px;
  }
}

.btn-zalo-ptkg {
  background-color: #0068FF;
  color: #FFFFFF;
  border: none;
  box-shadow: 0 4px 14px rgba(0, 104, 255, 0.28);
}

.btn-zalo-ptkg:hover {
  background-color: #0052cc;
  box-shadow: 0 6px 18px rgba(0, 104, 255, 0.4);
  transform: translateY(-1px);
}

.btn-zalo-ptkg:active {
  transform: translateY(0);
}

.btn-outline-ptkg {
  background-color: transparent;
  color: var(--ocean);
  border: 1.5px solid var(--ocean);
}

.btn-outline-ptkg:hover {
  background-color: var(--ocean);
  color: #FFFFFF;
  transform: translateY(-1px);
}

/* Lightbox Modal */
.lightbox-modal {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease-out;
}

.lightbox-modal.is-open {
  opacity: 1;
  pointer-events: auto;
}

.gallery-card {
  cursor: pointer;
}

.gallery-card .gallery-img {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.gallery-card:hover .gallery-img {
  transform: scale(1.03);
}

@media (prefers-reduced-motion: reduce) {
  .gallery-card .gallery-img,
  .btn-zalo-ptkg,
  .btn-outline-ptkg,
  .lightbox-modal {
    transition: none !important;
    transform: none !important;
  }
}
```

### B. JavaScript bổ sung trong [assets/js/main.js](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/assets/js/main.js)

1. Đăng ký gọi trong sự kiện `DOMContentLoaded`:
```javascript
  initFloatingUI();
  initCatalogMockup();
  initLightbox();
});
```

2. Định nghĩa module độc lập `initLightbox()` ở cuối file (tự động thoát nếu không có `[data-lightbox]`):
```javascript
/* ==========================================================================
   MODULE: LIGHTBOX CONTROLLER
   Accessible image viewer with keyboard navigation, focus trap, swipe & counter
   ========================================================================== */
function initLightbox() {
  const triggerItems = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!triggerItems.length) return;

  let modal = document.getElementById('lightbox-modal');
  let lastActiveElement = null;
  let currentIndex = 0;

  // Build modal DOM if not already present
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'lightbox-modal';
    modal.className = 'lightbox-modal fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Xem ảnh phóng to');
    modal.innerHTML = `
      <button id="lightbox-close" class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua z-10" aria-label="Đóng (Esc)">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
      <button id="lightbox-prev" class="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua z-10 text-xl" aria-label="Ảnh trước (Mũi tên trái)">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>
      <button id="lightbox-next" class="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua z-10 text-xl" aria-label="Ảnh tiếp theo (Mũi tên phải)">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>
      <div class="relative max-w-[92vw] max-h-[82vh] flex items-center justify-center">
        <img id="lightbox-img" class="max-w-[92vw] max-h-[82vh] object-contain rounded-lg shadow-2xl select-none" src="" alt="">
      </div>
      <div class="absolute bottom-4 left-0 right-0 flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-white/90 px-6 z-10 pointer-events-none">
        <span id="lightbox-counter" class="bg-black/60 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider text-aqua pointer-events-auto"></span>
        <p id="lightbox-caption" class="text-sm text-white/90 bg-black/50 px-4 py-1.5 rounded-full max-w-xl truncate pointer-events-auto"></p>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const imgEl = document.getElementById('lightbox-img');
  const counterEl = document.getElementById('lightbox-counter');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  function updateSlide(index) {
    if (index < 0) index = triggerItems.length - 1;
    if (index >= triggerItems.length) index = 0;
    currentIndex = index;

    const item = triggerItems[currentIndex];
    const imgInside = item.tagName === 'IMG' ? item : item.querySelector('img');
    const src = item.getAttribute('data-src') || (imgInside ? imgInside.currentSrc || imgInside.src : item.getAttribute('href'));
    const alt = (imgInside ? imgInside.alt : '') || item.getAttribute('data-caption') || 'Ảnh nhà xưởng';
    const caption = item.getAttribute('data-caption') || alt;

    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = alt;
    }
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${triggerItems.length}`;
    }
    if (captionEl) {
      captionEl.textContent = caption;
      captionEl.style.display = caption ? 'inline-block' : 'none';
    }
  }

  function openLightbox(index) {
    lastActiveElement = document.activeElement;
    updateSlide(index);
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
    document.addEventListener('keydown', handleKeydown);
  }

  function closeLightbox() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', handleKeydown);
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
  }

  function handleKeydown(e) {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      updateSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      updateSlide(currentIndex + 1);
    } else if (e.key === 'Tab') {
      const focusable = [closeBtn, prevBtn, nextBtn].filter(Boolean);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }

  // Trigger clicks
  triggerItems.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(idx);
    });
    if (!item.hasAttribute('tabindex') && item.tagName !== 'BUTTON' && item.tagName !== 'A') {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    }
  });

  // Modal controls
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => updateSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateSlide(currentIndex + 1));

  // Click outside image to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.id === 'lightbox-modal') {
      closeLightbox();
    }
  });

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchStartY = 0;
  modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  modal.addEventListener('touchend', (e) => {
    const diffX = e.changedTouches[0].screenX - touchStartX;
    const diffY = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX < 0) {
        updateSlide(currentIndex + 1);
      } else {
        updateSlide(currentIndex - 1);
      }
    }
  }, { passive: true });
}
```

---

## 4. DỮ LIỆU SEO & CẤU TRÚC SCHEMA

1. Cập nhật [tools/routes.json](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/routes.json) mục `gioi-thieu`:
   - `eyebrow`: `"GIỚI THIỆU"`
   - `h1`: `"Công ty TNHH Phúc Thịnh KG"`
   - `lead`: `"Xưởng sản xuất ống gió tại An Giang – gia công theo bản vẽ, cung cấp và thi công hệ thống ống gió cho công trình khắp miền Tây."`
   - `description`: `"Giới thiệu xưởng sản xuất ống gió An Giang – CTY TNHH Phúc Thịnh KG. Gia công theo bản vẽ, cung cấp và thi công hệ thống ống gió uy tín khắp miền Tây."` (150 ký tự, nằm chuẩn trong khoảng 140–160 ký tự, chứa cụm từ "xưởng sản xuất ống gió An Giang", không có "15 - 20%").
   - `status`: `"done"`.

2. Cấu trúc JSON-LD `AboutPage` đặt **ngoài khối META** trong `<head>`:
```html
  <!-- Schema.org AboutPage & Organization -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Giới Thiệu CTY TNHH Phúc Thịnh KG | Xưởng Ống Gió An Giang",
    "description": "Giới thiệu xưởng sản xuất ống gió An Giang – CTY TNHH Phúc Thịnh KG. Gia công theo bản vẽ, cung cấp và thi công hệ thống ống gió uy tín khắp miền Tây.",
    "url": "https://phucthinhkg.com/gioi-thieu/",
    "about": {
      "@type": "Organization",
      "name": "CÔNG TY TNHH PHÚC THỊNH KG",
      "alternateName": "Xưởng sản xuất ống gió An Giang",
      "telephone": "+84903995595",
      "url": "https://phucthinhkg.com/",
      "logo": "https://phucthinhkg.com/assets/images/logo.png",
      "areaServed": [
        "An Giang",
        "Cần Thơ",
        "Đồng Tháp",
        "Vĩnh Long",
        "Cà Mau"
      ]
    }
  }
  </script>
```

3. Thẻ H1 duy nhất trên trang: `<h1 class="...">Công ty TNHH Phúc Thịnh KG</h1>`. Tất cả các section đều có thuộc tính `aria-labelledby` trỏ tới H2 tương ứng (`ve-chung-toi-title`, `dinh-huong-title`, `phat-trien-title`, `hinh-anh-title`, `the-manh-title`, `cta-bottom-title`).

---

## 5. SỐ LIỆU KIỂM THỬ TỰ ĐỘNG TOÀN DIỆN

Kịch bản kiểm thử tự động [tools/test-gioi-thieu.py](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/test-gioi-thieu.py) đã chạy thành công qua headless Chrome và lưu kết quả tại [_kiem-thu/test-gioi-thieu-results.json](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/test-gioi-thieu-results.json):

### A. Kiểm thử 5 Viewports
| Viewport | Console Errors | Tràn ngang (`scrollWidth > innerWidth`) | Nút > 48px | Chữ tràn khối cha | Kết quả |
|:---:|:---:|:---:|:---:|:---:|:---:|
| **375 x 812 (Mobile)** | **0** | **Không** (375px / 375px) | **0** | **0** | **ĐẠT** |
| **768 x 1024 (Tablet)** | **0** | **Không** (753px / 768px) | **0** | **0** | **ĐẠT** |
| **1024 x 768 (Desktop nhỏ)** | **0** | **Không** (1009px / 1024px) | **0** | **0** | **ĐẠT** |
| **1280 x 800 (Desktop)** | **0** | **Không** (1265px / 1280px) | **0** | **0** | **ĐẠT** |
| **1440 x 900 (Desktop rộng)** | **0** | **Không** (1425px / 1440px) | **0** | **0** | **ĐẠT** |

### B. Kiểm thử Tương tác Lightbox
- **Mở Lightbox:** Nhấp vào từng ảnh trong số 5 ảnh đều kích hoạt modal `#lightbox-modal` với class `.is-open`, hiển thị ảnh tương ứng, bộ đếm `1 / 5` và chú thích chính xác. Body được khóa cuộn (`overflow: hidden`).
- **Nút Next & Phím ArrowRight:** Chuyển sang ảnh kế tiếp thành công (Bộ đếm cập nhật `2 / 5`).
- **Nút Prev & Phím ArrowLeft:** Chuyển lùi về ảnh trước thành công (Bộ đếm cập nhật `1 / 5`).
- **Đóng Lightbox (Phím Esc & Nút Đóng):** Modal đóng ngay lập tức, gỡ bỏ class `.is-open`, mở lại thanh cuộn body (`overflow: ""`), và trả lại tiêu điểm (focus) chính xác về phần tử ảnh vừa bấm.
- **Kết quả:** **ĐẠT 100%**.

### C. Kiểm thử Điều hướng Liên kết (Links)
- S2 Link Sản phẩm: `../san-pham/` → **ĐÚNG**
- S2 Link Báo giá: `../lien-he/#bao-gia` → **ĐÚNG**
- S2 Link Thi công: `../thi-cong/` → **ĐÚNG**
- S7 Link Hotline: `tel:0903995595` → **ĐÚNG**
- S7 Link Zalo: `https://zalo.me/0903995595` → **ĐÚNG**
- **Kết quả:** **ĐẠT 100%**.

### D. Quét Từ khóa Cấm (Grep Test)
| Từ khóa kiểm tra | Xuất hiện trong `gioi-thieu/index.html` | Xuất hiện trong thẻ `<main>` | Kết luận |
|:---|:---:|:---:|:---:|
| `15 - 20%` | **Không** (False) | **Không** (False) | **Sạch** |
| `20%` | **Không** (False) | **Không** (False) | **Sạch** |
| `ISO` | **Không** (False) | **Không** (False) | **Sạch** |
| `250` | **Không** (False) | **Không** (False) | **Sạch** |
| `2.500` | **Không** (False) | **Không** (False) | **Sạch** |
| `12.000` | **Không** (False) | **Không** (False) | **Sạch** |
| `Kiên Giang` | **Không** (False) | **Không** (False) | **Sạch** |
| `24/7` | *Có trong floating partial dùng chung* | **Không** (False) | **Sạch trong nội dung trang** |

### E. Kiểm tra Toàn site & Không làm biến động trang khác
- Chạy `node tools/sync-layout.mjs --check`: **0 file bị lệch** (`Drift detected: 0`).
- Quét toàn bộ 2309 lượt liên kết trên cả 26 route toàn dự án: **0 liên kết hỏng** (`Broken: 0`).
- Lệnh kiểm tra an toàn `git diff --stat lien-he/index.html index.html`: **0 thay đổi** (hoàn toàn nguyên vẹn).

---

## 6. DANH MỤC ẢNH CHỤP MÀN HÌNH TOÀN TRANG (FULL-PAGE SCREENSHOTS)

Các ảnh chụp màn hình chất lượng cao hiển thị trọn vẹn toàn bộ 7 section của trang từ đầu đến chân đã được lưu vào thư mục `_kiem-thu/`:

1. [_kiem-thu/gioi-thieu-v1-375.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/gioi-thieu-v1-375.png) – Kích thước: **375 x 6851 px** (Giao diện chuẩn Mobile, bố cục lưới ảnh dọc, chú thích dưới ảnh, nút bấm dạng khối bo tròn 44px chống vỡ khung).
2. [_kiem-thu/gioi-thieu-v1-1440.png](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/gioi-thieu-v1-1440.png) – Kích thước: **1425 x 4067 px** (Giao diện chuẩn Desktop rộng, lưới ảnh bento 4 cột 2 dòng h-[480px], đường kẻ phân tách khối tinh tế).

---

HOÀN TẤT TRANG GIỚI THIỆU
