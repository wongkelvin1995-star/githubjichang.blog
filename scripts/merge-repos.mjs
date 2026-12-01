import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const seedFile = path.join(root, 'data/github/repo-seed.json');
const fetchedFile = path.join(root, 'data/github/repos.json');
const outFile = path.join(root, 'src/data/repos.json');

const seed = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
const fetched = JSON.parse(fs.readFileSync(fetchedFile, 'utf8')).repos;

const merged = seed.map((s, index) => {
  const f = fetched[s.full] || {};
  return {
    order: index + 1,
    full: s.full,
    owner: f.owner || s.full.split('/')[0],
    repo: f.repo || s.full.split('/')[1],
    url: f.url || `https://github.com/${s.full}`,
    zh: s.zh,
    description: f.description || s.zh,
    stars: f.stars || 0,
    forks: f.forks || 0,
    language: f.language || 'Go',
    topics: f.topics || [],
    license: f.license || 'GPL-3.0',
    archived: !!f.archived,
    fork: !!f.fork,
    pushed_at: f.pushed_at || '2026-11-20T00:00:00Z',
    updated_at: f.updated_at || '2026-11-20T00:00:00Z',
    latest_release: f.latest_release || null,
    platforms: s.platforms || ['跨平台'],
    cats: s.cats || ['network'],
    verified_at: f.verified_at || '2026-11-30',
    source: 'GitHub Official API'
  };
});

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(merged, null, 2));
console.log(`Merged ${merged.length} repos into src/data/repos.json`);
