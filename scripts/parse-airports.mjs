// Parse user-provided airport brand MD files (data/airports/*.md) into src/data/airports.json
// Rules: affiliate links, prices and promo codes are copied verbatim; nothing is invented.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'data/airports');
const outFile = path.join(root, 'src/data/airports.json');
const reportFile = path.join(root, 'data/airports/_parse-report.json');

const SLUGS = { '01': 'lingdongyun', '02': 'muguang', '03': 'weifeng', '04': 'feimaoyun', '05': 'dalaoyun', '06': 'flyv', '07': 'langwang', '08': 'yinxingren', '09': 'tiziyun', '10': 'wuyou', '11': 'firefly', '12': 'quanqiuyun', '13': 'lingmao', '14': 'flashleap', '15': 'kuajieyun', '16': 'sogoyun', '17': 'u1s1', '18': 'v2yun' };

const files = fs.readdirSync(dir).filter((f) => /^\d\d_.+\.md$/.test(f) && !f.startsWith('00_')).sort();
const indexMd = fs.readFileSync(path.join(dir, files.length ? fs.readdirSync(dir).find((f) => f.startsWith('00_')) : ''), 'utf8');
const rankByName = {};
for (const line of indexMd.split(/\r?\n/)) {
  const m = line.match(/^\|(\d+)\|(\d+)\|([^|]+)\|/);
  if (m) rankByName[m[3].trim()] = { order: +m[1], rank: +m[2] };
}

const clean = (s) => (s || '').replace(/\r/g, '').replace(/。。/g, '。').replace(/；。/g, '。').trim();
const num = (s) => { const m = String(s).replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : null; };

const brands = []; const report = { parsedAt: new Date().toISOString(), files: [], missing: [] };
for (const file of files) {
  const code = file.slice(0, 2);
  const md = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r/g, '');
  const title = md.match(/^# (.+?)｜/m)?.[1]?.trim();
  const sections = {};
  const parts = md.split(/^## (\d+)\. (.+)$/m);
  for (let i = 1; i < parts.length; i += 3) sections[+parts[i]] = { title: parts[i + 1].trim(), body: parts[i + 2].trim() };
  const S = (n) => clean(sections[n]?.body);
  const missing = [];
  for (let n = 1; n <= 36; n++) if (!sections[n]) missing.push(n);

  const s1 = S(1);
  const nameEn = s1.match(/英文\/别名：([^。；]+)/)?.[1]?.trim() || '';
  const affiliateUrl = S(6).match(/原始链接：`([^`]+)`/)?.[1] || S(6).match(/\((https?:\/\/[^)]+)\)/)?.[1] || '';
  const domain = S(5).match(/`([^`]+)`/)?.[1] || '';

  // Plans table (section 07)
  const plans = [];
  for (const line of (sections[7]?.body || '').split('\n')) {
    if (!line.startsWith('|') || /^\|---/.test(line) || line.includes('人民币整期价')) continue;
    const c = line.split('|').slice(1, -1).map((x) => x.trim());
    if (c.length < 6) continue;
    const price = num(c[1]);
    const cycle = c[2];
    const quota = c[3];
    const gb = num(quota);
    const conflict = /冲突|口径不明|见说明/.test(quota);
    plans.push({ name: c[0], priceText: c[1], price, cycle, quota, gb, monthlyEqText: c[4], perGbText: c[5], conflict, oneTime: cycle === '一次性', total: /总量/.test(quota) });
  }
  const s7 = sections[7]?.body || '';
  const cyclesIncluded = s7.match(/已收录付款类型：([^。]+)/)?.[1]?.split('、').map((x) => x.trim()) || [];
  const cyclesMissing = s7.match(/未取得明确报价的周期：([^，。]+)/)?.[1]?.split('、').map((x) => x.trim()) || [];
  const diffNote = clean(s7.match(/\*\*差异与限制：\*\*([\s\S]+)$/)?.[1]);

  // Lowest annual-equivalent monthly price: ONLY real annual plans, total ÷ 12
  const annual = plans.filter((p) => p.cycle === '年付' && p.price);
  annual.sort((a, b) => a.price - b.price);
  const minAnnual = annual[0] ? { plan: annual[0].name, total: annual[0].price, perMonth: Math.round((annual[0].price / 12) * 100) / 100, quota: annual[0].quota, conflict: annual[0].conflict } : null;
  const monthly = plans.filter((p) => p.cycle === '月付' && p.price);
  monthly.sort((a, b) => a.price - b.price);
  const minMonthly = monthly[0] ? { plan: monthly[0].name, price: monthly[0].price, quota: monthly[0].quota } : null;
  const quotaGbs = [...new Set(plans.filter((p) => !p.oneTime && p.gb && !p.conflict).map((p) => p.gb))].sort((a, b) => a - b);
  const maxGb = quotaGbs.length ? quotaGbs[quotaGbs.length - 1] : null;

  const s24 = S(24);
  const promo = s24.match(/`([^`]+)`/)?.[1] || '';
  const faqs = [];
  const f = (sections[33]?.body || '').split(/^### \d+\. /m).slice(1);
  for (const q of f) { const [qq, ...a] = q.split('\n'); faqs.push({ q: qq.trim(), a: clean(a.join('\n')) }); }
  const sources = [];
  for (const line of (sections[36]?.body || '').split('\n')) {
    const m = line.match(/^- (?:\[([^\]]+)\]\(([^)]+)\)(.*)|(.+?)：\[访问\]\(([^)]+)\)(.*))$/);
    if (m) {
      if (m[1]) sources.push({ label: m[1], url: m[2], note: clean(m[3]).replace(/^[（(]|[)）]。?$/g, '') });
      else sources.push({ label: m[4], url: m[5], note: clean(m[6]).replace(/^；/, '') });
    }
  }
  const verifiedAt = (sections[36]?.body || '').match(/检索日期：(\d{4}-\d{2}-\d{2})/)?.[1] || '';
  const keywords = (sections[34]?.body || '').split('\n').map((l) => l.match(/^\d+\. (.+)$/)?.[1]).filter(Boolean);
  const name = title;
  const r = rankByName[name] || {};

  const rec = {
    code, slug: SLUGS[code], file, name, nameEn, order: r.order ?? +code, rank: r.rank ?? null,
    affiliateUrl, domain, verifiedAt, status: '资料已核对（历史公开参考）',
    basic: S(1), intro: S(2), positioning: S(3), history: S(4), entrance: S(5), plans, cyclesIncluded, cyclesMissing, diffNote,
    oneTimeText: S(8), planAnalysis: S(9), valueText: S(10), nodes: S(11), lines: S(12), protocols: S(13), performance: S(14), peak: S(15),
    streaming: S(16), ai: S(17), gaming: S(18), clients: S(19), officialClient: S(20), thirdPartySub: S(21), devices: S(22), payment: S(23),
    promo, promoText: s24, advantages: S(25), weaknesses: S(26), suitable: S(27), notSuitable: S(28), reputation: S(29), refund: S(30),
    support: S(31), verdict: S(32), faqs, keywords, sources,
    minAnnual, minMonthly, quotaGbs, maxGb,
    hasClashMention: /clash/i.test(S(19) + S(21) + S(13)),
    hasSpeedRecord: /Mbps|ms/.test(S(14)),
    hasNodeRecord: /\d+个|共\d+/.test(S(11)) || /香港|日本|新加坡|美国/.test(S(11)),
  };
  for (const [k, v] of Object.entries({ affiliateUrl, nameEn, verifiedAt })) if (!v) missing.push(k);
  if (!plans.length) missing.push('plans');
  report.files.push({ file, slug: rec.slug, name, plans: plans.length, promo: promo || '(无)', affiliateUrl, minAnnual: minAnnual ? `${minAnnual.total}/12=${minAnnual.perMonth}` : '无年付记录', missing });
  brands.push(rec);
}
brands.sort((a, b) => a.order - b.order);
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(brands, null, 2));
fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
console.log(`airports parsed: ${brands.length}`);
for (const f of report.files) console.log(`${f.slug.padEnd(12)} plans=${f.plans} promo=${f.promo} annual=${f.minAnnual} ${f.missing.length ? 'MISSING:' + f.missing.join(',') : ''}`);
