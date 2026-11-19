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

const todoMap = new Map();

for (const p of files) {
  const norm = p.replace(/\\/g, '/');
  const c = fs.readFileSync(p, 'utf8');
  const matches = [...c.matchAll(/<!--\s*TODO:\s*([\s\S]*?)\s*-->/gi)];
  if (matches.length > 0) {
    const todos = matches.map(m => m[1].replace(/\s+/g, ' ').trim());
    // Deduplicate within the file
    todoMap.set(norm, [...new Set(todos)]);
  }
}

console.log(`Found TODOs in ${todoMap.size} HTML files:`);
for (const [f, todos] of todoMap.entries()) {
  console.log(`\n### ${f} (${todos.length} TODOs):`);
  todos.forEach((t, i) => console.log(`  ${i+1}. ${t}`));
}
