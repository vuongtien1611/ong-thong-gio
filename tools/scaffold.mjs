import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// 1. Load routes.json
const routesPath = path.join(ROOT_DIR, 'tools', 'routes.json');
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));

// 2. Load template
const templatePath = path.join(ROOT_DIR, 'tools', 'templates', 'page-shell.html');
const template = fs.readFileSync(templatePath, 'utf8');

function renderBreadcrumbs(route, root) {
  if (!route.breadcrumb || !route.breadcrumb.length) return '';
  const items = route.breadcrumb.map((b, idx) => {
    const name = b[0];
    const subUrl = b[1];
    const isLast = idx === route.breadcrumb.length - 1;
    if (isLast) {
      return `<span class="text-aqua font-medium" aria-current="page">${name}</span>`;
    }
    const targetUrl = subUrl === '' ? (root || './') : `${root}${subUrl}`;
    return `<a href="${targetUrl}" class="hover:text-aqua transition-colors">${name}</a><span class="text-white/30">/</span>`;
  });

  return `<nav class="flex items-center gap-2 text-xs text-ice/70 mb-4 flex-wrap" aria-label="Breadcrumb">
          <a href="${root || './'}" class="hover:text-aqua transition-colors flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
          </a>
          <span class="text-white/30">/</span>
          ${items.slice(1).join('\n          ')}
        </nav>`;
}

function renderHero(route, root, bcHtml) {
  if (route.hero === 'slogan') {
    let h1Formatted = route.h1;
    if (route.h1Highlight && h1Formatted.includes(route.h1Highlight)) {
      h1Formatted = h1Formatted.replace(
        route.h1Highlight,
        `<span class="hl-slogan">${route.h1Highlight}</span>`
      );
    }
    const navLinksHtml = `<li><a href="${root}lien-he/#bao-gia" class="text-ink/70 hover:text-navy transition-colors inline-flex items-center gap-1.5"><span>Liên hệ báo giá</span><svg class="w-4 h-4 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a></li>`;

    const mediaHtml = route.heroImage ? `
      <!-- Media Layer: Ảnh nền bên phải có dải mờ chuyển tiếp êm dịu sang trái -->
      <div class="hero-slogan-media" aria-hidden="true">
        <img src="${root}${route.heroImage}" alt="" width="1672" height="941" loading="eager" class="hero-slogan-img">
        <div class="hero-slogan-overlay"></div>
      </div>` : '';

    return `<!-- COMPONENT: C1-S Hero tuyên ngôn -->
    <section class="hero-slogan relative overflow-hidden bg-mist border-b border-slate-200" aria-labelledby="page-title">
      <div class="hero-slogan-grid" aria-hidden="true"></div>${mediaHtml}
      <div class="relative z-10 max-w-container mx-auto px-5 md:px-8 pt-10 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
        <!-- Breadcrumb sáng -->
        ${bcHtml}
        <!-- Nhãn trang -->
        <p class="mt-8 text-xs font-bold uppercase tracking-[.2em] text-ink/65">${route.eyebrow}</p>
        <!-- Slogan = H1 -->
        <h1 id="page-title" class="mt-4 max-w-[20ch] text-[32px] sm:text-[42px] lg:text-[56px] xl:text-[60px] leading-[1.1] font-extrabold tracking-tight text-navy [text-wrap:balance]">
          ${h1Formatted}
        </h1>
        <p class="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-ink/70">${route.lead}</p>
        <!-- Link nhảy nhanh trong trang -->
        <nav aria-label="Nội dung trang" class="mt-10 pt-6 border-t border-slate-200">
          <ul class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            ${navLinksHtml}
          </ul>
        </nav>
      </div>
    </section>`;
  }

  // Default dark hero
  return `<!-- Page Hero Banner -->
    <section class="bg-gradient-to-b from-slate-950 via-navy to-slate-900 text-white py-12 md:py-16 relative overflow-hidden border-b border-ocean/20">
      <!-- Background Ambient Glow -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-aqua/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <!-- Breadcrumb Navigation -->
        ${bcHtml}

        <!-- Eyebrow Badge -->
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean/20 border border-aqua/30 text-aqua text-xs font-bold uppercase tracking-wider mb-3">
          <span class="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse"></span>
          <span>${route.eyebrow}</span>
        </div>

        <!-- H1 Heading -->
        <h1 id="page-title" class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          ${route.h1}
        </h1>

        <!-- Lead Paragraph -->
        <p class="text-sm sm:text-base text-ice/85 max-w-3xl leading-relaxed">
          ${route.lead}
        </p>
      </div>
    </section>`;
}

function renderQuoteCta(route, root) {
  if (route.id.startsWith('sp-')) {
    const slug = route.id.replace(/^sp-/, '');
    const cleanName = route.h1 || route.title.split(' | ')[0];
    return `<button type="button" data-quote-product="${slug}" class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Nhận báo giá ${cleanName}</span>
            </button>`;
  } else if (route.id.startsWith('dv-')) {
    const slug = route.id.replace(/^dv-/, '');
    const cleanName = route.h1 || route.title.split(' | ')[0];
    return `<button type="button" data-quote-service="${slug}" class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Nhận báo giá ${cleanName}</span>
            </button>`;
  } else {
    return `<a href="${root}lien-he/#bao-gia" class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Liên hệ nhận báo giá</span>
            </a>`;
  }
}

let createdCount = 0;
let existingCount = 0;

for (const route of routes) {
  if (route.id === 'home') continue;

  const filePath = path.join(ROOT_DIR, route.path);
  const dirPath = path.dirname(filePath);

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  if (fs.existsSync(filePath)) {
    existingCount++;
    continue;
  }

  const parts = route.path.split('/');
  const level = parts.length - 1;
  const root = level === 0 ? '' : (level === 1 ? '../' : '../../');
  const bcHtml = renderBreadcrumbs(route, root);
  const quoteCta = renderQuoteCta(route, root);
  const heroHtml = renderHero(route, root, bcHtml);

  let pageContent = template
    .replaceAll('{{PAGE}}', route.id)
    .replaceAll('{{SECTION}}', route.section)
    .replaceAll('{{ROOT}}', root)
    .replaceAll('{{H1}}', route.h1)
    .replaceAll('{{EYEBROW}}', route.eyebrow)
    .replaceAll('{{LEAD}}', route.lead)
    .replaceAll('{{TITLE}}', route.h1)
    .replaceAll('{{HERO_SECTION}}', heroHtml)
    .replaceAll('{{BREADCRUMB_HTML}}', bcHtml)
    .replaceAll('{{QUOTE_CTA}}', quoteCta);

  fs.writeFileSync(filePath, pageContent, 'utf8');
  console.log(`[CREATED] ${route.path}`);
  createdCount++;
}

console.log(`\nScaffolding complete: Created ${createdCount} pages, ${existingCount} already existed.`);

// 3. Trigger sync-layout.mjs to populate headers, footers, meta and breadcrumbs
console.log('\nRunning sync-layout.mjs...');
execSync('node tools/sync-layout.mjs', { cwd: ROOT_DIR, stdio: 'inherit' });

