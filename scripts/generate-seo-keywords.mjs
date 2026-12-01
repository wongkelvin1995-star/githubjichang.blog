import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const cat1 = [ // 35: GitHub 机场核心
  "GitHub机场推荐", "GitHub机场推荐2027", "GitHub免费机场", "GitHub稳定机场推荐", "GitHub机场测速",
  "GitHub机场订阅", "GitHub节点订阅", "GitHub机场配置", "GitHub机场评测", "GitHub白嫖节点",
  "GitHub免费节点池", "GitHub机场导航", "GitHub科学上网项目", "GitHub翻墙工具", "GitHub代理项目大全",
  "GitHub机场汇总", "GitHub精选机场", "GitHub性价比机场", "GitHub高端专线机场", "GitHub游戏加速机场",
  "GitHub流媒体机场", "GitHub 4K秒开机场", "GitHub IPLC专线机场", "GitHub IEPL机场推荐", "GitHub BGP中转机场",
  "GitHub机场合集", "GitHub机场节点每日更新", "GitHub机场优惠码", "GitHub便宜机场推荐", "GitHub免流项目",
  "GitHub跨平台机场客户端", "GitHub路由器机场插件", "GitHub软路由机场配置", "GitHub Docker机场工具", "GitHub机场知识库"
];

const cat2 = [ // 35: GitHub 仓库与开源项目
  "GitHub开源项目推荐", "GitHub仓库推荐", "GitHub热门开源项目", "GitHub中文项目排行榜", "GitHub优质仓库导航",
  "GitHub网络开源项目", "GitHub精选项目目录", "GitHub仓库排行榜2027", "GitHub高星项目精选", "GitHub开发者必看项目",
  "GitHub工具类开源项目", "GitHub每日精选仓库", "GitHub趋势榜项目", "GitHub开源网络工具", "GitHub开源代理协议",
  "GitHub自建节点项目", "GitHub服务器测速脚本", "GitHub开源防火墙规则", "GitHub DNS分流项目", "GitHub开源网关工具",
  "GitHub内网穿透项目", "GitHub开源VPN服务器", "GitHub开源代理服务端", "GitHub网络加速项目", "GitHub开源路由系统",
  "GitHub OpenWrt固件项目", "GitHub网络安全开源工具", "GitHub开源蜜罐系统", "GitHub开源流量分析", "GitHub包管理开源工具",
  "GitHub自动化部署脚本", "GitHub容器化网络项目", "GitHub开源反向代理", "GitHub边缘计算项目", "GitHub开源协议栈"
];

const cat3 = [ // 35: Clash、订阅及配置
  "GitHub Clash项目", "GitHub Clash.Meta", "GitHub mihomo项目", "GitHub Clash客户端推荐", "GitHub Clash Verge Rev",
  "GitHub FlClash客户端", "GitHub OpenClash插件", "GitHub ShellCrash工具", "GitHub Clash订阅转换", "GitHub subconverter项目",
  "GitHub sub-web前端", "GitHub Clash规则集", "GitHub Loyalsoldier规则", "GitHub ACL4SSR规则", "GitHub Clash分流配置",
  "GitHub Clash配置文件下载", "GitHub Clash TUN模式设置", "GitHub Clash节点导入教程", "GitHub Clash更新订阅失败", "GitHub Clash Meta内核下载",
  "GitHub Clash Verge汉化教程", "GitHub Clash自动测速脚本", "GitHub Clash多订阅合并", "GitHub Clash去广告规则", "GitHub Clash流媒体分流",
  "GitHub Clash游戏规则配置", "GitHub Clash局域网共享代理", "GitHub Clash混合配置教程", "GitHub Clash覆写脚本", "GitHub Clash Meta外部控制面板",
  "GitHub metacubexd面板", "GitHub Yacd控制面板", "GitHub Clash Meta规则集格式", "GitHub Clash节点故障排查", "GitHub Clash桌面客户端对比"
];

const cat4 = [ // 35: VPN、代理与网络协议
  "GitHub VPN开源项目", "GitHub WireGuard开源项目", "GitHub WireGuard-Go", "GitHub wg-easy面板", "GitHub WireGuard配置生成",
  "GitHub Tailscale开源客户端", "GitHub Headscale自托管", "GitHub NetBird组网工具", "GitHub Nebula覆盖网络", "GitHub ZeroTier项目",
  "GitHub Shadowsocks-rust", "GitHub Shadowsocks-libev", "GitHub Shadowsocks客户端", "GitHub Xray-core项目", "GitHub Xray协议",
  "GitHub VLESS协议配置", "GitHub REALITY伪装协议", "GitHub XTLS核心技术", "GitHub v2ray-core项目", "GitHub VMess协议教程",
  "GitHub Trojan协议", "GitHub trojan-go项目", "GitHub Hysteria协议", "GitHub Hysteria2核心", "GitHub TUIC协议项目",
  "GitHub sing-box项目", "GitHub sing-box官方客户端", "GitHub sing-box配置指南", "GitHub sing-geosite规则", "GitHub NekoBox安卓版",
  "GitHub Hiddify多平台客户端", "GitHub OpenVPN官方源码", "GitHub IPsec VPN搭建脚本", "GitHub SOCKS5代理项目", "GitHub HTTP代理服务器源码"
];

const cat5 = [ // 25: 网络测速及诊断
  "GitHub网络测速工具", "GitHub开源测速项目", "GitHub Librespeed测速", "GitHub OpenSpeedTest", "GitHub speedtest-cli",
  "GitHub iperf3吞吐量测试", "GitHub speedtest-go", "GitHub Clash节点批量测速", "GitHub LiteSpeedTest工具", "GitHub网络诊断工具",
  "GitHub mtr路由追踪", "GitHub NextTrace开源版", "GitHub回程路由测试脚本", "GitHub流媒体解锁检测脚本", "GitHub Nmap扫描工具",
  "GitHub Uptime Kuma监控", "GitHub Gatus健康检查", "GitHub哪吒监控面板", "GitHub ServerStatus云探针", "GitHub Netdata性能监控",
  "GitHub SmokePing网络监控", "GitHub Prometheus黑盒探测", "GitHub网络丢包测试工具", "GitHub延迟抖动分析", "GitHub节点可用率监控"
];

const cat6 = [ // 15: 设备与客户端
  "GitHub Windows代理客户端", "GitHub macOS网络代理工具", "GitHub Android科学上网客户端", "GitHub iOS代理应用源码", "GitHub Linux代理客户端",
  "GitHub OpenWrt网络插件", "GitHub v2rayN最新版", "GitHub v2rayNG安卓下载", "GitHub Shadowsocks-Windows", "GitHub Clash安卓客户端",
  "GitHub GUI for SingBox", "GitHub多平台通用代理工具", "GitHub软路由翻墙配置", "GitHub电视盒子代理客户端", "GitHub Docker代理容器"
];

const cat7 = [ // 10: GitHub 安全及教程
  "GitHub仓库安全检查", "GitHub下载文件安全吗", "GitHub开源协议与许可证", "GitHub Release完整性校验", "GitHub Fork仓库安全性分析",
  "GitHub开源项目维护状态检查", "GitHub精准搜索技巧指南", "GitHub高效克隆与下载加速", "GitHub README文档深度解析", "GitHub项目风险评估清单"
];

const cat8 = [ // 10: 机场品牌及商业服务
  "2027精选机场品牌档案", "灵动云机场套餐与评测", "暮光加速机场评测与价格", "微风网络机场怎么样", "飞猫云机场优惠码",
  "飞V机场评测与线路分析", "浪网WaveNet机场套餐", "隐形人机场性价比分析", "梯子云LadderCloud折月价", "唯兔云V2云专线节点资料"
];

const allCats = [
  { name: "GitHub 机场核心关键词", list: cat1, intent: "信息搜寻/资源获取", type: "栏目/聚合页", target: "/airport-resources/" },
  { name: "GitHub 仓库与开源项目", list: cat2, intent: "技术探索/仓库发现", type: "档案馆/列表页", target: "/repositories/" },
  { name: "Clash、订阅及配置", list: cat3, intent: "配置实操/工具获取", type: "文章/工具导航", target: "/open-source-tools/proxy/" },
  { name: "VPN、代理与网络协议", list: cat4, intent: "协议学习/自建方案", type: "文章/专栏页", target: "/open-source-tools/vpn/" },
  { name: "网络测速及诊断", list: cat5, intent: "性能排查/状态监控", type: "工具页/对比表", target: "/open-source-tools/speed-test/" },
  { name: "设备与客户端", list: cat6, intent: "客户端下载/系统适配", type: "客户端导航页", target: "/clients/" },
  { name: "GitHub 安全及教程", list: cat7, intent: "安全防范/新手指导", type: "指南专栏", target: "/github-guide/" },
  { name: "机场品牌及商业服务", list: cat8, intent: "品牌调研/套餐比价", type: "品牌独立页", target: "/airport-resources/brands/" }
];

let counter = 1;
const keywords = [];

allCats.forEach((catGroup, groupIdx) => {
  catGroup.list.forEach((kw, kwIdx) => {
    const id = String(counter++).padStart(3, '0');
    const priority = kwIdx < 5 ? "P0 (核心聚焦)" : (kwIdx < 18 ? "P1 (重点覆盖)" : "P2 (长尾扩展)");
    let targetUrl = catGroup.target;
    if (groupIdx === 7 && kwIdx > 0) {
      const slugMap = ["", "lingdongyun", "muguang", "weifeng", "feimaoyun", "flyv", "langwang", "yinxingren", "tiziyun", "v2yun"];
      targetUrl = `/airport-resources/brands/${slugMap[kwIdx] || 'lingdongyun'}/`;
    }
    keywords.push({
      id,
      keyword: kw,
      group: catGroup.name,
      priority,
      intent: catGroup.intent,
      mainKeyword: catGroup.list[0],
      secondaryKeywords: [kw + "下载", kw + "教程", kw + "推荐2027"].slice(0, 2),
      targetUrl,
      pageType: catGroup.type,
      contentStatus: "已建设并上线",
      bingStatus: "待提交/待抓取"
    });
  });
});

const outJson = path.join(root, 'data/seo/keyword-map.json');
const outMd = path.join(root, 'content/seo/keyword-map.md');

fs.mkdirSync(path.dirname(outJson), { recursive: true });
fs.mkdirSync(path.dirname(outMd), { recursive: true });

fs.writeFileSync(outJson, JSON.stringify(keywords, null, 2));

let mdContent = `# 2027 GitHub 机场推荐与开源网络资源目录 · 200 个 Bing SEO 关键词规划管理表

> 编制日期：2026-11-30  
> 目标搜索引擎：Bing (桌面与移动端)  
> 搜索意图聚类原则：一个高质量权威页面覆盖同一聚类意图，避免关键词自我蚕食与薄内容重复页。  
> 总词数：${keywords.length} 个（8 大核心领域）

---

## 目录与分类统计

| 领域编号 | 分类名称 | 关键词数量 | 主要覆盖页面类型 | 核心意图 |
|---|---|---|---|---|
| 01 | GitHub 机场核心关键词 | 35 | 机场资源目录 / 专题聚合页 | 搜索入口、资源发掘 |
| 02 | GitHub 仓库与开源项目 | 35 | 仓库档案馆 / 分类索引 | 技术开源、代码检索 |
| 03 | Clash、订阅及配置 | 35 | 工具导航 / 格式转换 / 规则合集 | 软件配置、订阅转换 |
| 04 | VPN、代理与网络协议 | 35 | 协议解析 / 核心仓库 / 自建工具 | 协议调研、技术实现 |
| 05 | 网络测速及诊断 | 25 | 测速工具 / 路由分析 / 状态探针 | 性能监控、线路测试 |
| 06 | 设备与客户端 | 15 | 客户端导航（Win/Mac/iOS/Android/OpenWrt） | 设备适配、安装指南 |
| 07 | GitHub 安全及教程 | 10 | 安全审计 / 许可证检查 / 检索指南 | 开源安全、新手避坑 |
| 08 | 机场品牌及商业服务 | 10 | 品牌独立档案 / 价格对比表 | 真实品牌、套餐查询 |

---

## 200 个关键词全量清单与映射表

| 编号 | 关键词 | 所属领域 | 优先级 | 搜索意图 | 目标 URL | 页面类型 | 内容状态 |
|---|---|---|---|---|---|---|---|
`;

keywords.forEach(k => {
  mdContent += `| ${k.id} | ${k.keyword} | ${k.group} | ${k.priority} | ${k.intent} | \`${k.targetUrl}\` | ${k.pageType} | ${k.contentStatus} |\n`;
});

fs.writeFileSync(outMd, mdContent);
console.log(`Generated ${keywords.length} keywords in JSON and Markdown.`);
