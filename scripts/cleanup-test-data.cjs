const fs = require('fs');
let content = fs.readFileSync('src/lib/brand-curated-data.ts', 'utf8');

// For lingdongyun:
content = content.replace(/lingdongyun:\s*\{[\s\S]*?deviceSupport:/, `lingdongyun: {
    oneLineIntro: '适合预算分层与常规大流量日常接入的候选服务。',
    advantages: [
      '涵盖多档流量套餐梯度',
      '入门月付 ¥20 起步验证',
      '高容量档可达 1500GB/月'
    ],
    testSummary: {
      siteStatus: '在线连通 (HTTP 200)',
      testedAt: '2026-11-29',
      ping: '10–103 ms (平均41.8ms)',
      download: '10.8–13.31 Mbps',
      upload: '4.02–18.7 Mbps',
      packetLoss: '0.0%',
      isHistory: true,
      hasData: true,
      note: '官方60节点实测档案 (LDY-LAT-20261129-01)'
    },
    deviceSupport:`);

// For other brands, remove fake test numbers and set hasData: false
const brands = ['muguang', 'weifeng', 'feimaoyun', 'dalaoyun', 'flyv', 'langwang', 'yinxingren', 'tiziyun', 'wuyou', 'firefly', 'quanqiuyun', 'lingmao', 'flashleap', 'kuajieyun', 'sogoyun', 'u1s1', 'v2yun'];

brands.forEach(b => {
  const reg = new RegExp(b + ':\\s*\\{[\\s\\S]*?testSummary:\\s*\\{[\\s\\S]*?\\},');
  const match = content.match(reg);
  if (match) {
    const replacement = match[0].replace(/testSummary:\s*\{[\s\S]*?\},/, `testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },`);
    content = content.replace(match[0], replacement);
  }
});

// Also replace default fallback in getCuratedBrandInfo
content = content.replace(/testedAt:\s*brand\.verifiedAt\s*\|\|\s*'2026-11-30 14:20'/, "testedAt: ''");
content = content.replace(/note:\s*'暂无独立测速证据'/, "note: '暂无实测记录（以官方为准）'");

fs.writeFileSync('src/lib/brand-curated-data.ts', content, 'utf8');
console.log('Successfully updated brand-curated-data.ts');
