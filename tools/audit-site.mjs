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
for (const p of files) {
  const c = fs.readFileSync(p, 'utf8');
  const rel = p.replace(/\\/g, '/');
  const css = (c.match(/<link\s+[^>]*rel=["']stylesheet["'][^>]*>/gi) || [])
    .map(t => (t.match(/href=["']([^"']+)["']/) || [])[1])
    .filter(Boolean)
    .filter(x => !x.includes('fonts'));
  const js = (c.match(/<script\s+[^>]*src=["']([^"']+)["'][^>]*>/gi) || [])
    .map(t => (t.match(/src=["']([^"']+)["']/) || [])[1])
    .filter(Boolean)
    .filter(x => !x.includes('tailwind'));
  console.log(`${rel}:
  CSS: ${css.join(', ')}
  JS: ${js.join(', ')}`);
}
