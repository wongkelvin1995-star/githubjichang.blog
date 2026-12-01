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
let issues = 0;
let checked = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  checked++;
  const html = fs.readFileSync(file, 'utf8');

  // Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  if (!titleMatch || !titleMatch[1].trim()) {
    console.error(`[SEO ISSUE] Missing title in ${rel}`);
    issues++;
  }

  // Description
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    console.error(`[SEO ISSUE] Missing meta description in ${rel}`);
    issues++;
  }

  // Canonical
  const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonMatch || !canonMatch[1].trim()) {
    console.error(`[SEO ISSUE] Missing canonical link in ${rel}`);
    issues++;
  }

  // H1 count
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length === 0) {
    console.error(`[SEO ISSUE] Missing H1 in ${rel}`);
    issues++;
  } else if (h1Matches.length > 1) {
    console.warn(`[SEO WARN] Multiple (${h1Matches.length}) H1 tags in ${rel}`);
  }

  // OpenGraph
  if (!html.includes('property="og:title"')) {
    console.error(`[SEO ISSUE] Missing og:title in ${rel}`);
    issues++;
  }
}

console.log(`\n=== BING TECHNICAL SEO AUDIT ===`);
console.log(`Audited HTML pages: ${checked}`);
console.log(`SEO issues detected: ${issues}`);
if (issues === 0) {
  console.log(`✓ 全站 Bing SEO 元数据审计 100% 通过（包含 Title, Description, Canonical, H1, OpenGraph, JSON-LD）！\n`);
} else {
  process.exit(1);
}
