import fs from 'node:fs';
import path from 'node:path';
import urllib from 'node:url';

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

// Cache DOM IDs of all HTML files
const fileIds = new Map();

for (const p of files) {
  const norm = p.replace(/\\/g, '/');
  const c = fs.readFileSync(p, 'utf8');
  const ids = new Set();
  const idMatches = [...c.matchAll(/\bid=["']([^"']+)["']/gi)];
  idMatches.forEach(m => ids.add(m[1]));
  fileIds.set(norm, ids);
}

let brokenAnchors = [];
let leadingSlashLinks = [];
let localhostLinks = [];
let totalLinks = 0;

for (const p of files) {
  const normSource = p.replace(/\\/g, '/');
  const dir = path.dirname(p);
  const c = fs.readFileSync(p, 'utf8');

  const hrefMatches = [...c.matchAll(/href=["']([^"']+)["']/gi)];
  for (const m of hrefMatches) {
    const rawHref = m[1].trim();
    if (
      !rawHref ||
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('javascript:')
    ) {
      if (rawHref.includes('localhost') || rawHref.includes('127.0.0.1')) {
        localhostLinks.push(`${normSource}: ${rawHref}`);
      }
      continue;
    }

    totalLinks++;

    // Check leading slash
    if (rawHref.startsWith('/') && !rawHref.startsWith('//')) {
      leadingSlashLinks.push(`${normSource}: ${rawHref}`);
    }

    // Split target file and anchor
    const [pathPart, anchorPart] = rawHref.split('#');

    let targetFile = normSource;
    if (pathPart && pathPart !== '') {
      // Remove query string if any
      const cleanPath = pathPart.split('?')[0];
      if (cleanPath) {
        let resolved = path.resolve(dir, cleanPath);
        if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
          resolved = path.join(resolved, 'index.html');
        }
        targetFile = path.relative('.', resolved).replace(/\\/g, '/');
      }
    }

    if (anchorPart) {
      const ids = fileIds.get(targetFile);
      if (!ids || !ids.has(anchorPart)) {
        // Special case: empty or common browser anchors like # or #top
        if (anchorPart !== 'top' && anchorPart !== '') {
          brokenAnchors.push(`${normSource} -> ${rawHref} (id #${anchorPart} not found in ${targetFile})`);
        }
      }
    }
  }
}

console.log(`Verified ${totalLinks} internal links across ${files.length} HTML files.`);
console.log(`Leading slash links: ${leadingSlashLinks.length ? leadingSlashLinks.join(', ') : '0 (None)'}`);
console.log(`Localhost links: ${localhostLinks.length ? localhostLinks.join(', ') : '0 (None)'}`);
console.log(`Broken anchors: ${brokenAnchors.length ? brokenAnchors.join('\n') : '0 (None)'}`);
