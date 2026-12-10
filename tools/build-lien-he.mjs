import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const lienHeFile = path.join(rootDir, 'lien-he', 'index.html');

let content = fs.readFileSync(lienHeFile, 'utf8');

// 1. Clean JSON-LD scripts in <head>
// Remove old JSON-LD scripts outside META markers
content = content.replace(/<!-- Schema\.org ContactPage -->[\s\S]*?<\/script>\s*/g, '');
content = content.replace(/<!-- Schema\.org LocalBusiness -->[\s\S]*?<\/script>\s*/g, '');
content = content.replace(/<!-- Schema\.org FAQPage -->[\s\S]*?<\/script>\s*/g, '');

const jsonLdBlock = `
  <!-- Schema.org ContactPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Liên hệ Phúc Thịnh KG",
    "url": "https://phucthinhkg.com/lien-he/",
    "description": "Liên hệ xưởng sản xuất ống gió An Giang – CTY TNHH Phúc Thịnh KG. Hotline 0903 995 595, tư vấn kỹ thuật bóc tách bản vẽ và gửi báo giá chi tiết sớm nhất.",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "CÔNG TY TNHH PHÚC THỊNH KG",
      "telephone": "+84903995595",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "An Giang",
        "addressCountry": "VN"
      }
    }
  }
  </script>

  <!-- Schema.org LocalBusiness -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "CÔNG TY TNHH PHÚC THỊNH KG",
    "alternateName": "Xưởng sản xuất ống gió An Giang",
    "telephone": "+84903995595",
    "url": "https://phucthinhkg.com/",
    "logo": "https://phucthinhkg.com/assets/images/logo.png",
    "image": "https://phucthinhkg.com/assets/images/logo.png",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "An Giang",
      "addressCountry": "VN"
    },
    "areaServed": [
      "An Giang",
      "Long Xuyên",
      "Châu Đốc",
      "Rạch Giá",
      "Phú Quốc",
      "Cần Thơ",
      "Đồng Tháp",
      "Vĩnh Long",
      "Cà Mau"
    ]
  }
  </script>
`;

content = content.replace('</head>', `${jsonLdBlock}\n</head>`);

// 2. Full <main id="main-content">...</main> replacement
const mainContent = `  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- ========================================================================
         KHỐI 1: PAGE HERO
         ======================================================================== -->
    <section class="bg-gradient-to-b from-slate-950 via-navy to-slate-900 text-white py-10 md:py-14 relative overflow-hidden border-b border-ocean/20">
      <!-- Background Ambient Glow -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <!-- Breadcrumb Navigation -->
        <nav class="flex items-center gap-2 text-xs text-ice/70 mb-4 flex-wrap" aria-label="Breadcrumb">
          <a href="../" class="hover:text-aqua transition-colors flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
            <span>Trang chủ</span>
          </a>
          <span class="text-white/30" aria-hidden="true">/</span>
          <span class="text-aqua font-medium" aria-current="page">Liên hệ</span>
        </nav>

        <!-- Eyebrow Badge -->
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean/20 border border-aqua/30 text-aqua text-xs font-bold uppercase tracking-wider mb-3">
          <span class="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse" aria-hidden="true"></span>
          <span>LIÊN HỆ &amp; BÁO GIÁ</span>
        </div>

        <!-- H1 Heading -->
        <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          Liên hệ &amp; nhận báo giá trực tiếp từ xưởng
        </h1>

        <!-- Lead Paragraph -->
        <p class="text-sm sm:text-base text-ice/85 max-w-3xl leading-relaxed mb-6">
          Gửi nhu cầu hoặc bản vẽ CAD/PDF – kỹ thuật xưởng Phúc Thịnh KG bóc tách khối lượng và phản hồi báo giá sớm nhất.
        </p>

        <!-- 2 CTA Buttons Row -->
        <div class="flex flex-wrap items-center gap-3 sm:gap-4">
          <a href="tel:0903995595" class="btn-aqua inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm shadow-lg shadow-aqua/20">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            <span>Gọi 0903 995 595</span>
          </a>

          <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-xl px-5 py-3 font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-colors">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
            </svg>
            <span>Nhắn Zalo gửi bản vẽ</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         KHỐI 2: THÔNG TIN LIÊN HỆ | FORM BÁO GIÁ
         ======================================================================== -->
    <section id="bao-gia" class="bg-mist py-14 md:py-20 border-b border-slate-200/70" aria-labelledby="lien-he-info-title">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          <!-- 3.1 Cột trái – Thông tin (lg:col-span-5, mobile: order-2 lg:order-1) - Trực tiếp trên nền section, không bọc card -->
          <div class="lg:col-span-5 order-2 lg:order-1">
            <span class="eyebrow">THÔNG TIN LIÊN HỆ</span>
            <h2 id="lien-he-info-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mt-2 mb-1">
              Công ty TNHH Phúc Thịnh KG
            </h2>
            <p class="text-ocean font-semibold text-sm sm:text-base leading-relaxed">
              Xưởng sản xuất ống gió An Giang – cung cấp &amp; thi công khắp miền Tây
            </p>

            <ul class="mt-8 divide-y divide-slate-200/80">
              <!-- 1. Hotline -->
              <li class="flex items-start gap-4 py-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-ocean/15 text-ocean flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ink/55 block mb-0.5">Hotline</span>
                  <a href="tel:0903995595" class="text-sm md:text-base font-semibold text-navy hover:text-ocean transition-colors">0903 995 595</a>
                </div>
              </li>

              <!-- 2. Zalo -->
              <li class="flex items-start gap-4 py-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-ocean/15 text-ocean flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                  </svg>
                </div>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ink/55 block mb-0.5">Zalo</span>
                  <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="text-sm md:text-base font-semibold text-navy hover:text-ocean transition-colors">0903 995 595</a>
                  <span class="text-xs text-ink/55 block font-normal mt-0.5">Gửi ảnh, bản vẽ, file dự toán</span>
                </div>
              </li>

              <!-- 3. Email -->
              <li class="flex items-start gap-4 py-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-ocean/15 text-ocean flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ink/55 block mb-0.5">Email</span>
                  <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Email -->
                  <span class="text-sm md:text-base text-ink/50 font-medium">[Đang cập nhật]</span>
                </div>
              </li>

              <!-- 4. Địa chỉ xưởng -->
              <li class="flex items-start gap-4 py-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-ocean/15 text-ocean flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ink/55 block mb-0.5">Địa chỉ xưởng</span>
                  <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Địa chỉ xưởng sản xuất tại An Giang -->
                  <span class="text-sm md:text-base text-ink/50 font-medium">[Đang cập nhật – An Giang]</span>
                </div>
              </li>

              <!-- 5. Giờ làm việc -->
              <li class="flex items-start gap-4 py-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-ocean/15 text-ocean flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ink/55 block mb-0.5">Giờ làm việc</span>
                  <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Khung giờ làm việc thực tế xưởng -->
                  <span class="text-sm md:text-base text-ink/50 font-medium">[Đang cập nhật]</span>
                </div>
              </li>

              <!-- 6. Mã số thuế -->
              <li class="flex items-start gap-4 py-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-ocean/15 text-ocean flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                </div>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ink/55 block mb-0.5">Mã số thuế</span>
                  <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Mã số thuế công ty -->
                  <span class="text-sm md:text-base text-ink/50 font-medium">[Đang cập nhật]</span>
                </div>
              </li>
            </ul>

            <p class="text-sm text-ink/70 mt-6 pt-4 border-t border-slate-200/80 leading-relaxed">
              Khu vực phục vụ: An Giang (Long Xuyên, Châu Đốc, Rạch Giá, Phú Quốc) · Cần Thơ · Đồng Tháp · Vĩnh Long · Cà Mau.
            </p>
          </div>

          <!-- 3.2 Cột phải – Form (lg:col-span-7, mobile: order-1 lg:order-2) -->
          <div class="lg:col-span-7 order-1 lg:order-2 bg-white rounded-2xl border border-slate-200/80 shadow-[0_20px_50px_-30px_rgba(3,4,94,0.35)] p-6 sm:p-8">

            <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100 flex-wrap gap-2">
              <div>
                <h3 class="text-lg sm:text-xl font-extrabold text-navy">Gửi yêu cầu báo giá</h3>
                <p class="text-xs text-ink/70 mt-0.5">Điền thông tin – kỹ thuật xưởng liên hệ lại sớm nhất.</p>
              </div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ice text-ocean border border-ocean/20 text-xs font-bold shrink-0">
                Tư vấn theo bản vẽ
              </span>
            </div>

            <form id="quick-quote-form" novalidate onsubmit="return false;">

              <!-- 1. Thông tin liên hệ (2 cột) -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3.5">
                <div>
                  <label for="quote-name" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Họ tên / Đơn vị thầu <span class="text-red-500">*</span></label>
                  <input type="text" id="quote-name" required class="form-input-control text-sm" placeholder="Vd: Anh Nam - Nhà thầu MEP" aria-required="true">
                  <div class="form-error-msg">Vui lòng nhập họ và tên của bạn</div>
                </div>

                <div>
                  <label for="quote-phone" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Số điện thoại / Zalo <span class="text-red-500">*</span></label>
                  <input type="tel" id="quote-phone" required class="form-input-control text-sm" placeholder="Vd: 0903995595 (Để xưởng gửi file dự toán)" aria-required="true">
                  <div class="form-error-msg">Vui lòng nhập số điện thoại hợp lệ (10 chữ số)</div>
                </div>
              </div>

              <!-- 2. Địa bàn & Quy cách (2 cột) -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3.5">
                <div>
                  <label for="quote-province" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Tỉnh / Thành công trình</label>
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
                  <label for="quote-volume" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Chủng loại / Khối lượng ước tính</label>
                  <input type="text" id="quote-volume" class="form-input-control text-sm" placeholder="Vd: Ống gió vuông tôn 0.75mm, 300m²...">
                </div>
              </div>

              <!-- 3. Ghi chú & Đính kèm bản vẽ -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div>
                  <label for="quote-notes" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Ghi chú thêm (tùy chọn)</label>
                  <input type="text" id="quote-notes" class="form-input-control text-sm" placeholder="Yêu cầu cách nhiệt, tiến độ cấp hàng...">
                </div>

                <div>
                  <label for="quote-file" class="block text-xs font-bold text-navy uppercase tracking-wider mb-1">Đính kèm bản vẽ CAD/PDF (nếu có)</label>
                  <input type="file" id="quote-file" class="form-input-control text-xs" accept=".pdf,.dwg,.dxf,.zip,.rar,.png,.jpg,.jpeg">
                  <p id="quote-file-name" class="text-xs text-ocean font-semibold mt-1 hidden"></p>
                </div>
              </div>

              <!-- 4. Nút gửi CTA -->
              <div class="pt-2 border-t border-slate-100">
                <div class="flex flex-col sm:flex-row items-center gap-3">
                  <button type="button" id="btn-send-zalo" class="btn-amber w-full sm:flex-1 flex items-center justify-center gap-2 shadow-lg">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                    </svg>
                    <span>GỬI YÊU CẦU QUA ZALO NGAY</span>
                  </button>

                  <button type="submit" id="btn-submit-quote" class="btn-secondary-light w-full sm:w-auto text-center font-bold">
                    <span>Sao chép nội dung</span>
                  </button>
                </div>
              </div>

              <!-- SUCCESS STATE -->
              <div id="quote-success-state" class="hidden text-center py-8">
                <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 animate-bounce">
                  <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-navy mb-1.5">Đã chuẩn bị yêu cầu – chưa gửi đến xưởng</h3>
                <p class="text-ink/80 text-xs sm:text-sm max-w-md mx-auto mb-5 leading-relaxed">
                  Cảm ơn <strong id="success-client-name" class="text-navy">Quý khách</strong>! Website chưa gửi yêu cầu này tự động. Nội dung đã được sao chép (nếu trình duyệt cho phép) – vui lòng dán vào <a href="https://zalo.me/0903995595" target="_blank" rel="noopener" class="font-bold text-ocean underline">Zalo 0903 995 595</a> hoặc gọi <a href="tel:0903995595" class="font-bold text-ocean underline">0903 995 595</a> để xưởng báo giá cho số <strong id="success-client-phone" class="text-navy"></strong>.</p>
                <button type="button" id="btn-reset-quote" class="btn-secondary-light text-xs py-2 px-4">
                  Gửi thêm yêu cầu khác
                </button>
              </div>

            </form>

          </div>

        </div>
      </div>
    </section>

    <!-- ========================================================================
         KHỐI 3: BẢN ĐỒ FULL-BLEED
         ======================================================================== -->
    <section id="ban-do" class="w-full bg-mist" aria-label="Bản đồ khu vực xưởng Phúc Thịnh KG">
      <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Thay src bằng mã nhúng Google Maps đúng địa chỉ xưởng (Google Maps → Chia sẻ → Nhúng bản đồ → chỉ lấy giá trị src) -->
      <iframe
        src="https://www.google.com/maps?q=An%20Giang%2C%20Vi%E1%BB%87t%20Nam&z=10&hl=vi&output=embed"
        title="Bản đồ khu vực An Giang – Xưởng sản xuất ống gió Phúc Thịnh KG"
        class="block w-full h-[420px] md:h-[520px] lg:h-[620px] border-0"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen></iframe>
    </section>

  </main>`;

// Replace <main ...>...</main>
const mainStart = '<main id="main-content"';
const mainEnd = '</main>';
const startIndex = content.indexOf(mainStart);
const endIndex = content.indexOf(mainEnd, startIndex) + mainEnd.length;

if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + mainContent + content.substring(endIndex);
  fs.writeFileSync(lienHeFile, content, 'utf8');
  console.log('Successfully updated lien-he/index.html with Step 1B structure');
} else {
  console.error('Could not find main element in lien-he/index.html');
  process.exit(1);
}
