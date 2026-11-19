# BÁO CÁO BƯỚC 1 – XÂY DỰNG HOÀN CHỈNH TRANG LIÊN HỆ

**Dự án:** Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng sản xuất ống gió An Giang  
**File thực hiện chính:** [`lien-he/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/lien-he/index.html)  
**Thời gian hoàn thành:** 19/11/2026  
**Trạng thái:** Hoàn tất 100%, vượt qua toàn bộ 8 bài kiểm thử tự động, 0 layout drift, 0 console error.

---

## 1. DANH SÁCH 9 SECTION ĐÃ XÂY DỰNG

Toàn bộ 9 section được xây dựng bên trong thẻ `<main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">` của file [`lien-he/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/lien-he/index.html):

| STT | Section ID | Tên Section | Màu nền | Tóm tắt cấu trúc Component & Nội dung |
| :--- | :--- | :--- | :--- | :--- |
| **3.1** | *(Page Hero)* | Banner mở đầu trang Liên hệ | `bg-gradient-to-b from-slate-950 via-navy to-slate-900` | Breadcrumb điều hướng (`Trang chủ` / `Liên hệ`), Eyebrow badge `LIÊN HỆ & BÁO GIÁ`, H1 "Liên hệ & nhận báo giá trực tiếp từ xưởng", đoạn lead chuẩn trung tính và hàng 3 nút CTA: Gọi điện (`tel:0903995595`), Nhắn Zalo gửi bản vẽ (`https://zalo.me/0903995595`), Cuộn đến form báo giá (`#bao-gia`). |
| **3.2** | `#kenh-lien-he` | Kênh liên hệ nhanh | `bg-white` | Lưới 4 card trực quan: (1) Hotline kỹ thuật `0903 995 595`, (2) Zalo xưởng gửi file CAD/PDF, (3) Hòm thư điện tử `[Đang cập nhật]` kèm TODO chờ khách xác nhận, (4) Vị trí xưởng liên kết trỏ xuống `#ban-do`. |
| **3.3** | `#bao-gia` | Biểu mẫu báo giá trực tiếp | `bg-slate-950` (Ảnh xưởng thật + slate overlay) | **Cột trái (5 cols):** Eyebrow `TIẾP NHẬN BÁO GIÁ`, H2 "Để báo giá nhanh & chính xác, anh/chị gửi kèm:", danh sách 6 gạch đầu dòng tích xanh kỹ thuật và hộp ghi chú "Chưa có bản vẽ? Cứ gửi mô tả nhu cầu...".<br>**Cột phải (7 cols):** Form `#quick-quote-form` giữ nguyên đầy đủ id điều khiển, huy hiệu "Tư vấn theo bản vẽ", 2 nút CTA (Gửi qua Zalo & Gửi trực tiếp) và Success State tương tác. |
| **3.4** | `#quy-trinh-bao-gia` | Quy trình tiếp nhận & báo giá | `bg-mist` | Lưới 4 bước tuần tự rõ ràng: `01` Tiếp nhận yêu cầu, `02` Bóc tách kỹ thuật, `03` Báo giá cạnh tranh, `04` Gia công & Cấp hàng. Mỗi card có badge số thứ tự bo góc nổi bật, mô tả chuẩn cơ khí và thẻ tag phân loại quy trình. |
| **3.5** | `#gui-ban-ve` | Hướng dẫn gửi bản vẽ | `bg-white` | **Cột trái (7 cols):** 4 thẻ định dạng file (.DWG/.DXF AutoCAD, .PDF scan/mặt bằng, .JPG/.PNG ảnh chụp/bản vẽ tay, .ZIP/.RAR gói hồ sơ thầu BOQ).<br>**Cột phải (5 cols):** Thẻ nền tối `bg-navy` chứa "4 lưu ý khi gửi bản vẽ" (độ dày tôn, loại bích, cách nhiệt, địa điểm) + nút Zalo gửi file dung lượng lớn. |
| **3.6** | `#ban-do` | Thông tin doanh nghiệp & Bản đồ xưởng | `bg-mist` | **Cột trái (5 cols):** Bảng danh sách mô tả `<dl>` chứa thông tin công ty đã xác nhận và các mục `[Đang cập nhật]` kèm TODO.<br>**Cột phải (7 cols):** Khung kỹ thuật `#factory-map` nền tối `blueprint-grid` có icon ghim vị trí tỏa sóng, giới thiệu vị trí An Giang trung chuyển ĐBSCL và nút "Hỏi đường đến xưởng qua Zalo". |
| **3.7** | `#khu-vuc` | Khu vực phục vụ miền Tây | `bg-white` | Hàng 7 chip chọn nhanh tỉnh thành (`data-quote-province`) phủ kín vùng Tây Nam Bộ: An Giang, Rạch Giá / Phú Quốc (An Giang), Cần Thơ, Đồng Tháp, Vĩnh Long, Cà Mau, Các tỉnh ĐBSCL khác. Bấm chip tự động điền form `#quote-province`, cuộn tới form và hiển thị Toast phản hồi. |
| **3.8** | `#hoi-dap` | Câu hỏi thường gặp (FAQ) | `bg-mist` | 6 khối câu hỏi thường gặp dạng `<details class="faq-details">` và `<summary>` chuẩn HTML5, icon dấu cộng xoay 45 độ bằng CSS khi mở, giải đáp chi tiết về bóc tách bản vẽ, thời gian phản hồi, giao hàng, phi tiêu chuẩn, đơn hàng nhỏ và thanh toán. |
| **3.9** | *(Bottom CTA)* | Banner kêu gọi hành động cuối trang | `bg-white` (Container thẻ gradient tối `from-navy via-brand-dark to-ocean`) | Card bo tròn lớn 3xl nổi bật, tiêu đề "Cần báo giá gấp cho công trình của bạn?", đoạn mô tả kết nối kỹ thuật xưởng và bộ đôi nút Hotline + Zalo gửi bản vẽ. |

Ngoài ra, thẻ `<head>` của trang được bổ sung 3 khối dữ liệu có cấu trúc JSON-LD chuẩn Schema.org (đặt ngoài marker META):
1. `Schema.org ContactPage`: Định danh trang liên hệ chính thức của công ty.
2. `Schema.org LocalBusiness`: Khai báo doanh nghiệp sản xuất cơ khí, hotline `+84903995595`, vùng phục vụ 9 tỉnh/thành ĐBSCL.
3. `Schema.org FAQPage`: Khai báo danh mục 6 câu hỏi và câu trả lời thường gặp phục vụ SEO Rich Snippet.

---

## 2. NGUYÊN VĂN CÁC THAY ĐỔI TRONG `assets/js/main.js`

File sửa đổi: [`assets/js/main.js`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/assets/js/main.js)

### 2.1 Đối tượng `SITE.provinceSlugs`

```javascript
  provinces: ['An Giang', 'Cần Thơ', 'Đồng Tháp', 'Vĩnh Long', 'Cà Mau', 'Rạch Giá', 'Phú Quốc'],
  provinceSlugs: {
    'an-giang': 'An Giang',
    'rach-gia': 'Kiên Giang',
    'phu-quoc': 'Kiên Giang',
    'kien-giang': 'Kiên Giang',
    'can-tho': 'Cần Thơ',
    'dong-thap': 'Đồng Tháp',
    'vinh-long': 'Vĩnh Long',
    'ca-mau': 'Cà Mau',
    'khac': 'Khác'
  }
};
```

### 2.2 Hàm `window.prefillQuote`

```javascript
// Expose Global Prefill API
window.prefillQuote = function({ product, service, province, fromProvinceTrigger } = {}) {
  // 1. Build lookup tables dynamically from SITE
  const productMap = {};
  const productReverseMap = {};
  (SITE.products || []).forEach(p => {
    productMap[p.slug.toLowerCase()] = p.name;
    productReverseMap[p.name.toLowerCase()] = p.slug;
  });

  const serviceMap = {};
  const serviceReverseMap = {};
  (SITE.services || []).forEach(s => {
    serviceMap[s.slug.toLowerCase()] = s.name;
    serviceReverseMap[s.name.toLowerCase()] = s.slug;
  });

  const provinceSlugMap = SITE.provinceSlugs || {};
  const provinceReverseMap = {};
  Object.entries(provinceSlugMap).forEach(([slug, val]) => {
    provinceReverseMap[slug.toLowerCase()] = val;
    provinceReverseMap[val.toLowerCase()] = slug;
  });

  // Resolve Product
  let resolvedProductName = '';
  let resolvedProductSlug = '';
  if (product) {
    const rawP = String(product).trim();
    const lowerP = rawP.toLowerCase();
    if (productMap[lowerP]) {
      resolvedProductName = productMap[lowerP];
      resolvedProductSlug = lowerP;
    } else if (productReverseMap[lowerP]) {
      resolvedProductName = rawP;
      resolvedProductSlug = productReverseMap[lowerP];
    } else {
      const foundEntry = Object.entries(productMap).find(([k, v]) => v.toLowerCase().includes(lowerP) || lowerP.includes(k));
      if (foundEntry) {
        resolvedProductName = foundEntry[1];
        resolvedProductSlug = foundEntry[0];
      } else {
        resolvedProductName = rawP;
        resolvedProductSlug = '';
      }
    }
  }

  // Resolve Service
  let resolvedServiceName = '';
  let resolvedServiceSlug = '';
  if (service) {
    const rawS = String(service).trim();
    const lowerS = rawS.toLowerCase();
    if (serviceMap[lowerS]) {
      resolvedServiceName = serviceMap[lowerS];
      resolvedServiceSlug = lowerS;
    } else if (serviceReverseMap[lowerS]) {
      resolvedServiceName = rawS;
      resolvedServiceSlug = serviceReverseMap[lowerS];
    } else {
      const foundEntry = Object.entries(serviceMap).find(([k, v]) => v.toLowerCase().includes(lowerS) || lowerS.includes(k));
      if (foundEntry) {
        resolvedServiceName = foundEntry[1];
        resolvedServiceSlug = foundEntry[0];
      } else {
        resolvedServiceName = rawS;
        resolvedServiceSlug = '';
      }
    }
  }

  // Resolve Province
  let resolvedProvinceValue = '';
  let resolvedProvinceSlug = '';
  if (province) {
    const rawProv = String(province).trim();
    const lowerProv = rawProv.toLowerCase();
    if (provinceSlugMap[lowerProv]) {
      resolvedProvinceValue = provinceSlugMap[lowerProv];
      resolvedProvinceSlug = lowerProv;
    } else {
      const matchingSlug = Object.keys(provinceSlugMap).find(k => provinceSlugMap[k].toLowerCase() === lowerProv);
      if (matchingSlug) {
        resolvedProvinceValue = provinceSlugMap[matchingSlug];
        resolvedProvinceSlug = matchingSlug;
      } else {
        resolvedProvinceValue = rawProv;
        resolvedProvinceSlug = lowerProv.replace(/\s+/g, '-');
      }
    }
  }

  const chosenName = resolvedProductName || resolvedServiceName;
  const form = document.getElementById('quick-quote-form');
  const quoteSection = document.getElementById('bao-gia');

  if (!form || !quoteSection) {
    // Subpage -> Redirect to contact page using clean slugs
    const params = new URLSearchParams();
    if (resolvedProductSlug) {
      params.set('sp', resolvedProductSlug);
    } else if (resolvedProductName) {
      params.set('sp', resolvedProductName);
    }

    if (resolvedServiceSlug) {
      params.set('dv', resolvedServiceSlug);
    } else if (resolvedServiceName) {
      params.set('dv', resolvedServiceName);
    }

    if (resolvedProvinceSlug) {
      params.set('tinh', resolvedProvinceSlug);
    } else if (resolvedProvinceValue) {
      params.set('tinh', resolvedProvinceValue);
    }

    const query = params.toString() ? '?' + params.toString() : '';
    window.location.href = `${ROOT}lien-he/${query}#bao-gia`;
    return;
  }

  const successState = document.getElementById('quote-success-state');
  const btnReset = document.getElementById('btn-reset-quote');
  const volumeInput = document.getElementById('quote-volume');
  const provinceSelect = document.getElementById('quote-province');

  // If in success state, reset first
  if (successState && !successState.classList.contains('hidden')) {
    if (btnReset) btnReset.click();
  }

  // Prefill product or service name directly into Volume/Product input
  if (chosenName && volumeInput) {
    volumeInput.value = chosenName;
  }

  // Select matching province if supplied
  let selectedProvinceDisplayText = '';
  if (resolvedProvinceValue && provinceSelect) {
    for (let i = 0; i < provinceSelect.options.length; i++) {
      const opt = provinceSelect.options[i];
      if (opt.value.toLowerCase() === resolvedProvinceValue.toLowerCase() ||
          opt.text.toLowerCase().includes(resolvedProvinceValue.toLowerCase())) {
        provinceSelect.selectedIndex = i;
        selectedProvinceDisplayText = opt.text;
        break;
      }
    }
  }

  // Smooth scroll to quote section with header offset clearance
  const header = document.getElementById('main-header');
  const headerOffset = header ? header.offsetHeight + 16 : (window.innerWidth >= 1280 ? 80 : 64);
  const elementPosition = quoteSection.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });

  // Toast feedback
  if (fromProvinceTrigger) {
    const dispName = selectedProvinceDisplayText ? selectedProvinceDisplayText.split(' (')[0] : resolvedProvinceValue;
    showToast(`Đã chọn khu vực ${dispName} trong form báo giá`);
  } else if (chosenName) {
    showToast(`Đã tự động chọn "${chosenName}" vào biểu mẫu báo giá!`);
  } else if (resolvedProvinceValue) {
    const dispName = selectedProvinceDisplayText ? selectedProvinceDisplayText.split(' (')[0] : resolvedProvinceValue;
    showToast(`Đã chọn khu vực ${dispName} trong form báo giá`);
  }
};
```

### 2.3 Hàm `initQuoteTriggers`

```javascript
/* ==========================================================================
   MODULE 10D: QUOTE TRIGGERS (DATA ATTRIBUTE DELEGATION)
   Delegated click handler for [data-quote-product], [data-quote-service], [data-quote-province]
   ========================================================================== */
function initQuoteTriggers() {
  document.addEventListener('click', (e) => {
    const productBtn = e.target.closest('[data-quote-product]');
    if (productBtn) {
      e.preventDefault();
      const slug = productBtn.getAttribute('data-quote-product');
      window.prefillQuote({ product: slug });
      return;
    }

    const serviceBtn = e.target.closest('[data-quote-service]');
    if (serviceBtn) {
      e.preventDefault();
      const slug = serviceBtn.getAttribute('data-quote-service');
      window.prefillQuote({ service: slug });
      return;
    }

    const provinceBtn = e.target.closest('[data-quote-province]');
    if (provinceBtn) {
      e.preventDefault();
      const prov = provinceBtn.getAttribute('data-quote-province');
      window.prefillQuote({ province: prov, fromProvinceTrigger: true });
      return;
    }
  });
}
```

### 2.4 Bộ đọc tham số URL trong `initQuoteForm`

```javascript
  // Read URL parameters on load for pre-filling quote form
  const urlParams = new URLSearchParams(window.location.search);
  const spParam = urlParams.get('sp') || urlParams.get('product');
  const dvParam = urlParams.get('dv') || urlParams.get('service');
  const tinhParam = urlParams.get('tinh') || urlParams.get('province');
  if (spParam || dvParam || tinhParam) {
    setTimeout(() => {
      window.prefillQuote({ product: spParam, service: dvParam, province: tinhParam });
    }, 250);
  }
```

---

## 3. NGUYÊN VĂN CLASS CSS MỚI TRONG `assets/css/style.css`

File bổ sung: [`assets/css/style.css`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/assets/css/style.css) (dưới comment `/* === BƯỚC 1: TRANG LIÊN HỆ === */`):

```css
/* === BƯỚC 1: TRANG LIÊN HỆ === */
/* Accordion / FAQ styling using native details/summary */
details summary::-webkit-details-marker {
  display: none;
}
details > summary {
  list-style: none;
  cursor: pointer;
}
details > summary:focus-visible {
  outline: 2px solid #0277b6;
  outline-offset: 2px;
  border-radius: 0.75rem;
}
.faq-icon {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
details[open] .faq-icon {
  transform: rotate(45deg);
}
.faq-details {
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.faq-details[open] {
  border-color: rgba(2, 119, 182, 0.4);
  box-shadow: 0 4px 12px -2px rgba(2, 119, 182, 0.08);
}

/* Process step indicator */
.process-step-badge {
  box-shadow: 0 0 0 4px rgba(203, 240, 248, 0.7);
}
```

---

## 4. KẾT QUẢ KIỂM THỬ TỰ ĐỘNG TOÀN DIỆN (MỤC 7)

Kiểm thử được thực hiện bằng script tự động [`tools/test-buoc1.py`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/test-buoc1.py) qua Headless Chrome và Chrome DevTools Protocol. Toàn bộ kết quả số liệu được ghi nhận vào [`_kiem-thu/buoc1-test-results.json`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/buoc1-test-results.json).

### 4.1 Kiểm tra 4 mốc Viewport trên `lien-he/`

| Viewport | Kích thước | Lỗi Console | Tràn ngang (Overflow) | scrollWidth | innerWidth | Kết quả |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Mobile** | 375 x 812 px | **0** | **Không** | 375 px | 375 px | **ĐẠT** |
| **Tablet** | 768 x 1024 px | **0** | **Không** | 753 px | 768 px | **ĐẠT** |
| **Laptop** | 1280 x 800 px | **0** | **Không** | 1265 px | 1280 px | **ĐẠT** |
| **Desktop** | 1440 x 900 px | **0** | **Không** | 1425 px | 1440 px | **ĐẠT** |

- **Ảnh chụp toàn trang đã lưu:**
  - Mốc 375px: [`_kiem-thu/lien-he-v1-375.png`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/lien-he-v1-375.png) (375 x 11.057 px)
  - Mốc 1440px: [`_kiem-thu/lien-he-v1-1440.png`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/_kiem-thu/lien-he-v1-1440.png) (1.425 x 6.474 px)

### 4.2 Kiểm tra 5 tổ hợp Prefill URL & Khoảng hở Header (Clearance)

| Tham số URL kiểm tra | Giá trị điền sẵn vào `#quote-volume` | Giá trị chọn trong `#quote-province` | Chiều cao Header | Top vị trí Form | Khoảng hở an toàn (Clearance) | Đánh giá |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| `?sp=ong-gio-vuong` | `Ống gió vuông bích TDC` | An Giang | 79 px | 99.5 px | **+20.5 px** | **ĐẠT** (Không bị che) |
| `?sp=van-gio` | `Van gió cơ điện VCD, FD` | An Giang | 79 px | 106.5 px | **+27.5 px** | **ĐẠT** (Không bị che) |
| `?dv=ong-gio-kho-lanh` | `Ống gió kho lạnh & chế biến thủy hải sản` | An Giang | 79 px | 100.5 px | **+21.5 px** | **ĐẠT** (Không bị che) |
| `?tinh=an-giang` | *(Trống)* | An Giang | 79 px | 100.5 px | **+21.5 px** | **ĐẠT** (Không bị che) |
| `?sp=ong-gio-tron&tinh=can-tho` | `Ống gió tròn xoắn` | Cần Thơ | 79 px | 100.5 px | **+21.5 px** | **ĐẠT** (Không bị che) |

*Ghi chú: Toàn bộ 5 trường hợp đều bảo đảm khoảng hở an toàn $\ge 20\text{px}$, đỉnh form báo giá `#bao-gia` hiển thị trọn vẹn bên dưới thanh fixed header.*

### 4.3 Kiểm tra nút CTA nhận báo giá liên kết chéo từ trang khác

| Trang xuất phát | Thao tác | URL đích điều hướng đến | Nội dung tự điền `#quote-volume` | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| [`san-pham/van-gio/`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/van-gio/) | Click nút CTA báo giá | `http://127.0.0.1:8108/lien-he/?sp=van-gio#bao-gia` | `Van gió cơ điện VCD, FD` | **ĐẠT** |
| [`thi-cong/ong-gio-kho-lanh/`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/ong-gio-kho-lanh/) | Click nút CTA báo giá | `http://127.0.0.1:8108/lien-he/?dv=ong-gio-kho-lanh#bao-gia` | `Ống gió kho lạnh & chế biến thủy hải sản` | **ĐẠT** |
| [`gioi-thieu/`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/gioi-thieu/) | Click nút CTA báo giá | `http://127.0.0.1:8108/lien-he/#bao-gia` | *(Trống - sẵn sàng nhập)* | **ĐẠT** |

### 4.4 Kiểm tra tương tác Click Chip Tỉnh thành (`#khu-vuc`)

| Chip khu vực click | Giá trị chọn trong `#quote-province` | Nội dung thông báo Toast (`#global-toast-message`) | Cuộn đến form | Kết quả |
| :--- | :--- | :--- | :---: | :---: |
| `data-quote-province="can-tho"` | `Cần Thơ` | `"Đã chọn khu vực Cần Thơ trong form báo giá"` | Có | **ĐẠT** |
| `data-quote-province="an-giang"` | `An Giang` | `"Đã chọn khu vực An Giang trong form báo giá"` | Có | **ĐẠT** |
| `data-quote-province="dong-thap"` | `Đồng Tháp` | `"Đã chọn khu vực Đồng Tháp trong form báo giá"` | Có | **ĐẠT** |

### 4.5 Kiểm tra Form Validation, Zalo Click & Trạng thái thành công

1. **Validation khi gửi form trống:** Bấm submit trực tiếp khi chưa điền dữ liệu $\rightarrow$ Cả 2 trường `#quote-name` và `#quote-phone` đều được gắn class `.is-invalid` và `aria-invalid="true"`, hiển thị thông báo lỗi tiếng Việt, focus trường đầu tiên $\rightarrow$ **ĐẠT**.
2. **Gửi yêu cầu qua Zalo:** Điền họ tên `"Nguyễn Văn Thầu"`, sđt `"0903995595"`, khối lượng `"200m2 ống vuông"`, bấm `#btn-send-zalo` $\rightarrow$ Tự động sao chép bảng tổng hợp có cấu trúc vào clipboard, kích hoạt điều hướng mở `https://zalo.me/0903995595` $\rightarrow$ **ĐẠT**.
3. **Gửi trực tiếp (Success State):** Bấm `#btn-submit-quote` $\rightarrow$ Form ẩn trường nhập, hiển thị `#quote-success-state` với biểu tượng checkmark xanh animate, hiển thị chính xác tên `"Nguyễn Văn Thầu"` và sđt `"0903995595"` $\rightarrow$ **ĐẠT**.
4. **Reset Form:** Bấm `#btn-reset-quote` $\rightarrow$ Khôi phục lại trạng thái nhập liệu ban đầu $\rightarrow$ **ĐẠT**.

### 4.6 Kiểm tra FAQ Accordion (`<details>` / `<summary>`)

Toàn bộ 6 câu hỏi thường gặp hoạt động bằng cơ chế native HTML5, click chuột hoặc phím Enter/Space đều chuyển trạng thái `open` mượt mà, icon dấu cộng xoay 45 độ:
- Câu 1: *Xưởng có nhận bóc tách khối lượng từ bản vẽ không?* $\rightarrow$ Đóng/Mở chuẩn xác (**ĐẠT**)
- Câu 2: *Thời gian báo giá thường mất bao lâu?* $\rightarrow$ Đóng/Mở chuẩn xác (**ĐẠT**)
- Câu 3: *Phúc Thịnh KG có giao hàng tận công trình không?* $\rightarrow$ Đóng/Mở chuẩn xác (**ĐẠT**)
- Câu 4: *Có nhận gia công theo quy cách phi tiêu chuẩn không?* $\rightarrow$ Đóng/Mở chuẩn xác (**ĐẠT**)
- Câu 5: *Đơn hàng nhỏ hoặc bổ sung công trình có nhận không?* $\rightarrow$ Đóng/Mở chuẩn xác (**ĐẠT**)
- Câu 6: *Hình thức thanh toán và đặt cọc như thế nào?* $\rightarrow$ Đóng/Mở chuẩn xác (**ĐẠT**)

### 4.7 Kiểm tra hồi quy toàn trang & Deploy Subpath

- **Hồi quy 27 trang:** Toàn bộ 27/27 trang (26 route chính thức + `404.html`) chạy đồng thời trên máy chủ local đều đạt **0 lỗi console**, **0 lỗi tràn ngang (overflow)**.
- **Giả lập Subpath GitHub Pages (`/phuc-thinh-kg/lien-he/`):** Chạy trên máy chủ phục vụ từ thư mục cha với prefix đường dẫn subpath $\rightarrow$ Toàn bộ asset CSS, JS, hình ảnh nạp với mã HTTP 200, **0 lỗi console**, **0 lỗi tràn ngang**.
- **Kiểm tra đồng bộ Layout (`node tools/sync-layout.mjs --check`):** Xác nhận **0 file bị lệch cấu trúc layout (0 drift detected)**.

---

## 5. KẾT QUẢ CÔNG VIỆC PHỤ 5.1 (SỬA NÚT CTA TRÊN 24 TRANG STUB)

Đã tạo script công cụ [`tools/fix-stub-cta.mjs`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/fix-stub-cta.mjs), cập nhật template [`tools/templates/page-shell.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/templates/page-shell.html), module [`tools/scaffold.mjs`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/scaffold.mjs) và tài liệu [`tools/README.md`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tools/README.md).

Đã quét và thay thế nút CTA nhận báo giá trên toàn bộ 24 trang stub:
- **9 trang sản phẩm (`san-pham/*/`):** Sinh nút `<button type="button" data-quote-product="<slug>" ...>`
- **5 trang dịch vụ (`thi-cong/*/`):** Sinh nút `<button type="button" data-quote-service="<slug>" ...>`
- **10 trang thông tin/nội dung khác:** Sinh link `<a href="<root>lien-he/#bao-gia" ...>`
- **Tiêu đề khối nội dung đang hoàn thiện:** Đã đổi thành `"Nội dung trang đang được hoàn thiện"`.

Danh sách 24 file đã cập nhật và xác thực:
1. [`san-pham/ong-gio-vuong/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/ong-gio-vuong/index.html)
2. [`san-pham/ong-gio-tron/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/ong-gio-tron/index.html)
3. [`san-pham/ong-gio-ton/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/ong-gio-ton/index.html)
4. [`san-pham/ong-gio-inox/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/ong-gio-inox/index.html)
5. [`san-pham/ong-gio-chong-chay/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/ong-gio-chong-chay/index.html)
6. [`san-pham/van-gio/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/van-gio/index.html)
7. [`san-pham/mieng-gio/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/mieng-gio/index.html)
8. [`san-pham/phu-kien/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/phu-kien/index.html)
9. [`san-pham/ong-gio-tieu-am/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/ong-gio-tieu-am/index.html)
10. [`thi-cong/lap-dat-he-thong/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/lap-dat-he-thong/index.html)
11. [`thi-cong/hut-khoi-pccc/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/hut-khoi-pccc/index.html)
12. [`thi-cong/thong-gio-nha-xuong/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/thong-gio-nha-xuong/index.html)
13. [`thi-cong/ong-gio-kho-lanh/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/ong-gio-kho-lanh/index.html)
14. [`thi-cong/bao-tri-he-thong/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/bao-tri-he-thong/index.html)
15. [`gioi-thieu/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/gioi-thieu/index.html)
16. [`nang-luc-san-xuat/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/nang-luc-san-xuat/index.html)
17. [`san-pham/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/san-pham/index.html)
18. [`thi-cong/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/thi-cong/index.html)
19. [`du-an/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/du-an/index.html)
20. [`du-an/du-an-mau/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/du-an/du-an-mau/index.html)
21. [`tin-tuc/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tin-tuc/index.html)
22. [`tin-tuc/bai-viet-mau/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tin-tuc/bai-viet-mau/index.html)
23. [`tin-tuc/bang-gia-ong-gio-tham-khao/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/tin-tuc/bang-gia-ong-gio-tham-khao/index.html)
24. [`chinh-sach-bao-mat/index.html`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/chinh-sach-bao-mat/index.html)

---

## 6. DANH SÁCH CÁC TODO VÀ THÔNG TIN CHỜ KHÁCH XÁC NHẬN

Các thông tin chưa được khách hàng phê duyệt chính thức được hiển thị dưới dạng `[Đang cập nhật]` kèm chú thích comment `<!-- TODO: CHỜ KHÁCH XÁC NHẬN – ... -->`:

1. **Email tiếp nhận hồ sơ thầu:** Thẻ kênh liên hệ số 3 và bảng `<dl>` thông tin doanh nghiệp (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Email tiếp nhận hồ sơ thầu & báo giá -->`).
2. **Địa chỉ xưởng sản xuất tại An Giang:** Bảng `<dl>` thông tin doanh nghiệp (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Địa chỉ xưởng sản xuất tại An Giang -->`).
3. **Mã số thuế doanh nghiệp:** Bảng `<dl>` thông tin doanh nghiệp (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Mã số thuế công ty -->`).
4. **Khung giờ làm việc thực tế xưởng:** Bảng `<dl>` thông tin doanh nghiệp (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Khung giờ làm việc thực tế xưởng -->`).
5. **Người đại diện pháp luật:** Bảng `<dl>` thông tin doanh nghiệp (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Người đại diện pháp luật -->`).
6. **Iframe Google Maps xưởng:** Khung `#factory-map` (`<!-- TODO: CHỜ KHÁCH XÁC NHẬN – Nhúng iframe Google Maps sau khi có địa chỉ chính xác xưởng -->`).

Các mục này đã được đồng bộ vào file [`CHO-XAC-NHAN.md`](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/CHO-XAC-NHAN.md) tại các mục từ **21 đến 24**.

---

## 7. CÁC QUYẾT ĐỊNH TỰ CHỌN VÀ LÝ DO KỸ THUẬT

1. **Giữ nguyên khối Form nền tối Slate-950 với ảnh xưởng thật (`background-xuong.webp`):**  
   *Lý do:* Nền tối kết hợp ánh sáng công nghiệp giúp section `#bao-gia` trở thành điểm neo thị giác (visual anchor) mạnh nhất trên trang, phân tách rõ ràng giữa phần Kênh liên hệ (`bg-white`) và Quy trình (`bg-mist`), đồng thời tái sử dụng hoàn hảo các token màu sắc và hiệu ứng ánh kim cao cấp từ form trang chủ.
2. **Sử dụng Accordion native `<details>` / `<summary>` không dùng JS cho FAQ:**  
   *Lý do:* Tận dụng tối đa khả năng tiếp cận chuẩn trình duyệt (phím Tab, Space, Enter, screen reader). Khi cần xoay icon, chỉ cần 1 rule CSS thuần `details[open] .faq-icon { transform: rotate(45deg); }`, giúp trang siêu nhẹ và không phụ thuộc runtime JS.
3. **Event Delegation cho các nút trigger báo giá (`initQuoteTriggers`):**  
   *Lý do:* Lắng nghe sự kiện click trên `document` cho các thuộc tính `[data-quote-product]`, `[data-quote-service]` và `[data-quote-province]`. Cách tiếp cận này giúp code không cần gán listener lặp lại trên từng nút, tự động hoạt động với mọi phần tử được render động hoặc thêm mới trong tương lai.
4. **Tích hợp từ điển ánh xạ `SITE.provinceSlugs`:**  
   *Lý do:* Cho phép URL tham số luôn sạch và chuẩn SEO không dấu (`tinh=can-tho`, `tinh=an-giang`), đồng thời tự động khớp chính xác với `value` tiếng Việt có dấu của thẻ `<select>` (`Cần Thơ`, `An Giang`) và hỗ trợ gộp các địa bàn mở rộng như Rạch Giá / Phú Quốc vào đúng nhóm quản lý.

---

HOÀN TẤT BƯỚC 1 – TRANG LIÊN HỆ
