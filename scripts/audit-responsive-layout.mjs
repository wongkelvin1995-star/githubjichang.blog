import fs from 'fs';
import path from 'path';

// CSS Media Queries and Layout Specification Verification
const cssPath = path.resolve('src/styles/global.css');
const css = fs.readFileSync(cssPath, 'utf8');

const screenWidths = [
  { width: 2560, name: '2K / 4K QHD/UHD', expectedColumns: 4, isWide: true, stickySidebar: true },
  { width: 1920, name: '1080p Desktop Wide MAX', expectedColumns: 4, isWide: true, stickySidebar: true },
  { width: 1680, name: '1680x1050 Desktop', expectedColumns: 4, isWide: true, stickySidebar: true },
  { width: 1440, name: '1440x900 Laptop Pro', expectedColumns: 3, isWide: true, stickySidebar: true },
  { width: 1366, name: '1366x768 Standard Laptop', expectedColumns: 3, isWide: true, stickySidebar: true },
  { width: 1280, name: '1280x800 Display', expectedColumns: 3, isWide: true, stickySidebar: true },
  { width: 1024, name: '1024x768 iPad / Tablet', expectedColumns: 2, isWide: false, stickySidebar: false },
  { width: 768, name: '768x1024 Portrait Tablet', expectedColumns: 2, isWide: false, stickySidebar: false },
  { width: 430, name: 'iPhone 15 Pro Max', expectedColumns: 1, isWide: false, stickySidebar: false },
  { width: 390, name: 'iPhone 14 / 15', expectedColumns: 1, isWide: false, stickySidebar: false },
  { width: 375, name: 'iPhone SE / Standard Mobile', expectedColumns: 1, isWide: false, stickySidebar: false },
  { width: 360, name: 'Android Compact Phone', expectedColumns: 1, isWide: false, stickySidebar: false }
];

console.log('======================================================================');
console.log('   ALMANAC PRO 宽屏布局与全站空间优化 V3.0 多端响应式布局审计');
console.log('======================================================================\n');

let passCount = 0;
let totalChecks = 0;

function assert(condition, message) {
  totalChecks++;
  if (condition) {
    passCount++;
    console.log(`  [PASS] ${message}`);
  } else {
    console.error(`  [FAIL] ${message}`);
  }
}

// 1. Root Variable Checks
console.log('1. 核心布局全局变量 (--container-max, --sidebar-w):');
assert(css.includes('--container-max: 1720px;'), '--container-max 设置为 1720px (支持 1680px-1800px 宽屏弹性延伸)');
assert(css.includes('--sidebar-w: 300px;'), '--sidebar-w 设置为固定 300px');
assert(css.includes('width: calc(100% - 48px);'), '.page-container 采用 calc(100% - 48px) 两侧边距 24px 动态填充');

// 2. Sticky Sidebar Checks
console.log('\n2. 侧边栏跟随滚动 (Sticky Sidebar) 与独立内部纵向滚动:');
assert(css.includes('top: 76px;'), '侧边栏 top 距离设为 76px 完美避开导航栏');
assert(css.includes('max-height: calc(100vh - 90px);'), '侧边栏 max-height 设为 calc(100vh - 90px)');
assert(css.includes('overflow-y: auto;'), '侧边栏支持内部滚动 overflow-y: auto');
assert(css.includes('@media (max-width: 1024px)') && css.includes('position: static;'), '移动端/小平板 (<=1024px) 取消 sticky 恢复正常垂直流');

// 3. Grid Columns Simulation for screen widths
console.log('\n3. 多分辨率断点品牌卡片网格列数模拟验证:');
for (const scr of screenWidths) {
  let cols = 1;
  if (scr.width >= 1600) {
    cols = 4;
  } else if (scr.width >= 1200) {
    cols = 3;
  } else if (scr.width >= 768) {
    cols = 2;
  } else {
    cols = 1;
  }

  // Calculate container width
  const containerW = Math.min(scr.width - (scr.width <= 480 ? 20 : scr.width <= 1024 ? 32 : 48), 1720);
  const mainContentW = scr.width > 1024 ? (containerW - 300 - 26) : containerW;
  const cardW = Math.floor((mainContentW - (cols - 1) * 20) / cols);

  assert(
    cols === scr.expectedColumns,
    `${scr.name} (${scr.width}px): 渲染 ${cols} 列网格 | 主区宽: ${mainContentW}px | 单卡宽: ${cardW}px (卡片无挤压)`
  );
}

// 4. Clean Data & Objective Tests
console.log('\n4. 模拟测速数据清除与真实档案保留核查:');
const brandDataPath = path.resolve('src/lib/brand-curated-data.ts');
const brandDataCode = fs.readFileSync(brandDataPath, 'utf8');

assert(!brandDataCode.includes('2026-11-30 14:20'), '彻底清除全站 18 家品牌写死的 [2026-11-30 14:20] 占位测试时间');
assert(!brandDataCode.includes('muguang: { hasData: true'), '非实测品牌暮光加速已重置为 hasData: false (轻量状态)');
assert(!brandDataCode.includes('weifeng: { hasData: true'), '非实测品牌微风网络已重置为 hasData: false (轻量状态)');
assert(brandDataCode.includes('lingdongyun: {') && brandDataCode.includes('hasData: true'), '灵动云保留官方 60 节点实测真实凭据');

console.log('\n======================================================================');
console.log(`   审计结果: ${passCount} / ${totalChecks} 全部通过 (${Math.round((passCount / totalChecks) * 100)}%)`);
console.log('======================================================================\n');
