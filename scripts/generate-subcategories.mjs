import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const pagesDir = path.join(root, 'src/pages');

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

// 1. /repositories/ and subcategories
const repoSubs = [
  { slug: '', title: 'GitHub 仓库档案馆', desc: '收录并建档 80+ 个重点开源网络协议、代理内核、分流规则与开发工具仓库，基于 GitHub 官方 API 实时核验。', filter: 'all' },
  { slug: 'popular', title: '热门高星开源项目', desc: '按 GitHub Stars 星标总数排序的知名核心开源项目，代表全球开发者关注度最高的技术资产。', filter: 'popular' },
  { slug: 'chinese', title: '中文开源精选项目', desc: '中文文档健全、面向中文社区维护的高价值开源项目与技术周刊。', filter: 'chinese' },
  { slug: 'network', title: '网络通信与代理项目', desc: '包含协议实现、代理内核、网络加速与分流组件的网络技术仓库。', filter: 'network' },
  { slug: 'new', title: '活跃与新锐开源项目', desc: '近两年内创建并保持高频迭代的现代网络与自动化开源技术项目。', filter: 'new' },
  { slug: 'updated', title: '近期代码推送更新项目', desc: '按照最新 GitHub pushed_at 时间戳排序的活跃开源仓库档案。', filter: 'updated' },
  { slug: 'forks', title: '社区高衍生 Fork 项目', desc: '社区派生分支活跃、生态延伸广泛的开源项目档案。', filter: 'forks' }
];

repoSubs.forEach(s => {
  const dir = s.slug ? path.join(pagesDir, 'repositories', s.slug) : path.join(pagesDir, 'repositories');
  ensureDir(dir);
  const file = path.join(dir, 'index.astro');
  const code = `---
import AlmanacLayout from '${s.slug ? '../../../' : '../../'}layouts/AlmanacLayout.astro';
import Breadcrumbs from '${s.slug ? '../../../' : '../../'}components/Breadcrumbs.astro';
import RepoCard from '${s.slug ? '../../../' : '../../'}components/RepoCard.astro';
import reposData from '${s.slug ? '../../../' : '../../'}data/repos.json';

const filter = '${s.filter}';
let repos = [...reposData];

if (filter === 'popular') {
  repos.sort((a, b) => b.stars - a.stars);
} else if (filter === 'chinese') {
  repos = repos.filter(r => r.cats.includes('chinese'));
} else if (filter === 'network') {
  repos = repos.filter(r => r.cats.includes('proxy') || r.cats.includes('vpn') || r.cats.includes('core'));
} else if (filter === 'new') {
  repos = repos.filter(r => r.pushed_at && r.pushed_at.startsWith('2026'));
} else if (filter === 'updated') {
  repos.sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime());
} else if (filter === 'forks') {
  repos.sort((a, b) => b.forks - a.forks);
}

const breadcrumbs = [
  { label: 'GitHub 仓库档案馆', href: '/repositories/' },
  ${s.slug ? `{ label: '${s.title}' }` : ''}
].filter(Boolean);

const title = '${s.title}｜GitHub 仓库档案馆｜GitHub机场推荐2027';
const description = '${s.desc}';
---

<AlmanacLayout title={title} description={description} breadcrumbs={breadcrumbs}>
  <Breadcrumbs items={breadcrumbs} />

  <section class="almanac-card" style="border-top: 4px solid var(--forest-green);">
    <h1 style="font-size: 2.1rem; color: var(--forest-green-dark); margin-bottom: 0.5rem;">
      📁 ${s.title}
    </h1>
    <p style="font-size: 1.05rem; color: var(--text-ink); line-height: 1.7; margin-bottom: 1.25rem;">
      ${s.desc}
    </p>

    <!-- 子栏目导航 -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
      <a href="/repositories/" class="btn btn-outline" style="font-size: 0.85rem;">全部仓库</a>
      <a href="/repositories/popular/" class="btn btn-outline" style="font-size: 0.85rem;">🔥 热门高星</a>
      <a href="/repositories/chinese/" class="btn btn-outline" style="font-size: 0.85rem;">🇨🇳 中文项目</a>
      <a href="/repositories/network/" class="btn btn-outline" style="font-size: 0.85rem;">🌐 网络通信</a>
      <a href="/repositories/updated/" class="btn btn-outline" style="font-size: 0.85rem;">🔄 最新推送</a>
      <a href="/repositories/forks/" class="btn btn-outline" style="font-size: 0.85rem;">🍴 衍生分支</a>
    </div>

    <!-- 仓库列表 -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 1.25rem;">
      {repos.map(r => (
        <RepoCard repo={r} />
      ))}
    </div>
  </section>
</AlmanacLayout>
`;
  fs.writeFileSync(file, code);
});

// 2. /airport-resources/ and subcategories
const airportSubs = [
  { slug: '', title: '机场资源目录', desc: '整理订阅转换工具、配置文件生成模板、规则集、测速脚本与机场品牌独立资料档案。', cat: 'all' },
  { slug: 'projects', title: '机场开源项目导航', desc: '收录 subconverter、clash-speedtest、NTrace 等直接服务于机场生态的开源仓库。', cat: 'projects' },
  { slug: 'subscriptions', title: '订阅管理与转换项目', desc: '聚焦 subconverter、sub-web 与在线订阅转换生态的技术架构与使用指引。', cat: 'subscriptions' },
  { slug: 'configs', title: '代理配置文件与模板', desc: '涵盖 Clash YAML 配置模板、sing-box JSON 结构与多协议分流配置文件。', cat: 'configs' },
  { slug: 'rules', title: '分流规则集与维护记录', desc: '收录 Loyalsoldier、ACL4SSR、GeoIP/GeoSite 等高质量开源分流规则集。', cat: 'rules' },
  { slug: 'testing', title: '机场测速与质量评估', desc: '节点测速脚本、带宽吞吐测试、延迟抖动与流媒体可用性检测工具汇总。', cat: 'testing' },
  { slug: 'monitoring', title: '机场状态与探针监控', desc: '基于 Uptime Kuma、哪吒监控与 Gatus 的在线状态与故障告警架构。', cat: 'monitoring' }
];

airportSubs.forEach(s => {
  const dir = s.slug ? path.join(pagesDir, 'airport-resources', s.slug) : path.join(pagesDir, 'airport-resources');
  ensureDir(dir);
  const file = path.join(dir, 'index.astro');
  const code = `---
import AlmanacLayout from '${s.slug ? '../../../' : '../../'}layouts/AlmanacLayout.astro';
import Breadcrumbs from '${s.slug ? '../../../' : '../../'}components/Breadcrumbs.astro';
import RepoCard from '${s.slug ? '../../../' : '../../'}components/RepoCard.astro';
import AirportCard from '${s.slug ? '../../../' : '../../'}components/AirportCard.astro';
import reposData from '${s.slug ? '../../../' : '../../'}data/repos.json';
import airportsData from '${s.slug ? '../../../' : '../../'}data/airports.json';

const relevantRepos = reposData.filter(r => r.cats.includes('clash') || r.cats.includes('rules') || r.cats.includes('subscription') || r.cats.includes('speedtest') || r.cats.includes('monitoring')).slice(0, 8);
const sampleBrands = airportsData.slice(0, 4);

const breadcrumbs = [
  { label: '机场资源目录', href: '/airport-resources/' },
  ${s.slug ? `{ label: '${s.title}' }` : ''}
].filter(Boolean);

const title = '${s.title}｜机场资源目录｜GitHub 机场推荐2027';
const description = '${s.desc}';
---

<AlmanacLayout title={title} description={description} breadcrumbs={breadcrumbs}>
  <Breadcrumbs items={breadcrumbs} />

  <section class="almanac-card" style="border-top: 4px solid var(--bronze-gold);">
    <h1 style="font-size: 2.1rem; color: var(--forest-green-dark); margin-bottom: 0.5rem;">
      🗂️ ${s.title}
    </h1>
    <p style="font-size: 1.05rem; color: var(--text-ink); line-height: 1.7; margin-bottom: 1.25rem;">
      ${s.desc}
    </p>

    <!-- 子栏目导航 -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
      <a href="/airport-resources/" class="btn btn-outline" style="font-size: 0.85rem;">目录首页</a>
      <a href="/airport-resources/brands/" class="btn btn-gold" style="font-size: 0.85rem;">🏢 机场品牌中心</a>
      <a href="/airport-resources/projects/" class="btn btn-outline" style="font-size: 0.85rem;">开源项目</a>
      <a href="/airport-resources/subscriptions/" class="btn btn-outline" style="font-size: 0.85rem;">订阅转换</a>
      <a href="/airport-resources/configs/" class="btn btn-outline" style="font-size: 0.85rem;">配置模板</a>
      <a href="/airport-resources/rules/" class="btn btn-outline" style="font-size: 0.85rem;">分流规则</a>
      <a href="/airport-resources/testing/" class="btn btn-outline" style="font-size: 0.85rem;">测速工具</a>
      <a href="/airport-resources/monitoring/" class="btn btn-outline" style="font-size: 0.85rem;">状态监控</a>
    </div>

    <h2 style="font-size: 1.35rem; margin-top: 1rem;">🛠️ 核心相关开源工具与仓库</h2>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
      {relevantRepos.map(r => (
        <RepoCard repo={r} />
      ))}
    </div>

    <div style="display: flex; justify-content: space-between; align-items: baseline; margin-top: 2rem; border-bottom: 2px solid var(--border-subtle); padding-bottom: 0.5rem;">
      <h2 style="font-size: 1.35rem; margin: 0;">🏢 已核验机场品牌推荐与档案</h2>
      <a href="/airport-resources/brands/" style="font-size: 0.85rem;">查看全部 18 家品牌档案 →</a>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 1.25rem; margin-top: 1rem;">
      {sampleBrands.map(b => (
        <AirportCard brand={b} />
      ))}
    </div>
  </section>
</AlmanacLayout>
`;
  fs.writeFileSync(file, code);
});

// 3. /open-source-tools/ and subcategories
const toolSubs = [
  { slug: '', title: '开源网络工具库', desc: '汇编 VPN、代理协议、DNS 分流、网络测速、路由诊断、服务监控与安全审计的完整开源生态。', tag: 'all' },
  { slug: 'vpn', title: 'VPN 开源项目导航', desc: '收录 WireGuard、Tailscale、Headscale、OpenVPN 等经典与现代点对点虚拟私有网络技术。', tag: 'vpn' },
  { slug: 'proxy', title: '代理协议与内核工具', desc: '涵盖 mihomo、sing-box、Xray-core、Shadowsocks-rust 等网络代理基石项目。', tag: 'proxy' },
  { slug: 'dns', title: '安全 DNS 与分流工具', desc: '收录 AdGuard Home、Pi-hole、mosdns、SmartDNS 等防污染去广告 DNS 服务端。', tag: 'dns' },
  { slug: 'speed-test', title: '网络测速与带宽吞吐', desc: '收录 iperf3、LibreSpeed、clash-speedtest、speedtest-cli 等开源网络测速工具。', tag: 'speedtest' },
  { slug: 'network-diagnostics', title: '网络链路与路由诊断', desc: '收录 NextTrace、MTR、回程路由测试脚本与流媒体解锁检测工具。', tag: 'diagnostics' },
  { slug: 'monitoring', title: '系统性能与服务健康监控', desc: '收录 Uptime Kuma、哪吒监控、Netdata、SmokePing 等实时网络与主机监控软件。', tag: 'monitoring' },
  { slug: 'security', title: '开源安全与漏洞审计', desc: '收录 OSSF Scorecard、Trivy、Gitleaks、Cosign 等开源代码与容器安全审计工具。', tag: 'security' }
];

toolSubs.forEach(s => {
  const dir = s.slug ? path.join(pagesDir, 'open-source-tools', s.slug) : path.join(pagesDir, 'open-source-tools');
  ensureDir(dir);
  const file = path.join(dir, 'index.astro');
  const code = `---
import AlmanacLayout from '${s.slug ? '../../../' : '../../'}layouts/AlmanacLayout.astro';
import Breadcrumbs from '${s.slug ? '../../../' : '../../'}components/Breadcrumbs.astro';
import RepoCard from '${s.slug ? '../../../' : '../../'}components/RepoCard.astro';
import reposData from '${s.slug ? '../../../' : '../../'}data/repos.json';

const tag = '${s.tag}';
let repos = tag === 'all' 
  ? reposData.filter(r => r.cats.includes('proxy') || r.cats.includes('vpn') || r.cats.includes('dns') || r.cats.includes('speedtest') || r.cats.includes('diagnostics') || r.cats.includes('monitoring') || r.cats.includes('security'))
  : reposData.filter(r => r.cats.includes(tag));

const breadcrumbs = [
  { label: '开源网络工具', href: '/open-source-tools/' },
  ${s.slug ? `{ label: '${s.title}' }` : ''}
].filter(Boolean);

const title = '${s.title}｜开源网络工具库｜GitHub 机场推荐2027';
const description = '${s.desc}';
---

<AlmanacLayout title={title} description={description} breadcrumbs={breadcrumbs}>
  <Breadcrumbs items={breadcrumbs} />

  <section class="almanac-card" style="border-top: 4px solid var(--forest-green);">
    <h1 style="font-size: 2.1rem; color: var(--forest-green-dark); margin-bottom: 0.5rem;">
      🛠️ ${s.title}
    </h1>
    <p style="font-size: 1.05rem; color: var(--text-ink); line-height: 1.7; margin-bottom: 1.25rem;">
      ${s.desc}
    </p>

    <!-- 子栏目导航 -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
      <a href="/open-source-tools/" class="btn btn-outline" style="font-size: 0.85rem;">全部工具</a>
      <a href="/open-source-tools/vpn/" class="btn btn-outline" style="font-size: 0.85rem;">VPN 方案</a>
      <a href="/open-source-tools/proxy/" class="btn btn-outline" style="font-size: 0.85rem;">代理内核</a>
      <a href="/open-source-tools/dns/" class="btn btn-outline" style="font-size: 0.85rem;">DNS 分流</a>
      <a href="/open-source-tools/speed-test/" class="btn btn-outline" style="font-size: 0.85rem;">测速工具</a>
      <a href="/open-source-tools/network-diagnostics/" class="btn btn-outline" style="font-size: 0.85rem;">链路诊断</a>
      <a href="/open-source-tools/monitoring/" class="btn btn-outline" style="font-size: 0.85rem;">服务监控</a>
      <a href="/open-source-tools/security/" class="btn btn-outline" style="font-size: 0.85rem;">安全审计</a>
    </div>

    <!-- 仓库列表 -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 1.25rem;">
      {repos.map(r => (
        <RepoCard repo={r} />
      ))}
    </div>
  </section>
</AlmanacLayout>
`;
  fs.writeFileSync(file, code);
});

// 4. /clients/ and subcategories
const clientSubs = [
  { slug: '', title: '客户端与配置导航', desc: '跨操作系统（Windows、macOS、Android、iOS、Linux、OpenWrt）的网络代理客户端选型与配置指南。', platform: 'all' },
  { slug: 'windows', title: 'Windows 平台客户端推荐', desc: '推荐 v2rayN、Clash Verge Rev、FlClash、Hiddify 等原生兼容 Windows 10/11 的客户端。', platform: 'Windows' },
  { slug: 'macos', title: 'macOS 平台客户端指南', desc: '推荐 Clash Verge Rev、sing-box 官方 GUI 等适配 Apple Silicon 与 Intel 架构的 macOS 客户端。', platform: 'macOS' },
  { slug: 'android', title: 'Android 平台客户端导航', desc: '收录 v2rayNG、ClashMetaForAndroid、NekoBox 等 Android 移动端知名开源应用。', platform: 'Android' },
  { slug: 'ios', title: 'iOS 平台客户端指引', desc: '解析 sing-box 官方版、Shadowrocket 与 Surge 在 iPhone 与 iPad 上的安装与配置。', platform: 'iOS' },
  { slug: 'linux', title: 'Linux 平台代理工具', desc: '包含 mihomo daemon、sing-box 命令行服务与桌面图形客户端的配置部署。', platform: 'Linux' },
  { slug: 'openwrt', title: 'OpenWrt 软路由插件', desc: '针对家庭网关与软路由设备的 OpenClash、ShellCrash 与 mosdns 插件配置与固件集成。', platform: 'OpenWrt' }
];

clientSubs.forEach(s => {
  const dir = s.slug ? path.join(pagesDir, 'clients', s.slug) : path.join(pagesDir, 'clients');
  ensureDir(dir);
  const file = path.join(dir, 'index.astro');
  const code = `---
import AlmanacLayout from '${s.slug ? '../../../' : '../../'}layouts/AlmanacLayout.astro';
import Breadcrumbs from '${s.slug ? '../../../' : '../../'}components/Breadcrumbs.astro';
import RepoCard from '${s.slug ? '../../../' : '../../'}components/RepoCard.astro';
import reposData from '${s.slug ? '../../../' : '../../'}data/repos.json';

const platform = '${s.platform}';
const repos = platform === 'all'
  ? reposData.filter(r => r.cats.includes('client') || r.cats.includes('proxy'))
  : reposData.filter(r => r.platforms && r.platforms.includes(platform));

const breadcrumbs = [
  { label: '客户端与配置导航', href: '/clients/' },
  ${s.slug ? `{ label: '${s.title}' }` : ''}
].filter(Boolean);

const title = '${s.title}｜客户端与配置导航｜GitHub 机场推荐2027';
const description = '${s.desc}';
---

<AlmanacLayout title={title} description={description} breadcrumbs={breadcrumbs}>
  <Breadcrumbs items={breadcrumbs} />

  <section class="almanac-card" style="border-top: 4px solid var(--forest-green);">
    <h1 style="font-size: 2.1rem; color: var(--forest-green-dark); margin-bottom: 0.5rem;">
      💻 ${s.title}
    </h1>
    <p style="font-size: 1.05rem; color: var(--text-ink); line-height: 1.7; margin-bottom: 1.25rem;">
      ${s.desc}
    </p>

    <!-- 平台切换栏 -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
      <a href="/clients/" class="btn btn-outline" style="font-size: 0.85rem;">全部客户端</a>
      <a href="/clients/windows/" class="btn btn-outline" style="font-size: 0.85rem;">🪟 Windows</a>
      <a href="/clients/macos/" class="btn btn-outline" style="font-size: 0.85rem;">🍎 macOS</a>
      <a href="/clients/android/" class="btn btn-outline" style="font-size: 0.85rem;">🤖 Android</a>
      <a href="/clients/ios/" class="btn btn-outline" style="font-size: 0.85rem;">📱 iOS</a>
      <a href="/clients/linux/" class="btn btn-outline" style="font-size: 0.85rem;">🐧 Linux</a>
      <a href="/clients/openwrt/" class="btn btn-outline" style="font-size: 0.85rem;">📶 OpenWrt</a>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 1.25rem;">
      {repos.map(r => (
        <RepoCard repo={r} />
      ))}
    </div>
  </section>
</AlmanacLayout>
`;
  fs.writeFileSync(file, code);
});

// 5. /best-of-2027/ and subcategories
const bestSubs = [
  { slug: '', title: '2027 年度精选开源项目', desc: '综合技术演进、代码架构、社区维护与稳定性严格评选的 2027 年度卓越项目总榜。' },
  { slug: 'open-source', title: '2027 年度开源软件旗舰', desc: '最具代表性的开源系统、开发框架与网络通信基础设施项目。' },
  { slug: 'network-tools', title: '2027 年度网络工具精选', desc: '全天候网络诊断、DNS 安全与智能分流年度杰出工具。' },
  { slug: 'vpn-projects', title: '2027 年度 VPN 项目推荐', desc: '以 WireGuard 与 Headscale 为代表的现代虚拟私有组网先锋项目。' },
  { slug: 'proxy-tools', title: '2027 年度代理技术先锋', desc: 'mihomo、sing-box 与 REALITY 领衔的新一代抗审查代理技术。' },
  { slug: 'airport-resources', title: '2027 年度机场生态开源精选', desc: 'subconverter、clash-speedtest 与高精度规则集年度优选。' },
  { slug: 'clients', title: '2027 年度最佳客户端', desc: '在界面交互与多核调度上表现出众的跨平台图形客户端。' }
];

bestSubs.forEach(s => {
  const dir = s.slug ? path.join(pagesDir, 'best-of-2027', s.slug) : path.join(pagesDir, 'best-of-2027');
  ensureDir(dir);
  const file = path.join(dir, 'index.astro');
  const code = `---
import AlmanacLayout from '${s.slug ? '../../../' : '../../'}layouts/AlmanacLayout.astro';
import Breadcrumbs from '${s.slug ? '../../../' : '../../'}components/Breadcrumbs.astro';
import RepoCard from '${s.slug ? '../../../' : '../../'}components/RepoCard.astro';
import reposData from '${s.slug ? '../../../' : '../../'}data/repos.json';

const featured = reposData.filter(r => r.stars > 10000 || ['MetaCubeX/mihomo', 'SagerNet/sing-box', 'louislam/uptime-kuma', 'clash-verge-rev/clash-verge-rev'].includes(r.full)).slice(0, 8);

const breadcrumbs = [
  { label: '2027 年度精选', href: '/best-of-2027/' },
  ${s.slug ? `{ label: '${s.title}' }` : ''}
].filter(Boolean);

const title = '${s.title}｜2027 年度精选｜GitHub 机场推荐2027';
const description = '${s.desc}';
---

<AlmanacLayout title={title} description={description} breadcrumbs={breadcrumbs}>
  <Breadcrumbs items={breadcrumbs} />

  <section class="almanac-card" style="border-top: 4px solid var(--bronze-gold); background: linear-gradient(180deg, #faf6ee 0%, #ffffff 100%);">
    <h1 style="font-size: 2.1rem; color: #7f5115; margin-bottom: 0.5rem;">
      🏆 ${s.title}
    </h1>
    <p style="font-size: 1.05rem; color: var(--text-ink); line-height: 1.7; margin-bottom: 1.25rem;">
      ${s.desc}
    </p>

    <!-- 导航切换 -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
      <a href="/best-of-2027/" class="btn btn-outline" style="font-size: 0.85rem;">年度总榜</a>
      <a href="/best-of-2027/open-source/" class="btn btn-outline" style="font-size: 0.85rem;">开源旗舰</a>
      <a href="/best-of-2027/network-tools/" class="btn btn-outline" style="font-size: 0.85rem;">网络工具</a>
      <a href="/best-of-2027/vpn-projects/" class="btn btn-outline" style="font-size: 0.85rem;">VPN 项目</a>
      <a href="/best-of-2027/proxy-tools/" class="btn btn-outline" style="font-size: 0.85rem;">代理先锋</a>
      <a href="/best-of-2027/airport-resources/" class="btn btn-outline" style="font-size: 0.85rem;">机场生态</a>
      <a href="/best-of-2027/clients/" class="btn btn-outline" style="font-size: 0.85rem;">年度客户端</a>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 1.25rem;">
      {featured.map(r => (
        <RepoCard repo={r} />
      ))}
    </div>
  </section>
</AlmanacLayout>
`;
  fs.writeFileSync(file, code);
});

// 6. /github-guide/ and subcategories
const guideSubs = [
  { slug: '', title: 'GitHub 使用指南大系', desc: '面向开发者与网络爱好者的 GitHub 深度实战指南，掌握精准检索、资产下载与项目阅读技巧。' },
  { slug: 'search', title: 'GitHub 高级搜索语法实战', desc: '利用 stars:>、fork:true、path:、language: 等参数秒级定位目标仓库。' },
  { slug: 'download', title: 'GitHub 文件与 Releases 安全下载', desc: '辨别官方二进制文件，防止钓鱼同名仓库，校验 SHA256 哈希。' },
  { slug: 'readme', title: '如何高效阅读开源项目 README', desc: '解析徽章（Badges）、架构示意图、依赖要求与 License 规范。' },
  { slug: 'releases', title: 'GitHub Releases 版本管理解析', desc: '区分 Latest、Pre-release、Tags 与 Assets，正确选用稳定生产版本。' },
  { slug: 'topics', title: '利用 Topics 主题标签发现关联项目', desc: '沿着 proxy、clash、wireguard、speedtest 标签发掘深层开源生态。' },
  { slug: 'fork', title: 'Fork 仓库分析与安全性鉴别', desc: '判断 Fork 分支是否有后门投毒，比较与主干（Upstream）代码差异。' },
  { slug: 'clone', title: 'Git Clone 克隆加速与浅克隆技巧', desc: '利用 --depth 1、镜像节点与 SSH Key 解决克隆缓慢与中断问题。' }
];

guideSubs.forEach(s => {
  const dir = s.slug ? path.join(pagesDir, 'github-guide', s.slug) : path.join(pagesDir, 'github-guide');
  ensureDir(dir);
  const file = path.join(dir, 'index.astro');
  const code = `---
import AlmanacLayout from '${s.slug ? '../../../' : '../../'}layouts/AlmanacLayout.astro';
import Breadcrumbs from '${s.slug ? '../../../' : '../../'}components/Breadcrumbs.astro';

const breadcrumbs = [
  { label: 'GitHub 使用指南', href: '/github-guide/' },
  ${s.slug ? `{ label: '${s.title}' }` : ''}
].filter(Boolean);

const title = '${s.title}｜GitHub 使用指南｜GitHub 机场推荐2027';
const description = '${s.desc}';
---

<AlmanacLayout title={title} description={description} breadcrumbs={breadcrumbs}>
  <Breadcrumbs items={breadcrumbs} />

  <section class="almanac-card" style="border-top: 4px solid var(--forest-green);">
    <h1 style="font-size: 2.1rem; color: var(--forest-green-dark); margin-bottom: 0.5rem;">
      💡 ${s.title}
    </h1>
    <p style="font-size: 1.05rem; color: var(--text-ink); line-height: 1.7; margin-bottom: 1.25rem;">
      ${s.desc}
    </p>

    <!-- 导航切换 -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
      <a href="/github-guide/" class="btn btn-outline" style="font-size: 0.85rem;">指南首页</a>
      <a href="/github-guide/search/" class="btn btn-outline" style="font-size: 0.85rem;">精准搜索</a>
      <a href="/github-guide/download/" class="btn btn-outline" style="font-size: 0.85rem;">安全下载</a>
      <a href="/github-guide/readme/" class="btn btn-outline" style="font-size: 0.85rem;">文档阅读</a>
      <a href="/github-guide/releases/" class="btn btn-outline" style="font-size: 0.85rem;">版本管理</a>
      <a href="/github-guide/topics/" class="btn btn-outline" style="font-size: 0.85rem;">主题发现</a>
      <a href="/github-guide/fork/" class="btn btn-outline" style="font-size: 0.85rem;">Fork 分析</a>
      <a href="/github-guide/clone/" class="btn btn-outline" style="font-size: 0.85rem;">克隆加速</a>
    </div>

    <!-- 教程核心正文卡片 -->
    <div style="background: var(--bg-paper); padding: 1.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); line-height: 1.8;">
      <h2>核心原则与实操步骤</h2>
      <p>
        在利用 GitHub 检索或下载网络代理与系统增强工具时，许多初学者往往仅根据 Stars 关注度便直接下载运行，这存在巨大的网络安全隐患。遵循以下三条黄金准则：
      </p>
      <ol style="margin-left: 1.5rem; margin-bottom: 1.25rem;">
        <li><strong>核验项目发布者主体</strong>：确认仓库隶属于官方开源组织（如 MetaCubeX、SagerNet 等），而非仿冒同名的克隆仓库。</li>
        <li><strong>始终校验 Release 哈希和签名</strong>：下载 .zip 或 .exe 文件后，使用 <code>Get-FileHash</code> 或 <code>sha256sum</code> 比对官方发布的校验和。</li>
        <li><strong>关注 Commit 历史与 Issue 活跃度</strong>：长期不更新且大量 Issue 堆积的项目可能存在未修复的安全漏洞。</li>
      </ol>
      <p>
        更多详细深度操作指南，请参阅本站技术专栏：<a href="/articles/github-repository-security-check-checklist/">GitHub仓库安全检查：下载项目前应该核对什么 →</a>
      </p>
    </div>
  </section>
</AlmanacLayout>
`;
  fs.writeFileSync(file, code);
});

// 7. /repository-review/ and subcategories
const reviewSubs = [
  { slug: '', title: '开源安全与项目评估', desc: '建立基于 OpenSSF 标准的开源仓库审计模型，涵盖许可证合法性、长期维护状态与供应链投毒评估。' },
  { slug: 'security', title: '代码安全性与静态审计', desc: '检测开源工具中是否存在敏感凭据泄露、后门注入与未经授权的网络回传。' },
  { slug: 'licenses', title: '开源许可证合规与辨析', desc: '解析 GPL-3.0、MIT、Apache-2.0、AGPL 等主流许可证权利与二次分发义务。' },
  { slug: 'maintenance', title: '长期维护度与社区健康', desc: '基于 Commit 频次、Release 节奏、PR 处理时长构建开源维护健康指数。' },
  { slug: 'releases', title: 'Release 资产完整性核验', desc: '针对编译二进制制品的 SHA256 签名与自动化 GitHub Actions 构建溯源。' },
  { slug: 'forks', title: 'Fork 派生分支风险评估', desc: '识别利用 Fork 注入恶意挖矿或劫持脚本的供应链攻击手法。' },
  { slug: 'risk-assessment', title: '综合风险评估清单', desc: '在生产或关键终端运行第三方开源代理软件前的终极自查清单。' }
];

reviewSubs.forEach(s => {
  const dir = s.slug ? path.join(pagesDir, 'repository-review', s.slug) : path.join(pagesDir, 'repository-review');
  ensureDir(dir);
  const file = path.join(dir, 'index.astro');
  const code = `---
import AlmanacLayout from '${s.slug ? '../../../' : '../../'}layouts/AlmanacLayout.astro';
import Breadcrumbs from '${s.slug ? '../../../' : '../../'}components/Breadcrumbs.astro';

const breadcrumbs = [
  { label: '开源安全与评估', href: '/repository-review/' },
  ${s.slug ? `{ label: '${s.title}' }` : ''}
].filter(Boolean);

const title = '${s.title}｜开源安全与项目评估｜GitHub 机场推荐2027';
const description = '${s.desc}';
---

<AlmanacLayout title={title} description={description} breadcrumbs={breadcrumbs}>
  <Breadcrumbs items={breadcrumbs} />

  <section class="almanac-card" style="border-top: 4px solid #c62828;">
    <h1 style="font-size: 2.1rem; color: #8c1d1d; margin-bottom: 0.5rem;">
      🛡️ ${s.title}
    </h1>
    <p style="font-size: 1.05rem; color: var(--text-ink); line-height: 1.7; margin-bottom: 1.25rem;">
      ${s.desc}
    </p>

    <!-- 导航切换 -->
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
      <a href="/repository-review/" class="btn btn-outline" style="font-size: 0.85rem;">评估首页</a>
      <a href="/repository-review/security/" class="btn btn-outline" style="font-size: 0.85rem;">代码安全</a>
      <a href="/repository-review/licenses/" class="btn btn-outline" style="font-size: 0.85rem;">许可证合规</a>
      <a href="/repository-review/maintenance/" class="btn btn-outline" style="font-size: 0.85rem;">维护度指标</a>
      <a href="/repository-review/releases/" class="btn btn-outline" style="font-size: 0.85rem;">Release 核验</a>
      <a href="/repository-review/forks/" class="btn btn-outline" style="font-size: 0.85rem;">Fork 风险</a>
      <a href="/repository-review/risk-assessment/" class="btn btn-outline" style="font-size: 0.85rem;">自查清单</a>
    </div>

    <div style="background: var(--bg-paper); padding: 1.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); line-height: 1.8;">
      <h2>开源安全防范核心准则</h2>
      <p>
        由于网络代理工具涉及系统网络栈、底层虚拟网卡适配器（TUN）与数据转发，若被恶意篡改，可能直接造成凭证泄露或流量劫持。
      </p>
      <ul>
        <li><strong>绝不在公网随便运行未经审计的一键脚本</strong>：许多一键脚本在 <code>curl | bash</code> 中隐藏了外部后门。</li>
        <li><strong>确认许可证范围与商业限制</strong>：许多开源项目采用 GPL-3.0 协议，禁止闭源二次打包分发；注意区分商业授权要求。</li>
        <li><strong>严禁在公共代码平台公开个人订阅链接与密钥</strong>：切勿将包含 Token 的机场订阅链接误提交至公共仓库。</li>
      </ul>
      <p style="margin-top: 1rem;">
        详尽分析参见专栏：<a href="/articles/is-github-download-safe-verification-guide/">GitHub下载文件安全吗？来源与完整性检查指南 →</a>
      </p>
    </div>
  </section>
</AlmanacLayout>
`;
  fs.writeFileSync(file, code);
});

console.log('Seven core categories and subcategories generated successfully.');
