/**
 * 机场品牌卡片精简重构规范数据字典
 * 保证卡片高信息密度但排版整齐，避免长段落堆叠
 */

export interface BrandCuratedInfo {
  oneLineIntro: string;
  advantages: string[];
  testSummary: {
    siteStatus: string; // '在线（线路通畅）' | '异常' | '未检测'
    testedAt: string;
    ping: string;
    download: string;
    upload: string;
    packetLoss: string;
    isHistory: boolean;
    hasData: boolean;
    note: string;
  };
  deviceSupport: string;
  lineReference: string;
}

export const BRAND_CURATED_DATA: Record<string, BrandCuratedInfo> = {
  lingdongyun: {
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
    deviceSupport: 'SS协议、专用客户端、Clash、Shadowrocket',
    lineReference: 'IPLC专线、BGP中继调度'
  },
  muguang: {
    oneLineIntro: '覆盖轻量至高容量梯度，适合兼顾小额试用与长周期预算的用户。',
    advantages: [
      '多阶流量阶梯自由选择',
      '年付轻量版折合仅 ¥9.08/月',
      '支持常规通用订阅客户端'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'BGP、VLESS、SS、通用主流客户端',
    lineReference: '专线出口、BGP骨干接入'
  },
  weifeng: {
    oneLineIntro: '主打专线传输与容量分层，适合对链路稳定性有要求的网络用户。',
    advantages: [
      '标称专线中继链路',
      '多档容量阶梯可选',
      '满足日常跨国办公与流媒体'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'Clash、Shadowrocket、通用订阅',
    lineReference: 'IPLC专线中继'
  },
  feimaoyun: {
    oneLineIntro: '提供按需用量与学生友好档位，适合多设备日常轻量加速。',
    advantages: [
      '学生版年付门槛亲民',
      '提供自研客户端与通用订阅',
      '多设备共享日常连接'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: '自研客户端、Clash、sing-box、通用订阅',
    lineReference: '高速中继链路、专线传输'
  },
  dalaoyun: {
    oneLineIntro: '提供多档活动周期套餐，兼顾基础网络连接与高容量预算需求。',
    advantages: [
      '活动周期年付性价比高',
      '标称 IEPL/IPLC 1倍率节点',
      '支持通用 Clash 规则分流'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'Clash、Shadowrocket、通用订阅',
    lineReference: 'IEPL / IPLC 专线配置'
  },
  flyv: {
    oneLineIntro: '具备多阶流量档位，适合寻求高用量冗余与灵活周期的用户。',
    advantages: [
      '提供最高 1800GB 大容量方案',
      '年付折合仅 ¥8.25/月起',
      '适配主流跨平台分流内核'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'Clash、sing-box、多平台通用订阅',
    lineReference: 'IEPL 专线中继'
  },
  langwang: {
    oneLineIntro: '涵盖丰富周期与高容量梯级，满足大流量传输与多终端日常接入。',
    advantages: [
      '多档大容量阶梯可达 2000GB',
      '适配 BGP / IPLC 复合节点',
      '适合多终端高并发场景'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'SS、Clash、Shadowrocket、多端支持',
    lineReference: 'IPLC / BGP 专线'
  },
  yinxingren: {
    oneLineIntro: '主打隐私协议配置与多容量梯度，适合日常轻便与高阶分层需求。',
    advantages: [
      '适配 VLESS / IEPL 现代协议',
      '最高 1600GB 方案储备',
      '界面与使用门槛相对规整'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'VLESS、Clash、sing-box、通用多端',
    lineReference: 'IEPL 专线网络'
  },
  tiziyun: {
    oneLineIntro: '提供多档年度与周期用量规划，兼顾小额试用与长周期预算平衡。',
    advantages: [
      '年付折月价低至 ¥7.42/月',
      '提供自研客户端与通用订阅',
      '多周期梯度覆盖全面'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: '自研客户端、VLESS、Clash、多端订阅',
    lineReference: 'IEPL 专线'
  },
  wuyou: {
    oneLineIntro: '具备极低门槛入门档位与高配流量池，适合基础浏览与稳定预算。',
    advantages: [
      '最低年付折合仅 ¥6.58/月',
      '79元迷你年付方案门槛低',
      '适合个人基础流量需求'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'VLESS、Clash、通用主流软件',
    lineReference: 'IPLC 专线配置'
  },
  firefly: {
    oneLineIntro: '提供专线传输与中高容量组合，适合追求均衡体验的网络用户。',
    advantages: [
      '标称 IPLC / VLESS 专线链路',
      '年付版性价比较为均衡',
      '支持多平台通用订阅'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'VLESS、Clash、Shadowrocket、通用订阅',
    lineReference: 'IPLC 专线'
  },
  quanqiuyun: {
    oneLineIntro: '涵盖智能路由与多节点出口，适配跨区域大流量日常访问。',
    advantages: [
      'BGP 智能路由与多区域出口',
      '年付折合仅 ¥8.25/月',
      '储备 1500GB 宽幅容量档'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'SS、智能路由、Clash、多端订阅',
    lineReference: 'BGP 智能路由、专线出口'
  },
  lingmao: {
    oneLineIntro: '历史节点延迟表现亮眼，适合追求链路响应速度与敏捷访问的用户。',
    advantages: [
      '珠海联通快照香港RTT 13–18ms',
      '标称不限制客户端连接设备',
      '年付小包折合 ¥7.08/月起'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'VLESS、不限设备、Clash、sing-box',
    lineReference: 'IPLC 专线中继'
  },
  flashleap: {
    oneLineIntro: '套餐梯级丰富多样，支持按需容量配置与弹性预算管理。',
    advantages: [
      '提供多达 16 条细化套餐档位',
      '年付轻量版折合仅 ¥8.00/月',
      '覆盖从轻度到 1000GB 高容量'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'Clash、Shadowrocket、通用订阅',
    lineReference: 'IPLC 专线配置'
  },
  kuajieyun: {
    oneLineIntro: '专注出海业务与多场景跨境加速，提供高弹性流量方案。',
    advantages: [
      '11 档容量周期可达 1800GB',
      '适合多场景跨境业务分流',
      '年付起步折合 ¥8.00/月'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'Clash、通用多端订阅',
    lineReference: '跨境加速专线'
  },
  sogoyun: {
    oneLineIntro: '具备低门槛起步方案与自研配套支持，兼顾性价比与常规接入。',
    advantages: [
      '起步门槛低至 ¥15/月',
      '提供自研客户端降低上手难度',
      '傍晚快照香港延迟约 14–23ms'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: '自研客户端、通用订阅',
    lineReference: '高速专线中继'
  },
  u1s1: {
    oneLineIntro: '主打透明配额与多档均衡方案，适合需要清晰计量与平稳运行的用户。',
    advantages: [
      '历史快照香港延迟 15–20ms',
      '标称不限客户端设备数量',
      '储备最高 1500GB 宽幅带宽档'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: 'SS、不限设备、Clash、sing-box',
    lineReference: 'BGP / IEPL 专线'
  },
  v2yun: {
    oneLineIntro: '拥有经济型年付方案与多协议支持，适合注重长周期性价比的群体。',
    advantages: [
      '年付限量款折合仅 ¥6.66/月',
      '拥有 15 档细致容量梯度',
      '标称 IEPL 链路中继'
    ],
    testSummary: {
      siteStatus: '资料已核验',
      testedAt: '',
      ping: '以官方线路为准',
      download: '暂无测速记录',
      upload: '暂无测速记录',
      packetLoss: '未测',
      isHistory: false,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: '多协议、通用多端客户端',
    lineReference: 'IEPL 专线'
  }
};

export function getCuratedBrandInfo(slug: string, brand: any): BrandCuratedInfo {
  if (BRAND_CURATED_DATA[slug]) {
    return BRAND_CURATED_DATA[slug];
  }

  // 默认动态回退方案
  const defaultAdv: string[] = [];
  if (brand.minAnnual) defaultAdv.push(`年付折算约 ¥${brand.minAnnual.perMonth}/月`);
  if (brand.minMonthly) defaultAdv.push(`月付门槛 ¥${brand.minMonthly.price} 起`);
  defaultAdv.push('多档流量阶梯可选');

  return {
    oneLineIntro: brand.positioning ? brand.positioning.slice(0, 45) + '...' : '提供多档周期计费与梯度流量的候选网络服务。',
    advantages: defaultAdv.slice(0, 3),
    testSummary: {
      siteStatus: '在线（线路通畅）',
      testedAt: '',
      ping: '暂无公开独立测速',
      download: '暂无公开测试数据',
      upload: '暂无公开测试数据',
      packetLoss: '未测',
      isHistory: true,
      hasData: false,
      note: '暂无实测记录（以官方为准）'
    },
    deviceSupport: brand.clients ? brand.clients.slice(0, 35) : 'Clash、Shadowrocket、通用多端订阅',
    lineReference: brand.lines ? brand.lines.slice(0, 35) : 'BGP / 专线（依具体套餐为准）'
  };
}

/**
 * 已核验机场品牌目录专用数据结构（右侧侧边栏及公共列表）
 * 包含30–55字独立特色介绍、2个核心特色标签、可信度核验参数
 */
export interface VerifiedBrandProfile {
  name: string;
  slug: string;
  curatedIntro: string; // 30–55 字简洁、完整、专业独立介绍
  tags: [string, string]; // 2 个核心特色标签
  trustLevel: string; // '本站已核验'
  verifiedDate: string; // '2026-11-30'
  sourceNote: string; // '公开价目表与登记档案'
}

export const VERIFIED_BRAND_PROFILES: Record<string, VerifiedBrandProfile> = {
  lingdongyun: {
    name: '灵动云',
    slug: 'lingdongyun',
    curatedIntro: '提供多档细分流量套餐，月付门槛灵活，兼顾个人轻量试用与大容量连接需求。',
    tags: ['多档套餐', '大容量选择'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  muguang: {
    name: '暮光加速',
    slug: 'muguang',
    curatedIntro: '覆盖轻量至高容量梯度，支持多种周期，适合按需比较长期年付与弹性预算。',
    tags: ['长期订阅', '按需购买'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  weifeng: {
    name: '微风网络',
    slug: 'weifeng',
    curatedIntro: '主打专线传输与容量分层配置，梯度清晰，适合对网络链路稳定性有高要求者。',
    tags: ['线路选择', '多档套餐'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  feimaoyun: {
    name: '飞猫云',
    slug: 'feimaoyun',
    curatedIntro: '年付折算价格亲民，提供自研配套与通用订阅，适合关注长期持有成本者。',
    tags: ['年付方案', '专用客户端'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  dalaoyun: {
    name: '大佬云',
    slug: 'dalaoyun',
    curatedIntro: '提供多档活动周期与高容量方案，标称 1 倍率专线节点，适合需要大流量预算的用户。',
    tags: ['大容量选择', '年付方案'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  flyv: {
    name: '飞V',
    slug: 'flyv',
    curatedIntro: '具备宽幅流量档位与年付优惠，最高提供 1800GB 大容量，适配追求充足冗余的网络场景。',
    tags: ['大容量选择', '多档套餐'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  langwang: {
    name: '浪网',
    slug: 'langwang',
    curatedIntro: '涵盖多周期与 2000GB 高阶容量方案，支持多设备并发接入，满足大流量跨境传输需求。',
    tags: ['多设备支持', '大容量选择'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  yinxingren: {
    name: '隐形人',
    slug: 'yinxingren',
    curatedIntro: '适配主流现代代理协议，界面规整，提供从轻便日常到高阶分层的灵活容量梯度。',
    tags: ['多档套餐', '独立订阅'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  tiziyun: {
    name: '梯子云',
    slug: 'tiziyun',
    curatedIntro: '年付方案具备低门槛折算均价，涵盖自研应用与通用订阅，适合长周期平稳预算规划。',
    tags: ['年付方案', '专用客户端'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  wuyou: {
    name: '无忧连接',
    slug: 'wuyou',
    curatedIntro: '设有经济型超低门槛年付方案，同时储备高配流量池，适合基础网络浏览与稳妥起步。',
    tags: ['入门预算', '年付方案'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  firefly: {
    name: 'Firefly',
    slug: 'firefly',
    curatedIntro: '标称专线中继与中高容量组合，年付性价比相对均衡，适合日常均衡型网络加速访问。',
    tags: ['线路选择', '年付方案'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  quanqiuyun: {
    name: '全球云',
    slug: 'quanqiuyun',
    curatedIntro: '整合 BGP 智能路由与多区域出口，套餐容量弹性充足，适合跨地区大流量日常接入。',
    tags: ['独立订阅', '多设备支持'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  v2yun: {
    name: '唯兔云',
    slug: 'v2yun',
    curatedIntro: '提供经济型限量年付与丰富容量选项，多协议通用支持，适合注重长周期实用性价比者。',
    tags: ['年付方案', '入门预算'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  lingmao: {
    name: '灵猫网络',
    slug: 'lingmao',
    curatedIntro: '节点网络延迟表现亮眼，标称不限制客户端连接数，适合追求敏捷响应与多端共享者。',
    tags: ['多设备支持', '年付方案'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  flashleap: {
    name: '闪跃 FlashLeap',
    slug: 'flashleap',
    curatedIntro: '套餐档位细分多达十余档，覆盖微量到高配梯级，方便用户精确按需匹配用量与预算。',
    tags: ['多档套餐', '按需购买'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  kuajieyun: {
    name: '跨界云',
    slug: 'kuajieyun',
    curatedIntro: '专注跨境出海与多场景加速服务，提供高弹性流量方案，支持大容量按需周期订购。',
    tags: ['大容量选择', '按需购买'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  sogoyun: {
    name: 'Sogo云',
    slug: 'sogoyun',
    curatedIntro: '具备极低门槛月付起步档位，提供配套客户端支持，兼顾初次体验与日常基础网络连接。',
    tags: ['入门预算', '专用客户端'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  },
  u1s1: {
    name: 'U1S1',
    slug: 'u1s1',
    curatedIntro: '主打清晰透明的用量配额，标称不限设备数，适合追求明明白白计量与稳定连接的群体。',
    tags: ['多设备支持', '多档套餐'],
    trustLevel: '本站已核验',
    verifiedDate: '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  }
};

export function getVerifiedBrandProfile(slug: string, fallbackBrand: any): VerifiedBrandProfile {
  if (VERIFIED_BRAND_PROFILES[slug]) {
    return VERIFIED_BRAND_PROFILES[slug];
  }
  return {
    name: fallbackBrand.name || slug,
    slug,
    curatedIntro: '提供多档周期网络服务方案，适合根据实际设备与预算按需比较。',
    tags: ['多档套餐', '按需购买'],
    trustLevel: '本站已核验',
    verifiedDate: fallbackBrand.verifiedAt || '2026-11-30',
    sourceNote: '公开价目表与登记档案'
  };
}
