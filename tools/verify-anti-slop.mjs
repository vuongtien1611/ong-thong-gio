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

const files = walk('.');

console.log('=== 1. KIỂM TRA H1 DUY NHẤT & ALT ẢNH ===');
let h1Issues = [];
let altIssues = [];

files.forEach(p => {
  const c = fs.readFileSync(p, 'utf8');
  const h1s = [...c.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1s.length !== 1) {
    h1Issues.push(`${p}: có ${h1s.length} thẻ H1`);
  }

  // Check img tags without alt
  const imgs = [...c.matchAll(/<img\b([^>]*)>/gi)];
  imgs.forEach(m => {
    const attrs = m[1];
    if (!/alt=["'][^"']*["']/i.test(attrs)) {
      altIssues.push(`${p}: ảnh thiếu alt (${m[0].slice(0, 50)})`);
    }
  });
});

console.log(`H1 issues: ${h1Issues.length ? h1Issues.join(', ') : 'None (mọi trang đều có đúng 1 H1)'}`);
console.log(`Alt issues: ${altIssues.length ? altIssues.join(', ') : 'None (100% ảnh đều có alt)'}`);

console.log('\n=== 2. TÌM CHUỖI BỊA ĐẶT / KHÔNG CHUẨN (trừ comment TODO) ===');
// Các từ khóa: '24/7', 'ISO 9001', 'năm kinh nghiệm', 'Kiên Giang' (hiển thị không kèm ngoặc hoặc Rạch Giá)
const susPatterns = [
  { name: '24/7', regex: /\b24\/7\b/gi },
  { name: 'ISO', regex: /\bISO\s*\d+/gi },
  { name: 'Kiên Giang độc lập', regex: /Kiên Giang/gi }
];

files.forEach(p => {
  const normP = p.replace(/\\/g, '/');
  // Skip index.html & lien-he/index.html if protected, but let's check what appears
  const c = fs.readFileSync(p, 'utf8');
  // remove comments to only check visible content
  const visible = c.replace(/<!--[\s\S]*?-->/g, '');

  susPatterns.forEach(sp => {
    const matches = [...visible.matchAll(sp.regex)];
    matches.forEach(m => {
      const idx = m.index;
      const snippet = visible.slice(Math.max(0, idx - 40), Math.min(visible.length, idx + 60)).replace(/\n/g, ' ');
      // If Kiên Giang is part of "PHÚC THỊNH KG", it's fine. If it is "Rạch Giá / Phú Quốc (An Giang)", it doesn't match Kiên Giang.
      if (sp.name === 'Kiên Giang độc lập') {
        if (snippet.includes('PHÚC THỊNH KG') || snippet.includes('phucthinhkg')) {
          return;
        }
      }
      console.log(`[CẢNH BÁO ${sp.name}] ${normP}: "...${snippet.trim()}..."`);
    });
  });
});
