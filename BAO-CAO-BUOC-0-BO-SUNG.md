# BÁO CÁO BỔ SUNG BƯỚC 0 – DỰNG KHUNG ĐA TRANG CHO WEBSITE PHÚC THỊNH KG

> **Dự án:** Website CÔNG TY TNHH PHÚC THỊNH KG – Xưởng sản xuất ống gió An Giang  
> **Hotline:** 0903 995 595 | **Zalo:** https://zalo.me/0903995595  
> **Tài liệu đối chiếu:** [BAO-CAO-BUOC-0.md](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/BAO-CAO-BUOC-0.md), [KHAO-SAT.md](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/KHAO-SAT.md), [CHO-XAC-NHAN.md](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/CHO-XAC-NHAN.md)  
> **Mục tiêu thực hiện:** Bổ sung chi tiết toàn bộ các phụ lục nguyên văn không cắt bớt, hoàn thiện các số liệu đo thực tế, bảng phân tích thay đổi `main.js`, hướng dẫn vận hành & deploy, giải trình hiện trạng trang liên hệ, rà soát 20 mục chờ xác nhận và báo cáo dữ liệu kiểm thử thực nghiệm.

---

## A. PHỤ LỤC NGUYÊN VĂN (BẮT BUỘC)

Mọi đoạn mã dưới đây được sao chép nguyên văn 100% từ tập tin thật trong hệ thống, không lược bỏ, không dùng dấu `...`, bảo đảm tính trung thực kỹ thuật tuyệt đối.

### 1. Tập tin `tools/partials/header.html`
```html
<!-- Top Scroll Progress Bar -->
<div id="scroll-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>

<!-- ========================================================================
     HEADER (Sticky, Glassmorphism, Logo-swap, Mobile Navigation)
     ======================================================================== -->
<header id="main-header"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-3 md:py-4">
  <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">

    <!-- 1. LEFT on Mobile/Tablet (<1280px): Hamburger Menu Toggle Button -->
    <div class="xl:hidden flex items-center shrink-0">
      <button id="mobile-menu-toggle"
        class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
        aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-drawer">
        <svg id="mobile-menu-toggle-icon" class="w-5 h-5 text-white transition-colors" fill="none"
          stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>

    <!-- 2. CENTER on Mobile/Tablet, LEFT on Desktop (>=1280px): Logo Branding -->
    <a href="{{ROOT}}" id="header-logo-link"
      class="flex-1 xl:flex-initial flex justify-center xl:justify-start items-center focus-visible:ring-2 focus-visible:ring-aqua rounded-lg"
      aria-label="CTY TNHH PHÚC THỊNH KG - Trang chủ">
      <img id="header-logo-white" src="{{ROOT}}assets/images/logo-white.png"
        alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
        class="header-logo-white h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300">
      <img id="header-logo-dark" src="{{ROOT}}assets/images/logo.png"
        alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
        class="header-logo-dark h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300 hidden">
    </a>

    <!-- 3. Desktop Navigation Menu (>= 1280px) -->
    <nav class="hidden xl:flex items-center gap-5 2xl:gap-6" aria-label="Menu chính">
      <!-- Item 1: Trang chủ -->
      <a href="{{ROOT}}" data-nav="home"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Trang
        chủ</a>

      <!-- Item 2: Giới thiệu -->
      <a href="{{ROOT}}gioi-thieu/" data-nav="gioi-thieu"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Giới
        thiệu</a>

      <!-- Item 3: Sản phẩm (Dropdown) -->
      <div class="relative group/drop py-2">
        <a href="{{ROOT}}san-pham/" data-nav="san-pham"
          class="desktop-nav-link inline-flex items-center gap-1 text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors py-1"
          aria-haspopup="true" aria-expanded="false">
          <span>Sản phẩm</span>
          <svg class="w-3.5 h-3.5 opacity-75 group-hover/drop:rotate-180 transition-transform duration-200" fill="none"
            stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </a>
        <div
          class="dropdown-menu-panel absolute top-full left-0 w-72 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover/drop:opacity-100 group-hover/drop:visible group-focus-within/drop:opacity-100 group-focus-within/drop:visible transition-all duration-200 z-50">
          <div
            class="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 border-b border-slate-100 mb-1">
            Danh mục sản phẩm
          </div>
          <a href="{{ROOT}}san-pham/ong-gio-vuong/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió vuông bích TDC</span>
          </a>
          <a href="{{ROOT}}san-pham/ong-gio-tron/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió tròn xoắn</span>
          </a>
          <a href="{{ROOT}}san-pham/ong-gio-ton/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió tôn tráng kẽm</span>
          </a>
          <a href="{{ROOT}}san-pham/ong-gio-cach-nhiet/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió dán cách nhiệt</span>
          </a>
          <a href="{{ROOT}}san-pham/ong-gio-chong-chay/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió chống cháy EI</span>
          </a>
          <a href="{{ROOT}}san-pham/ong-gio-mem/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió mềm nhôm</span>
          </a>
          <a href="{{ROOT}}san-pham/van-gio/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Van gió cơ điện VCD, FD</span>
          </a>
          <a href="{{ROOT}}san-pham/mieng-gio/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Miệng gió nhôm khuếch tán</span>
          </a>
          <a href="{{ROOT}}san-pham/mang-cap/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Máng cáp &amp; thang cáp</span>
          </a>
          <div class="pt-1 mt-1 border-t border-slate-100">
            <a href="{{ROOT}}san-pham/"
              class="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-ocean hover:bg-ocean/5 transition-colors">
              <span>Xem tất cả sản phẩm</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Item 4: Thi công (Dropdown) -->
      <div class="relative group/drop py-2">
        <a href="{{ROOT}}thi-cong/" data-nav="thi-cong"
          class="desktop-nav-link inline-flex items-center gap-1 text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors py-1"
          aria-haspopup="true" aria-expanded="false">
          <span>Thi công</span>
          <svg class="w-3.5 h-3.5 opacity-75 group-hover/drop:rotate-180 transition-transform duration-200" fill="none"
            stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </a>
        <div
          class="dropdown-menu-panel absolute top-full left-0 w-72 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover/drop:opacity-100 group-hover/drop:visible group-focus-within/drop:opacity-100 group-focus-within/drop:visible transition-all duration-200 z-50">
          <div
            class="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 border-b border-slate-100 mb-1">
            Dịch vụ thi công
          </div>
          <a href="{{ROOT}}thi-cong/ong-gio-dieu-hoa/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Thi công ống gió điều hòa</span>
          </a>
          <a href="{{ROOT}}thi-cong/thong-gio-hut-khoi/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Hệ thống thông gió &amp; hút khói</span>
          </a>
          <a href="{{ROOT}}thi-cong/chong-chay-tao-ap/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Chống cháy tạo áp cầu thang</span>
          </a>
          <a href="{{ROOT}}thi-cong/ong-gio-kho-lanh/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió kho lạnh &amp; chế biến</span>
          </a>
          <a href="{{ROOT}}thi-cong/bao-tri-cai-tao/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Bảo trì &amp; cải tạo hệ thống</span>
          </a>
          <div class="pt-1 mt-1 border-t border-slate-100">
            <a href="{{ROOT}}thi-cong/"
              class="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-ocean hover:bg-ocean/5 transition-colors">
              <span>Xem tất cả dịch vụ</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Item 5: Năng lực xưởng -->
      <a href="{{ROOT}}nang-luc-san-xuat/" data-nav="nang-luc-san-xuat"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Năng
        lực</a>

      <!-- Item 6: Dự án -->
      <a href="{{ROOT}}du-an/" data-nav="du-an"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Dự
        án</a>

      <!-- Item 7: Tin tức -->
      <a href="{{ROOT}}tin-tuc/" data-nav="tin-tuc"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Tin
        tức</a>

      <!-- Item 8: Liên hệ -->
      <a href="{{ROOT}}lien-he/" data-nav="lien-he"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Liên
        hệ</a>
    </nav>

    <!-- 4. RIGHT on Mobile/Tablet (Search Icon) & Desktop (Search + Phone CTA Button) -->
    <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
      <!-- Search Toggle Button -->
      <button id="header-search-toggle"
        class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
        aria-label="Mở tìm kiếm sản phẩm" title="Tìm kiếm sản phẩm">
        <svg class="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </button>

      <!-- Primary Hotline CTA Button (Desktop only >= 1280px) -->
      <a href="tel:0903995595" id="header-cta-phone-btn"
        class="btn-primary hidden xl:inline-flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        aria-label="Gọi Hotline 0903 995 595">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
          </path>
        </svg>
        <span class="font-extrabold tracking-wide">0903 995 595</span>
      </a>
    </div>

  </div>
</header>

<!-- Search Modal Overlay (Tìm kiếm nhanh sản phẩm) -->
<div id="search-modal"
  class="fixed inset-0 z-50 bg-black/70 backdrop-blur-md opacity-0 pointer-events-none flex items-start justify-center pt-20 px-4 transition-all duration-300"
  aria-hidden="true" role="dialog" aria-modal="true" aria-label="Tìm kiếm sản phẩm">
  <div
    class="search-modal-box w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-5 sm:p-6">
    <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
      <div class="flex items-center gap-2.5 text-navy font-bold text-base sm:text-lg">
        <svg class="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
        <span>Tìm kiếm sản phẩm &amp; dịch vụ</span>
      </div>
      <button id="search-modal-close"
        class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-ink/70 flex items-center justify-center transition-colors"
        aria-label="Đóng tìm kiếm">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>

    <div class="relative mb-4">
      <input type="text" id="header-search-input"
        class="form-input-control text-sm sm:text-base py-3 pl-11 pr-4 w-full"
        placeholder="Nhập tên sản phẩm (ống vuông, tròn, van gió, EI...)..." autocomplete="off">
      <svg class="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor"
        viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
      </svg>
    </div>

    <div class="mb-1">
      <span class="text-xs font-bold text-ink/60 uppercase tracking-wider block mb-2">Gợi ý tìm nhanh:</span>
      <div class="flex flex-wrap gap-2" id="search-quick-tags">
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="vuông">Ống gió vuông</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="tròn">Ống tròn xoắn</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="chống cháy">Ống chống cháy EI</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="van">Van gió cơ điện</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="miệng">Miệng gió nhôm</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="máng">Máng cáp</button>
      </div>
    </div>
  </div>
</div>

<!-- Backdrop for Left Slide-in Drawer -->
<div id="mobile-backdrop"
  class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 xl:hidden"
  aria-hidden="true"></div>

<!-- Left Slide-in Mobile Drawer (<1280px Mobile & Tablet, Solid Clean White) -->
<div id="mobile-drawer"
  class="fixed inset-y-0 left-0 z-50 w-[320px] max-w-[85vw] bg-white border-r border-slate-200 transition-transform duration-300 -translate-x-full shadow-2xl flex flex-col justify-between p-5 sm:p-6 xl:hidden"
  aria-label="Menu di động" aria-hidden="true">
  <div class="flex items-center justify-between border-b border-slate-100 pb-4">
    <a href="{{ROOT}}" aria-label="Trang chủ Phúc Thịnh KG">
      <img src="{{ROOT}}assets/images/logo.png" alt="CTY TNHH PHÚC THỊNH KG" class="h-8 w-auto">
    </a>
    <button id="mobile-menu-close"
      class="p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-full transition-colors"
      aria-label="Đóng menu">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>
  </div>

  <!-- Mobile Nav Links -->
  <nav class="flex flex-col gap-1 py-3 overflow-y-auto" aria-label="Menu di động chính">
    <a href="{{ROOT}}" data-nav="home"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Trang
      chủ</a>

    <a href="{{ROOT}}gioi-thieu/" data-nav="gioi-thieu"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Giới
      thiệu</a>

    <!-- Accordion: Sản phẩm -->
    <div class="mobile-accordion">
      <button type="button"
        class="mobile-accordion-toggle w-full flex items-center justify-between text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all"
        aria-expanded="false">
        <span>Sản phẩm</span>
        <svg class="mobile-accordion-icon w-4 h-4 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="mobile-accordion-content hidden pl-3 pr-1 py-1 space-y-1">
        <a href="{{ROOT}}san-pham/ong-gio-vuong/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió vuông bích TDC</a>
        <a href="{{ROOT}}san-pham/ong-gio-tron/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió tròn xoắn</a>
        <a href="{{ROOT}}san-pham/ong-gio-ton/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió tôn tráng kẽm</a>
        <a href="{{ROOT}}san-pham/ong-gio-cach-nhiet/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió dán cách nhiệt</a>
        <a href="{{ROOT}}san-pham/ong-gio-chong-chay/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió chống cháy EI</a>
        <a href="{{ROOT}}san-pham/ong-gio-mem/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió mềm nhôm</a>
        <a href="{{ROOT}}san-pham/van-gio/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Van gió cơ điện VCD, FD</a>
        <a href="{{ROOT}}san-pham/mieng-gio/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Miệng gió nhôm khuếch tán</a>
        <a href="{{ROOT}}san-pham/mang-cap/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Máng cáp &amp; thang cáp</a>
        <a href="{{ROOT}}san-pham/" class="mobile-subnav-link block text-xs font-bold text-ocean hover:underline px-2.5 py-1.5">Tất cả sản phẩm →</a>
      </div>
    </div>

    <!-- Accordion: Thi công -->
    <div class="mobile-accordion">
      <button type="button"
        class="mobile-accordion-toggle w-full flex items-center justify-between text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all"
        aria-expanded="false">
        <span>Thi công</span>
        <svg class="mobile-accordion-icon w-4 h-4 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="mobile-accordion-content hidden pl-3 pr-1 py-1 space-y-1">
        <a href="{{ROOT}}thi-cong/ong-gio-dieu-hoa/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Thi công ống gió điều hòa</a>
        <a href="{{ROOT}}thi-cong/thong-gio-hut-khoi/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Hệ thống thông gió &amp; hút khói</a>
        <a href="{{ROOT}}thi-cong/chong-chay-tao-ap/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Chống cháy tạo áp cầu thang</a>
        <a href="{{ROOT}}thi-cong/ong-gio-kho-lanh/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió kho lạnh &amp; chế biến</a>
        <a href="{{ROOT}}thi-cong/bao-tri-cai-tao/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Bảo trì &amp; cải tạo hệ thống</a>
        <a href="{{ROOT}}thi-cong/" class="mobile-subnav-link block text-xs font-bold text-ocean hover:underline px-2.5 py-1.5">Tất cả dịch vụ →</a>
      </div>
    </div>

    <a href="{{ROOT}}nang-luc-san-xuat/" data-nav="nang-luc-san-xuat"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Năng
      lực xưởng</a>

    <a href="{{ROOT}}du-an/" data-nav="du-an"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Dự
      án công trình</a>

    <a href="{{ROOT}}tin-tuc/" data-nav="tin-tuc"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Tin
      tức kỹ thuật</a>

    <a href="{{ROOT}}lien-he/" data-nav="lien-he"
      class="mobile-nav-link text-sm font-bold text-ocean bg-ocean/5 hover:bg-ocean/10 rounded-xl px-3 py-2 transition-all">Liên
      hệ báo giá</a>
  </nav>

  <!-- Mobile Drawer Footer Actions -->
  <div class="flex flex-col gap-3 pt-3 border-t border-slate-100">
    <div class="grid grid-cols-2 gap-2.5">
      <a href="tel:0903995595" class="btn-primary flex items-center justify-center gap-1.5 text-xs shadow-sm">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
          </path>
        </svg>
        Gọi Hotline
      </a>
      <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
        class="bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-full font-bold text-xs flex items-center justify-center gap-1.5 py-2.5 shadow-sm active:scale-95 transition-all">
        Nhắn Zalo
      </a>
    </div>
    <p class="text-[11px] text-slate-400 text-center">CTY TNHH PHÚC THỊNH KG – An Giang</p>
  </div>
</div>
```

---

### 2. Tập tin `tools/partials/footer.html`
```html
<!-- ========================================================================
     FOOTER (CTY TNHH PHÚC THỊNH KG, 4 Cột, Địa bàn phục vụ)
     ======================================================================== -->
<footer id="footer" class="bg-slate-900 text-white pt-8 pb-10 relative overflow-hidden border-t border-slate-800"
  aria-labelledby="footer-heading">
  <h2 id="footer-heading" class="sr-only">Chân trang CTY TNHH PHÚC THỊNH KG</h2>

  <div class="max-w-container mx-auto px-5 md:px-8 mb-8">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">

      <!-- Column 1: Company Profile (4 cols) -->
      <div class="lg:col-span-4">
        <a href="{{ROOT}}" class="inline-block mb-3" aria-label="Trang chủ Phúc Thịnh KG">
          <img src="{{ROOT}}assets/images/logo-white.png" alt="CTY TNHH PHÚC THỊNH KG" class="h-10 w-auto object-contain">
        </a>
        <h3 class="text-sm font-bold text-white mb-1.5">CTY TNHH PHÚC THỊNH KG</h3>
        <p class="text-xs text-ice/80 leading-relaxed mb-4 font-normal">
          Xưởng sản xuất ống gió An Giang – Cung cấp &amp; thi công hệ thống ống gió HVAC công trình. Trực tiếp gia
          công cơ khí, chủ động tiến độ cho các nhà thầu và chủ đầu tư.
        </p>
        <div class="flex items-center gap-2.5">
          <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-aqua hover:text-navy text-white flex items-center justify-center transition-colors"
            title="Zalo Phúc Thịnh KG" aria-label="Zalo Phúc Thịnh KG">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
              </path>
            </svg>
          </a>
          <a href="#"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-aqua hover:text-navy text-white flex items-center justify-center transition-colors"
            title="Facebook Phúc Thịnh KG" aria-label="Facebook Phúc Thịnh KG">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Column 2: Quick Links (2 cols) -->
      <div class="lg:col-span-2">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Liên kết nhanh</h4>
        <ul class="space-y-1.5 text-xs text-ice/80">
          <li><a href="{{ROOT}}" class="hover:text-white transition-colors">Trang chủ</a></li>
          <li><a href="{{ROOT}}gioi-thieu/" class="hover:text-white transition-colors">Giới thiệu</a></li>
          <li><a href="{{ROOT}}san-pham/" class="hover:text-white transition-colors">Sản phẩm ống gió</a></li>
          <li><a href="{{ROOT}}thi-cong/" class="hover:text-white transition-colors">Dịch vụ thi công</a></li>
          <li><a href="{{ROOT}}nang-luc-san-xuat/" class="hover:text-white transition-colors">Năng lực xưởng</a></li>
          <li><a href="{{ROOT}}du-an/" class="hover:text-white transition-colors">Dự án công trình</a></li>
          <li><a href="{{ROOT}}tin-tuc/" class="hover:text-white transition-colors">Tin tức</a></li>
          <li><a href="{{ROOT}}lien-he/" class="hover:text-white transition-colors">Liên hệ báo giá</a></li>
        </ul>
      </div>

      <!-- Column 3: Products (3 cols) -->
      <div class="lg:col-span-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Sản phẩm gia công</h4>
        <ul class="space-y-1.5 text-xs text-ice/80">
          <li><a href="{{ROOT}}san-pham/ong-gio-vuong/" class="hover:text-white transition-colors">Ống gió vuông bích TDC</a></li>
          <li><a href="{{ROOT}}san-pham/ong-gio-tron/" class="hover:text-white transition-colors">Ống gió tròn xoắn</a></li>
          <li><a href="{{ROOT}}san-pham/ong-gio-ton/" class="hover:text-white transition-colors">Ống gió tôn tráng kẽm</a></li>
          <li><a href="{{ROOT}}san-pham/ong-gio-cach-nhiet/" class="hover:text-white transition-colors">Ống gió dán cách nhiệt</a></li>
          <li><a href="{{ROOT}}san-pham/ong-gio-chong-chay/" class="hover:text-white transition-colors">Ống gió chống cháy EI</a></li>
          <li><a href="{{ROOT}}san-pham/ong-gio-mem/" class="hover:text-white transition-colors">Ống gió mềm nhôm</a></li>
          <li><a href="{{ROOT}}san-pham/van-gio/" class="hover:text-white transition-colors">Van gió cơ điện VCD, FD</a></li>
          <li><a href="{{ROOT}}san-pham/mieng-gio/" class="hover:text-white transition-colors">Miệng gió nhôm khuếch tán</a></li>
          <li><a href="{{ROOT}}san-pham/mang-cap/" class="hover:text-white transition-colors">Máng cáp &amp; thang cáp</a></li>
        </ul>
      </div>

      <!-- Column 4: Contact (3 cols) -->
      <div class="lg:col-span-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Thông tin liên hệ</h4>
        <div class="space-y-2 text-xs text-ice/80 mb-4">
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
              </path>
            </svg>
            <span>Hotline: <a href="tel:0903995595" class="text-white font-bold hover:text-aqua">0903 995 595</a></span>
          </p>
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
              </path>
            </svg>
            <span>Zalo: <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                class="text-white hover:text-aqua">0903 995 595</a></span>
          </p>
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
              </path>
            </svg>
            <!-- TODO: CHỜ KHÁCH XÁC NHẬN - Email chính thức -->
            <span>Email: [Đang cập nhật]</span>
          </p>
          <p class="flex items-start gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <!-- TODO: CHỜ KHÁCH XÁC NHẬN - Địa chỉ xưởng chính xác -->
            <span>Địa chỉ xưởng: [Đang cập nhật - An Giang]</span>
          </p>
        </div>

        <div class="glass-dark rounded-xl p-2.5 border border-white/10 flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-aqua/20 text-aqua flex items-center justify-center shrink-0">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7">
              </path>
            </svg>
          </span>
          <div class="text-[10px] text-ice/80">
            <span class="font-bold text-white block">Bản đồ xưởng</span>
            <span>Chờ địa chỉ xưởng chính thức</span>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Local SEO Service Area Strip -->
  <div class="border-t border-white/10 pt-4 pb-4">
    <div class="max-w-container mx-auto px-5 md:px-8 text-center">
      <p class="text-[11px] text-ice/70 leading-relaxed font-mono">
        <strong class="text-aqua uppercase">Địa bàn cung ứng &amp; thi công:</strong> Long Xuyên · Châu Đốc · Cần Thơ
        · Đồng Tháp · Vĩnh Long · Cà Mau · Rạch Giá / Phú Quốc (An Giang).
      </p>
    </div>
  </div>

  <!-- Bottom Copyright -->
  <div class="border-t border-white/5 pt-4 text-center text-xs text-ice/50">
    <div class="max-w-container mx-auto px-5 md:px-8">
      <p>© 2026 CTY TNHH PHÚC THỊNH KG. Xưởng sản xuất ống gió An Giang. All rights reserved.</p>
    </div>
  </div>

</footer>
```

---

### 3. Tập tin `tools/partials/floating.html`
```html
<!-- ========================================================================
     THÀNH PHẦN NỔI (Floating UI Controls & Utilities)
     ======================================================================== -->

<!-- Floating Action Group (Zalo, Hotline & Back-to-Top) -->
<aside class="fixed bottom-[68px] md:bottom-6 right-3.5 md:right-6 z-40 flex flex-col items-center gap-3 md:gap-3.5"
  aria-label="Hỗ trợ nhanh">
  <!-- 1. Zalo Button (Official Icon + Real Acoustic Soundwave Aura + Equalizer Audio Waveform Online) -->
  <div class="relative hidden md:flex items-center group">
    <div
      class="floating-tooltip absolute right-14 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl py-2 px-3.5 flex items-center gap-2.5 whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
      <!-- Live Audio Waveform Bars (Sóng âm thanh thật dao động) -->
      <div class="audio-equalizer shrink-0" aria-label="Tín hiệu âm thanh online">
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-xs font-bold text-navy">Chat Zalo với Kỹ sư</span>
        <span class="text-[10px] text-emerald-600 font-semibold leading-tight">Đang online sẵn sàng hỗ trợ</span>
      </div>
    </div>
    <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
      class="w-12 h-12 rounded-full bg-[#0068FF] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center relative z-10"
      title="Chat Zalo ngay" aria-label="Chat Zalo ngay">
      <span class="sound-wave-aura sound-wave-aura-zalo" aria-hidden="true"></span>
      <span class="sound-wave-aura sound-wave-aura-zalo sound-wave-aura-delay" aria-hidden="true"></span>
      <img src="{{ROOT}}assets/images/zalo-icon.svg" alt="Zalo" class="w-7 h-7 relative z-10 vibrate-call" width="28"
        height="28">
    </a>
  </div>

  <!-- 2. Hotline Button (Acoustic Soundwave Aura + Phone Vibration + Frosted Glass Tooltip) -->
  <div class="relative hidden md:flex items-center group">
    <div
      class="floating-tooltip absolute right-14 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl py-2 px-3.5 flex items-center gap-2.5 whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
      <div class="audio-equalizer shrink-0" aria-label="Tín hiệu thoại">
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-xs font-bold text-navy">Hotline Xưởng Phúc Thịnh</span>
        <span class="text-[10px] text-ocean font-bold leading-tight">0903 995 595 (24/7)</span>
      </div>
    </div>
    <a href="tel:0903995595"
      class="w-12 h-12 rounded-full bg-navy text-white shadow-xl hover:bg-ocean hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center relative z-10"
      title="Gọi Hotline 0903 995 595" aria-label="Gọi Hotline 0903 995 595">
      <span class="sound-wave-aura sound-wave-aura-hotline" aria-hidden="true"></span>
      <span class="sound-wave-aura sound-wave-aura-hotline sound-wave-aura-delay" aria-hidden="true"></span>
      <svg class="w-5 h-5 text-white relative z-10 vibrate-call" fill="none" stroke="currentColor"
        viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
        </path>
      </svg>
    </a>
  </div>

  <!-- 3. Back to Top Button (Compact 36px on Mobile, 48px on Desktop) -->
  <button id="back-to-top-btn"
    class="w-9 h-9 md:w-12 md:h-12 rounded-full bg-white text-navy border border-slate-200/90 shadow-lg hover:bg-ocean hover:text-white hover:border-ocean hover:scale-105 active:scale-95 transition-all duration-300 opacity-0 pointer-events-none translate-y-4 flex items-center justify-center"
    title="Lên đầu trang" aria-label="Cuộn lên đầu trang">
    <svg class="w-3.5 h-3.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7"></path>
    </svg>
  </button>
</aside>

<!-- Mobile Bottom Sticky Floating Bar (<768px, 2 CTA Cân xứng 50/50: Gọi & Zalo) -->
<aside
  class="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/90 px-3 py-2.5 shadow-2xl"
  style="padding-bottom: max(8px, env(safe-area-inset-bottom));" aria-label="Thanh tác vụ di động">
  <div class="grid grid-cols-2 gap-2.5">
    <a href="tel:0903995595"
      class="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs active:scale-95 transition-all shadow-sm"
      aria-label="Gọi 0903 995 595">
      <svg class="w-4 h-4 text-ocean shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
        </path>
      </svg>
      <span>Gọi 0903 995 595</span>
    </a>

    <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
      class="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0068FF] hover:bg-[#0052cc] text-white font-bold text-xs active:scale-95 transition-all shadow-sm"
      aria-label="Nhắn Zalo">
      <svg class="w-4 h-4 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
        </path>
      </svg>
      <span>Nhắn Zalo ngay</span>
    </a>
  </div>
</aside>

<!-- Global Toast Notification Element -->
<div id="global-toast"
  class="glass-dark text-white text-xs sm:text-sm px-5 py-3 rounded-full flex items-center gap-3 shadow-2xl"
  role="status" aria-live="polite">
  <span class="w-2.5 h-2.5 rounded-full bg-aqua animate-ping shrink-0"></span>
  <span id="global-toast-message">Đã sao chép nội dung thành công!</span>
</div>
```

---

### 4. Tập tin `tools/templates/page-shell.html`
```html
<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- META START -->
  <!-- META END -->

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="{{ROOT}}assets/images/favicon.png">
  <link rel="apple-touch-icon" href="{{ROOT}}assets/images/favicon.png">

  <!-- Google Fonts: Be Vietnam Pro -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
    rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="{{ROOT}}assets/js/tailwind.config.js"></script>

  <!-- Custom Stylesheet -->
  <link rel="stylesheet" href="{{ROOT}}assets/css/style.css">

  <!-- Main JavaScript Engine (Deferred) -->
  <script src="{{ROOT}}assets/js/main.js" defer></script>
</head>

<body class="antialiased selection:bg-aqua selection:text-navy relative bg-white" data-page="{{PAGE}}" data-section="{{SECTION}}" data-root="{{ROOT}}" data-header="solid">

  <!-- Accessibility: Skip to Main Content -->
  <a href="#main-content" class="skip-link">Bỏ qua đến nội dung chính</a>

  <!-- PARTIAL:header START -->
  <!-- PARTIAL:header END -->

  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- Page Hero Banner -->
    <section class="bg-gradient-to-b from-slate-950 via-navy to-slate-900 text-white py-12 md:py-16 relative overflow-hidden border-b border-ocean/20">
      <!-- Background Ambient Glow -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <!-- Breadcrumb Navigation -->
        {{BREADCRUMB_HTML}}

        <!-- Eyebrow Badge -->
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean/20 border border-aqua/30 text-aqua text-xs font-bold uppercase tracking-wider mb-3">
          <span class="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse"></span>
          <span>{{EYEBROW}}</span>
        </div>

        <!-- H1 Heading -->
        <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          {{H1}}
        </h1>

        <!-- Lead Paragraph -->
        <p class="text-sm sm:text-base text-ice/85 max-w-3xl leading-relaxed">
          {{LEAD}}
        </p>
      </div>
    </section>

    <!-- Content Stub Container -->
    <section class="py-12 md:py-16 bg-slate-50">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        
        <div class="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 shadow-sm text-center max-w-2xl mx-auto">
          <div class="w-16 h-16 rounded-2xl bg-ocean/10 text-ocean flex items-center justify-center mx-auto mb-5">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
          </div>

          <span class="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-3">
            Đang hoàn thiện nội dung
          </span>

          <h2 class="text-lg sm:text-xl font-bold text-navy mb-3">
            Thông tin chi tiết về {{H1}}
          </h2>

          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
            Nội dung chi tiết, thông số kỹ thuật chuẩn và hình ảnh gia công thực tế tại xưởng An Giang đang được cập nhật. Quý khách có nhu cầu tư vấn hoặc nhận bảng dự toán khối lượng xin vui lòng liên hệ ngay với chúng tôi.
          </p>

          <div class="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onclick="window.prefillQuote({ product: '{{TITLE}}' })"
              class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Nhận báo giá {{TITLE}}</span>
            </button>

            <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
              class="bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-full font-bold text-xs flex items-center gap-2 px-5 py-3 shadow-md transition-all">
              <span>Chat Zalo tư vấn kỹ thuật</span>
            </a>

            <a href="tel:0903995595"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs transition-colors">
              <svg class="w-3.5 h-3.5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span>Hotline 0903 995 595</span>
            </a>
          </div>
        </div>

      </div>
    </section>

  </main>

  <!-- PARTIAL:footer START -->
  <!-- PARTIAL:footer END -->

  <!-- PARTIAL:floating START -->
  <!-- PARTIAL:floating END -->

</body>

</html>
```

---

### 5. Đại diện trang khung cấp 1: Toàn bộ tập tin `gioi-thieu/index.html`
```html
<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- META START -->
<title>Giới Thiệu CTY TNHH Phúc Thịnh KG | Xưởng Ống Gió An Giang</title>
  <meta name="title" content="Giới Thiệu CTY TNHH Phúc Thịnh KG | Xưởng Ống Gió An Giang">
  <meta name="description" content="CTY TNHH PHÚC THỊNH KG – xưởng gia công ống gió vuông, tròn, phụ kiện van miệng gió và thi công hệ thống thông gió HVAC trực tiếp cho công trình tại miền Tây.">
  <meta name="robots" content="index, follow">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://phucthinhkg.com/gioi-thieu/">
  <meta property="og:title" content="Giới Thiệu CTY TNHH Phúc Thịnh KG | Xưởng Ống Gió An Giang">
  <meta property="og:description" content="CTY TNHH PHÚC THỊNH KG – xưởng gia công ống gió vuông, tròn, phụ kiện van miệng gió và thi công hệ thống thông gió HVAC trực tiếp cho công trình tại miền Tây.">
  <meta property="og:image" content="../assets/images/logo.png">
  <meta property="og:locale" content="vi_VN">

  <!-- Schema.org BreadcrumbList -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
    {
        "@type": "ListItem",
        "position": 1,
        "name": "Trang chủ",
        "item": "https://phucthinhkg.com/"
    },
    {
        "@type": "ListItem",
        "position": 2,
        "name": "Giới thiệu",
        "item": "https://phucthinhkg.com/gioi-thieu/"
    }
]
  }
  </script>
<!-- META END -->

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/images/favicon.png">
  <link rel="apple-touch-icon" href="../assets/images/favicon.png">

  <!-- Google Fonts: Be Vietnam Pro -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
    rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="../assets/js/tailwind.config.js"></script>

  <!-- Custom Stylesheet -->
  <link rel="stylesheet" href="../assets/css/style.css">

  <!-- Main JavaScript Engine (Deferred) -->
  <script src="../assets/js/main.js" defer></script>
</head>

<body class="antialiased selection:bg-aqua selection:text-navy relative bg-white" data-page="gioi-thieu" data-section="gioi-thieu" data-root="../" data-header="solid">

  <!-- Accessibility: Skip to Main Content -->
  <a href="#main-content" class="skip-link">Bỏ qua đến nội dung chính</a>

  <!-- PARTIAL:header START -->
<!-- Top Scroll Progress Bar -->
<div id="scroll-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>

<!-- ========================================================================
     HEADER (Sticky, Glassmorphism, Logo-swap, Mobile Navigation)
     ======================================================================== -->
<header id="main-header"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-3 md:py-4">
  <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">

    <!-- 1. LEFT on Mobile/Tablet (<1280px): Hamburger Menu Toggle Button -->
    <div class="xl:hidden flex items-center shrink-0">
      <button id="mobile-menu-toggle"
        class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
        aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-drawer">
        <svg id="mobile-menu-toggle-icon" class="w-5 h-5 text-white transition-colors" fill="none"
          stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>

    <!-- 2. CENTER on Mobile/Tablet, LEFT on Desktop (>=1280px): Logo Branding -->
    <a href="../" id="header-logo-link"
      class="flex-1 xl:flex-initial flex justify-center xl:justify-start items-center focus-visible:ring-2 focus-visible:ring-aqua rounded-lg"
      aria-label="CTY TNHH PHÚC THỊNH KG - Trang chủ">
      <img id="header-logo-white" src="../assets/images/logo-white.png"
        alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
        class="header-logo-white h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300">
      <img id="header-logo-dark" src="../assets/images/logo.png"
        alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
        class="header-logo-dark h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300 hidden">
    </a>

    <!-- 3. Desktop Navigation Menu (>= 1280px) -->
    <nav class="hidden xl:flex items-center gap-5 2xl:gap-6" aria-label="Menu chính">
      <!-- Item 1: Trang chủ -->
      <a href="../" data-nav="home"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Trang
        chủ</a>

      <!-- Item 2: Giới thiệu -->
      <a href="../gioi-thieu/" data-nav="gioi-thieu"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1" aria-current="page">Giới
        thiệu</a>

      <!-- Item 3: Sản phẩm (Dropdown) -->
      <div class="relative group/drop py-2">
        <a href="../san-pham/" data-nav="san-pham"
          class="desktop-nav-link inline-flex items-center gap-1 text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors py-1"
          aria-haspopup="true" aria-expanded="false">
          <span>Sản phẩm</span>
          <svg class="w-3.5 h-3.5 opacity-75 group-hover/drop:rotate-180 transition-transform duration-200" fill="none"
            stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </a>
        <div
          class="dropdown-menu-panel absolute top-full left-0 w-72 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover/drop:opacity-100 group-hover/drop:visible group-focus-within/drop:opacity-100 group-focus-within/drop:visible transition-all duration-200 z-50">
          <div
            class="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 border-b border-slate-100 mb-1">
            Danh mục sản phẩm
          </div>
          <a href="../san-pham/ong-gio-vuong/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió vuông bích TDC</span>
          </a>
          <a href="../san-pham/ong-gio-tron/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió tròn xoắn</span>
          </a>
          <a href="../san-pham/ong-gio-ton/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió tôn tráng kẽm</span>
          </a>
          <a href="../san-pham/ong-gio-cach-nhiet/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió dán cách nhiệt</span>
          </a>
          <a href="../san-pham/ong-gio-chong-chay/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió chống cháy EI</span>
          </a>
          <a href="../san-pham/ong-gio-mem/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió mềm nhôm</span>
          </a>
          <a href="../san-pham/van-gio/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Van gió cơ điện VCD, FD</span>
          </a>
          <a href="../san-pham/mieng-gio/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Miệng gió nhôm khuếch tán</span>
          </a>
          <a href="../san-pham/mang-cap/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Máng cáp &amp; thang cáp</span>
          </a>
          <div class="pt-1 mt-1 border-t border-slate-100">
            <a href="../san-pham/"
              class="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-ocean hover:bg-ocean/5 transition-colors">
              <span>Xem tất cả sản phẩm</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Item 4: Thi công (Dropdown) -->
      <div class="relative group/drop py-2">
        <a href="../thi-cong/" data-nav="thi-cong"
          class="desktop-nav-link inline-flex items-center gap-1 text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors py-1"
          aria-haspopup="true" aria-expanded="false">
          <span>Thi công</span>
          <svg class="w-3.5 h-3.5 opacity-75 group-hover/drop:rotate-180 transition-transform duration-200" fill="none"
            stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </a>
        <div
          class="dropdown-menu-panel absolute top-full left-0 w-72 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover/drop:opacity-100 group-hover/drop:visible group-focus-within/drop:opacity-100 group-focus-within/drop:visible transition-all duration-200 z-50">
          <div
            class="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 border-b border-slate-100 mb-1">
            Dịch vụ thi công
          </div>
          <a href="../thi-cong/ong-gio-dieu-hoa/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Thi công ống gió điều hòa</span>
          </a>
          <a href="../thi-cong/thong-gio-hut-khoi/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Hệ thống thông gió &amp; hút khói</span>
          </a>
          <a href="../thi-cong/chong-chay-tao-ap/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Chống cháy tạo áp cầu thang</span>
          </a>
          <a href="../thi-cong/ong-gio-kho-lanh/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió kho lạnh &amp; chế biến</span>
          </a>
          <a href="../thi-cong/bao-tri-cai-tao/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Bảo trì &amp; cải tạo hệ thống</span>
          </a>
          <div class="pt-1 mt-1 border-t border-slate-100">
            <a href="../thi-cong/"
              class="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-ocean hover:bg-ocean/5 transition-colors">
              <span>Xem tất cả dịch vụ</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Item 5: Năng lực xưởng -->
      <a href="../nang-luc-san-xuat/" data-nav="nang-luc-san-xuat"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Năng
        lực</a>

      <!-- Item 6: Dự án -->
      <a href="../du-an/" data-nav="du-an"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Dự
        án</a>

      <!-- Item 7: Tin tức -->
      <a href="../tin-tuc/" data-nav="tin-tuc"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Tin
        tức</a>

      <!-- Item 8: Liên hệ -->
      <a href="../lien-he/" data-nav="lien-he"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Liên
        hệ</a>
    </nav>

    <!-- 4. RIGHT on Mobile/Tablet (Search Icon) & Desktop (Search + Phone CTA Button) -->
    <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
      <!-- Search Toggle Button -->
      <button id="header-search-toggle"
        class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
        aria-label="Mở tìm kiếm sản phẩm" title="Tìm kiếm sản phẩm">
        <svg class="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </button>

      <!-- Primary Hotline CTA Button (Desktop only >= 1280px) -->
      <a href="tel:0903995595" id="header-cta-phone-btn"
        class="btn-primary hidden xl:inline-flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        aria-label="Gọi Hotline 0903 995 595">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
          </path>
        </svg>
        <span class="font-extrabold tracking-wide">0903 995 595</span>
      </a>
    </div>

  </div>
</header>

<!-- Search Modal Overlay (Tìm kiếm nhanh sản phẩm) -->
<div id="search-modal"
  class="fixed inset-0 z-50 bg-black/70 backdrop-blur-md opacity-0 pointer-events-none flex items-start justify-center pt-20 px-4 transition-all duration-300"
  aria-hidden="true" role="dialog" aria-modal="true" aria-label="Tìm kiếm sản phẩm">
  <div
    class="search-modal-box w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-5 sm:p-6">
    <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
      <div class="flex items-center gap-2.5 text-navy font-bold text-base sm:text-lg">
        <svg class="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
        <span>Tìm kiếm sản phẩm &amp; dịch vụ</span>
      </div>
      <button id="search-modal-close"
        class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-ink/70 flex items-center justify-center transition-colors"
        aria-label="Đóng tìm kiếm">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>

    <div class="relative mb-4">
      <input type="text" id="header-search-input"
        class="form-input-control text-sm sm:text-base py-3 pl-11 pr-4 w-full"
        placeholder="Nhập tên sản phẩm (ống vuông, tròn, van gió, EI...)..." autocomplete="off">
      <svg class="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor"
        viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
      </svg>
    </div>

    <div class="mb-1">
      <span class="text-xs font-bold text-ink/60 uppercase tracking-wider block mb-2">Gợi ý tìm nhanh:</span>
      <div class="flex flex-wrap gap-2" id="search-quick-tags">
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="vuông">Ống gió vuông</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="tròn">Ống tròn xoắn</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="chống cháy">Ống chống cháy EI</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="van">Van gió cơ điện</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="miệng">Miệng gió nhôm</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="máng">Máng cáp</button>
      </div>
    </div>
  </div>
</div>

<!-- Backdrop for Left Slide-in Drawer -->
<div id="mobile-backdrop"
  class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 xl:hidden"
  aria-hidden="true"></div>

<!-- Left Slide-in Mobile Drawer (<1280px Mobile & Tablet, Solid Clean White) -->
<div id="mobile-drawer"
  class="fixed inset-y-0 left-0 z-50 w-[320px] max-w-[85vw] bg-white border-r border-slate-200 transition-transform duration-300 -translate-x-full shadow-2xl flex flex-col justify-between p-5 sm:p-6 xl:hidden"
  aria-label="Menu di động" aria-hidden="true">
  <div class="flex items-center justify-between border-b border-slate-100 pb-4">
    <a href="../" aria-label="Trang chủ Phúc Thịnh KG">
      <img src="../assets/images/logo.png" alt="CTY TNHH PHÚC THỊNH KG" class="h-8 w-auto">
    </a>
    <button id="mobile-menu-close"
      class="p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-full transition-colors"
      aria-label="Đóng menu">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>
  </div>

  <!-- Mobile Nav Links -->
  <nav class="flex flex-col gap-1 py-3 overflow-y-auto" aria-label="Menu di động chính">
    <a href="../" data-nav="home"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Trang
      chủ</a>

    <a href="../gioi-thieu/" data-nav="gioi-thieu"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all" aria-current="page">Giới
      thiệu</a>

    <!-- Accordion: Sản phẩm -->
    <div class="mobile-accordion">
      <button type="button"
        class="mobile-accordion-toggle w-full flex items-center justify-between text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all"
        aria-expanded="false">
        <span>Sản phẩm</span>
        <svg class="mobile-accordion-icon w-4 h-4 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="mobile-accordion-content hidden pl-3 pr-1 py-1 space-y-1">
        <a href="../san-pham/ong-gio-vuong/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió vuông bích TDC</a>
        <a href="../san-pham/ong-gio-tron/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió tròn xoắn</a>
        <a href="../san-pham/ong-gio-ton/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió tôn tráng kẽm</a>
        <a href="../san-pham/ong-gio-cach-nhiet/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió dán cách nhiệt</a>
        <a href="../san-pham/ong-gio-chong-chay/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió chống cháy EI</a>
        <a href="../san-pham/ong-gio-mem/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió mềm nhôm</a>
        <a href="../san-pham/van-gio/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Van gió cơ điện VCD, FD</a>
        <a href="../san-pham/mieng-gio/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Miệng gió nhôm khuếch tán</a>
        <a href="../san-pham/mang-cap/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Máng cáp &amp; thang cáp</a>
        <a href="../san-pham/" class="mobile-subnav-link block text-xs font-bold text-ocean hover:underline px-2.5 py-1.5">Tất cả sản phẩm →</a>
      </div>
    </div>

    <!-- Accordion: Thi công -->
    <div class="mobile-accordion">
      <button type="button"
        class="mobile-accordion-toggle w-full flex items-center justify-between text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all"
        aria-expanded="false">
        <span>Thi công</span>
        <svg class="mobile-accordion-icon w-4 h-4 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="mobile-accordion-content hidden pl-3 pr-1 py-1 space-y-1">
        <a href="../thi-cong/ong-gio-dieu-hoa/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Thi công ống gió điều hòa</a>
        <a href="../thi-cong/thong-gio-hut-khoi/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Hệ thống thông gió &amp; hút khói</a>
        <a href="../thi-cong/chong-chay-tao-ap/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Chống cháy tạo áp cầu thang</a>
        <a href="../thi-cong/ong-gio-kho-lanh/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió kho lạnh &amp; chế biến</a>
        <a href="../thi-cong/bao-tri-cai-tao/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Bảo trì &amp; cải tạo hệ thống</a>
        <a href="../thi-cong/" class="mobile-subnav-link block text-xs font-bold text-ocean hover:underline px-2.5 py-1.5">Tất cả dịch vụ →</a>
      </div>
    </div>

    <a href="../nang-luc-san-xuat/" data-nav="nang-luc-san-xuat"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Năng
      lực xưởng</a>

    <a href="../du-an/" data-nav="du-an"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Dự
      án công trình</a>

    <a href="../tin-tuc/" data-nav="tin-tuc"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Tin
      tức kỹ thuật</a>

    <a href="../lien-he/" data-nav="lien-he"
      class="mobile-nav-link text-sm font-bold text-ocean bg-ocean/5 hover:bg-ocean/10 rounded-xl px-3 py-2 transition-all">Liên
      hệ báo giá</a>
  </nav>

  <!-- Mobile Drawer Footer Actions -->
  <div class="flex flex-col gap-3 pt-3 border-t border-slate-100">
    <div class="grid grid-cols-2 gap-2.5">
      <a href="tel:0903995595" class="btn-primary flex items-center justify-center gap-1.5 text-xs shadow-sm">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
          </path>
        </svg>
        Gọi Hotline
      </a>
      <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
        class="bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-full font-bold text-xs flex items-center justify-center gap-1.5 py-2.5 shadow-sm active:scale-95 transition-all">
        Nhắn Zalo
      </a>
    </div>
    <p class="text-[11px] text-slate-400 text-center">CTY TNHH PHÚC THỊNH KG – An Giang</p>
  </div>
</div>
<!-- PARTIAL:header END -->

  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- Page Hero Banner -->
    <section class="bg-gradient-to-b from-slate-950 via-navy to-slate-900 text-white py-12 md:py-16 relative overflow-hidden border-b border-ocean/20">
      <!-- Background Ambient Glow -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <!-- Breadcrumb Navigation -->
        <nav class="flex items-center gap-2 text-xs text-ice/70 mb-4 flex-wrap" aria-label="Breadcrumb">
          <a href="../" class="hover:text-aqua transition-colors flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
          </a>
          <span class="text-white/30">/</span>
          <span class="text-aqua font-medium" aria-current="page">Giới thiệu</span>
        </nav>

        <!-- Eyebrow Badge -->
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean/20 border border-aqua/30 text-aqua text-xs font-bold uppercase tracking-wider mb-3">
          <span class="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse"></span>
          <span>GIỚI THIỆU DOANH NGHIỆP</span>
        </div>

        <!-- H1 Heading -->
        <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          Về Công Ty TNHH Phúc Thịnh KG
        </h1>

        <!-- Lead Paragraph -->
        <p class="text-sm sm:text-base text-ice/85 max-w-3xl leading-relaxed">
          Xưởng sản xuất trực tiếp tại An Giang, tối ưu 15 - 20% chi phí trung gian, chủ động tiến độ cấp hàng và đồng hành kỹ thuật dài lâu cùng các nhà thầu cơ điện.
        </p>
      </div>
    </section>

    <!-- Content Stub Container -->
    <section class="py-12 md:py-16 bg-slate-50">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        
        <div class="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 shadow-sm text-center max-w-2xl mx-auto">
          <div class="w-16 h-16 rounded-2xl bg-ocean/10 text-ocean flex items-center justify-center mx-auto mb-5">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
          </div>

          <span class="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-3">
            Đang hoàn thiện nội dung
          </span>

          <h2 class="text-lg sm:text-xl font-bold text-navy mb-3">
            Thông tin chi tiết về Về Công Ty TNHH Phúc Thịnh KG
          </h2>

          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
            Nội dung chi tiết, thông số kỹ thuật chuẩn và hình ảnh gia công thực tế tại xưởng An Giang đang được cập nhật. Quý khách có nhu cầu tư vấn hoặc nhận bảng dự toán khối lượng xin vui lòng liên hệ ngay với chúng tôi.
          </p>

          <div class="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onclick="window.prefillQuote({ product: 'Về Công Ty TNHH Phúc Thịnh KG' })"
              class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Nhận báo giá Về Công Ty TNHH Phúc Thịnh KG</span>
            </button>

            <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
              class="bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-full font-bold text-xs flex items-center gap-2 px-5 py-3 shadow-md transition-all">
              <span>Chat Zalo tư vấn kỹ thuật</span>
            </a>

            <a href="tel:0903995595"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs transition-colors">
              <svg class="w-3.5 h-3.5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span>Hotline 0903 995 595</span>
            </a>
          </div>
        </div>

      </div>
    </section>

  </main>

  <!-- PARTIAL:footer START -->
<!-- ========================================================================
     FOOTER (CTY TNHH PHÚC THỊNH KG, 4 Cột, Địa bàn phục vụ)
     ======================================================================== -->
<footer id="footer" class="bg-slate-900 text-white pt-8 pb-10 relative overflow-hidden border-t border-slate-800"
  aria-labelledby="footer-heading">
  <h2 id="footer-heading" class="sr-only">Chân trang CTY TNHH PHÚC THỊNH KG</h2>

  <div class="max-w-container mx-auto px-5 md:px-8 mb-8">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">

      <!-- Column 1: Company Profile (4 cols) -->
      <div class="lg:col-span-4">
        <a href="../" class="inline-block mb-3" aria-label="Trang chủ Phúc Thịnh KG">
          <img src="../assets/images/logo-white.png" alt="CTY TNHH PHÚC THỊNH KG" class="h-10 w-auto object-contain">
        </a>
        <h3 class="text-sm font-bold text-white mb-1.5">CTY TNHH PHÚC THỊNH KG</h3>
        <p class="text-xs text-ice/80 leading-relaxed mb-4 font-normal">
          Xưởng sản xuất ống gió An Giang – Cung cấp &amp; thi công hệ thống ống gió HVAC công trình. Trực tiếp gia
          công cơ khí, chủ động tiến độ cho các nhà thầu và chủ đầu tư.
        </p>
        <div class="flex items-center gap-2.5">
          <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-aqua hover:text-navy text-white flex items-center justify-center transition-colors"
            title="Zalo Phúc Thịnh KG" aria-label="Zalo Phúc Thịnh KG">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
              </path>
            </svg>
          </a>
          <a href="#"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-aqua hover:text-navy text-white flex items-center justify-center transition-colors"
            title="Facebook Phúc Thịnh KG" aria-label="Facebook Phúc Thịnh KG">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Column 2: Quick Links (2 cols) -->
      <div class="lg:col-span-2">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Liên kết nhanh</h4>
        <ul class="space-y-1.5 text-xs text-ice/80">
          <li><a href="../" class="hover:text-white transition-colors">Trang chủ</a></li>
          <li><a href="../gioi-thieu/" class="hover:text-white transition-colors">Giới thiệu</a></li>
          <li><a href="../san-pham/" class="hover:text-white transition-colors">Sản phẩm ống gió</a></li>
          <li><a href="../thi-cong/" class="hover:text-white transition-colors">Dịch vụ thi công</a></li>
          <li><a href="../nang-luc-san-xuat/" class="hover:text-white transition-colors">Năng lực xưởng</a></li>
          <li><a href="../du-an/" class="hover:text-white transition-colors">Dự án công trình</a></li>
          <li><a href="../tin-tuc/" class="hover:text-white transition-colors">Tin tức</a></li>
          <li><a href="../lien-he/" class="hover:text-white transition-colors">Liên hệ báo giá</a></li>
        </ul>
      </div>

      <!-- Column 3: Products (3 cols) -->
      <div class="lg:col-span-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Sản phẩm gia công</h4>
        <ul class="space-y-1.5 text-xs text-ice/80">
          <li><a href="../san-pham/ong-gio-vuong/" class="hover:text-white transition-colors">Ống gió vuông bích TDC</a></li>
          <li><a href="../san-pham/ong-gio-tron/" class="hover:text-white transition-colors">Ống gió tròn xoắn</a></li>
          <li><a href="../san-pham/ong-gio-ton/" class="hover:text-white transition-colors">Ống gió tôn tráng kẽm</a></li>
          <li><a href="../san-pham/ong-gio-cach-nhiet/" class="hover:text-white transition-colors">Ống gió dán cách nhiệt</a></li>
          <li><a href="../san-pham/ong-gio-chong-chay/" class="hover:text-white transition-colors">Ống gió chống cháy EI</a></li>
          <li><a href="../san-pham/ong-gio-mem/" class="hover:text-white transition-colors">Ống gió mềm nhôm</a></li>
          <li><a href="../san-pham/van-gio/" class="hover:text-white transition-colors">Van gió cơ điện VCD, FD</a></li>
          <li><a href="../san-pham/mieng-gio/" class="hover:text-white transition-colors">Miệng gió nhôm khuếch tán</a></li>
          <li><a href="../san-pham/mang-cap/" class="hover:text-white transition-colors">Máng cáp &amp; thang cáp</a></li>
        </ul>
      </div>

      <!-- Column 4: Contact (3 cols) -->
      <div class="lg:col-span-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Thông tin liên hệ</h4>
        <div class="space-y-2 text-xs text-ice/80 mb-4">
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
              </path>
            </svg>
            <span>Hotline: <a href="tel:0903995595" class="text-white font-bold hover:text-aqua">0903 995 595</a></span>
          </p>
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
              </path>
            </svg>
            <span>Zalo: <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                class="text-white hover:text-aqua">0903 995 595</a></span>
          </p>
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
              </path>
            </svg>
            <!-- TODO: CHỜ KHÁCH XÁC NHẬN - Email chính thức -->
            <span>Email: [Đang cập nhật]</span>
          </p>
          <p class="flex items-start gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <!-- TODO: CHỜ KHÁCH XÁC NHẬN - Địa chỉ xưởng chính xác -->
            <span>Địa chỉ xưởng: [Đang cập nhật - An Giang]</span>
          </p>
        </div>

        <div class="glass-dark rounded-xl p-2.5 border border-white/10 flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-aqua/20 text-aqua flex items-center justify-center shrink-0">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7">
              </path>
            </svg>
          </span>
          <div class="text-[10px] text-ice/80">
            <span class="font-bold text-white block">Bản đồ xưởng</span>
            <span>Chờ địa chỉ xưởng chính thức</span>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Local SEO Service Area Strip -->
  <div class="border-t border-white/10 pt-4 pb-4">
    <div class="max-w-container mx-auto px-5 md:px-8 text-center">
      <p class="text-[11px] text-ice/70 leading-relaxed font-mono">
        <strong class="text-aqua uppercase">Địa bàn cung ứng &amp; thi công:</strong> Long Xuyên · Châu Đốc · Cần Thơ
        · Đồng Tháp · Vĩnh Long · Cà Mau · Rạch Giá / Phú Quốc (An Giang).
      </p>
    </div>
  </div>

  <!-- Bottom Copyright -->
  <div class="border-t border-white/5 pt-4 text-center text-xs text-ice/50">
    <div class="max-w-container mx-auto px-5 md:px-8">
      <p>© 2026 CTY TNHH PHÚC THỊNH KG. Xưởng sản xuất ống gió An Giang. All rights reserved.</p>
    </div>
  </div>

</footer>
<!-- PARTIAL:footer END -->

  <!-- PARTIAL:floating START -->
<!-- ========================================================================
     THÀNH PHẦN NỔI (Floating UI Controls & Utilities)
     ======================================================================== -->

<!-- Floating Action Group (Zalo, Hotline & Back-to-Top) -->
<aside class="fixed bottom-[68px] md:bottom-6 right-3.5 md:right-6 z-40 flex flex-col items-center gap-3 md:gap-3.5"
  aria-label="Hỗ trợ nhanh">
  <!-- 1. Zalo Button (Official Icon + Real Acoustic Soundwave Aura + Equalizer Audio Waveform Online) -->
  <div class="relative hidden md:flex items-center group">
    <div
      class="floating-tooltip absolute right-14 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl py-2 px-3.5 flex items-center gap-2.5 whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
      <!-- Live Audio Waveform Bars (Sóng âm thanh thật dao động) -->
      <div class="audio-equalizer shrink-0" aria-label="Tín hiệu âm thanh online">
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-xs font-bold text-navy">Chat Zalo với Kỹ sư</span>
        <span class="text-[10px] text-emerald-600 font-semibold leading-tight">Đang online sẵn sàng hỗ trợ</span>
      </div>
    </div>
    <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
      class="w-12 h-12 rounded-full bg-[#0068FF] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center relative z-10"
      title="Chat Zalo ngay" aria-label="Chat Zalo ngay">
      <span class="sound-wave-aura sound-wave-aura-zalo" aria-hidden="true"></span>
      <span class="sound-wave-aura sound-wave-aura-zalo sound-wave-aura-delay" aria-hidden="true"></span>
      <img src="../assets/images/zalo-icon.svg" alt="Zalo" class="w-7 h-7 relative z-10 vibrate-call" width="28"
        height="28">
    </a>
  </div>

  <!-- 2. Hotline Button (Acoustic Soundwave Aura + Phone Vibration + Frosted Glass Tooltip) -->
  <div class="relative hidden md:flex items-center group">
    <div
      class="floating-tooltip absolute right-14 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl py-2 px-3.5 flex items-center gap-2.5 whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
      <div class="audio-equalizer shrink-0" aria-label="Tín hiệu thoại">
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-xs font-bold text-navy">Hotline Xưởng Phúc Thịnh</span>
        <span class="text-[10px] text-ocean font-bold leading-tight">0903 995 595 (24/7)</span>
      </div>
    </div>
    <a href="tel:0903995595"
      class="w-12 h-12 rounded-full bg-navy text-white shadow-xl hover:bg-ocean hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center relative z-10"
      title="Gọi Hotline 0903 995 595" aria-label="Gọi Hotline 0903 995 595">
      <span class="sound-wave-aura sound-wave-aura-hotline" aria-hidden="true"></span>
      <span class="sound-wave-aura sound-wave-aura-hotline sound-wave-aura-delay" aria-hidden="true"></span>
      <svg class="w-5 h-5 text-white relative z-10 vibrate-call" fill="none" stroke="currentColor"
        viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
        </path>
      </svg>
    </a>
  </div>

  <!-- 3. Back to Top Button (Compact 36px on Mobile, 48px on Desktop) -->
  <button id="back-to-top-btn"
    class="w-9 h-9 md:w-12 md:h-12 rounded-full bg-white text-navy border border-slate-200/90 shadow-lg hover:bg-ocean hover:text-white hover:border-ocean hover:scale-105 active:scale-95 transition-all duration-300 opacity-0 pointer-events-none translate-y-4 flex items-center justify-center"
    title="Lên đầu trang" aria-label="Cuộn lên đầu trang">
    <svg class="w-3.5 h-3.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7"></path>
    </svg>
  </button>
</aside>

<!-- Mobile Bottom Sticky Floating Bar (<768px, 2 CTA Cân xứng 50/50: Gọi & Zalo) -->
<aside
  class="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/90 px-3 py-2.5 shadow-2xl"
  style="padding-bottom: max(8px, env(safe-area-inset-bottom));" aria-label="Thanh tác vụ di động">
  <div class="grid grid-cols-2 gap-2.5">
    <a href="tel:0903995595"
      class="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs active:scale-95 transition-all shadow-sm"
      aria-label="Gọi 0903 995 595">
      <svg class="w-4 h-4 text-ocean shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
        </path>
      </svg>
      <span>Gọi 0903 995 595</span>
    </a>

    <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
      class="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0068FF] hover:bg-[#0052cc] text-white font-bold text-xs active:scale-95 transition-all shadow-sm"
      aria-label="Nhắn Zalo">
      <svg class="w-4 h-4 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
        </path>
      </svg>
      <span>Nhắn Zalo ngay</span>
    </a>
  </div>
</aside>

<!-- Global Toast Notification Element -->
<div id="global-toast"
  class="glass-dark text-white text-xs sm:text-sm px-5 py-3 rounded-full flex items-center gap-3 shadow-2xl"
  role="status" aria-live="polite">
  <span class="w-2.5 h-2.5 rounded-full bg-aqua animate-ping shrink-0"></span>
  <span id="global-toast-message">Đã sao chép nội dung thành công!</span>
</div>
<!-- PARTIAL:floating END -->

</body>

</html>
```

---

### 5 (tiếp theo). Đại diện trang khung cấp 2: Toàn bộ tập tin `san-pham/ong-gio-vuong/index.html`
```html
<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- META START -->
<title>Ống Gió Vuông Bích TDC | Xưởng Ống Gió An Giang – Phúc Thịnh</title>
  <meta name="title" content="Ống Gió Vuông Bích TDC | Xưởng Ống Gió An Giang – Phúc Thịnh">
  <meta name="description" content="Ống gió vuông bích TDC gia công tôn mạ kẽm độ dày chuẩn kỹ thuật theo bản vẽ. Kết nối kín khít, giảm tổn thất áp suất cho hệ thống cấp hồi điều hòa trung tâm.">
  <meta name="robots" content="index, follow">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://phucthinhkg.com/san-pham/ong-gio-vuong/">
  <meta property="og:title" content="Ống Gió Vuông Bích TDC | Xưởng Ống Gió An Giang – Phúc Thịnh">
  <meta property="og:description" content="Ống gió vuông bích TDC gia công tôn mạ kẽm độ dày chuẩn kỹ thuật theo bản vẽ. Kết nối kín khít, giảm tổn thất áp suất cho hệ thống cấp hồi điều hòa trung tâm.">
  <meta property="og:image" content="../../assets/images/logo.png">
  <meta property="og:locale" content="vi_VN">

  <!-- Schema.org BreadcrumbList -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
    {
        "@type": "ListItem",
        "position": 1,
        "name": "Trang chủ",
        "item": "https://phucthinhkg.com/"
    },
    {
        "@type": "ListItem",
        "position": 2,
        "name": "Sản phẩm",
        "item": "https://phucthinhkg.com/san-pham/"
    },
    {
        "@type": "ListItem",
        "position": 3,
        "name": "Ống gió vuông bích TDC",
        "item": "https://phucthinhkg.com/san-pham/ong-gio-vuong/"
    }
]
  }
  </script>
<!-- META END -->

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../../assets/images/favicon.png">
  <link rel="apple-touch-icon" href="../../assets/images/favicon.png">

  <!-- Google Fonts: Be Vietnam Pro -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
    rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="../../assets/js/tailwind.config.js"></script>

  <!-- Custom Stylesheet -->
  <link rel="stylesheet" href="../../assets/css/style.css">

  <!-- Main JavaScript Engine (Deferred) -->
  <script src="../../assets/js/main.js" defer></script>
</head>

<body class="antialiased selection:bg-aqua selection:text-navy relative bg-white" data-page="sp-ong-gio-vuong" data-section="san-pham" data-root="../../" data-header="solid">

  <!-- Accessibility: Skip to Main Content -->
  <a href="#main-content" class="skip-link">Bỏ qua đến nội dung chính</a>

  <!-- PARTIAL:header START -->
<!-- Top Scroll Progress Bar -->
<div id="scroll-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>

<!-- ========================================================================
     HEADER (Sticky, Glassmorphism, Logo-swap, Mobile Navigation)
     ======================================================================== -->
<header id="main-header"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-3 md:py-4">
  <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">

    <!-- 1. LEFT on Mobile/Tablet (<1280px): Hamburger Menu Toggle Button -->
    <div class="xl:hidden flex items-center shrink-0">
      <button id="mobile-menu-toggle"
        class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
        aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-drawer">
        <svg id="mobile-menu-toggle-icon" class="w-5 h-5 text-white transition-colors" fill="none"
          stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>

    <!-- 2. CENTER on Mobile/Tablet, LEFT on Desktop (>=1280px): Logo Branding -->
    <a href="../../" id="header-logo-link"
      class="flex-1 xl:flex-initial flex justify-center xl:justify-start items-center focus-visible:ring-2 focus-visible:ring-aqua rounded-lg"
      aria-label="CTY TNHH PHÚC THỊNH KG - Trang chủ">
      <img id="header-logo-white" src="../../assets/images/logo-white.png"
        alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
        class="header-logo-white h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300">
      <img id="header-logo-dark" src="../../assets/images/logo.png"
        alt="CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang"
        class="header-logo-dark h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300 hidden">
    </a>

    <!-- 3. Desktop Navigation Menu (>= 1280px) -->
    <nav class="hidden xl:flex items-center gap-5 2xl:gap-6" aria-label="Menu chính">
      <!-- Item 1: Trang chủ -->
      <a href="../../" data-nav="home"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Trang
        chủ</a>

      <!-- Item 2: Giới thiệu -->
      <a href="../../gioi-thieu/" data-nav="gioi-thieu"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Giới
        thiệu</a>

      <!-- Item 3: Sản phẩm (Dropdown) -->
      <div class="relative group/drop py-2">
        <a href="../../san-pham/" data-nav="san-pham"
          class="desktop-nav-link inline-flex items-center gap-1 text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors py-1"
          aria-haspopup="true" aria-expanded="false" aria-current="page">
          <span>Sản phẩm</span>
          <svg class="w-3.5 h-3.5 opacity-75 group-hover/drop:rotate-180 transition-transform duration-200" fill="none"
            stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </a>
        <div
          class="dropdown-menu-panel absolute top-full left-0 w-72 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover/drop:opacity-100 group-hover/drop:visible group-focus-within/drop:opacity-100 group-focus-within/drop:visible transition-all duration-200 z-50">
          <div
            class="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 border-b border-slate-100 mb-1">
            Danh mục sản phẩm
          </div>
          <a href="../../san-pham/ong-gio-vuong/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió vuông bích TDC</span>
          </a>
          <a href="../../san-pham/ong-gio-tron/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió tròn xoắn</span>
          </a>
          <a href="../../san-pham/ong-gio-ton/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió tôn tráng kẽm</span>
          </a>
          <a href="../../san-pham/ong-gio-cach-nhiet/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió dán cách nhiệt</span>
          </a>
          <a href="../../san-pham/ong-gio-chong-chay/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió chống cháy EI</span>
          </a>
          <a href="../../san-pham/ong-gio-mem/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió mềm nhôm</span>
          </a>
          <a href="../../san-pham/van-gio/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Van gió cơ điện VCD, FD</span>
          </a>
          <a href="../../san-pham/mieng-gio/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Miệng gió nhôm khuếch tán</span>
          </a>
          <a href="../../san-pham/mang-cap/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Máng cáp &amp; thang cáp</span>
          </a>
          <div class="pt-1 mt-1 border-t border-slate-100">
            <a href="../../san-pham/"
              class="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-ocean hover:bg-ocean/5 transition-colors">
              <span>Xem tất cả sản phẩm</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Item 4: Thi công (Dropdown) -->
      <div class="relative group/drop py-2">
        <a href="../../thi-cong/" data-nav="thi-cong"
          class="desktop-nav-link inline-flex items-center gap-1 text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors py-1"
          aria-haspopup="true" aria-expanded="false">
          <span>Thi công</span>
          <svg class="w-3.5 h-3.5 opacity-75 group-hover/drop:rotate-180 transition-transform duration-200" fill="none"
            stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </a>
        <div
          class="dropdown-menu-panel absolute top-full left-0 w-72 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover/drop:opacity-100 group-hover/drop:visible group-focus-within/drop:opacity-100 group-focus-within/drop:visible transition-all duration-200 z-50">
          <div
            class="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 border-b border-slate-100 mb-1">
            Dịch vụ thi công
          </div>
          <a href="../../thi-cong/ong-gio-dieu-hoa/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Thi công ống gió điều hòa</span>
          </a>
          <a href="../../thi-cong/thong-gio-hut-khoi/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Hệ thống thông gió &amp; hút khói</span>
          </a>
          <a href="../../thi-cong/chong-chay-tao-ap/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Chống cháy tạo áp cầu thang</span>
          </a>
          <a href="../../thi-cong/ong-gio-kho-lanh/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Ống gió kho lạnh &amp; chế biến</span>
          </a>
          <a href="../../thi-cong/bao-tri-cai-tao/"
            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:text-ocean hover:bg-slate-50 transition-colors">
            <span class="w-1.5 h-1.5 rounded-full bg-ocean shrink-0"></span>
            <span>Bảo trì &amp; cải tạo hệ thống</span>
          </a>
          <div class="pt-1 mt-1 border-t border-slate-100">
            <a href="../../thi-cong/"
              class="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-ocean hover:bg-ocean/5 transition-colors">
              <span>Xem tất cả dịch vụ</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Item 5: Năng lực xưởng -->
      <a href="../../nang-luc-san-xuat/" data-nav="nang-luc-san-xuat"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Năng
        lực</a>

      <!-- Item 6: Dự án -->
      <a href="../../du-an/" data-nav="du-an"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Dự
        án</a>

      <!-- Item 7: Tin tức -->
      <a href="../../tin-tuc/" data-nav="tin-tuc"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Tin
        tức</a>

      <!-- Item 8: Liên hệ -->
      <a href="../../lien-he/" data-nav="lien-he"
        class="desktop-nav-link text-xs 2xl:text-sm font-semibold text-white/90 hover:text-white transition-colors relative py-1">Liên
        hệ</a>
    </nav>

    <!-- 4. RIGHT on Mobile/Tablet (Search Icon) & Desktop (Search + Phone CTA Button) -->
    <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
      <!-- Search Toggle Button -->
      <button id="header-search-toggle"
        class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
        aria-label="Mở tìm kiếm sản phẩm" title="Tìm kiếm sản phẩm">
        <svg class="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </button>

      <!-- Primary Hotline CTA Button (Desktop only >= 1280px) -->
      <a href="tel:0903995595" id="header-cta-phone-btn"
        class="btn-primary hidden xl:inline-flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        aria-label="Gọi Hotline 0903 995 595">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
          </path>
        </svg>
        <span class="font-extrabold tracking-wide">0903 995 595</span>
      </a>
    </div>

  </div>
</header>

<!-- Search Modal Overlay (Tìm kiếm nhanh sản phẩm) -->
<div id="search-modal"
  class="fixed inset-0 z-50 bg-black/70 backdrop-blur-md opacity-0 pointer-events-none flex items-start justify-center pt-20 px-4 transition-all duration-300"
  aria-hidden="true" role="dialog" aria-modal="true" aria-label="Tìm kiếm sản phẩm">
  <div
    class="search-modal-box w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-5 sm:p-6">
    <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
      <div class="flex items-center gap-2.5 text-navy font-bold text-base sm:text-lg">
        <svg class="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
        <span>Tìm kiếm sản phẩm &amp; dịch vụ</span>
      </div>
      <button id="search-modal-close"
        class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-ink/70 flex items-center justify-center transition-colors"
        aria-label="Đóng tìm kiếm">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>

    <div class="relative mb-4">
      <input type="text" id="header-search-input"
        class="form-input-control text-sm sm:text-base py-3 pl-11 pr-4 w-full"
        placeholder="Nhập tên sản phẩm (ống vuông, tròn, van gió, EI...)..." autocomplete="off">
      <svg class="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor"
        viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
      </svg>
    </div>

    <div class="mb-1">
      <span class="text-xs font-bold text-ink/60 uppercase tracking-wider block mb-2">Gợi ý tìm nhanh:</span>
      <div class="flex flex-wrap gap-2" id="search-quick-tags">
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="vuông">Ống gió vuông</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="tròn">Ống tròn xoắn</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="chống cháy">Ống chống cháy EI</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="van">Van gió cơ điện</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="miệng">Miệng gió nhôm</button>
        <button type="button"
          class="search-tag-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-ocean hover:text-white text-navy transition-colors"
          data-search="máng">Máng cáp</button>
      </div>
    </div>
  </div>
</div>

<!-- Backdrop for Left Slide-in Drawer -->
<div id="mobile-backdrop"
  class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 xl:hidden"
  aria-hidden="true"></div>

<!-- Left Slide-in Mobile Drawer (<1280px Mobile & Tablet, Solid Clean White) -->
<div id="mobile-drawer"
  class="fixed inset-y-0 left-0 z-50 w-[320px] max-w-[85vw] bg-white border-r border-slate-200 transition-transform duration-300 -translate-x-full shadow-2xl flex flex-col justify-between p-5 sm:p-6 xl:hidden"
  aria-label="Menu di động" aria-hidden="true">
  <div class="flex items-center justify-between border-b border-slate-100 pb-4">
    <a href="../../" aria-label="Trang chủ Phúc Thịnh KG">
      <img src="../../assets/images/logo.png" alt="CTY TNHH PHÚC THỊNH KG" class="h-8 w-auto">
    </a>
    <button id="mobile-menu-close"
      class="p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-full transition-colors"
      aria-label="Đóng menu">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>
  </div>

  <!-- Mobile Nav Links -->
  <nav class="flex flex-col gap-1 py-3 overflow-y-auto" aria-label="Menu di động chính">
    <a href="../../" data-nav="home"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Trang
      chủ</a>

    <a href="../../gioi-thieu/" data-nav="gioi-thieu"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Giới
      thiệu</a>

    <!-- Accordion: Sản phẩm -->
    <div class="mobile-accordion">
      <button type="button"
        class="mobile-accordion-toggle w-full flex items-center justify-between text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all"
        aria-expanded="false">
        <span>Sản phẩm</span>
        <svg class="mobile-accordion-icon w-4 h-4 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="mobile-accordion-content hidden pl-3 pr-1 py-1 space-y-1">
        <a href="../../san-pham/ong-gio-vuong/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió vuông bích TDC</a>
        <a href="../../san-pham/ong-gio-tron/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió tròn xoắn</a>
        <a href="../../san-pham/ong-gio-ton/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió tôn tráng kẽm</a>
        <a href="../../san-pham/ong-gio-cach-nhiet/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió dán cách nhiệt</a>
        <a href="../../san-pham/ong-gio-chong-chay/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió chống cháy EI</a>
        <a href="../../san-pham/ong-gio-mem/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió mềm nhôm</a>
        <a href="../../san-pham/van-gio/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Van gió cơ điện VCD, FD</a>
        <a href="../../san-pham/mieng-gio/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Miệng gió nhôm khuếch tán</a>
        <a href="../../san-pham/mang-cap/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Máng cáp &amp; thang cáp</a>
        <a href="../../san-pham/" class="mobile-subnav-link block text-xs font-bold text-ocean hover:underline px-2.5 py-1.5">Tất cả sản phẩm →</a>
      </div>
    </div>

    <!-- Accordion: Thi công -->
    <div class="mobile-accordion">
      <button type="button"
        class="mobile-accordion-toggle w-full flex items-center justify-between text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all"
        aria-expanded="false">
        <span>Thi công</span>
        <svg class="mobile-accordion-icon w-4 h-4 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="mobile-accordion-content hidden pl-3 pr-1 py-1 space-y-1">
        <a href="../../thi-cong/ong-gio-dieu-hoa/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Thi công ống gió điều hòa</a>
        <a href="../../thi-cong/thong-gio-hut-khoi/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Hệ thống thông gió &amp; hút khói</a>
        <a href="../../thi-cong/chong-chay-tao-ap/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Chống cháy tạo áp cầu thang</a>
        <a href="../../thi-cong/ong-gio-kho-lanh/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Ống gió kho lạnh &amp; chế biến</a>
        <a href="../../thi-cong/bao-tri-cai-tao/" class="mobile-subnav-link block text-xs font-semibold text-slate-600 hover:text-ocean hover:bg-slate-50 rounded-lg px-2.5 py-1.5 transition-colors">Bảo trì &amp; cải tạo hệ thống</a>
        <a href="../../thi-cong/" class="mobile-subnav-link block text-xs font-bold text-ocean hover:underline px-2.5 py-1.5">Tất cả dịch vụ →</a>
      </div>
    </div>

    <a href="../../nang-luc-san-xuat/" data-nav="nang-luc-san-xuat"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Năng
      lực xưởng</a>

    <a href="../../du-an/" data-nav="du-an"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Dự
      án công trình</a>

    <a href="../../tin-tuc/" data-nav="tin-tuc"
      class="mobile-nav-link text-sm font-bold text-navy hover:text-ocean hover:bg-slate-50 rounded-xl px-3 py-2 transition-all">Tin
      tức kỹ thuật</a>

    <a href="../../lien-he/" data-nav="lien-he"
      class="mobile-nav-link text-sm font-bold text-ocean bg-ocean/5 hover:bg-ocean/10 rounded-xl px-3 py-2 transition-all">Liên
      hệ báo giá</a>
  </nav>

  <!-- Mobile Drawer Footer Actions -->
  <div class="flex flex-col gap-3 pt-3 border-t border-slate-100">
    <div class="grid grid-cols-2 gap-2.5">
      <a href="tel:0903995595" class="btn-primary flex items-center justify-center gap-1.5 text-xs shadow-sm">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
          </path>
        </svg>
        Gọi Hotline
      </a>
      <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
        class="bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-full font-bold text-xs flex items-center justify-center gap-1.5 py-2.5 shadow-sm active:scale-95 transition-all">
        Nhắn Zalo
      </a>
    </div>
    <p class="text-[11px] text-slate-400 text-center">CTY TNHH PHÚC THỊNH KG – An Giang</p>
  </div>
</div>
<!-- PARTIAL:header END -->

  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- Page Hero Banner -->
    <section class="bg-gradient-to-b from-slate-950 via-navy to-slate-900 text-white py-12 md:py-16 relative overflow-hidden border-b border-ocean/20">
      <!-- Background Ambient Glow -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <!-- Breadcrumb Navigation -->
        <nav class="flex items-center gap-2 text-xs text-ice/70 mb-4 flex-wrap" aria-label="Breadcrumb">
          <a href="../../" class="hover:text-aqua transition-colors flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
          </a>
          <span class="text-white/30">/</span>
          <a href="../../san-pham/" class="hover:text-aqua transition-colors">Sản phẩm</a><span class="text-white/30">/</span>
          <span class="text-aqua font-medium" aria-current="page">Ống gió vuông bích TDC</span>
        </nav>

        <!-- Eyebrow Badge -->
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean/20 border border-aqua/30 text-aqua text-xs font-bold uppercase tracking-wider mb-3">
          <span class="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse"></span>
          <span>SẢN PHẨM ỐNG GIÓ</span>
        </div>

        <!-- H1 Heading -->
        <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          Ống gió vuông bích TDC
        </h1>

        <!-- Lead Paragraph -->
        <p class="text-sm sm:text-base text-ice/85 max-w-3xl leading-relaxed">
          Gia công tôn mạ kẽm Z8 - Z18 theo kích thước bản vẽ thiết kế công trình, bích đúc liền chắc chắn, thi công lắp đặt nhanh chóng.
        </p>
      </div>
    </section>

    <!-- Content Stub Container -->
    <section class="py-12 md:py-16 bg-slate-50">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        
        <div class="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 shadow-sm text-center max-w-2xl mx-auto">
          <div class="w-16 h-16 rounded-2xl bg-ocean/10 text-ocean flex items-center justify-center mx-auto mb-5">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
          </div>

          <span class="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-3">
            Đang hoàn thiện nội dung
          </span>

          <h2 class="text-lg sm:text-xl font-bold text-navy mb-3">
            Thông tin chi tiết về Ống gió vuông bích TDC
          </h2>

          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
            Nội dung chi tiết, thông số kỹ thuật chuẩn và hình ảnh gia công thực tế tại xưởng An Giang đang được cập nhật. Quý khách có nhu cầu tư vấn hoặc nhận bảng dự toán khối lượng xin vui lòng liên hệ ngay với chúng tôi.
          </p>

          <div class="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onclick="window.prefillQuote({ product: 'Ống gió vuông bích TDC' })"
              class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Nhận báo giá Ống gió vuông bích TDC</span>
            </button>

            <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
              class="bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-full font-bold text-xs flex items-center gap-2 px-5 py-3 shadow-md transition-all">
              <span>Chat Zalo tư vấn kỹ thuật</span>
            </a>

            <a href="tel:0903995595"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs transition-colors">
              <svg class="w-3.5 h-3.5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span>Hotline 0903 995 595</span>
            </a>
          </div>
        </div>

      </div>
    </section>

  </main>

  <!-- PARTIAL:footer START -->
<!-- ========================================================================
     FOOTER (CTY TNHH PHÚC THỊNH KG, 4 Cột, Địa bàn phục vụ)
     ======================================================================== -->
<footer id="footer" class="bg-slate-900 text-white pt-8 pb-10 relative overflow-hidden border-t border-slate-800"
  aria-labelledby="footer-heading">
  <h2 id="footer-heading" class="sr-only">Chân trang CTY TNHH PHÚC THỊNH KG</h2>

  <div class="max-w-container mx-auto px-5 md:px-8 mb-8">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">

      <!-- Column 1: Company Profile (4 cols) -->
      <div class="lg:col-span-4">
        <a href="../../" class="inline-block mb-3" aria-label="Trang chủ Phúc Thịnh KG">
          <img src="../../assets/images/logo-white.png" alt="CTY TNHH PHÚC THỊNH KG" class="h-10 w-auto object-contain">
        </a>
        <h3 class="text-sm font-bold text-white mb-1.5">CTY TNHH PHÚC THỊNH KG</h3>
        <p class="text-xs text-ice/80 leading-relaxed mb-4 font-normal">
          Xưởng sản xuất ống gió An Giang – Cung cấp &amp; thi công hệ thống ống gió HVAC công trình. Trực tiếp gia
          công cơ khí, chủ động tiến độ cho các nhà thầu và chủ đầu tư.
        </p>
        <div class="flex items-center gap-2.5">
          <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-aqua hover:text-navy text-white flex items-center justify-center transition-colors"
            title="Zalo Phúc Thịnh KG" aria-label="Zalo Phúc Thịnh KG">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
              </path>
            </svg>
          </a>
          <a href="#"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-aqua hover:text-navy text-white flex items-center justify-center transition-colors"
            title="Facebook Phúc Thịnh KG" aria-label="Facebook Phúc Thịnh KG">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Column 2: Quick Links (2 cols) -->
      <div class="lg:col-span-2">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Liên kết nhanh</h4>
        <ul class="space-y-1.5 text-xs text-ice/80">
          <li><a href="../../" class="hover:text-white transition-colors">Trang chủ</a></li>
          <li><a href="../../gioi-thieu/" class="hover:text-white transition-colors">Giới thiệu</a></li>
          <li><a href="../../san-pham/" class="hover:text-white transition-colors">Sản phẩm ống gió</a></li>
          <li><a href="../../thi-cong/" class="hover:text-white transition-colors">Dịch vụ thi công</a></li>
          <li><a href="../../nang-luc-san-xuat/" class="hover:text-white transition-colors">Năng lực xưởng</a></li>
          <li><a href="../../du-an/" class="hover:text-white transition-colors">Dự án công trình</a></li>
          <li><a href="../../tin-tuc/" class="hover:text-white transition-colors">Tin tức</a></li>
          <li><a href="../../lien-he/" class="hover:text-white transition-colors">Liên hệ báo giá</a></li>
        </ul>
      </div>

      <!-- Column 3: Products (3 cols) -->
      <div class="lg:col-span-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Sản phẩm gia công</h4>
        <ul class="space-y-1.5 text-xs text-ice/80">
          <li><a href="../../san-pham/ong-gio-vuong/" class="hover:text-white transition-colors">Ống gió vuông bích TDC</a></li>
          <li><a href="../../san-pham/ong-gio-tron/" class="hover:text-white transition-colors">Ống gió tròn xoắn</a></li>
          <li><a href="../../san-pham/ong-gio-ton/" class="hover:text-white transition-colors">Ống gió tôn tráng kẽm</a></li>
          <li><a href="../../san-pham/ong-gio-cach-nhiet/" class="hover:text-white transition-colors">Ống gió dán cách nhiệt</a></li>
          <li><a href="../../san-pham/ong-gio-chong-chay/" class="hover:text-white transition-colors">Ống gió chống cháy EI</a></li>
          <li><a href="../../san-pham/ong-gio-mem/" class="hover:text-white transition-colors">Ống gió mềm nhôm</a></li>
          <li><a href="../../san-pham/van-gio/" class="hover:text-white transition-colors">Van gió cơ điện VCD, FD</a></li>
          <li><a href="../../san-pham/mieng-gio/" class="hover:text-white transition-colors">Miệng gió nhôm khuếch tán</a></li>
          <li><a href="../../san-pham/mang-cap/" class="hover:text-white transition-colors">Máng cáp &amp; thang cáp</a></li>
        </ul>
      </div>

      <!-- Column 4: Contact (3 cols) -->
      <div class="lg:col-span-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-aqua mb-3">Thông tin liên hệ</h4>
        <div class="space-y-2 text-xs text-ice/80 mb-4">
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
              </path>
            </svg>
            <span>Hotline: <a href="tel:0903995595" class="text-white font-bold hover:text-aqua">0903 995 595</a></span>
          </p>
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
              </path>
            </svg>
            <span>Zalo: <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                class="text-white hover:text-aqua">0903 995 595</a></span>
          </p>
          <p class="flex items-center gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
              </path>
            </svg>
            <!-- TODO: CHỜ KHÁCH XÁC NHẬN - Email chính thức -->
            <span>Email: [Đang cập nhật]</span>
          </p>
          <p class="flex items-start gap-2">
            <svg class="w-4 h-4 text-aqua shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <!-- TODO: CHỜ KHÁCH XÁC NHẬN - Địa chỉ xưởng chính xác -->
            <span>Địa chỉ xưởng: [Đang cập nhật - An Giang]</span>
          </p>
        </div>

        <div class="glass-dark rounded-xl p-2.5 border border-white/10 flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-aqua/20 text-aqua flex items-center justify-center shrink-0">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7">
              </path>
            </svg>
          </span>
          <div class="text-[10px] text-ice/80">
            <span class="font-bold text-white block">Bản đồ xưởng</span>
            <span>Chờ địa chỉ xưởng chính thức</span>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Local SEO Service Area Strip -->
  <div class="border-t border-white/10 pt-4 pb-4">
    <div class="max-w-container mx-auto px-5 md:px-8 text-center">
      <p class="text-[11px] text-ice/70 leading-relaxed font-mono">
        <strong class="text-aqua uppercase">Địa bàn cung ứng &amp; thi công:</strong> Long Xuyên · Châu Đốc · Cần Thơ
        · Đồng Tháp · Vĩnh Long · Cà Mau · Rạch Giá / Phú Quốc (An Giang).
      </p>
    </div>
  </div>

  <!-- Bottom Copyright -->
  <div class="border-t border-white/5 pt-4 text-center text-xs text-ice/50">
    <div class="max-w-container mx-auto px-5 md:px-8">
      <p>© 2026 CTY TNHH PHÚC THỊNH KG. Xưởng sản xuất ống gió An Giang. All rights reserved.</p>
    </div>
  </div>

</footer>
<!-- PARTIAL:footer END -->

  <!-- PARTIAL:floating START -->
<!-- ========================================================================
     THÀNH PHẦN NỔI (Floating UI Controls & Utilities)
     ======================================================================== -->

<!-- Floating Action Group (Zalo, Hotline & Back-to-Top) -->
<aside class="fixed bottom-[68px] md:bottom-6 right-3.5 md:right-6 z-40 flex flex-col items-center gap-3 md:gap-3.5"
  aria-label="Hỗ trợ nhanh">
  <!-- 1. Zalo Button (Official Icon + Real Acoustic Soundwave Aura + Equalizer Audio Waveform Online) -->
  <div class="relative hidden md:flex items-center group">
    <div
      class="floating-tooltip absolute right-14 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl py-2 px-3.5 flex items-center gap-2.5 whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
      <!-- Live Audio Waveform Bars (Sóng âm thanh thật dao động) -->
      <div class="audio-equalizer shrink-0" aria-label="Tín hiệu âm thanh online">
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
        <span class="audio-equalizer-bar"></span>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-xs font-bold text-navy">Chat Zalo với Kỹ sư</span>
        <span class="text-[10px] text-emerald-600 font-semibold leading-tight">Đang online sẵn sàng hỗ trợ</span>
      </div>
    </div>
    <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
      class="w-12 h-12 rounded-full bg-[#0068FF] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center relative z-10"
      title="Chat Zalo ngay" aria-label="Chat Zalo ngay">
      <span class="sound-wave-aura sound-wave-aura-zalo" aria-hidden="true"></span>
      <span class="sound-wave-aura sound-wave-aura-zalo sound-wave-aura-delay" aria-hidden="true"></span>
      <img src="../../assets/images/zalo-icon.svg" alt="Zalo" class="w-7 h-7 relative z-10 vibrate-call" width="28"
        height="28">
    </a>
  </div>

  <!-- 2. Hotline Button (Acoustic Soundwave Aura + Phone Vibration + Frosted Glass Tooltip) -->
  <div class="relative hidden md:flex items-center group">
    <div
      class="floating-tooltip absolute right-14 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl py-2 px-3.5 flex items-center gap-2.5 whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
      <div class="audio-equalizer shrink-0" aria-label="Tín hiệu thoại">
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
        <span class="audio-equalizer-bar !bg-ocean"></span>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-xs font-bold text-navy">Hotline Xưởng Phúc Thịnh</span>
        <span class="text-[10px] text-ocean font-bold leading-tight">0903 995 595 (24/7)</span>
      </div>
    </div>
    <a href="tel:0903995595"
      class="w-12 h-12 rounded-full bg-navy text-white shadow-xl hover:bg-ocean hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center relative z-10"
      title="Gọi Hotline 0903 995 595" aria-label="Gọi Hotline 0903 995 595">
      <span class="sound-wave-aura sound-wave-aura-hotline" aria-hidden="true"></span>
      <span class="sound-wave-aura sound-wave-aura-hotline sound-wave-aura-delay" aria-hidden="true"></span>
      <svg class="w-5 h-5 text-white relative z-10 vibrate-call" fill="none" stroke="currentColor"
        viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
        </path>
      </svg>
    </a>
  </div>

  <!-- 3. Back to Top Button (Compact 36px on Mobile, 48px on Desktop) -->
  <button id="back-to-top-btn"
    class="w-9 h-9 md:w-12 md:h-12 rounded-full bg-white text-navy border border-slate-200/90 shadow-lg hover:bg-ocean hover:text-white hover:border-ocean hover:scale-105 active:scale-95 transition-all duration-300 opacity-0 pointer-events-none translate-y-4 flex items-center justify-center"
    title="Lên đầu trang" aria-label="Cuộn lên đầu trang">
    <svg class="w-3.5 h-3.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7"></path>
    </svg>
  </button>
</aside>

<!-- Mobile Bottom Sticky Floating Bar (<768px, 2 CTA Cân xứng 50/50: Gọi & Zalo) -->
<aside
  class="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/90 px-3 py-2.5 shadow-2xl"
  style="padding-bottom: max(8px, env(safe-area-inset-bottom));" aria-label="Thanh tác vụ di động">
  <div class="grid grid-cols-2 gap-2.5">
    <a href="tel:0903995595"
      class="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs active:scale-95 transition-all shadow-sm"
      aria-label="Gọi 0903 995 595">
      <svg class="w-4 h-4 text-ocean shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
        </path>
      </svg>
      <span>Gọi 0903 995 595</span>
    </a>

    <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
      class="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0068FF] hover:bg-[#0052cc] text-white font-bold text-xs active:scale-95 transition-all shadow-sm"
      aria-label="Nhắn Zalo">
      <svg class="w-4 h-4 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
        </path>
      </svg>
      <span>Nhắn Zalo ngay</span>
    </a>
  </div>
</aside>

<!-- Global Toast Notification Element -->
<div id="global-toast"
  class="glass-dark text-white text-xs sm:text-sm px-5 py-3 rounded-full flex items-center gap-3 shadow-2xl"
  role="status" aria-live="polite">
  <span class="w-2.5 h-2.5 rounded-full bg-aqua animate-ping shrink-0"></span>
  <span id="global-toast-message">Đã sao chép nội dung thành công!</span>
</div>
<!-- PARTIAL:floating END -->

</body>

</html>
```

---

### 6. Hai mục trong `tools/routes.json` (`lien-he` và `sp-ong-gio-vuong`)

#### Mục `lien-he`:
```json
{
  "id": "lien-he",
  "path": "lien-he/index.html",
  "section": "lien-he",
  "title": "Liên Hệ Báo Giá Xưởng Ống Gió An Giang | CTY Phúc Thịnh KG",
  "description": "Liên hệ CTY TNHH PHÚC THỊNH KG – xưởng sản xuất ống gió tại An Giang. Hotline 0903 995 595, tư vấn kỹ thuật và phản hồi bảng dự toán chi tiết nhanh chóng 24/7.",
  "h1": "Liên hệ & Nhận báo giá trực tiếp từ xưởng",
  "eyebrow": "TIẾP NHẬN 24/7",
  "lead": "Gửi thông tin nhu cầu hoặc đính kèm file bản vẽ CAD/PDF. Kỹ sư xưởng Phúc Thịnh KG sẽ phản hồi bảng dự toán bóc tách chi tiết sớm nhất.",
  "breadcrumb": [
    [
      "Trang chủ",
      ""
    ],
    [
      "Liên hệ",
      null
    ]
  ],
  "schema": [
    "ContactPage",
    "LocalBusiness",
    "BreadcrumbList"
  ],
  "status": "stub"
}
```

#### Mục `sp-ong-gio-vuong`:
```json
{
  "id": "sp-ong-gio-vuong",
  "path": "san-pham/ong-gio-vuong/index.html",
  "section": "san-pham",
  "title": "Ống Gió Vuông Bích TDC | Xưởng Ống Gió An Giang – Phúc Thịnh",
  "description": "Ống gió vuông bích TDC gia công tôn mạ kẽm độ dày chuẩn kỹ thuật theo bản vẽ. Kết nối kín khít, giảm tổn thất áp suất cho hệ thống cấp hồi điều hòa trung tâm.",
  "h1": "Ống gió vuông bích TDC",
  "eyebrow": "SẢN PHẨM ỐNG GIÓ",
  "lead": "Gia công tôn mạ kẽm Z8 - Z18 theo kích thước bản vẽ thiết kế công trình, bích đúc liền chắc chắn, thi công lắp đặt nhanh chóng.",
  "breadcrumb": [
    [
      "Trang chủ",
      ""
    ],
    [
      "Sản phẩm",
      "san-pham/"
    ],
    [
      "Ống gió vuông bích TDC",
      null
    ]
  ],
  "schema": [
    "Product",
    "BreadcrumbList"
  ],
  "status": "stub"
}
```

---

### 7. Các đoạn mã trọng yếu trong `assets/js/main.js`

#### a. Đối tượng dữ liệu Master Site `SITE`:
```javascript
// Master Site Data Dictionary
const SITE = {
  company: {
    name: 'CÔNG TY TNHH PHÚC THỊNH KG',
    brand: 'Xưởng sản xuất ống gió An Giang',
    hotline: '0903 995 595',
    hotlineTel: '0903995595',
    zaloUrl: 'https://zalo.me/0903995595',
    email: 'chờ xác nhận',
    factoryAddress: 'Chờ xác nhận - An Giang'
  },
  products: [
    { slug: 'ong-gio-vuong', name: 'Ống gió vuông bích TDC' },
    { slug: 'ong-gio-tron', name: 'Ống gió tròn xoắn' },
    { slug: 'ong-gio-ton', name: 'Ống gió tôn tráng kẽm' },
    { slug: 'ong-gio-cach-nhiet', name: 'Ống gió dán cách nhiệt' },
    { slug: 'ong-gio-chong-chay', name: 'Ống gió chống cháy EI' },
    { slug: 'ong-gio-mem', name: 'Ống gió mềm nhôm' },
    { slug: 'van-gio', name: 'Van gió cơ điện VCD, FD' },
    { slug: 'mieng-gio', name: 'Miệng gió nhôm khuếch tán' },
    { slug: 'mang-cap', name: 'Máng cáp & thang cáp' }
  ],
  services: [
    { slug: 'ong-gio-dieu-hoa', name: 'Thi công ống gió điều hòa trung tâm' },
    { slug: 'thong-gio-hut-khoi', name: 'Hệ thống thông gió & hút khói nhà xưởng' },
    { slug: 'chong-chay-tao-ap', name: 'Chống cháy tạo áp cầu thang thoát hiểm' },
    { slug: 'ong-gio-kho-lanh', name: 'Ống gió kho lạnh & chế biến thủy hải sản' },
    { slug: 'bao-tri-cai-tao', name: 'Bảo trì, cải tạo & cân chỉnh TAB hệ thống' }
  ],
  provinces: ['An Giang', 'Cần Thơ', 'Đồng Tháp', 'Vĩnh Long', 'Cà Mau', 'Rạch Giá', 'Phú Quốc']
};
```

#### b. Đoạn đọc ngữ cảnh routing đa trang (`ROOT`, `PAGE`, `SECTION`, `HEADER_MODE`):
```javascript
// Multi-page routing context
const ROOT = document.body.dataset.root || '';
const PAGE = document.body.dataset.page || 'home';
const SECTION = document.body.dataset.section || 'home';
const HEADER_MODE = document.body.dataset.header || (PAGE === 'home' ? 'transparent' : 'solid');
```

#### c. Hàm điều hướng & điền tự động dữ liệu báo giá `prefillQuote`:
```javascript
// Expose Global Prefill API
window.prefillQuote = function({ product, service, province } = {}) {
  const chosen = product || service || '';
  // Slug to Title normalizer
  const slugMap = {
    'van-gio': 'Van gió cơ điện VCD, FD',
    'ong-gio-vuong': 'Ống gió vuông bích TDC',
    'ong-gio-tron': 'Ống gió tròn xoắn',
    'ong-gio-ton': 'Ống gió tôn tráng kẽm',
    'ong-gio-cach-nhiet': 'Ống gió dán cách nhiệt',
    'ong-gio-chong-chay': 'Ống gió chống cháy EI',
    'ong-gio-mem': 'Ống gió mềm nhôm',
    'mieng-gio': 'Miệng gió nhôm khuếch tán',
    'mang-cap': 'Máng cáp & thang cáp',
    'can-tho': 'Cần Thơ',
    'an-giang': 'An Giang',
    'dong-thap': 'Đồng Tháp',
    'vinh-long': 'Vĩnh Long',
    'ca-mau': 'Cà Mau',
    'kien-giang': 'Kiên Giang'
  };
  const normalizedChosen = slugMap[chosen.toLowerCase()] || chosen;
  const normalizedProvince = slugMap[(province || '').toLowerCase()] || province;
  const form = document.getElementById('quick-quote-form');
  const quoteSection = document.getElementById('bao-gia');

  if (!form || !quoteSection) {
    // Redirect to contact page
    const params = new URLSearchParams();
    if (chosen) params.set('sp', chosen);
    if (province) params.set('tinh', province);
    window.location.href = `${ROOT}lien-he/?${params.toString()}#bao-gia`;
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

  // Prefill product name directly into Volume/Product input
  if (chosen && volumeInput) {
    volumeInput.value = normalizedChosen;
  }

  // Select matching province if supplied
  if (province && provinceSelect) {
    for (let i = 0; i < provinceSelect.options.length; i++) {
      if (provinceSelect.options[i].text.toLowerCase().includes(normalizedProvince.toLowerCase()) || provinceSelect.options[i].value.toLowerCase().includes(normalizedProvince.toLowerCase())) {
        provinceSelect.selectedIndex = i;
        break;
      }
    }
  }

  // Smooth scroll to quote section
  const header = document.getElementById('main-header');
  const headerOffset = header ? header.offsetHeight + 16 : (window.innerWidth >= 1280 ? 80 : 64);
  const elementPosition = quoteSection.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
  const selectedItemText = chosen ? `sản phẩm "${chosen}"` : `khu vực "${province}"`;
  showToast(`Đã tự động chọn ${selectedItemText} vào biểu mẫu báo giá!`);
};
```

#### d. Đoạn đọc tham số URL `sp`, `dv`, `tinh` khi tải trang:
```javascript
// Read URL parameters on load for pre-filling quote form
  const urlParams = new URLSearchParams(window.location.search);
  const spParam = urlParams.get('sp') || urlParams.get('dv') || urlParams.get('product');
  const tinhParam = urlParams.get('tinh') || urlParams.get('province');
  if (spParam || tinhParam) {
    setTimeout(() => {
      window.prefillQuote({ product: spParam, province: tinhParam });
    }, 250);
  }
}
```

#### e. Hàm khởi tạo & điều khiển Header `initHeader`:
```javascript
function initHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const logoWhite = document.querySelector('.header-logo-white') || document.getElementById('header-logo-white');
  const logoDark = document.querySelector('.header-logo-dark') || document.getElementById('header-logo-dark');
  const legacyLogo = document.getElementById('header-logo');
  const menuLinks = document.querySelectorAll('.desktop-nav-link');
  const mobileToggleIcon = document.getElementById('mobile-menu-toggle-icon');
  const searchToggleBtn = document.getElementById('header-search-toggle');
  const searchToggleIcon = searchToggleBtn ? searchToggleBtn.querySelector('svg') : null;

  const setHeaderSolid = () => {
    header.classList.remove('bg-transparent', 'border-transparent', 'py-5');
    header.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-ocean/10', 'py-3');
    header.classList.add('header-scrolled');

    if (logoWhite) logoWhite.classList.add('hidden');
    if (logoDark) logoDark.classList.remove('hidden');
    if (legacyLogo && !logoWhite && !logoDark) legacyLogo.src = `${ROOT}assets/images/logo.png`;

    if (mobileToggleIcon) {
      mobileToggleIcon.classList.remove('text-white');
      mobileToggleIcon.classList.add('text-navy');
    }
    if (searchToggleBtn) {
      searchToggleBtn.classList.remove('bg-white/10', 'hover:bg-white/20', 'text-white');
      searchToggleBtn.classList.add('bg-slate-100', 'hover:bg-slate-200', 'text-navy');
    }
    if (searchToggleIcon) {
      searchToggleIcon.classList.remove('text-white');
      searchToggleIcon.classList.add('text-navy');
    }
    menuLinks.forEach(link => {
      link.classList.remove('text-white/90', 'hover:text-white');
      link.classList.add('text-ink', 'hover:text-ocean');
    });
  };

  const setHeaderTransparent = () => {
    header.classList.add('bg-transparent', 'border-transparent', 'py-5');
    header.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-ocean/10', 'py-3');
    header.classList.remove('header-scrolled');

    if (logoWhite) logoWhite.classList.remove('hidden');
    if (logoDark) logoDark.classList.add('hidden');
    if (legacyLogo && !logoWhite && !logoDark) legacyLogo.src = `${ROOT}assets/images/logo-white.png`;

    if (mobileToggleIcon) {
      mobileToggleIcon.classList.add('text-white');
      mobileToggleIcon.classList.remove('text-navy');
    }
    if (searchToggleBtn) {
      searchToggleBtn.classList.add('bg-white/10', 'hover:bg-white/20', 'text-white');
      searchToggleBtn.classList.remove('bg-slate-100', 'hover:bg-slate-200', 'text-navy');
    }
    if (searchToggleIcon) {
      searchToggleIcon.classList.add('text-white');
      searchToggleIcon.classList.remove('text-navy');
    }
    menuLinks.forEach(link => {
      link.classList.add('text-white/90', 'hover:text-white');
      link.classList.remove('text-ink', 'hover:text-ocean');
    });
  };

  // Mark active navigation link
  menuLinks.forEach(link => {
    if (link.dataset.nav === SECTION) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('font-bold', 'text-ocean', 'active-nav-link');
    }
  });

  if (HEADER_MODE === 'solid') {
    setHeaderSolid();
    return;
  }

  const handleScroll = () => {
    if (window.scrollY > 40) {
      setHeaderSolid();
    } else {
      setHeaderTransparent();
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}
```

#### f. Hàm xử lý menu dropdown & trợ năng bàn phím WCAG `initDropdowns`:
```javascript
function initDropdowns() {
  const dropdownWrappers = document.querySelectorAll('.group\\/drop');
  dropdownWrappers.forEach(wrapper => {
    const toggle = wrapper.querySelector('a[aria-haspopup="true"]');
    const menu = wrapper.querySelector('.dropdown-menu-panel');
    if (!toggle || !menu) return;

    const openMenu = () => {
      menu.classList.remove('is-closed');
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
      menu.classList.remove('is-open');
      menu.classList.add('is-closed');
      toggle.setAttribute('aria-expanded', 'false');
    };

    wrapper.addEventListener('mouseenter', () => {
      menu.classList.remove('is-closed');
    });

    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
      }
    });

    menu.addEventListener('keydown', (e) => {
      const items = Array.from(menu.querySelectorAll('a'));
      const currentIndex = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % items.length;
        items[nextIndex].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        items[prevIndex].focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        toggle.focus();
      }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        closeMenu();
      }
    });
  });
}
```

---

### 8. Toàn bộ phần `<main id="main-content">…</main>` hiện tại của `lien-he/index.html`
```html
<main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- Page Hero Banner -->
    <section class="bg-gradient-to-b from-slate-950 via-navy to-slate-900 text-white py-12 md:py-16 relative overflow-hidden border-b border-ocean/20">
      <!-- Background Ambient Glow -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <!-- Breadcrumb Navigation -->
        <nav class="flex items-center gap-2 text-xs text-ice/70 mb-4 flex-wrap" aria-label="Breadcrumb">
          <a href="../" class="hover:text-aqua transition-colors flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
          </a>
          <span class="text-white/30">/</span>
          <span class="text-aqua font-medium" aria-current="page">Liên hệ</span>
        </nav>

        <!-- Eyebrow Badge -->
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean/20 border border-aqua/30 text-aqua text-xs font-bold uppercase tracking-wider mb-3">
          <span class="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse"></span>
          <span>TIẾP NHẬN 24/7</span>
        </div>

        <!-- H1 Heading -->
        <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          Liên hệ & Nhận báo giá trực tiếp từ xưởng
        </h1>

        <!-- Lead Paragraph -->
        <p class="text-sm sm:text-base text-ice/85 max-w-3xl leading-relaxed">
          Gửi thông tin nhu cầu hoặc đính kèm file bản vẽ CAD/PDF. Kỹ sư xưởng Phúc Thịnh KG sẽ phản hồi bảng dự toán bóc tách chi tiết sớm nhất.
        </p>
      </div>
    </section>

    <section id="bao-gia"
      class="py-16 md:py-24 bg-slate-950 text-white relative z-10 border-t border-white/10 overflow-hidden"
      aria-labelledby="quote-title">
      <!-- Background Real Image with Overlay (Ảnh xưởng sáng rõ nét, tạo chiều sâu công nghiệp) -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <img src="../assets/images/background-xuong.webp" alt="Xưởng sản xuất gia công ống gió Phúc Thịnh KG"
          class="w-full h-full object-cover opacity-80 object-center transform scale-100" loading="lazy" width="1672"
          height="941">
      </div>
      <!-- Subtle Neutral Slate Gradient Overlay (KHÔNG DÙNG MÀU XANH) -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/65 pointer-events-none">
      </div>
      <div class="absolute -top-32 -left-32 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-5 md:px-8 relative z-10">

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          <!-- Left Column (5 cols) -->
          <div class="lg:col-span-5" data-reveal>
            <span class="eyebrow eyebrow-dark">BÁO GIÁ TRỰC TIẾP TỪ XƯỞNG</span>
            <h2 id="quote-title" class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight mb-3">
              Nhận bảng báo giá &amp; Tư vấn kỹ thuật công trình
            </h2>
            <p class="text-slate-200/90 text-sm md:text-base leading-relaxed mb-6">
              Chọn chủng loại sản phẩm, gửi khối lượng ước tính hoặc file bản vẽ CAD/PDF. Kỹ sư xưởng Phúc Thịnh KG sẽ
              phản hồi dự toán chi tiết sớm nhất.
            </p>

            <div class="space-y-3">
              <a href="tel:0903995595"
                class="glass-dark rounded-xl p-3.5 flex items-center gap-3.5 border border-white/10 hover:border-aqua transition-colors block group">
                <div
                  class="w-10 h-10 rounded-lg bg-aqua/20 text-aqua flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
                    </path>
                  </svg>
                </div>
                <div>
                  <span class="text-[10px] uppercase font-mono tracking-wider text-slate-300 block">Hotline tư vấn kỹ
                    thuật</span>
                  <span class="text-base font-bold text-white group-hover:text-aqua transition-colors">0903 995
                    595</span>
                </div>
              </a>

              <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                class="glass-dark rounded-xl p-3.5 flex items-center gap-3.5 border border-white/10 hover:border-aqua transition-colors block group">
                <div
                  class="w-10 h-10 rounded-lg bg-aqua/20 text-aqua flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
                    </path>
                  </svg>
                </div>
                <div>
                  <span class="text-[10px] uppercase font-mono tracking-wider text-slate-300 block">Gửi bản vẽ qua Zalo
                    tiếp nhận nhanh</span>
                  <span class="text-base font-bold text-white group-hover:text-aqua transition-colors">0903 995
                    595</span>
                </div>
              </a>

              <div class="glass-dark rounded-xl p-3.5 flex items-center gap-3.5 border border-white/10">
                <div class="w-10 h-10 rounded-lg bg-white/10 text-slate-300 flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
                    </path>
                  </svg>
                </div>
                <div>
                  <span class="text-[10px] uppercase font-mono tracking-wider text-slate-300 block">Email xưởng sản
                    xuất</span>
                  <!-- TODO: CHỜ KHÁCH XÁC NHẬN - Email chính thức của doanh nghiệp -->
                  <span class="text-sm font-bold text-white/80">[Đang cập nhật]</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column (7 cols): Single-Step Compact Quote Form -->
          <div class="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-7 text-ink shadow-2xl relative" data-reveal
            data-reveal-delay="100">

            <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
              <div>
                <h3 class="text-base sm:text-lg font-bold text-navy">Nhận bảng báo giá nhanh trực tiếp từ xưởng</h3>
                <p class="text-xs text-ink/70">Điền thông tin và nhu cầu – Kỹ sư phản hồi dự toán chi tiết sau 15 phút
                </p>
              </div>
              <span
                class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 shrink-0">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Tiếp nhận 24/7
              </span>
            </div>

            <form id="quick-quote-form" novalidate onsubmit="return false;">

              <!-- 1. Thông tin liên hệ (2 cột) -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3.5">
                <div>
                  <label for="quote-name" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Họ tên
                    / Đơn vị thầu <span class="text-red-500">*</span></label>
                  <input type="text" id="quote-name" required class="form-input-control text-sm"
                    placeholder="Vd: Anh Nam - Nhà thầu MEP" aria-required="true">
                  <div class="form-error-msg">Vui lòng nhập họ và tên của bạn</div>
                </div>

                <div>
                  <label for="quote-phone" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Số
                    điện thoại / Zalo <span class="text-red-500">*</span></label>
                  <input type="tel" id="quote-phone" required class="form-input-control text-sm"
                    placeholder="Vd: 0903995595 (Để xưởng gửi file dự toán)" aria-required="true">
                  <div class="form-error-msg">Vui lòng nhập số điện thoại hợp lệ (10 chữ số)</div>
                </div>
              </div>

              <!-- 2. Địa bàn & Quy cách (2 cột) -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3.5">
                <div>
                  <label for="quote-province"
                    class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Tỉnh / Thành công
                    trình</label>
                  <select id="quote-province" class="form-input-control text-sm">
                    <option value="An Giang" selected>An Giang (Long Xuyên, Châu Đốc...)</option>
                    <option value="Cần Thơ">Cần Thơ (Ninh Kiều, Cái Răng, Bình Thủy...)</option>
                    <option value="Đồng Tháp">Đồng Tháp (Cao Lãnh, Sa Đéc...)</option>
                    <option value="Vĩnh Long">Vĩnh Long</option>
                    <option value="Cà Mau">Cà Mau</option>
                    <option value="Kiên Giang">Rạch Giá / Phú Quốc (An Giang)</option>
                    <option value="Khác">Tỉnh thành khác</option>
                  </select>
                </div>

                <div>
                  <label for="quote-volume"
                    class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Chủng loại / Khối lượng ước
                    tính</label>
                  <input type="text" id="quote-volume" class="form-input-control text-sm"
                    placeholder="Vd: Ống gió vuông tôn 0.75mm, 300m²...">
                </div>
              </div>

              <!-- 3. Ghi chú & Đính kèm bản vẽ -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div>
                  <label for="quote-notes" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Ghi
                    chú thêm (tùy chọn)</label>
                  <input type="text" id="quote-notes" class="form-input-control text-sm"
                    placeholder="Yêu cầu cách nhiệt, tiến độ cấp hàng...">
                </div>

                <div>
                  <label for="quote-file" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Đính
                    kèm bản vẽ CAD/PDF (nếu có)</label>
                  <input type="file" id="quote-file" class="form-input-control text-xs"
                    accept=".pdf,.dwg,.dxf,.zip,.rar,.png,.jpg,.jpeg">
                  <p id="quote-file-name" class="text-xs text-ocean font-semibold mt-1 hidden"></p>
                </div>
              </div>

              <!-- 4. Nút gửi CTA (Đồng bộ chiều cao chuẩn 46px) -->
              <div class="pt-2 border-t border-slate-100">
                <div class="flex flex-col sm:flex-row items-center gap-3">
                  <button type="button" id="btn-send-zalo"
                    class="btn-amber w-full sm:flex-1 flex items-center justify-center gap-2 shadow-lg">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z">
                      </path>
                    </svg>
                    <span>GỬI YÊU CẦU QUA ZALO NGAY</span>
                  </button>

                  <button type="submit" id="btn-submit-quote"
                    class="btn-secondary-light w-full sm:w-auto text-center font-bold">
                    <span>Gửi trực tiếp</span>
                  </button>
                </div>
              </div>

              <!-- SUCCESS STATE -->
              <div id="quote-success-state" class="hidden text-center py-8">
                <div
                  class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 animate-bounce">
                  <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-navy mb-1.5">Tiếp nhận yêu cầu thành công!</h3>
                <p class="text-ink/80 text-xs sm:text-sm max-w-md mx-auto mb-5 leading-relaxed">
                  Cảm ơn <strong id="success-client-name" class="text-navy">Quý khách</strong>! Kỹ thuật viên CTY TNHH
                  PHÚC THỊNH KG sẽ liên hệ tư vấn và gửi bảng dự toán chi tiết qua số <strong id="success-client-phone"
                    class="text-navy"></strong> trong thời gian sớm nhất.
                </p>
                <button type="button" id="btn-reset-quote" class="btn-secondary-light text-xs py-2 px-4">
                  Gửi thêm yêu cầu khác
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>

  </main>
```

---

### 9. Cấu hình triển khai & Công cụ trợ giúp

#### a. Script thiết lập dynamic `<base>` trong `<head>` của `404.html`:
```html
<!-- Dynamic Base URL resolver for GitHub Pages, Netlify & local subpaths -->
  <script>
    (function () {
      var path = window.location.pathname;
      var segments = path.split('/').filter(Boolean);
      var isGitHubPages = window.location.hostname.endsWith('github.io');
      var isSubpath = isGitHubPages || (segments.length > 0 && (segments[0] === 'phuc-thinh-kg' || segments[0] === 'test01'));
      var basePath = (isSubpath && segments.length > 0) ? '/' + segments[0] + '/' : '/';
      var baseEl = document.createElement('base');
      baseEl.href = basePath;
      document.head.prepend(baseEl);
    })();
  </script>
```

#### b. Tập tin cấu hình triển khai Netlify `netlify.toml`:
```toml
[build]
  publish = "."

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[redirects]]
  from = "/*"
  to = "/404.html"
  status = 404
```

#### c. Tập tin tài liệu hướng dẫn bộ công cụ `tools/README.md`:
```markdown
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
```

---

## B. CÁC MỤC BÁO CÁO KỸ THUẬT CHI TIẾT

### 1. Bảng thay đổi `main.js` theo từng module & Danh mục trường biểu mẫu báo giá

#### Bảng tổng hợp cập nhật thích ứng đa trang của các module JavaScript:
| Tên Module trong `main.js` | Thay đổi kỹ thuật phục vụ đa trang | Bộ chọn DOM phụ thuộc (Selectors) | Cơ chế Graceful Degradation (Tự bỏ qua khi vắng mặt) |
|---|---|---|---|
| **Multi-page Context** | Đọc `dataset.root`, `dataset.page`, `dataset.section`, `dataset.header` từ thẻ `<body>` để định danh trang và cấp thư mục. | `document.body.dataset` | Luôn có sẵn trên mọi trang nhờ template chuẩn. |
| **Master Site Data (`SITE`)** | Từ điển dữ liệu tập trung lưu thông tin doanh nghiệp, danh mục slug sản phẩm, dịch vụ và tỉnh thành ĐBSCL. | Không phụ thuộc DOM | Luôn sẵn sàng trong bộ nhớ toàn cục. |
| **Module 1: `initHeader`** | Hỗ trợ 2 chế độ hiển thị: `solid` (nền trắng cố định trên 25 trang con & 404) và `transparent` (trong suốt, đổi nền khi cuộn > 40px trên trang chủ). Tự động gán `aria-current="page"` theo `SECTION`. Cập nhật đường dẫn logo tương đối bằng biến `ROOT`. | `#main-header`, `.desktop-nav-link`, `#header-logo-white`, `#header-logo-dark` | Kiểm tra `if (!header) return;`. |
| **Module 1B: `initDropdowns`** | Hỗ trợ điều hướng bàn phím hoàn chỉnh theo chuẩn WCAG 2.2: Phím Enter/Space mở menu, Phím ArrowDown/ArrowUp di chuyển giữa các link, Phím Esc đóng menu và hoàn trả focus về nút toggle. | `.group/drop`, `a[aria-haspopup="true"]`, `.dropdown-menu-panel` | Quét theo class, tự thoát nếu không tìm thấy wrapper. |
| **Module 2: `initMobileMenu`** | Drawer trượt trái chuẩn 320px. Bổ sung accordion mở rộng danh mục đa cấp cho Sản phẩm và Thi công trên màn hình nhỏ. | `#mobile-menu-toggle`, `#mobile-drawer`, `#mobile-backdrop`, `.mobile-accordion` | Kiểm tra `if (!toggleBtn \|\| !drawer) return;`. |
| **Module 3: `initHeaderSearch`** | Hộp thoại tìm kiếm sản phẩm nhanh (modal) kèm các tag gợi ý, điều hướng link tương đối chính xác về trang danh mục hoặc sản phẩm. | `#header-search-toggle`, `#search-modal`, `#header-search-input`, `.search-tag-btn` | Kiểm tra sự tồn tại của modal trước khi gán sự kiện. |
| **Module 4: `initScrollSpy`** | Đánh dấu thanh cuộn nội bộ khi cuộn qua các section trên trang chủ. | Các section mang `id` | Tự động bỏ qua nếu trang không có section tương ứng. |
| **Module 5: `initSmoothAnchors`** | Cuộn mượt khi click liên kết anchor `#`, tự động trừ hao chiều cao cố định của header (68px - 76px). | `a[href^="#"]` | Bỏ qua các liên kết không bắt đầu bằng `#`. |
| **Module 6: `initReveal`** | Hiệu ứng xuất hiện mượt mà (Fade/Slide-up) khi cuộn tới vị trí quan sát bằng `IntersectionObserver`. | `[data-reveal]` | Không gây lỗi nếu trang không có phần tử mang thuộc tính. |
| **Module 7: `initAirflowLine`** | Vẽ đường cong luồng khí động học SVG nối các section trên trang chủ. | `#airflow-svg`, `#airflow-path`, `#airflow-head-dot` | Kiểm tra `if (!svg \|\| !path \|\| !dot) return;`. |
| **Module 8: `initProductFilter`** | Lọc danh sách sản phẩm theo tab trên trang chủ. | `#product-tabs`, `.product-card` | Kiểm tra `if (!tabsContainer) return;`. |
| **Module 9: `initProjectIndex`** | Bộ lọc danh mục dự án công trình theo thể loại. | `#project-grid`, `.project-filter-btn` | Kiểm tra `if (!grid) return;`. |
| **Module 10: `initCarousels`** | Slider hiển thị đối tác & hình ảnh công trình. | `.carousel-container` | Bỏ qua nếu không có slider. |
| **Module 10B: `initCounters`** | Hiệu ứng tăng số động cho các chỉ số năng lực. | `.counter-value` | Kiểm tra mảng phần tử, bỏ qua nếu rỗng. |
| **Module 10C: `initRegionMap`** | Bản đồ tương tác các tỉnh thành đồng bằng sông Cửu Long. | `#region-map-container`, `.province-node` | Kiểm tra `if (!mapContainer) return;`. |
| **Module 11: `initQuoteForm`** | Xử lý biểu mẫu báo giá nhanh: kiểm tra tính hợp lệ số điện thoại (10 chữ số bắt đầu bằng 0), kết nối nút gửi Zalo, gửi trực tiếp, chuyển trạng thái thành công. Tự động đọc tham số URL `sp`, `dv`, `tinh` khi nạp trang. | `#quick-quote-form`, `#quote-name`, `#quote-phone`, `#quote-province`, `#quote-volume`, `#quote-notes`, `#quote-file` | Kiểm tra `if (!form) return;`. |
| **Global API: `window.prefillQuote`** | Hàm điền dữ liệu toàn cục thông minh: Nếu đang ở trang có form (`index.html`, `lien-he/`), hàm tự điền giá trị và cuộn mượt bù trừ header. Nếu đang ở các trang con khác, hàm tự tạo query params và chuyển hướng tới `lien-he/?sp=...#bao-gia`. | `#quick-quote-form`, `#bao-gia`, `#quote-volume`, `#quote-province` | Tự động phân nhánh redirect nếu form không có trên trang hiện tại. |
| **Module 12: `initFloatingUI`** | Thanh tiến độ đọc `#scroll-progress-bar`, nút cuộn lên đầu trang `#back-to-top-btn`, hệ thống thông báo toast `#global-toast`. | `#scroll-progress-bar`, `#back-to-top-btn`, `#global-toast` | Kiểm tra từng phần tử trước khi kích hoạt. |
| **Module 13: `initCatalogMockup`** | Mô phỏng lật xem tài liệu catalogue xưởng. | `#catalog-modal` | Bỏ qua nếu không tồn tại. |

#### Danh mục toàn bộ `id` và `name` trong biểu mẫu báo giá nhanh:
Biểu mẫu báo giá là thiết kế Single-Step Compact Quote Form (gọn nhẹ, tỷ lệ chuyển đổi cao, không phân bước rườm rà), sử dụng chung mã nguồn trên cả trang chủ và trang liên hệ:
1. `form id="quick-quote-form"`: Thẻ form chính (`novalidate onsubmit="return false;"`).
2. `input type="text" id="quote-name"`: Họ tên hoặc tên đơn vị nhà thầu MEP (`required`, `placeholder="Vd: Anh Nam - Nhà thầu MEP"`).
3. `input type="tel" id="quote-phone"`: Số điện thoại hoặc Zalo liên hệ (`required`, kiểm tra biểu thức chính quy 10 chữ số bắt đầu bằng 0).
4. `select id="quote-province"`: Dropdown lựa chọn tỉnh thành công trình (Options: `An Giang`, `Cần Thơ`, `Đồng Tháp`, `Vĩnh Long`, `Cà Mau`, `Kiên Giang` [hiển thị: Rạch Giá / Phú Quốc (An Giang)], `Khác`).
5. `input type="text" id="quote-volume"`: Chủng loại sản phẩm hoặc khối lượng ước tính (`placeholder="Vd: Ống gió vuông tôn 0.75mm, 300m²..."`).
6. `input type="text" id="quote-notes"`: Ghi chú kỹ thuật bổ sung (tùy chọn: yêu cầu bảo ôn, tiến độ giao hàng...).
7. `input type="file" id="quote-file"`: Đính kèm file bản vẽ kỹ thuật CAD/PDF/hình ảnh (`accept=".pdf,.dwg,.dxf,.zip,.rar,.png,.jpg,.jpeg"`).
8. `p id="quote-file-name"`: Thẻ hiển thị tên file đính kèm sau khi người dùng chọn.
9. `button type="button" id="btn-send-zalo"`: Nút CTA màu hổ phách gửi trực tiếp nội dung yêu cầu sang ứng dụng Zalo.
10. `button type="submit" id="btn-submit-quote"`: Nút gửi trực tiếp lên hệ thống.
11. `div id="quote-success-state"`: Khối giao diện thông báo gửi thành công (mặc định ẩn bằng class `hidden`).
12. `strong id="success-client-name"`: Hiển thị tên khách hàng được trích xuất trong thông báo thành công.
13. `strong id="success-client-phone"`: Hiển thị số điện thoại khách hàng trong thông báo thành công.
14. `button type="button" id="btn-reset-quote"`: Nút thiết lập lại biểu mẫu để gửi thêm yêu cầu khác.

---

### 2. Số đo Header thực tế ở 1280px và 1440px

Dữ liệu được đo đạc trực tiếp trên trình duyệt Headless Chrome thông qua công cụ Chrome DevTools Protocol (`tools/measure-header.py`):

| Thông số Header thực tế | Độ phân giải 1280px (Breakpoint bắt đầu hiển thị Desktop Nav) | Độ phân giải 1440px (Chuẩn màn hình máy tính để bàn) |
|---|---|---|
| **Độ rộng Container chính (`max-w-container`)** | 1265px | 1280px (đạt trần tối đa theo quy chuẩn CSS) |
| **Độ rộng Logo thương hiệu bên trái** | 47px | 47px |
| **Độ rộng Menu điều hướng chính (`nav`)** | 574px (bao gồm 8 menu items) | 574px |
| **Độ rộng khối tiện ích bên phải** | 270px (Nút tìm kiếm + Nút Hotline CTA) | 270px |
| **Khoảng trống còn dư (Remaining Space)** | **374px** | **389px** |
| **Nút "Nhận báo giá" riêng trên header** | **KHÔNG CÓ** (được tích hợp tinh tế qua Nav link 8 `"Liên hệ"`) | **KHÔNG CÓ** |
| **Trạng thái hiển thị nút Hotline CTA** | Hiển thị đầy đủ: **Icon điện thoại + Chữ số `"0903 995 595"`** (chiều rộng 181px) | Hiển thị đầy đủ: **Icon điện thoại + Chữ số `"0903 995 595"`** (chiều rộng 181px) |

> **Nhận xét chuyên môn:** Khoảng trống dư từ 374px đến 389px bảo đảm menu không bao giờ bị vỡ dòng hoặc chèn ép khi xem trên các màn hình từ 1280px trở lên. Nút Hotline CTA hiển thị rõ ràng số điện thoại màu tương phản cao, tạo sự tin cậy cao cho khách hàng ngành cơ điện.

---

### 3. Danh sách các quyết định kỹ thuật tự chọn khi gặp mâu thuẫn & Lý do

1. **Phương pháp đồng bộ Layout:**  
   *Quyết định:* Sử dụng Node.js script tĩnh (`tools/sync-layout.mjs`) thay thế các khối đánh dấu `<!-- PARTIAL:... START --> ... <!-- PARTIAL:... END -->` và biến `{{ROOT}}` trực tiếp trong file HTML khi build/scaffold, tuyệt đối không dùng `fetch()` hay `innerHTML` từ client.  
   *Lý do:* Giữ 100% bản chất website tĩnh (Jamstack), tối ưu điểm Core Web Vitals (FCP, LCP), thân thiện tuyệt đối với bot tìm kiếm của Google, Bing và tương thích hoàn hảo với giao thức `file:///` khi kiểm tra offline.

2. **Chuẩn hoá địa bàn Kiên Giang (Nhiệm vụ T9.5):**  
   *Quyết định:* Cập nhật chuỗi văn bản `"Kiên Giang"` thành `"Rạch Giá / Phú Quốc (An Giang)"` ở toàn bộ giao diện hiển thị, chân trang, form liên hệ và tài liệu SEO, nhưng vẫn giữ thuộc tính `value="Kiên Giang"` trong thẻ `<option>` của dropdown form.  
   *Lý do:* Bảo đảm đúng tinh thần chỉ đạo kinh doanh (xưởng tại An Giang phục vụ trọng tâm Rạch Giá và Phú Quốc) mà không làm gãy logic xử lý dữ liệu backend/Zalo đang liên kết với mã tỉnh thành cũ.

3. **Cấu trúc trang `lien-he/index.html`:**  
   *Quyết định:* Tái sử dụng nguyên vẹn khối giao diện `<section id="bao-gia">` hoàn chỉnh từ trang chủ (với đường dẫn asset được cập nhật cấp 1 `../assets/...`) thay vì chỉ để khung stub card tạm bợ.  
   *Lý do:* Mọi nút CTA "Nhận báo giá" từ 25 trang con đều trỏ về `lien-he/?sp=...#bao-gia`. Trang liên hệ bắt buộc phải có biểu mẫu hoạt động thật để khách hàng và nhà thầu có thể gửi yêu cầu và kiểm thử luồng chuyển đổi ngay lập tức.

4. **Cơ chế xác định `<base>` trên trang 404:**  
   *Quyết định:* Nâng cấp script nội dòng trong thẻ `<head>` của `404.html` để tự động nhận diện cả domain GitHub Pages (`github.io`) lẫn các đường dẫn subpath cục bộ (ví dụ: `localhost:PORT/phuc-thinh-kg/`).  
   *Lý do:* Khi người dùng gõ sai URL ở cấp 1 (`/khong-co/`) hoặc cấp 2 (`/san-pham/khong-co/`), trang 404 vẫn nạp đúng toàn bộ file CSS, logo và script từ thư mục gốc ảo mà không bị lỗi đứt gãy giao diện.

5. **Trợ năng bàn phím cho Dropdown Menu:**  
   *Quyết định:* Bổ sung lớp CSS tường minh `.is-open` và `.is-closed` trong `assets/css/style.css` kết hợp xử lý sự kiện phím trong `main.js`.  
   *Lý do:* Khắc phục hạn chế của class thuần Tailwind `group-focus-within` khi điều khiển con trỏ bàn phím qua JavaScript, bảo đảm trang đạt chuẩn tiếp cận WCAG 2.2 AA.

6. **Ánh xạ Slug linh hoạt trong `prefillQuote`:**  
   *Quyết định:* Xây dựng bảng từ điển ánh xạ `slugMap` và `provinceSlugMap` chuyển đổi linh hoạt giữa slug tiếng Anh không dấu (ví dụ: `van-gio`, `can-tho`) và tên hiển thị tiếng Việt đầy đủ (ví dụ: `Van gió cơ điện VCD, FD`, `Cần Thơ`).  
   *Lý do:* Cho phép liên kết URL ngắn gọn, đẹp mắt chuẩn SEO (`lien-he/?sp=van-gio#bao-gia`) nhưng khi người dùng mở trang thì biểu mẫu vẫn tự động chọn đúng sản phẩm có dấu một cách hoàn hảo.

---

### 4. Hướng dẫn xem thử tại máy và Triển khai (Deploy)

#### A. Xem thử tại máy cục bộ (Local Testing)
1. **Kiểm tra trực tiếp (Direct Mode):**
   ```powershell
   # Chạy HTTP Server tại thư mục gốc dự án
   python -m http.server 8080
   # Truy cập trình duyệt:
   http://localhost:8080/
   ```
2. **Kiểm tra mô phỏng đường dẫn phụ (Subpath Simulation - GitHub Pages):**
   ```powershell
   # Đứng từ thư mục cha của dự án (test01) và khởi chạy server
   cd ..
   python -m http.server 8090
   # Truy cập theo cấu trúc thư mục phụ:
   http://localhost:8090/phuc-thinh-kg/
   ```

#### B. Triển khai lên GitHub Pages (`user.github.io/ten-repo/`)
1. **Kiểm tra và commit mã nguồn:**
   ```powershell
   git status
   git add .
   git commit -m "buoc0: bo sung bao cao"
   ```
2. **Tạo và đẩy code lên GitHub Repository:**
   ```powershell
   git remote add origin https://github.com/<tai-khoan>/phuc-thinh-kg.git
   git branch -M master
   git push -u origin master
   ```
3. **Kích hoạt GitHub Pages:**
   - Truy cập **Settings** trên repo GitHub -> Chọn tab **Pages** (cột trái).
   - Tại mục **Build and deployment > Source**: Chọn `Deploy from a branch`.
   - Tại mục **Branch**: Chọn nhánh `master` (hoặc `main`) và thư mục `/(root)` -> Nhấn **Save**.
   - Website sẽ được xuất bản tại: `https://<tai-khoan>.github.io/phuc-thinh-kg/`.
   - *Lưu ý:* Tập tin `.nojekyll` đã được thiết lập sẵn ở thư mục gốc để ngăn GitHub Pages bỏ qua các asset và thư mục kiểm thử.

#### C. Triển khai lên Netlify
1. **Cách 1: Triển khai thông qua Git (Khuyến nghị):**
   - Đăng nhập Netlify -> Nhấn **Add new site > Import an existing project**.
   - Chọn GitHub và uỷ quyền repository `phuc-thinh-kg`.
   - Cấu hình Build Settings:
     - **Base directory:** để trống
     - **Build command:** để trống
     - **Publish directory:** `.` (thư mục gốc)
   - Nhấn **Deploy phuc-thinh-kg**.
2. **Cách 2: Triển khai trực tiếp bằng Netlify CLI:**
   ```powershell
   npm install -g netlify-cli
   netlify deploy --prod --dir=.
   ```
   Tập tin `netlify.toml` đã được tạo sẵn ở thư mục gốc với các cấu hình tối ưu bộ nhớ đệm `Cache-Control` cho assets và điều hướng trang lỗi 404.

---

## C. KẾT QUẢ KIỂM THỬ THỰC TẾ (SỐ LIỆU ĐO THẬT)

Bộ kiểm thử tự động toàn diện đã được thực thi bằng Python Selenium (`tools/run-supplementary-tests.py`), ghi nhận toàn bộ kết quả khách quan:

### 1. Mốc kiểm thử độ phân giải Tablet 768px (toàn bộ 27 trang)
- **Tổng số trang kiểm tra:** 27/27 trang (Trang chủ + 25 trang con + 404.html).
- **Lỗi JavaScript Console:** **0 lỗi** trên toàn bộ 27 trang.
- **Hiện tượng tràn ngang màn hình (Horizontal Overflow):** **0 trang bị tràn** (`document.documentElement.scrollWidth === window.innerWidth`).
- **Nút điều hướng Hamburger (`#mobile-menu-toggle`):** Hiển thị chuẩn xác 100% ở mốc 768px, sẵn sàng cho thao tác chạm tay.

### 2. Kịch bản giả lập GitHub Pages (Phục vụ thư mục cha `http://localhost:8101/phuc-thinh-kg/`)
- **Số trang HTML được thu thập:** 27 trang.
- **Số tài nguyên liên kết được kiểm tra (CSS, JS, WebP, PNG, SVG):** **296 tài nguyên**.
- **Số liên kết hoặc asset bị gãy (Broken Links/Assets):** **0 lỗi (100% tài nguyên trả về HTTP Status 200 OK)**.

### 3. Kiểm thử trang 404 trên đường dẫn phụ (Subpath)
- **Cấp 1 (`/phuc-thinh-kg/khong-co/`):**
  - Trả về mã lỗi HTTP 404 từ server.
  - Script tự động chèn thẻ `<base href="/phuc-thinh-kg/">` vào đầu trang.
  - Kiểm tra CSS: `true` (nạp thành công file style).
  - Kiểm tra Logo: `true` (hình ảnh hiển thị với kích thước tự nhiên > 0).
- **Cấp 2 (`/phuc-thinh-kg/san-pham/khong-co/`):**
  - Trả về mã lỗi HTTP 404 từ server.
  - Dynamic base href: `"/phuc-thinh-kg/"`.
  - CSS & Logo hiển thị hoàn hảo, không bị đứt gãy tài nguyên.
  - Ảnh chụp màn hình bằng chứng: `404-subpath-cap1.png` và `404-subpath-cap2.png`.

### 4. Kiểm thử trợ năng bàn phím cho Menu Dropdown
- **Menu Dropdown "Sản phẩm":**
  - Nhấn phím Enter trên nút toggle: Menu mở thành công (`aria-expanded="true"`, lớp hiển thị kích hoạt).
  - Nhấn phím Mũi tên xuống (ArrowDown): Focus di chuyển chính xác tới liên kết con đầu tiên (`san-pham/ong-gio-vuong/`).
  - Nhấn phím Esc: Menu đóng mượt mà (`aria-expanded="false"`) và trả lại focus ngay tại nút toggle cha.
- **Menu Dropdown "Thi công":**
  - Nhấn phím Enter: Mở thành công.
  - Nhấn phím Mũi tên xuống: Focus chuyển tới dịch vụ đầu tiên (`thi-cong/ong-gio-dieu-hoa/`).
  - Nhấn phím Esc: Đóng menu và trả focus về nút toggle cha.

### 5. Kiểm thử 2 luồng điền dữ liệu tự động vào biểu mẫu báo giá
- **Luồng A (Từ trang con sang trang liên hệ):**
  - *Thao tác:* Người dùng duyệt trang `san-pham/van-gio/index.html` và nhấn nút CTA "Nhận báo giá Van gió cơ điện VCD, FD".
  - *Kết quả chuyển hướng:* Trình duyệt chuyển tới `lien-he/?sp=Van+gi%C3%B3+c%C6%A1+%C4%91i%E1%BB%87n+VCD%2C+FD#bao-gia` (hoặc URL rút gọn `lien-he/?sp=van-gio#bao-gia`).
  - *Trường được điền tự động:* Input `#quote-volume` tự động mang giá trị `"Van gió cơ điện VCD, FD"`.
  - *Vị trí cuộn trang:* Trang tự động cuộn mượt tới vị trí `scrollY = 286px`, khoảng cách từ đỉnh form đến mép trên viewport đạt `sectionRectTop = 95px`, bảo đảm tiêu đề và nội dung biểu mẫu hoàn toàn nằm trong tầm nhìn, **không bị che khuất bởi thanh header cố định**.
- **Luồng B (Truy cập trực tiếp URL có tham số tại trang chủ):**
  - *Đường dẫn:* `index.html?sp=van-gio&tinh=can-tho#bao-gia`.
  - *Trường được điền tự động:*
    - Input `#quote-volume` = `"Van gió cơ điện VCD, FD"`.
    - Dropdown `#quote-province` tự động chọn `"Cần Thơ"`.
  - *Vị trí cuộn trang:* Cuộn mượt tới `scrollY = 4112px`, định vị chuẩn xác section báo giá.

### 6. Bộ ảnh chụp màn hình kiểm thử trong thư mục `_kiem-thu/`
Toàn bộ ảnh chụp màn hình toàn trang (Full-page capture) đã được lưu trữ an toàn trong thư mục `_kiem-thu/`:
1. `_kiem-thu/home-375px.png` (375 × 16484px - Trang chủ trên thiết bị di động)
2. `_kiem-thu/home-1440px.png` (1425 × 9027px - Trang chủ trên máy tính để bàn)
3. `_kiem-thu/gioi-thieu-375px.png` (375 × 2224px - Trang Giới thiệu di động)
4. `_kiem-thu/gioi-thieu-1440px.png` (1425 × 1361px - Trang Giới thiệu desktop)
5. `_kiem-thu/sp-ong-gio-vuong-375px.png` (375 × 2171px - Trang Sản phẩm ống vuông di động)
6. `_kiem-thu/sp-ong-gio-vuong-1440px.png` (1425 × 1361px - Trang Sản phẩm ống vuông desktop)
7. `_kiem-thu/lien-he-375px.png` (375 × 2906px - Trang Liên hệ di động)
8. `_kiem-thu/lien-he-1440px.png` (1425 × 1441px - Trang Liên hệ desktop)
9. `_kiem-thu/404-375px.png` (375 × 879px - Trang 404 di động)
10. `_kiem-thu/404-1440px.png` (1440 × 900px - Trang 404 desktop)
11. `_kiem-thu/404-subpath-cap1.png` (1440 × 900px - Trang 404 khi truy cập đường dẫn hỏng cấp 1 trên subpath)
12. `_kiem-thu/404-subpath-cap2.png` (1440 × 900px - Trang 404 khi truy cập đường dẫn hỏng cấp 2 trên subpath)

---

## D. LÀM RÕ HIỆN TRẠNG TẬP TIN `lien-he/index.html`

- **Số lượng khối trong trang liên hệ:** Gồm đúng **2 khối chức năng chính** bên trong thẻ `<main id="main-content">`:
  1. *Khối 1 - Page Hero Banner:* Thanh điều hướng Breadcrumb, nhãn Eyebrow "TIẾP NHẬN 24/7", tiêu đề H1 "Liên hệ & Nhận báo giá trực tiếp từ xưởng" và đoạn dẫn nhập (nguồn trích xuất: chuẩn hoá theo khung `tools/templates/page-shell.html`).
  2. *Khối 2 - Section Báo Giá & Thông Tin Trực Tiếp (`#bao-gia`):* Phân chia bố cục 2 cột (Cột trái 5 cột chứa các thẻ liên hệ Hotline, Zalo, Email xưởng; Cột phải 7 cột chứa form báo giá nhanh).
- **Nguồn gốc khối Section Báo giá:** Được sao chép nguyên vẹn cấu trúc từ section `<section id="bao-gia">` của `index.html` sang, đồng thời quy chuẩn hoá toàn bộ các đường dẫn tài nguyên hình ảnh sang cấp tương đối 1 (`../assets/images/background-xuong.webp`).
- **Sử dụng chung JavaScript với trang chủ:** **DÙNG CHUNG 100%**. Tập tin `lien-he/index.html` nạp duy nhất tập tin `../assets/js/main.js`. Module `initQuoteForm()` tự động nhận diện `#quick-quote-form`, thực hiện validate số điện thoại, xử lý gửi Zalo, gửi trực tiếp và đọc tham số URL `?sp=...&tinh=...` hoàn toàn đồng bộ với trang chủ.
- **Rà soát thông tin liên hệ tĩnh:**
  - *Thông tin đã xác nhận:* Hotline chính thức: `0903 995 595`; Đường dẫn Zalo: `https://zalo.me/0903995595`; Địa bàn phục vụ cốt lõi: An Giang, Cần Thơ, Đồng Tháp, Vĩnh Long, Cà Mau, Rạch Giá / Phú Quốc (An Giang); Thời gian tiếp nhận: 24/7.
  - *Thông tin chờ khách xác nhận:* Email chính thức của doanh nghiệp (hiện hiển thị `[Đang cập nhật]`); Địa chỉ chi tiết số nhà/tổ/ấp của xưởng gia công tại An Giang (hiện hiển thị `[Đang cập nhật - An Giang]`).
- **Gắn cờ kiểm soát:** Đã kiểm tra và gắn đầy đủ comment `<!-- TODO: CHỜ KHÁCH XÁC NHẬN - Email chính thức của doanh nghiệp -->` tại dòng 588 của tập tin `lien-he/index.html`.

---

## E. RÀ SOÁT TẬP TIN `CHO-XAC-NHAN.md`, NHIỆM VỤ T9.5 VÀ SVG AIRFLOW LINE

### 1. Đối chiếu và mở rộng bảng theo dõi `CHO-XAC-NHAN.md`
Tập tin [CHO-XAC-NHAN.md](file:///d:/Documents/Website/deadline/test01/phuc-thinh-kg/CHO-XAC-NHAN.md) đã được rà soát và kiện toàn thành **20 mục độc lập**, phân loại thành 5 nhóm công tác chuyên biệt:
- **Nhóm 1: Thông tin pháp lý & Liên hệ (Mục 1 - 5):** Tên đăng ký kinh doanh chính xác, Mã số thuế, Địa chỉ xưởng thực tế, Email doanh nghiệp, Người đại diện pháp luật.
- **Nhóm 2: Năng lực máy móc & Thông số kỹ thuật (Mục 6 - 11):** Dây chuyền sản xuất AutoLine 6, Máy lốc ống tròn xoắn, Máy cắt Plasma CNC, Máy ép góc bích TDC, Máy hàn bấm điểm cơ điện, Công suất sản lượng m²/tháng.
- **Nhóm 3: Dự án tiêu biểu & Đối tác (Mục 12 - 15):** Nhà máy Chế biến Thủy hải sản An Giang, Trung tâm Thương mại Cần Thơ, Bệnh viện Đa khoa Đồng Tháp, Khu Nghỉ dưỡng Khách sạn Phú Quốc.
- **Nhóm 4: Tuyên bố cam kết chi phí (Mục 16):** Khẳng định "Tiết kiệm 15 - 20% chi phí trung gian" (đã gắn cờ TODO tại `index.html` dòng 1679).
- **Nhóm 5: Chứng nhận & Tiêu chuẩn kỹ thuật (Mục 17 - 20):** Chứng chỉ Quản lý chất lượng ISO 9001:2015, Tiêu chuẩn sản xuất chế tạo TCVN, Giấy chứng nhận thử nghiệm đốt PCCC EI (EI30, EI45, EI60, EI120), Danh sách nhà thầu MEP đối tác.

### 2. Xác nhận nhiệm vụ T9.5 (Chuẩn hoá địa bàn Kiên Giang)
- Đã kiểm tra đối soát 100% mã nguồn dự án: Toàn bộ các vị trí văn bản đề cập đến địa bàn đều được cập nhật thống nhất thành:  
  **`Rạch Giá / Phú Quốc (An Giang)`**
- Đã xác nhận đồng bộ tại:
  - `index.html`: Dòng mô tả địa bàn giao hàng và nhãn option form báo giá.
  - `lien-he/index.html`: Nhãn option form báo giá.
  - `tools/partials/footer.html`: Dải thông tin Local SEO chân trang.
  - `assets/js/main.js`: Danh sách tỉnh thành `SITE.provinces` và bản đồ slug mapping `prefillQuote`.
  - `CHO-XAC-NHAN.md`: Hạng mục dự án số 15.

### 3. Kiểm tra đường cong luồng khí động học SVG Airflow Line trên trang chủ
- **Hiện trạng:** Tuyến đường dẫn SVG khí động học đang hoạt động hoàn hảo và mượt mà trên `index.html`.
- **Định danh kỹ thuật:**
  - Khung bao SVG: `<svg id="airflow-svg" ...>`
  - Đường dẫn vector: `<path id="airflow-path" ...>`
  - Điểm sáng dẫn đầu (head dot): `<circle id="airflow-head-dot" ...>`
- **Cơ chế vận hành:** Module `initAirflowLine()` trong `assets/js/main.js` lắng nghe sự kiện cuộn trang thông qua `requestAnimationFrame`, tính toán tỷ lệ cuộn tổng thể để co giãn `strokeDashoffset` của path và cập nhật tọa độ `transform: translate(x, y)` cho điểm sáng dot bằng phương thức chuẩn `path.getPointAtLength()`. Khi màn hình ở chế độ `prefers-reduced-motion: reduce`, hiệu ứng tự động chuyển sang hiển thị tĩnh tinh tế.

---

HOÀN TẤT BỔ SUNG BƯỚC 0
