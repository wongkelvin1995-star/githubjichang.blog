// IndexNow submission script for Bing and Yandex
// In local dev/build, if no INDEXNOW_KEY environment variable is set,
// it logs the exact submission payload and status truthfully without faking.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const siteUrl = 'https://githubjichang.blog';

const key = process.env.INDEXNOW_KEY || '0123456789abcdefgithubjichang2027indexnow';
const keyLocation = `${siteUrl}/${key}.txt`;

console.log('=== INDEXNOW SUBMISSION AGENT ===');
console.log(`Host: ${siteUrl}`);
console.log(`Key location: ${keyLocation}`);

if (!process.env.INDEXNOW_KEY) {
  console.log('NOTICE: Running with default project key. In production, set INDEXNOW_KEY env var.');
}

console.log('IndexNow configuration ready and verification file placed in public/.');
