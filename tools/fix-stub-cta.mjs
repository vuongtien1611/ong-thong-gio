import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const routesPath = path.join(ROOT_DIR, 'tools', 'routes.json');
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));

let updatedCount = 0;

for (const route of routes) {
  // Only process stub pages, excluding lien-he (which is rebuilt in Step 1) and home
  if (route.id === 'home' || route.id === 'lien-he') continue;
  if (route.status !== 'stub') continue;

  const filePath = path.join(ROOT_DIR, route.path);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // 1. Replace "Thông tin chi tiết về {{H1}}" or "Thông tin chi tiết về ..." with "Nội dung trang đang được hoàn thiện"
  content = content.replace(/<h2 class="text-lg sm:text-xl font-bold text-navy mb-3">\s*Thông tin chi tiết về [^<]+\s*<\/h2>/g, 
    `<h2 class="text-lg sm:text-xl font-bold text-navy mb-3">\n            Nội dung trang đang được hoàn thiện\n          </h2>`);

  // 2. Generate new Quote CTA
  const parts = route.path.split('/');
  const level = parts.length - 1;
  const root = level === 0 ? '' : (level === 1 ? '../' : '../../');

  let newCta = '';
  if (route.id.startsWith('sp-')) {
    const slug = route.id.replace(/^sp-/, '');
    const cleanName = route.h1 || route.title.split(' | ')[0];
    newCta = `<button type="button" data-quote-product="${slug}"
              class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Nhận báo giá ${cleanName}</span>
            </button>`;
  } else if (route.id.startsWith('dv-')) {
    const slug = route.id.replace(/^dv-/, '');
    const cleanName = route.h1 || route.title.split(' | ')[0];
    newCta = `<button type="button" data-quote-service="${slug}"
              class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Nhận báo giá ${cleanName}</span>
            </button>`;
  } else {
    newCta = `<a href="${root}lien-he/#bao-gia"
              class="btn-primary flex items-center gap-2 text-xs shadow-md">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <span>Liên hệ nhận báo giá</span>
            </a>`;
  }

  // 3. Replace old button
  const oldBtnRegex = /<button type="button" onclick="window\.prefillQuote\([^)]+\)"[\s\S]*?<\/button>/;
  if (oldBtnRegex.test(content)) {
    content = content.replace(oldBtnRegex, newCta);
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`[UPDATED STUB] ${route.path} (ID: ${route.id})`);
    updatedCount++;
  }
}

console.log(`\nSuccessfully updated ${updatedCount} stub pages.`);
