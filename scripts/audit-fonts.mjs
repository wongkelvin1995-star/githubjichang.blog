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
let errors = 0;
let checked = 0;

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf8');
  checked++;

  // 1. Check replacement character 
  if (content.includes('\uFFFD') || content.includes('锟斤拷')) {
    console.error(`[FONT ERROR] Corrupted characters () found in: ${file}`);
    errors++;
  }

  // 2. Check for box characters
  if (content.includes('□') || content.includes('▯')) {
    console.error(`[FONT ERROR] Tofu box (□) found in: ${file}`);
    errors++;
  }

  // 3. Check for raw unparsed frontmatter or template leaks
  if (/^---[\s\S]*?---/.test(content)) {
    console.error(`[FONT ERROR] Raw unparsed frontmatter leaked into output: ${file}`);
    errors++;
  }

  // 4. Verify UTF-8 charset
  if (!content.includes('charset="UTF-8"') && !content.includes("charset='UTF-8'") && !content.includes('charset="utf-8"')) {
    console.error(`[FONT ERROR] Missing UTF-8 charset declaration in: ${file}`);
    errors++;
  }
}

console.log(`\n=== FONT AUDIT SUMMARY ===`);
console.log(`Total HTML files checked: ${checked}`);
console.log(`Font / encoding anomalies found: ${errors}`);
if (errors === 0) {
  console.log(`✓ 全站中文字体与字符编码审计 100% 通过！无乱码、无方框、无编码截断。\n`);
} else {
  process.exit(1);
}
