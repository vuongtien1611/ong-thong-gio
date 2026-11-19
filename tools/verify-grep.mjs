import fs from 'fs';

const content = fs.readFileSync('lien-he/index.html', 'utf8');

const checkTerms = ['kenh-lien-he', 'hoi-dap', 'khu-vuc', 'gui-ban-ve', 'FAQPage', 'background-xuong'];
console.log('--- GREP CHECK RESULTS ---');
let allPassed = true;

for (const term of checkTerms) {
  const count = (content.match(new RegExp(term, 'gi')) || []).length;
  console.log(`Term "${term}": ${count} matches`);
  if (count > 0) allPassed = false;
}

// Kiên Giang check
const allKg = (content.match(/Kiên Giang/g) || []).length;
const allowedKg = (content.match(/value="Kiên Giang"/g) || []).length;
console.log(`"Kiên Giang" total matches: ${allKg}, allowed option value: ${allowedKg}`);
if (allKg !== allowedKg) {
  allPassed = false;
  console.log('FAIL: "Kiên Giang" found outside value="Kiên Giang"');
}

// 24/7 check outside partials
const bodyOnly = content.replace(/<!-- PARTIAL:.*?START -->[\s\S]*?<!-- PARTIAL:.*?END -->/g, '');
const count247 = (bodyOnly.match(/24\/7/g) || []).length;
console.log(`"24/7" outside partials: ${count247} matches`);
if (count247 > 0) allPassed = false;

// Check bottom CTA section aria-labelledby="cta-bottom-title"
const ctaBottom = (content.match(/cta-bottom-title/g) || []).length;
console.log(`"cta-bottom-title": ${ctaBottom} matches`);
if (ctaBottom > 0) allPassed = false;

console.log('--- OVERALL GREP PASS:', allPassed);
