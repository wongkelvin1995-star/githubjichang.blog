import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const reposFile = path.join(root, 'src/data/repos.json');
const repos = JSON.parse(fs.readFileSync(reposFile, 'utf8'));

console.log('=== 全站 GitHub 仓库版权与合规性扫描 ===');
console.log(`已收录仓库总数: ${repos.length}`);

const report = {
  total: repos.length,
  withLicense: 0,
  noLicense: [],
  archived: [],
  forks: [],
  licenseDistribution: {},
  sensitiveLeaks: [],
  riskRepos: [],
  normalRetained: 0,
  remediated: 0,
  removed: 0
};

for (const r of repos) {
  const lic = r.license ? String(r.license).trim() : '';
  if (!lic || lic === 'NOASSERTION' || lic === 'None' || lic === '未声明') {
    report.noLicense.push(r.full);
  } else {
    report.withLicense++;
    report.licenseDistribution[lic] = (report.licenseDistribution[lic] || 0) + 1;
  }

  if (r.archived) {
    report.archived.push({ full: r.full, note: '官方已归档（只读）' });
  }

  if (r.fork) {
    report.forks.push({ full: r.full, note: '社区派生 Fork 分支' });
  }
}

// Check sensitive files and patterns
const sensitivePatterns = [
  { name: 'GitHub Personal Access Token', regex: /ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/ },
  { name: 'Private Node Config URI', regex: /(?:vmess|vless|trojan|ss):\/\/[a-zA-Z0-9+=/@:.-]{25,}/ },
  { name: 'API Key Secret Pattern', regex: /api[_-]?secret\s*[:=]\s*['"][A-Za-z0-9_-]{16,}['"]/i }
];

function scanFiles(dir) {
  for (const f of fs.readdirSync(dir)) {
    if (f === 'node_modules' || f === '.git' || f === 'dist' || f === '.astro') continue;
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      scanFiles(p);
    } else if (/\.(json|md|astro|ts|mjs|js|html|txt)$/.test(f)) {
      const content = fs.readFileSync(p, 'utf8');
      for (const pat of sensitivePatterns) {
        if (pat.regex.test(content)) {
          report.sensitiveLeaks.push({ file: path.relative(root, p), pattern: pat.name });
        }
      }
    }
  }
}

scanFiles(root);

console.log('许可证统计:', JSON.stringify(report.licenseDistribution, null, 2));
console.log('无显式许可证仓库:', report.noLicense);
console.log('归档仓库:', report.archived.map(x => x.full));
console.log('Fork 分支仓库:', report.forks.map(x => x.full));
console.log('敏感数据泄露条目:', report.sensitiveLeaks.length);
