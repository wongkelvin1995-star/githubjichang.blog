// Fetch real GitHub repository metadata via the public GitHub REST API.
// Token (optional) is read ONLY from the server-side environment variable GITHUB_TOKEN
// and is never written into the generated site.
// Results are cached in data/github/repos.json; on failure, cached values are kept.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const seedFile = path.join(root, 'data/github/repo-seed.json');
const cacheFile = path.join(root, 'data/github/repos.json');
const seed = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : { repos: {} };
const token = process.env.GITHUB_TOKEN;
const headers = { 'Accept': 'application/vnd.github+json', 'User-Agent': 'githubjichang-blog-almanac', 'X-GitHub-Api-Version': '2022-11-28' };
if (token) headers.Authorization = `Bearer ${token}`;
const today = new Date().toISOString().slice(0, 10);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = [];

async function gh(url) {
  const res = await fetch(url, { headers });
  const remaining = res.headers.get('x-ratelimit-remaining');
  if (!res.ok) throw Object.assign(new Error(`${res.status} ${url}`), { status: res.status, remaining });
  return { data: await res.json(), remaining: Number(remaining) };
}

function pick(r) {
  return {
    full: r.full_name, owner: r.owner?.login, repo: r.name, url: r.html_url,
    description: r.description || '', stars: r.stargazers_count, forks: r.forks_count,
    language: r.language || '', topics: r.topics || [], license: r.license?.spdx_id || r.license?.name || '',
    archived: !!r.archived, fork: !!r.fork, parent: r.parent?.full_name || '',
    pushed_at: r.pushed_at, updated_at: r.updated_at, created_at: r.created_at,
    open_issues: r.open_issues_count, default_branch: r.default_branch,
  };
}

const results = {};
const wanted = seed.map((s) => s.full);
// 1) Batch via Search API (repo: qualifiers are OR-ed)
const batches = []; let cur = [];
for (const f of wanted) {
  const q = [...cur, f].map((x) => `repo:${x}`).join(' ');
  if (q.length > 240) { batches.push(cur); cur = [f]; } else cur.push(f);
}
if (cur.length) batches.push(cur);
for (const b of batches) {
  const q = encodeURIComponent(b.map((x) => `repo:${x}`).join(' '));
  try {
    const { data } = await gh(`https://api.github.com/search/repositories?q=${q}&per_page=100`);
    for (const item of data.items) results[item.full_name.toLowerCase()] = pick(item);
    log.push(`search ok: ${b.length} requested, ${data.items.length} returned`);
  } catch (e) { log.push(`search failed: ${e.message}`); }
  await sleep(7000);
}
// 2) Direct lookups for anything missing (handles renamed/redirected repos)
for (const f of wanted) {
  if (results[f.toLowerCase()]) continue;
  try {
    const { data } = await gh(`https://api.github.com/repos/${f}`);
    results[f.toLowerCase()] = pick(data);
    log.push(`direct ok: ${f} -> ${data.full_name}`);
  } catch (e) { log.push(`direct failed: ${f} (${e.message})`); }
}
// 3) Latest release (core rate limit permitting)
let remaining = 999;
for (const f of wanted) {
  const r = results[f.toLowerCase()];
  if (!r) continue;
  if (remaining < 3) { r.latest_release = cache.repos[f]?.latest_release ?? null; r.release_note = 'rate-limit: kept cached value'; continue; }
  try {
    const out = await gh(`https://api.github.com/repos/${r.full}/releases/latest`);
    remaining = out.remaining;
    r.latest_release = { tag: out.data.tag_name, name: out.data.name, published_at: out.data.published_at, url: out.data.html_url };
  } catch (e) {
    if (e.remaining !== undefined && e.remaining !== null) remaining = Number(e.remaining);
    r.latest_release = e.status === 404 ? { none: true } : (cache.repos[f]?.latest_release ?? null);
  }
}
// Merge into cache
for (const s of seed) {
  const r = results[s.full.toLowerCase()];
  if (r) cache.repos[s.full] = { ...r, verified_at: today, source: 'api.github.com' };
  else if (cache.repos[s.full]) cache.repos[s.full].stale = true;
}
cache.generated_at = new Date().toISOString();
cache.log = log;
fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
console.log(log.join('\n'));
console.log(`repos cached: ${Object.keys(cache.repos).length} / seed ${seed.length}`);
