import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const isCheckMode = process.argv.includes('--check');

// Load routes.json
const routesPath = path.join(ROOT_DIR, 'tools', 'routes.json');
if (!fs.existsSync(routesPath)) {
  console.error(`[sync-layout] ERROR: ${routesPath} not found`);
  process.exit(1);
}
const rawRoutes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));

// Enhance routes with level, root, and url
const routes = rawRoutes.map(route => {
  const parts = route.path.split('/');
  const level = parts.length - 1;
  const root = level === 0 ? '' : (level === 1 ? '../' : '../../');
  const urlPath = route.path === 'index.html' ? '' : route.path.replace(/index\.html$/, '');
  return {
    ...route,
    file: route.path,
    level,
    root,
    urlPath
  };
});

// Load partials
const headerPartialPath = path.join(ROOT_DIR, 'tools', 'partials', 'header.html');
const footerPartialPath = path.join(ROOT_DIR, 'tools', 'partials', 'footer.html');
const floatingPartialPath = path.join(ROOT_DIR, 'tools', 'partials', 'floating.html');

if (!fs.existsSync(headerPartialPath) || !fs.existsSync(footerPartialPath) || !fs.existsSync(floatingPartialPath)) {
  console.error('[sync-layout] ERROR: One or more partials missing in tools/partials/');
  process.exit(1);
}

const headerTpl = fs.readFileSync(headerPartialPath, 'utf8');
const footerTpl = fs.readFileSync(footerPartialPath, 'utf8');
const floatingTpl = fs.readFileSync(floatingPartialPath, 'utf8');

function replaceBlock(content, startMarker, endMarker, replacement) {
  const startIndex = content.indexOf(startMarker);
  const endIndex = content.indexOf(endMarker);
  if (startIndex === -1 || endIndex === -1) {
    return { content, found: false };
  }
  const before = content.slice(0, startIndex + startMarker.length);
  const after = content.slice(endIndex);
  return {
    content: before + '\n' + replacement.trim() + '\n' + after,
    found: true
  };
}

function generateBreadcrumbJsonLd(route) {
  if (!route.breadcrumb || !route.breadcrumb.length) return '';
  const itemListElement = route.breadcrumb.map((b, idx) => {
    const name = b[0];
    const subUrl = b[1];
    const itemUrl = subUrl !== null 
      ? (subUrl === '' ? 'https://phucthinhkg.com/' : `https://phucthinhkg.com/${subUrl}`)
      : `https://phucthinhkg.com/${route.urlPath}`;
    return {
      '@type': 'ListItem',
      'position': idx + 1,
      'name': name,
      'item': itemUrl
    };
  });

  return `  <!-- Schema.org BreadcrumbList -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": ${JSON.stringify(itemListElement, null, 4)}
  }
  </script>`;
}

function generateMetaBlock(route) {
  const breadcrumbJson = generateBreadcrumbJsonLd(route);
  return `  <title>${route.title}</title>
  <meta name="title" content="${route.title}">
  <meta name="description" content="${route.description}">
  <meta name="robots" content="index, follow">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://phucthinhkg.com/${route.urlPath}">
  <meta property="og:title" content="${route.title}">
  <meta property="og:description" content="${route.description}">
  <meta property="og:image" content="${route.root}assets/images/logo.png">
  <meta property="og:locale" content="vi_VN">
${breadcrumbJson ? '\n' + breadcrumbJson : ''}`;
}

function processHeaderForRoute(template, route) {
  const rootHref = route.level === 0 ? './' : route.root;
  let res = template.replaceAll('href="{{ROOT}}"', `href="${rootHref}"`);
  res = res.replaceAll('{{ROOT}}', route.root);
  // Mark active nav with aria-current="page"
  if (route.section) {
    const navRegex = new RegExp(`(<a[^>]*data-nav="${route.section}"[^>]*)>`, 'g');
    res = res.replace(navRegex, (match, prefix) => {
      if (!prefix.includes('aria-current=')) {
        return `${prefix} aria-current="page">`;
      }
      return match;
    });
  }
  return res;
}

function processFooterForRoute(template, route) {
  const rootHref = route.level === 0 ? './' : route.root;
  let res = template.replaceAll('href="{{ROOT}}"', `href="${rootHref}"`);
  return res.replaceAll('{{ROOT}}', route.root);
}

function processFloatingForRoute(template, route) {
  const rootHref = route.level === 0 ? './' : route.root;
  let res = template.replaceAll('href="{{ROOT}}"', `href="${rootHref}"`);
  return res.replaceAll('{{ROOT}}', route.root);
}

let driftCount = 0;
let updatedCount = 0;
let skippedCount = 0;

for (const route of routes) {
  const filePath = path.join(ROOT_DIR, route.file);
  if (!fs.existsSync(filePath)) {
    skippedCount++;
    continue;
  }

  let original = fs.readFileSync(filePath, 'utf8');
  let current = original;

  // 1. Sync Header
  const headerHtml = processHeaderForRoute(headerTpl, route);
  const hRes = replaceBlock(current, '<!-- PARTIAL:header START -->', '<!-- PARTIAL:header END -->', headerHtml);
  if (hRes.found) {
    current = hRes.content;
  }

  // 2. Sync Footer
  const footerHtml = processFooterForRoute(footerTpl, route);
  const fRes = replaceBlock(current, '<!-- PARTIAL:footer START -->', '<!-- PARTIAL:footer END -->', footerHtml);
  if (fRes.found) {
    current = fRes.content;
  }

  // 3. Sync Floating
  const floatingHtml = processFloatingForRoute(floatingTpl, route);
  const flRes = replaceBlock(current, '<!-- PARTIAL:floating START -->', '<!-- PARTIAL:floating END -->', floatingHtml);
  if (flRes.found) {
    current = flRes.content;
  }

  // 4. Sync Meta (if META START/END markers exist)
  if (current.includes('<!-- META START -->') && current.includes('<!-- META END -->')) {
    const metaBlock = generateMetaBlock(route);
    const mRes = replaceBlock(current, '<!-- META START -->', '<!-- META END -->', metaBlock);
    if (mRes.found) {
      current = mRes.content;
    }
  }

  // 5. Update <body> data attributes
  current = current.replace(/<body([^>]*)>/i, (match, attrs) => {
    let newAttrs = attrs;
    // data-page
    if (/data-page="[^"]*"/.test(newAttrs)) {
      newAttrs = newAttrs.replace(/data-page="[^"]*"/, `data-page="${route.id}"`);
    } else {
      newAttrs += ` data-page="${route.id}"`;
    }
    // data-section
    if (/data-section="[^"]*"/.test(newAttrs)) {
      newAttrs = newAttrs.replace(/data-section="[^"]*"/, `data-section="${route.section}"`);
    } else {
      newAttrs += ` data-section="${route.section}"`;
    }
    // data-root
    if (/data-root="[^"]*"/.test(newAttrs)) {
      newAttrs = newAttrs.replace(/data-root="[^"]*"/, `data-root="${route.root}"`);
    } else {
      newAttrs += ` data-root="${route.root}"`;
    }
    // For subpages, ensure data-header="solid"
    if (route.id !== 'home') {
      if (!/data-header="[^"]*"/.test(newAttrs)) {
        newAttrs += ` data-header="solid"`;
      }
    }
    return `<body${newAttrs}>`;
  });

  if (current !== original) {
    if (isCheckMode) {
      console.warn(`[DRIFT DETECTED] ${route.file}`);
      driftCount++;
    } else {
      fs.writeFileSync(filePath, current, 'utf8');
      console.log(`[SYNCED] ${route.file}`);
      updatedCount++;
    }
  }
}

// Generate sitemap.xml if not check mode
if (!isCheckMode) {
  const today = new Date().toISOString().split('T')[0];
  const sitemapLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!-- TODO: THAY THE https://phucthinhkg.com KHI CO TEN MIEN CHINH THUC -->',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  ];

  for (const route of routes) {
    const loc = route.id === 'home' ? 'https://phucthinhkg.com/' : `https://phucthinhkg.com/${route.urlPath}`;
    const priority = route.id === 'home' ? '1.0' : (route.level === 1 ? '0.8' : '0.7');
    const changefreq = route.id === 'home' ? 'weekly' : 'monthly';

    sitemapLines.push('  <url>');
    sitemapLines.push(`    <loc>${loc}</loc>`);
    sitemapLines.push(`    <lastmod>${today}</lastmod>`);
    sitemapLines.push(`    <changefreq>${changefreq}</changefreq>`);
    sitemapLines.push(`    <priority>${priority}</priority>`);
    sitemapLines.push('  </url>');
  }

  sitemapLines.push('</urlset>');
  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemapLines.join('\n') + '\n', 'utf8');
  console.log('[SITEMAP] Generated sitemap.xml');
}

console.log(`\n--- Sync Summary ---`);
console.log(`Skipped (not yet created): ${skippedCount}`);
console.log(`Updated files: ${updatedCount}`);
console.log(`Drift detected: ${driftCount}`);

if (isCheckMode && driftCount > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
