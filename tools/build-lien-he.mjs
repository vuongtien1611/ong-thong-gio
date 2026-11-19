import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const lienHeFile = path.join(rootDir, 'lien-he', 'index.html');

let content = fs.readFileSync(lienHeFile, 'utf8');

// 1. JSON-LD scripts to add before </head>
const jsonLdBlock = `
  <!-- Schema.org ContactPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Liên hệ Phúc Thịnh KG",
    "url": "https://phucthinhkg.com/lien-he/",
    "description": "Liên hệ xưởng sản xuất ống gió An Giang – CTY TNHH Phúc Thịnh KG. Hotline 0903 995 595, tư vấn kỹ thuật bóc tách bản vẽ và gửi báo giá cạnh tranh sớm nhất.",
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
    "image": "https://phucthinhkg.com/assets/images/background-xuong.webp",
    "priceRange": "$$",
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

  <!-- Schema.org FAQPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Xưởng có nhận bóc tách khối lượng từ bản vẽ không?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Có. Kỹ thuật viên của xưởng Phúc Thịnh KG sẵn sàng hỗ trợ đọc bản vẽ thiết kế CAD/PDF, bóc tách khối lượng ống thẳng, phụ kiện (co, lưa, tê, chân rẽ...) và lập bảng dự toán chi tiết cho quý khách."
        }
      },
      {
        "@type": "Question",
        "name": "Thời gian báo giá thường mất bao lâu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Với bảng kê khối lượng sẵn có, xưởng phản hồi báo giá trong thời gian sớm nhất. Với các dự án cần bóc tách bản vẽ phức tạp, thời gian phản hồi phụ thuộc vào quy mô công trình và xưởng sẽ hẹn tiến độ cụ thể ngay khi nhận file."
        }
      },
      {
        "@type": "Question",
        "name": "Phúc Thịnh KG có giao hàng tận công trình không?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Có. Xưởng hỗ trợ vận chuyển tận chân công trình tại An Giang, Cần Thơ, Kiên Giang, Đồng Tháp, Vĩnh Long, Cà Mau và toàn vùng ĐBSCL bằng xe tải chuyên dụng, đảm bảo ống gió không bị móp méo hay trầy xước."
        }
      },
      {
        "@type": "Question",
        "name": "Có nhận gia công theo quy cách phi tiêu chuẩn không?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Có. Dây chuyền máy lốc, chấn CNC và máy cắt plasma tự động tại xưởng cho phép gia công chính xác mọi kích thước phi tiêu chuẩn, phụ kiện chuyển đổi phức tạp theo đúng thiết kế của từng công trình."
        }
      },
      {
        "@type": "Question",
        "name": "Đơn hàng nhỏ hoặc bổ sung công trình có nhận không?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Có. Phúc Thịnh KG luôn hỗ trợ các đơn hàng phát sinh, đơn hàng sửa chữa hoặc bổ sung gấp cho công trình đang thi công để đảm bảo tiến độ chung cho khách hàng."
        }
      },
      {
        "@type": "Question",
        "name": "Hình thức thanh toán và đặt cọc như thế nào?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Thông thường khách hàng đặt cọc trước một phần giá trị đơn hàng sau khi chốt báo giá, phần còn lại thanh toán khi nhận hàng và kiểm tra nghiệm thu tại chân công trình theo thỏa thuận hợp đồng."
        }
      }
    ]
  }
  </script>
`;

// Insert JSON-LD before </head> if not already present
if (!content.includes('Schema.org ContactPage')) {
  content = content.replace('</head>', `${jsonLdBlock}\n</head>`);
}

// 2. Full <main id="main-content">...</main> replacement
const mainContent = `  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- ========================================================================
         3.1 PAGE HERO BANNER
         ======================================================================== -->
    <section class="bg-gradient-to-b from-slate-950 via-navy to-slate-900 text-white py-12 md:py-16 relative overflow-hidden border-b border-ocean/20">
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
        <p class="text-sm sm:text-base text-ice/85 max-w-3xl leading-relaxed mb-8">
          Gửi thông tin nhu cầu hoặc đính kèm bản vẽ CAD/PDF. Kỹ sư xưởng Phúc Thịnh KG sẽ phản hồi bảng dự toán bóc tách chi tiết trong thời gian sớm nhất.
        </p>

        <!-- 3 CTA Buttons Row -->
        <div class="flex flex-wrap items-center gap-3 sm:gap-4">
          <a href="tel:0903995595" class="btn-aqua inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm shadow-lg shadow-aqua/20">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            <span>Gọi 0903 995 595</span>
          </a>

          <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="btn-amber inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm shadow-lg">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
            </svg>
            <span>Nhắn Zalo gửi bản vẽ</span>
          </a>

          <a href="#bao-gia" class="btn-secondary-dark inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
            <span>Điền form báo giá ↓</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         3.2 KÊNH LIÊN HỆ NHANH
         ======================================================================== -->
    <section id="kenh-lien-he" class="py-16 md:py-20 bg-white" aria-labelledby="kenh-lien-he-title">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12" data-reveal>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice border border-ocean/20 text-ocean text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>KÊNH LIÊN HỆ</span>
          </div>
          <h2 id="kenh-lien-he-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mb-3">
            Chọn cách liên hệ thuận tiện nhất
          </h2>
          <p class="text-ink/80 text-sm sm:text-base leading-relaxed">
            Đội ngũ kỹ thuật xưởng Phúc Thịnh KG luôn sẵn sàng hỗ trợ khảo sát, tư vấn vật tư và bóc tách khối lượng cho mọi công trình.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-reveal>
          <!-- Card 1: Hotline -->
          <div class="group bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-ocean/40 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-xl bg-ocean/10 text-ocean flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <h3 class="text-base font-bold text-navy mb-1.5">Hotline kỹ thuật</h3>
              <p class="text-xs text-ink/75 leading-relaxed mb-4">
                Trao đổi trực tiếp nhu cầu quy cách, số lượng và tiến độ giao hàng cho công trình.
              </p>
            </div>
            <a href="tel:0903995595" class="inline-flex items-center gap-1.5 text-sm font-bold text-ocean hover:text-navy transition-colors">
              <span>0903 995 595</span>
              <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>

          <!-- Card 2: Zalo -->
          <div class="group bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-ocean/40 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
              </div>
              <h3 class="text-base font-bold text-navy mb-1.5">Zalo gửi bản vẽ</h3>
              <p class="text-xs text-ink/75 leading-relaxed mb-4">
                Gửi file CAD .dwg, bản vẽ PDF hoặc hình ảnh hiện trạng qua số Zalo xưởng.
              </p>
            </div>
            <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
              <span>Nhắn Zalo xưởng</span>
              <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
            </a>
          </div>

          <!-- Card 3: Email -->
          <div class="group bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-ocean/40 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 class="text-base font-bold text-navy mb-1.5">Hòm thư báo giá</h3>
              <p class="text-xs text-ink/75 leading-relaxed mb-4">
                Gửi hồ sơ dự thầu, bảng tiên lượng dự toán hoặc bản vẽ dung lượng lớn.
              </p>
            </div>
            <div>
              <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Email tiếp nhận hồ sơ thầu & báo giá -->
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                [Đang cập nhật]
              </span>
            </div>
          </div>

          <!-- Card 4: Xưởng sản xuất -->
          <div class="group bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-ocean/40 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-xl bg-ocean/10 text-ocean flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <h3 class="text-base font-bold text-navy mb-1.5">Xưởng sản xuất</h3>
              <p class="text-xs text-ink/75 leading-relaxed mb-4">
                Khu vực An Giang – Sẵn sàng phục vụ và cung ứng nhanh toàn vùng Tây Nam Bộ.
              </p>
            </div>
            <a href="#ban-do" class="inline-flex items-center gap-1.5 text-sm font-bold text-ocean hover:text-navy transition-colors">
              <span>Xem vị trí xưởng ↓</span>
              <svg class="w-4 h-4 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         3.3 BIỂU MẪU BÁO GIÁ TRỰC TIẾP
         ======================================================================== -->
    <section id="bao-gia"
      class="py-16 md:py-24 bg-slate-950 text-white relative z-10 border-t border-white/10 overflow-hidden"
      aria-labelledby="quote-title">
      <!-- Background Real Image with Overlay -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <img src="../assets/images/background-xuong.webp" alt="Xưởng sản xuất gia công ống gió Phúc Thịnh KG"
          class="w-full h-full object-cover opacity-80 object-center transform scale-100" loading="lazy" width="1672"
          height="941">
      </div>
      <!-- Subtle Neutral Slate Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/65 pointer-events-none"></div>
      <div class="absolute -top-32 -left-32 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-5 md:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          <!-- Left Column (5 cols) -->
          <div class="lg:col-span-5" data-reveal>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean/20 border border-aqua/30 text-aqua text-xs font-bold uppercase tracking-wider mb-3">
              <span>TIẾP NHẬN BÁO GIÁ</span>
            </div>
            <h2 id="quote-title" class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
              Để báo giá nhanh &amp; chính xác, anh/chị gửi kèm:
            </h2>
            <p class="text-slate-200/90 text-sm md:text-base leading-relaxed mb-6">
              Kỹ sư xưởng Phúc Thịnh KG sẽ dựa trên thông số kỹ thuật thực tế để bóc tách khối lượng và lập bảng dự toán chi tiết sớm nhất.
            </p>

            <ul class="space-y-3 mb-6">
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span class="text-xs sm:text-sm text-ice/90">Quy cách ống gió (vuông TDC, tròn xoắn, tôn tráng kẽm hoặc inox)</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span class="text-xs sm:text-sm text-ice/90">Độ dày tôn (0.48mm – 1.15mm theo tiêu chuẩn thiết kế)</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span class="text-xs sm:text-sm text-ice/90">Bóc tách khối lượng (m² hoặc mét dài ống, số lượng phụ kiện)</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span class="text-xs sm:text-sm text-ice/90">Yêu cầu cách nhiệt (bông thủy tinh, cao su lưu hóa, tôn bảo ôn)</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span class="text-xs sm:text-sm text-ice/90">Bản vẽ thiết kế mặt bằng HVAC (AutoCAD .dwg, PDF hoặc phác thảo)</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span class="text-xs sm:text-sm text-ice/90">Địa điểm giao hàng &amp; tiến độ cấp hàng mong muốn</span>
              </li>
            </ul>

            <div class="glass-dark rounded-xl p-4 border border-white/10 text-xs sm:text-sm text-ice/85">
              <strong class="text-aqua block mb-1">Chưa có bản vẽ?</strong>
              Cứ gửi mô tả nhu cầu, kỹ thuật xưởng sẽ liên hệ tư vấn và khảo sát trực tiếp.
            </div>
          </div>

          <!-- Right Column (7 cols): Single-Step Quote Form -->
          <div class="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 text-ink shadow-2xl relative border border-slate-100" data-reveal data-reveal-delay="100">

            <div class="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100 flex-wrap gap-2">
              <div>
                <h3 class="text-base sm:text-lg font-bold text-navy">Nhận bảng báo giá nhanh trực tiếp từ xưởng</h3>
                <p class="text-xs text-ink/70">Điền thông tin – kỹ thuật xưởng liên hệ lại sớm nhất</p>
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
                    <span>Gửi trực tiếp</span>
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
                <h3 class="text-xl font-bold text-navy mb-1.5">Tiếp nhận yêu cầu thành công!</h3>
                <p class="text-ink/80 text-xs sm:text-sm max-w-md mx-auto mb-5 leading-relaxed">
                  Cảm ơn <strong id="success-client-name" class="text-navy">Quý khách</strong>! Kỹ thuật viên CTY TNHH PHÚC THỊNH KG sẽ liên hệ tư vấn và gửi bảng dự toán chi tiết qua số <strong id="success-client-phone" class="text-navy"></strong> trong thời gian sớm nhất.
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

    <!-- ========================================================================
         3.4 QUY TRÌNH TIẾP NHẬN & BÁO GIÁ
         ======================================================================== -->
    <section id="quy-trinh-bao-gia" class="py-16 md:py-20 bg-mist border-t border-slate-200/60" aria-labelledby="quy-trinh-title">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14" data-reveal>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice border border-ocean/20 text-ocean text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>QUY TRÌNH</span>
          </div>
          <h2 id="quy-trinh-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mb-3">
            Từ yêu cầu đến báo giá – rõ ràng từng bước
          </h2>
          <p class="text-ink/80 text-sm sm:text-base leading-relaxed">
            Quy trình làm việc chuẩn hóa giúp quý khách nhận dự toán nhanh, chính xác quy cách và tối ưu chi phí vật tư cho công trình.
          </p>
        </div>

        <!-- 4 Steps Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative" data-reveal>
          <!-- Step 1 -->
          <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-5">
                <span class="w-12 h-12 rounded-xl bg-ocean text-white font-mono font-bold text-lg flex items-center justify-center process-step-badge">01</span>
                <span class="text-[11px] font-bold uppercase tracking-wider text-ocean bg-ice px-2.5 py-1 rounded-full">Bước 1</span>
              </div>
              <h3 class="text-base font-bold text-navy mb-2">Tiếp nhận yêu cầu</h3>
              <p class="text-xs sm:text-sm text-ink/75 leading-relaxed">
                Khách hàng gửi nhu cầu qua form, Hotline hoặc Zalo kèm quy cách, khối lượng dự kiến hoặc file bản vẽ kỹ thuật.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-ocean">
              Hotline / Zalo / Form báo giá
            </div>
          </div>

          <!-- Step 2 -->
          <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-5">
                <span class="w-12 h-12 rounded-xl bg-ocean text-white font-mono font-bold text-lg flex items-center justify-center process-step-badge">02</span>
                <span class="text-[11px] font-bold uppercase tracking-wider text-ocean bg-ice px-2.5 py-1 rounded-full">Bước 2</span>
              </div>
              <h3 class="text-base font-bold text-navy mb-2">Bóc tách kỹ thuật</h3>
              <p class="text-xs sm:text-sm text-ink/75 leading-relaxed">
                Kỹ thuật viên xưởng kiểm tra quy cách, diện tích tôn, phụ kiện kết nối và tư vấn giải pháp tối ưu vật tư.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-ocean">
              Kiểm tra bản vẽ &amp; giải pháp
            </div>
          </div>

          <!-- Step 3 -->
          <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-5">
                <span class="w-12 h-12 rounded-xl bg-ocean text-white font-mono font-bold text-lg flex items-center justify-center process-step-badge">03</span>
                <span class="text-[11px] font-bold uppercase tracking-wider text-ocean bg-ice px-2.5 py-1 rounded-full">Bước 3</span>
              </div>
              <h3 class="text-base font-bold text-navy mb-2">Báo giá cạnh tranh</h3>
              <p class="text-xs sm:text-sm text-ink/75 leading-relaxed">
                Xưởng gửi bảng báo giá chi tiết, rõ ràng đơn giá từng hạng mục, tiến độ sản xuất và điều kiện giao hàng tận nơi.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-ocean">
              Bảng dự toán chi tiết
            </div>
          </div>

          <!-- Step 4 -->
          <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-5">
                <span class="w-12 h-12 rounded-xl bg-ocean text-white font-mono font-bold text-lg flex items-center justify-center process-step-badge">04</span>
                <span class="text-[11px] font-bold uppercase tracking-wider text-ocean bg-ice px-2.5 py-1 rounded-full">Bước 4</span>
              </div>
              <h3 class="text-base font-bold text-navy mb-2">Gia công &amp; Cấp hàng</h3>
              <p class="text-xs sm:text-sm text-ink/75 leading-relaxed">
                Tiến hành gia công cơ khí tự động tại xưởng An Giang, kiểm tra nghiệm thu xuất xưởng và giao tận chân công trình.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-ocean">
              Sản xuất CNC &amp; giao hàng
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         3.5 HƯỚNG DẪN GỬI BẢN VẼ
         ======================================================================== -->
    <section id="gui-ban-ve" class="py-16 md:py-20 bg-white" aria-labelledby="gui-ban-ve-title">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14" data-reveal>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice border border-ocean/20 text-ocean text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>HƯỚNG DẪN GỬI BẢN VẼ</span>
          </div>
          <h2 id="gui-ban-ve-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mb-3">
            Chuẩn bị hồ sơ để nhận báo giá nhanh nhất
          </h2>
          <p class="text-ink/80 text-sm sm:text-base leading-relaxed">
            Hồ sơ rõ ràng giúp kỹ thuật bóc tách chính xác từng mét ống và phụ kiện, tránh phát sinh chi phí trong quá trình thi công.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" data-reveal>
          <!-- Left Column (7 cols): 4 Format Cards -->
          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- Format 1 -->
            <div class="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 hover:border-ocean/40 transition-colors flex flex-col justify-between">
              <div>
                <div class="inline-flex items-center px-2.5 py-1 rounded-md bg-ocean text-white font-mono text-xs font-bold mb-3">
                  .DWG / .DXF
                </div>
                <h3 class="text-sm font-bold text-navy mb-1.5">Bản vẽ AutoCAD</h3>
                <p class="text-xs text-ink/75 leading-relaxed">
                  Khuyến khích gửi bản vẽ nguyên gốc để kỹ thuật xưởng bóc tách số đo, phụ kiện co lưa và lập dự toán nhanh và chính xác nhất.
                </p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200/60 text-[11px] text-ocean font-semibold">
                Định dạng tối ưu nhất
              </div>
            </div>

            <!-- Format 2 -->
            <div class="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 hover:border-ocean/40 transition-colors flex flex-col justify-between">
              <div>
                <div class="inline-flex items-center px-2.5 py-1 rounded-md bg-navy text-white font-mono text-xs font-bold mb-3">
                  .PDF
                </div>
                <h3 class="text-sm font-bold text-navy mb-1.5">Bản vẽ xuất / Scan</h3>
                <p class="text-xs text-ink/75 leading-relaxed">
                  Bản vẽ mặt bằng hệ thống thông gió HVAC có ghi chú rõ kích thước ống (WxH hoặc Ø), cao độ và chủng loại vật liệu.
                </p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200/60 text-[11px] text-slate-500 font-semibold">
                Ghi chú số đo rõ nét
              </div>
            </div>

            <!-- Format 3 -->
            <div class="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 hover:border-ocean/40 transition-colors flex flex-col justify-between">
              <div>
                <div class="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-700 text-white font-mono text-xs font-bold mb-3">
                  .JPG / .PNG
                </div>
                <h3 class="text-sm font-bold text-navy mb-1.5">Ảnh chụp / Bản vẽ tay</h3>
                <p class="text-xs text-ink/75 leading-relaxed">
                  Bản phác thảo tay có ghi kích thước các đoạn ống, phụ kiện co tê, van gió và các vị trí kết nối cho công trình thực tế.
                </p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200/60 text-[11px] text-slate-500 font-semibold">
                Phù hợp cải tạo / sửa chữa
              </div>
            </div>

            <!-- Format 4 -->
            <div class="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 hover:border-ocean/40 transition-colors flex flex-col justify-between">
              <div>
                <div class="inline-flex items-center px-2.5 py-1 rounded-md bg-amber-600 text-white font-mono text-xs font-bold mb-3">
                  .ZIP / .RAR
                </div>
                <h3 class="text-sm font-bold text-navy mb-1.5">Gói hồ sơ dự thầu</h3>
                <p class="text-xs text-ink/75 leading-relaxed">
                  Nén toàn bộ hồ sơ bản vẽ kèm bảng tiên lượng dự toán (BOQ / Excel) khi công trình có nhiều hạng mục phức tạp.
                </p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200/60 text-[11px] text-amber-700 font-semibold">
                Kèm bảng tiên lượng BOQ
              </div>
            </div>
          </div>

          <!-- Right Column (5 cols): Dark Tips Card -->
          <div class="lg:col-span-5 bg-gradient-to-br from-navy via-brand-dark to-slate-950 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-ocean/30 flex flex-col justify-between">
            <div class="absolute -top-16 -right-16 w-48 h-48 bg-aqua/10 rounded-full blur-2xl pointer-events-none"></div>

            <div class="relative z-10">
              <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-aqua shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                <span>4 lưu ý khi gửi bản vẽ:</span>
              </h3>

              <ul class="space-y-3.5 text-xs sm:text-sm text-ice/90 mb-6">
                <li class="flex items-start gap-2.5">
                  <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Ghi rõ độ dày tôn thiết kế hoặc yêu cầu kỹ thuật dự án (0.48mm, 0.58mm, 0.75mm...).</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Nêu rõ kết cấu bích kết nối: bích TDC liền thân, bích thép V hoặc nẹp C.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Chỉ rõ các đoạn cần bọc cách nhiệt bảo ôn (bông thủy tinh, cao su lưu hóa).</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-5 h-5 rounded-full bg-aqua/20 text-aqua flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Cung cấp địa điểm giao hàng để xưởng tính toán hỗ trợ phương án vận chuyển tối ưu.</span>
                </li>
              </ul>
            </div>

            <div class="relative z-10 pt-4 border-t border-white/10">
              <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="btn-amber w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm shadow-lg">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                <span>Gửi file qua Zalo ngay</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         3.6 THÔNG TIN DOANH NGHIỆP & BẢN ĐỒ XƯỞNG
         ======================================================================== -->
    <section id="ban-do" class="py-16 md:py-20 bg-mist border-t border-slate-200/60" aria-labelledby="ban-do-title">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14" data-reveal>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice border border-ocean/20 text-ocean text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>THÔNG TIN DOANH NGHIỆP</span>
          </div>
          <h2 id="ban-do-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mb-3">
            Phúc Thịnh KG – Đồng hành cùng mọi công trình
          </h2>
          <p class="text-ink/80 text-sm sm:text-base leading-relaxed">
            Đơn vị sản xuất trực tiếp tại An Giang, cam kết minh bạch thông tin pháp lý, chất lượng gia công và tiến độ giao nhận.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" data-reveal>
          <!-- Left Column (5 cols): Company <dl> Table -->
          <div class="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <h3 class="text-lg font-bold text-navy mb-5 pb-3 border-b border-slate-100 flex items-center gap-2">
                <svg class="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
                <span>Hồ sơ xưởng sản xuất</span>
              </h3>

              <dl class="space-y-3.5 text-xs sm:text-sm">
                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Tên doanh nghiệp</dt>
                  <dd class="font-bold text-navy">CÔNG TY TNHH PHÚC THỊNH KG</dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Tên thương hiệu</dt>
                  <dd class="font-semibold text-ocean">Xưởng sản xuất ống gió An Giang</dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Lĩnh vực hoạt động</dt>
                  <dd class="text-ink/80 leading-relaxed">Sản xuất ống gió vuông, tròn xoắn, van gió, phụ kiện thông gió &amp; thi công hệ thống HVAC</dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Hotline / Zalo tư vấn</dt>
                  <dd class="flex items-center gap-3">
                    <a href="tel:0903995595" class="font-bold text-ocean hover:underline">0903 995 595</a>
                    <span class="text-slate-300">|</span>
                    <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="font-bold text-amber-600 hover:underline">Zalo</a>
                  </dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Địa chỉ xưởng sản xuất</dt>
                  <dd class="text-slate-500">
                    <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Địa chỉ xưởng sản xuất tại An Giang -->
                    <span class="inline-block bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-600 font-medium">[Đang cập nhật]</span>
                    <span class="text-xs text-slate-500 block mt-0.5">Khu vực An Giang (Long Xuyên / Châu Đốc)</span>
                  </dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Hòm thư báo giá (Email)</dt>
                  <dd class="text-slate-500">
                    <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Email doanh nghiệp -->
                    <span class="inline-block bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-600 font-medium">[Đang cập nhật]</span>
                  </dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Mã số thuế</dt>
                  <dd class="text-slate-500">
                    <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Mã số thuế công ty -->
                    <span class="inline-block bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-600 font-medium">[Đang cập nhật]</span>
                  </dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Giờ làm việc</dt>
                  <dd class="text-slate-500">
                    <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Khung giờ làm việc thực tế xưởng -->
                    <span class="inline-block bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-600 font-medium">[Đang cập nhật]</span>
                  </dd>
                </div>

                <div>
                  <dt class="font-bold text-slate-500 uppercase text-[11px] tracking-wider mb-0.5">Người đại diện</dt>
                  <dd class="text-slate-500">
                    <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Người đại diện pháp luật -->
                    <span class="inline-block bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-600 font-medium">[Đang cập nhật]</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <!-- Right Column (7 cols): Factory Map Placeholder -->
          <div id="factory-map" class="lg:col-span-7 bg-slate-950 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-center items-center text-center min-h-[380px] border border-ocean/30 blueprint-grid">
            <!-- Ambient Glow -->
            <div class="absolute -top-20 -right-20 w-64 h-64 bg-ocean/20 rounded-full blur-3xl pointer-events-none"></div>
            <div class="absolute -bottom-20 -left-20 w-64 h-64 bg-aqua/15 rounded-full blur-3xl pointer-events-none"></div>

            <div class="relative z-10 max-w-md mx-auto">
              <!-- Location Pulse Icon -->
              <div class="w-16 h-16 rounded-full bg-ocean/20 border border-aqua/40 text-aqua flex items-center justify-center mx-auto mb-5 animate-pulse">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>

              <h3 class="text-xl font-bold text-white mb-2">Bản đồ vị trí xưởng sản xuất</h3>
              <p class="text-xs sm:text-sm text-ice/85 leading-relaxed mb-6">
                Xưởng đặt tại An Giang, vị trí kết nối giao thông huyết mạch, sẵn sàng giao nhận và trung chuyển hàng hóa nhanh chóng đến các công trình khắp miền Tây.
              </p>

              <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Nhúng iframe Google Maps sau khi có địa chỉ chính xác xưởng -->
              <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="btn-amber inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm shadow-lg">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span>Hỏi đường đến xưởng qua Zalo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         3.7 KHU VỰC PHỤC VỤ (CHIPS BÁO GIÁ NHANH)
         ======================================================================== -->
    <section id="khu-vuc" class="py-16 md:py-20 bg-white" aria-labelledby="khu-vuc-title">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10" data-reveal>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice border border-ocean/20 text-ocean text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>KHU VỰC PHỤC VỤ</span>
          </div>
          <h2 id="khu-vuc-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mb-3">
            Cung cấp &amp; thi công khắp miền Tây
          </h2>
          <p class="text-ink/80 text-sm sm:text-base leading-relaxed">
            Bán kính giao hàng nhanh, hỗ trợ kỹ thuật tận công trình tại các tỉnh thành đồng bằng sông Cửu Long. Bấm chọn khu vực để nhận dự toán nhanh:
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto" data-reveal>
          <button type="button" data-quote-province="an-giang" class="group px-4 py-2.5 rounded-xl border border-slate-200 hover:border-ocean bg-slate-50 hover:bg-ice text-sm font-semibold text-ink hover:text-ocean transition-all duration-200 inline-flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-ocean group-hover:scale-125 transition-transform" aria-hidden="true"></span>
            <span>An Giang (Long Xuyên, Châu Đốc)</span>
          </button>

          <button type="button" data-quote-province="kien-giang" class="group px-4 py-2.5 rounded-xl border border-slate-200 hover:border-ocean bg-slate-50 hover:bg-ice text-sm font-semibold text-ink hover:text-ocean transition-all duration-200 inline-flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-ocean group-hover:scale-125 transition-transform" aria-hidden="true"></span>
            <span>Rạch Giá / Phú Quốc (An Giang)</span>
          </button>

          <button type="button" data-quote-province="can-tho" class="group px-4 py-2.5 rounded-xl border border-slate-200 hover:border-ocean bg-slate-50 hover:bg-ice text-sm font-semibold text-ink hover:text-ocean transition-all duration-200 inline-flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-ocean group-hover:scale-125 transition-transform" aria-hidden="true"></span>
            <span>Cần Thơ</span>
          </button>

          <button type="button" data-quote-province="dong-thap" class="group px-4 py-2.5 rounded-xl border border-slate-200 hover:border-ocean bg-slate-50 hover:bg-ice text-sm font-semibold text-ink hover:text-ocean transition-all duration-200 inline-flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-ocean group-hover:scale-125 transition-transform" aria-hidden="true"></span>
            <span>Đồng Tháp</span>
          </button>

          <button type="button" data-quote-province="vinh-long" class="group px-4 py-2.5 rounded-xl border border-slate-200 hover:border-ocean bg-slate-50 hover:bg-ice text-sm font-semibold text-ink hover:text-ocean transition-all duration-200 inline-flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-ocean group-hover:scale-125 transition-transform" aria-hidden="true"></span>
            <span>Vĩnh Long</span>
          </button>

          <button type="button" data-quote-province="ca-mau" class="group px-4 py-2.5 rounded-xl border border-slate-200 hover:border-ocean bg-slate-50 hover:bg-ice text-sm font-semibold text-ink hover:text-ocean transition-all duration-200 inline-flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-ocean group-hover:scale-125 transition-transform" aria-hidden="true"></span>
            <span>Cà Mau</span>
          </button>

          <button type="button" data-quote-province="khac" class="group px-4 py-2.5 rounded-xl border border-slate-200 hover:border-ocean bg-slate-50 hover:bg-ice text-sm font-semibold text-ink hover:text-ocean transition-all duration-200 inline-flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-slate-400 group-hover:scale-125 transition-transform" aria-hidden="true"></span>
            <span>Các tỉnh ĐBSCL khác</span>
          </button>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         3.8 CÂU HỎI THƯỜNG GẶP (FAQ ACCORDION)
         ======================================================================== -->
    <section id="hoi-dap" class="py-16 md:py-20 bg-mist border-t border-slate-200/60" aria-labelledby="hoi-dap-title">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14" data-reveal>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice border border-ocean/20 text-ocean text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>HỎI ĐÁP</span>
          </div>
          <h2 id="hoi-dap-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mb-3">
            Câu hỏi thường gặp khi đặt hàng &amp; báo giá
          </h2>
          <p class="text-ink/80 text-sm sm:text-base leading-relaxed">
            Những giải đáp chi tiết giúp quý khách hiểu rõ hơn về quy trình, tiến độ và phương thức hợp tác cùng xưởng.
          </p>
        </div>

        <div class="max-w-3xl mx-auto space-y-4" data-reveal>
          <!-- FAQ Item 1 -->
          <details class="faq-details group bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-5 sm:p-6 transition-all">
            <summary class="flex items-center justify-between gap-4 font-bold text-navy text-sm sm:text-base cursor-pointer select-none">
              <span>Xưởng có nhận bóc tách khối lượng từ bản vẽ không?</span>
              <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-ice text-ocean flex items-center justify-center font-mono text-lg font-bold" aria-hidden="true">+</span>
            </summary>
            <div class="pt-4 mt-3 border-t border-slate-100 text-xs sm:text-sm text-ink/80 leading-relaxed">
              Có. Kỹ thuật viên của xưởng Phúc Thịnh KG sẵn sàng hỗ trợ đọc bản vẽ thiết kế CAD/PDF, bóc tách khối lượng ống thẳng, phụ kiện (co, lưa, tê, chân rẽ...) và lập bảng dự toán chi tiết cho quý khách.
            </div>
          </details>

          <!-- FAQ Item 2 -->
          <details class="faq-details group bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-5 sm:p-6 transition-all">
            <summary class="flex items-center justify-between gap-4 font-bold text-navy text-sm sm:text-base cursor-pointer select-none">
              <span>Thời gian báo giá thường mất bao lâu?</span>
              <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-ice text-ocean flex items-center justify-center font-mono text-lg font-bold" aria-hidden="true">+</span>
            </summary>
            <div class="pt-4 mt-3 border-t border-slate-100 text-xs sm:text-sm text-ink/80 leading-relaxed">
              Với bảng kê khối lượng sẵn có, xưởng phản hồi báo giá trong thời gian sớm nhất. Với các dự án cần bóc tách bản vẽ phức tạp, thời gian phản hồi phụ thuộc vào quy mô công trình và xưởng sẽ hẹn tiến độ cụ thể ngay khi nhận file.
            </div>
          </details>

          <!-- FAQ Item 3 -->
          <details class="faq-details group bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-5 sm:p-6 transition-all">
            <summary class="flex items-center justify-between gap-4 font-bold text-navy text-sm sm:text-base cursor-pointer select-none">
              <span>Phúc Thịnh KG có giao hàng tận công trình không?</span>
              <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-ice text-ocean flex items-center justify-center font-mono text-lg font-bold" aria-hidden="true">+</span>
            </summary>
            <div class="pt-4 mt-3 border-t border-slate-100 text-xs sm:text-sm text-ink/80 leading-relaxed">
              Có. Xưởng hỗ trợ vận chuyển tận chân công trình tại An Giang, Cần Thơ, Kiên Giang, Đồng Tháp, Vĩnh Long, Cà Mau và toàn vùng ĐBSCL bằng xe tải chuyên dụng, đảm bảo ống gió không bị móp méo hay trầy xước.
            </div>
          </details>

          <!-- FAQ Item 4 -->
          <details class="faq-details group bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-5 sm:p-6 transition-all">
            <summary class="flex items-center justify-between gap-4 font-bold text-navy text-sm sm:text-base cursor-pointer select-none">
              <span>Có nhận gia công theo quy cách phi tiêu chuẩn không?</span>
              <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-ice text-ocean flex items-center justify-center font-mono text-lg font-bold" aria-hidden="true">+</span>
            </summary>
            <div class="pt-4 mt-3 border-t border-slate-100 text-xs sm:text-sm text-ink/80 leading-relaxed">
              Có. Dây chuyền máy lốc, chấn CNC và máy cắt plasma tự động tại xưởng cho phép gia công chính xác mọi kích thước phi tiêu chuẩn, phụ kiện chuyển đổi phức tạp theo đúng thiết kế của từng công trình.
            </div>
          </details>

          <!-- FAQ Item 5 -->
          <details class="faq-details group bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-5 sm:p-6 transition-all">
            <summary class="flex items-center justify-between gap-4 font-bold text-navy text-sm sm:text-base cursor-pointer select-none">
              <span>Đơn hàng nhỏ hoặc bổ sung công trình có nhận không?</span>
              <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-ice text-ocean flex items-center justify-center font-mono text-lg font-bold" aria-hidden="true">+</span>
            </summary>
            <div class="pt-4 mt-3 border-t border-slate-100 text-xs sm:text-sm text-ink/80 leading-relaxed">
              Có. Phúc Thịnh KG luôn hỗ trợ các đơn hàng phát sinh, đơn hàng sửa chữa hoặc bổ sung gấp cho công trình đang thi công để đảm bảo tiến độ chung cho khách hàng.
            </div>
          </details>

          <!-- FAQ Item 6 -->
          <details class="faq-details group bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-5 sm:p-6 transition-all">
            <summary class="flex items-center justify-between gap-4 font-bold text-navy text-sm sm:text-base cursor-pointer select-none">
              <span>Hình thức thanh toán và đặt cọc như thế nào?</span>
              <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-ice text-ocean flex items-center justify-center font-mono text-lg font-bold" aria-hidden="true">+</span>
            </summary>
            <div class="pt-4 mt-3 border-t border-slate-100 text-xs sm:text-sm text-ink/80 leading-relaxed">
              Thông thường khách hàng đặt cọc trước một phần giá trị đơn hàng sau khi chốt báo giá, phần còn lại thanh toán khi nhận hàng và kiểm tra nghiệm thu tại chân công trình theo thỏa thuận hợp đồng.
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- ========================================================================
         3.9 CTA CUỐI TRANG (DARK BANNER)
         ======================================================================== -->
    <section class="py-16 md:py-20 bg-white" aria-labelledby="cta-bottom-title">
      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8">
        <div class="bg-gradient-to-r from-navy via-brand-dark to-ocean text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl border border-ocean/30 text-center" data-reveal>
          <!-- Background Glow -->
          <div class="absolute -top-24 -right-24 w-80 h-80 bg-aqua/15 rounded-full blur-3xl pointer-events-none"></div>
          <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-ocean/20 rounded-full blur-3xl pointer-events-none"></div>

          <div class="relative z-10 max-w-2xl mx-auto">
            <h2 id="cta-bottom-title" class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
              Cần báo giá gấp cho công trình của bạn?
            </h2>
            <p class="text-sm sm:text-base text-ice/85 leading-relaxed mb-8">
              Kết nối ngay với kỹ thuật xưởng qua Hotline hoặc Zalo để được tư vấn quy cách và nhận bảng dự toán sớm nhất.
            </p>

            <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a href="tel:0903995595" class="btn-aqua inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-aqua/20">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>Gọi 0903 995 595</span>
              </a>

              <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="btn-amber inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                <span>Nhắn Zalo gửi bản vẽ</span>
              </a>
            </div>
          </div>
        </div>
      </div>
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
  console.log('Successfully updated lien-he/index.html');
} else {
  console.error('Could not find main element in lien-he/index.html');
  process.exit(1);
}
