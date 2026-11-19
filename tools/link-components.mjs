import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  let res = [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach(ent => {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!['node_modules', '.git', '_kiem-thu', '_nguon'].includes(ent.name)) {
        res = res.concat(walk(full));
      }
    } else if (ent.name.endsWith('.html') && !ent.name.includes('temp') && !ent.name.includes('bk.')) {
      res.push(full);
    }
  });
  return res;
}

const allHtml = walk('.');

let updatedCount = 0;

for (const filePath of allHtml) {
  const normPath = filePath.replace(/\\/g, '/');

  // TUYỆT ĐỐI KHÔNG SỬA index.html, lien-he/index.html, 404.html, tools/*
  if (
    normPath === 'index.html' ||
    normPath === 'lien-he/index.html' ||
    normPath === '404.html' ||
    normPath.startsWith('tools/')
  ) {
    continue;
  }

  const parts = normPath.split('/');
  const level = parts.length - 1;
  const root = level === 1 ? '../' : (level === 2 ? '../../' : '');

  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // 1. Chèn link components.css ngay sau <!-- META END --> nếu chưa có
  const compCssTag = `<link rel="stylesheet" href="${root}assets/css/components.css">`;
  if (!content.includes('assets/css/components.css')) {
    const metaEndIdx = content.indexOf('<!-- META END -->');
    if (metaEndIdx !== -1) {
      const insertionPos = metaEndIdx + '<!-- META END -->'.length;
      content = content.slice(0, insertionPos) + '\n  ' + compCssTag + content.slice(insertionPos);
    }
  }

  // 2. Gỡ bỏ script của các file JS đã bị xóa: chi-tiet-du-an.js, dich-vu.js, bai-viet.js
  content = content.replace(/[ \t]*<script[^>]*src=["'][^"']*assets\/js\/pages\/(?:chi-tiet-du-an|dich-vu|bai-viet)\.js["'][^>]*><\/script>\r?\n?/gi, '');

  // 3. Chèn script components.js trước </body> nếu chưa có
  const compJsTag = `  <script src="${root}assets/js/components.js" defer></script>`;
  if (!content.includes('assets/js/components.js')) {
    const bodyEndIdx = content.lastIndexOf('</body>');
    if (bodyEndIdx !== -1) {
      content = content.slice(0, bodyEndIdx) + compJsTag + '\n' + content.slice(bodyEndIdx);
    }
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`[LINKED] ${normPath}`);
    updatedCount++;
  }
}

console.log(`Total HTML files updated with components: ${updatedCount}`);
