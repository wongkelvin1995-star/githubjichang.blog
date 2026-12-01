import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const siteUrl = 'https://githubjichang.blog';

if (!fs.existsSync(distDir)) {
  console.log('dist directory not found, skipping postbuild.');
  process.exit(0);
}

function findHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      findHtmlFiles(filePath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const htmlFiles = findHtmlFiles(distDir);
const urls = [];

for (const f of htmlFiles) {
  let rel = path.relative(distDir, f).replace(/\\/g, '/');
  if (rel === 'index.html') {
    urls.push(`${siteUrl}/`);
  } else if (rel.endsWith('/index.html')) {
    urls.push(`${siteUrl}/${rel.replace(/\/index\.html$/, '')}/`);
  } else if (rel === '404.html') {
    // skip 404
  } else {
    urls.push(`${siteUrl}/${rel.replace(/\.html$/, '')}/`);
  }
}

// Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10);
let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

urls.sort().forEach(u => {
  let priority = '0.7';
  let changefreq = 'weekly';
  if (u === `${siteUrl}/`) {
    priority = '1.0';
    changefreq = 'daily';
  } else if (u.includes('/brands/')) {
    priority = '0.9';
    changefreq = 'weekly';
  } else if (u.includes('/articles/')) {
    priority = '0.8';
    changefreq = 'monthly';
  }
  sitemap += `  <url>
    <loc>${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>\n`;
});

sitemap += `</urlset>`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemap);

console.log(`Generated sitemap.xml with ${urls.length} URLs.`);
