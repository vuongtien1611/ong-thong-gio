import fs from 'node:fs';

const files = [
  'thi-cong/ong-gio-dieu-hoa/index.html',
  'thi-cong/thong-gio-hut-khoi/index.html',
  'thi-cong/chong-chay-tao-ap/index.html',
  'thi-cong/ong-gio-kho-lanh/index.html',
  'thi-cong/bao-tri-cai-tao/index.html'
];

for (const f of files) {
  let c = fs.readFileSync(f, 'utf8');
  if (c.includes('href="../#quy-trinh"')) {
    c = c.replace('href="../#quy-trinh"', 'href="../../tin-tuc/quy-trinh-thi-cong-ong-gio/"');
    fs.writeFileSync(f, c, 'utf8');
    console.log(`[FIXED] ${f}`);
  }
}
