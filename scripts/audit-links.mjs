import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');

if (!fs.existsSync(distDir)) {
  console.error('dist directory does not exist. Run npm run build first.');
  process.exit(1);
}

function findHtmlFiles(dir, list = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) findHtmlFiles(p, list);
    else if (f.endsWith('.html')) list.push(p);
  }
  return list;
}

const htmlFiles = findHtmlFiles(distDir);
const validPaths = new Set();

for (const f of htmlFiles) {
  let rel = '/' + path.relative(distDir, f).replace(/\\/g, '/');
  if (rel === '/index.html') rel = '/';
  else if (rel.endsWith('/index.html')) rel = rel.replace(/\/index\.html$/, '/');
  validPaths.add(rel);
}

let brokenLinks = 0;
let checkedLinks = 0;

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const hrefMatches = content.matchAll(/href=["'](\/[^"'#?]*)/g);

  for (const match of hrefMatches) {
    let target = match[1];
    checkedLinks++;

    // static assets
    if (target.startsWith('/sitemap.xml') || target.startsWith('/robots.txt') || target.endsWith('.css') || target.endsWith('.js') || target.endsWith('.txt')) {
      continue;
    }

    if (!target.endsWith('/')) target += '/';

    if (!validPaths.has(target)) {
      console.error(`[BROKEN LINK] in ${path.relative(distDir, file)}: target "${target}" does not exist`);
      brokenLinks++;
    }
  }
}

console.log(`\n=== INTERNAL LINKS INTEGRITY AUDIT ===`);
console.log(`Internal links scanned: ${checkedLinks}`);
console.log(`Broken internal links detected: ${brokenLinks}`);
if (brokenLinks === 0) {
  console.log(`✓ 全站站内内部链接审计 100% 通过！无死链、无错误跳转。\n`);
} else {
  process.exit(1);
}
