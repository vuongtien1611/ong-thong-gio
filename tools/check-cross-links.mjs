import fs from 'node:fs';

const products = [
  'ong-gio-vuong', 'ong-gio-tron', 'ong-gio-ton', 'ong-gio-cach-nhiet',
  'ong-gio-chong-chay', 'ong-gio-mem', 'van-gio', 'mieng-gio', 'mang-cap'
];

console.log('=== PRODUCT DETAIL QUOTE LINKS ===');
products.forEach(p => {
  const file = `san-pham/${p}/index.html`;
  const c = fs.readFileSync(file, 'utf8');
  const links = [...c.matchAll(/href=["']([^"']*lien-he[^"']*)["']/gi)].map(m => m[1]);
  console.log(`${p}: ${links.join(' | ')}`);
});

const services = [
  'ong-gio-dieu-hoa', 'thong-gio-hut-khoi', 'chong-chay-tao-ap',
  'ong-gio-kho-lanh', 'bao-tri-cai-tao'
];

console.log('\n=== SERVICE DETAIL QUOTE LINKS ===');
services.forEach(s => {
  const file = `thi-cong/${s}/index.html`;
  const c = fs.readFileSync(file, 'utf8');
  const links = [...c.matchAll(/href=["']([^"']*lien-he[^"']*)["']/gi)].map(m => m[1]);
  console.log(`${s}: ${links.join(' | ')}`);
});

console.log('\n=== PROJECT & ARTICLE SAMPLE LINKS ===');
const projFile = 'du-an/du-an-mau/index.html';
const projContent = fs.readFileSync(projFile, 'utf8');
const projLinks = [...projContent.matchAll(/href=["']([^"']*)["']/gi)].map(m => m[1]);
console.log(`du-an-mau internal links: ${projLinks.filter(l => !l.startsWith('#') && !l.startsWith('tel:') && !l.startsWith('mailto:') && !l.startsWith('https://')).length} links`);

const artFile = 'tin-tuc/bang-gia-ong-gio-tham-khao/index.html';
const artContent = fs.readFileSync(artFile, 'utf8');
const artLinks = [...artContent.matchAll(/href=["']([^"']*)["']/gi)].map(m => m[1]);
console.log(`bang-gia-ong-gio internal links: ${artLinks.filter(l => !l.startsWith('#') && !l.startsWith('tel:') && !l.startsWith('mailto:') && !l.startsWith('https://')).length} links`);
