export type NavItem = {
  id: string;
  label: string;
};

export type AssetItem = {
  code: string;
  key: string;
  name: string;
  current: string;
  replaceWith: string;
  spec: string;
  path: string;
};

export type AssetGroup = {
  id: string;
  title: string;
  description: string;
  items: AssetItem[];
};

export const siteText = {
  brand: '私人灵感档案',
  signIn: '登录',
  subscribe: '订阅',
  loading: '加载中',
  loaderDescription: '进入你的作品档案，探索文字、影像、声音与地图体验',
  seePoems: '查看全文',
  openPainting: '打开画面',
  back: '返回',
  scrollToExplore: '滚动探索',
  soundOn: '声音已开',
  soundOff: '声音关闭',
  menuToggle: '打开或关闭菜单',
  closeDialog: '关闭弹窗',
};

export const openingHeroTitle = '山夏.Skill';

export const openingVisualTuning = {
  shadeOpacity: 0.28,
  sideShadeOpacity: 0.4,
  vignetteEdgeOpacity: 0.46,
  waterStainOpacity: 0.92,
};

export const openingPoems = [
  {
    code: 'EXP-004',
    eyebrow: '',
    title: '美是未竟的。',
    lines: [
      '每一件真正美的事物，都留有缺口。',
      '断臂的维纳斯比完整时更令人心悸。',
      '俳句在十七个音节后戛然而止，余韵却漫入整个房间。',
      '落日不会慢慢熄灭，它猛地沉下去：没有看够，才美。',
      '未竟，不是残缺，而是向观看者敞开的邀请。',
      '美拒绝被穷尽，所以它永远有一扇门没有关上。',
    ],
  },
  {
    code: 'EXP-005',
    eyebrow: '',
    title: '美永不止息',
    lines: [
      '花谢，美不会因此消失，它还存在。',
      '存在在看花的人的眼睛里，',
      '存在在“那年春天”这几个字里，',
      '存在在下一朵花尚未开放的等待里。',
      '美是流动的守恒：它从一个形式里离开，必在另一处重新燃起。',
      '悲剧是美的，废墟是美的，沉默也是美的。',
      '美甚至在潜伏，让人暂时看不到，',
      '等待一个角度、',
      '一段时间、',
      '一双眼睛。',
    ],
  },
];

export const navItems: NavItem[] = [
  { id: 'writing', label: '文字档案' },
  { id: 'walking', label: '行走路线' },
  { id: 'events', label: '现场活动' },
  { id: 'speaking', label: '演讲合作' },
  { id: 'creation', label: '共创项目' },
  { id: 'store', label: '商店' },
];

export const experienceCopy = [
  {
    kicker: '第一屏文字',
    lines: openingPoems[0].lines,
  },
  {
    kicker: '延续文字',
    lines: openingPoems[1].lines,
  },
];

export const benefits = [
  {
    title: '文字与笔记',
    text: '将你的文章、手稿、札记与片段整理成可搜索、可收藏的私人档案。',
  },
  {
    title: '影像与声音',
    text: '放入访谈、课程、朗读、短片和环境音，让内容拥有可停留的现场感。',
  },
  {
    title: '地图与路径',
    text: '用互动地图串联地点、路线、作品来源和个人经历。',
  },
];

export const faqItems = [
  {
    question: '这个页面可以换成我自己的主题吗？',
    answer: ['可以。当前所有文字、图片、音频、纹理、会员按钮和页脚链接都已经拆成可替换元素。'],
  },
  {
    question: '我需要准备哪些图片和素材？',
    answer: [
      '至少准备主视觉纹理、纸张或背景纹理、画面图集、品牌字体、三段体验文字、环境音频和订阅区文案。',
      '如果你有 3D 模型，也可以放入预留的 GLB 位置替换当前生成场景。',
    ],
  },
  {
    question: '鼠标跟随的水彩效果现在是怎样实现的？',
    answer: ['页面使用低分辨率离屏画笔场记录鼠标轨迹，再由主画面着色器采样它来改变局部颜色、亮度、纹理和扩散感。'],
  },
  {
    question: '订阅和礼品按钮现在连接到哪里？',
    answer: ['目前用中文弹层占位，避免点击无响应。接入支付后可替换为 Stripe、WooCommerce 或你自己的结账页面。'],
  },
  {
    question: '移动端会保留这些动效吗？',
    answer: ['移动端保留滚动叙事和基础画面变化，鼠标专属的光标、水彩悬停和画笔场只在精细指针设备上启用。'],
  },
];

export const footerGroups = [
  ['文字档案', '行走路线', '现场活动'],
  ['演讲合作', '授权咨询', '关于项目'],
  ['隐私政策', '服务条款'],
];

export const assetGroups: AssetGroup[] = [
  {
    id: 'brand-copy',
    title: '01 品牌与基础文案',
    description: '控制站点名称、导航、按钮、弹层、页脚和通用提示语。',
    items: [
      {
        code: 'BRAND-001',
        key: 'brandName',
        name: '站点品牌名',
        current: '私人灵感档案',
        replaceWith: '你的品牌、项目、艺术家或机构名称',
        spec: '中文 2-8 字或英文短品牌名',
        path: 'src/content.ts:siteText.brand',
      },
      {
        code: 'BRAND-002',
        key: 'navigationLabels',
        name: '顶部导航',
        current: '文字档案 / 行走路线 / 现场活动 / 演讲合作 / 共创项目 / 商店',
        replaceWith: '你的栏目结构',
        spec: '建议 5-7 个栏目，每项 2-6 个中文字符',
        path: 'src/content.ts:navItems',
      },
      {
        code: 'BRAND-003',
        key: 'dialogCopy',
        name: '占位弹层文案',
        current: '生产路由、登录和结账流说明',
        replaceWith: '真实路由、客服说明或表单入口',
        spec: '每个弹层标题 4-12 字，正文 1-2 句',
        path: 'src/App.tsx:openPlaceholder',
      },
    ],
  },
  {
    id: 'experience-text',
    title: '02 沉浸体验文字',
    description: '控制首屏滚动叙事、全文面板和鼠标 hover 提示。',
    items: [
      {
        code: 'EXP-001',
        key: 'experienceCopy',
        name: '开屏居中标题',
        current: '山夏.Skill',
        replaceWith: '你的项目名、品牌名或作品标题',
        spec: '建议 2-12 个中文字符；可含少量英文或符号',
        path: 'src/content.ts:openingHeroTitle',
      },
      {
        code: 'EXP-002',
        key: 'poemPanel',
        name: '全文展开面板',
        current: '自动拼接两段开屏诗文',
        replaceWith: '完整长文、作品节选、策展声明',
        spec: '建议 120-320 个中文字符，过长需分段',
        path: 'src/components/ExperienceStage.tsx:full-poem',
      },
      {
        code: 'EXP-003',
        key: 'paintingPanel',
        name: '画面展开面板',
        current: '说明当前生成水彩层可替换',
        replaceWith: '你的主图说明、作品介绍或图像标题',
        spec: '1 句主标题或 2 句短说明',
        path: 'src/components/ExperienceStage.tsx:painting-panel',
      },
      {
        code: 'EXP-004',
        key: 'openingPoemPrimary',
        name: '第一屏小诗',
        current: '美是未竟的。',
        replaceWith: '你的开屏诗文、宣言或短文',
        spec: '1 个大标题，5-8 行正文；正文单行建议 14-32 个中文字符',
        path: 'src/content.ts:openingPoems[0]',
      },
      {
        code: 'EXP-005',
        key: 'openingPoemSecondary',
        name: '第二屏延续小诗',
        current: '美永不止息',
        replaceWith: '第一屏文字的延续、第二段宣言或作品注释',
        spec: '1 个大标题，5-8 行正文；与第一屏保持同一排版体系',
        path: 'src/content.ts:openingPoems[1]',
      },
    ],
  },
  {
    id: 'webgl-assets',
    title: '03 三维画布场景与鼠标水彩',
    description: '控制全屏画布、离屏画笔场、粒子、纸面和画面纹理。',
    items: [
      {
        code: 'VIS-001',
        key: 'sceneModel',
        name: '3D 场景模型',
        current: '程序生成的水彩平面',
        replaceWith: '你的 GLB/GLTF 场景、纸张、书页或空间模型',
        spec: '三维模型文件，建议小于 2MB，中心在原点附近',
        path: 'public/authorized/xp/models/scene.glb',
      },
      {
        code: 'VIS-002',
        key: 'paperTexture',
        name: '纸张/背景纹理',
        current: '着色器生成的纸面噪声',
        replaceWith: '纸张、布料、墙面、自然纹理等',
        spec: '图片文件，2048x2048 或 4096x4096',
        path: 'public/authorized/xp/textures/paper/texture.jpg',
      },
      {
        code: 'COVER-001',
        key: 'openingCoverOne',
        name: '第一屏封面图',
        current: '树冠与天空照片',
        replaceWith: '你的第一张开屏封面',
        spec: '建议横图 2560x1440 或更高，安全主体避开左侧诗文区',
        path: 'public/authorized/xp/covers/opening-01.jpg',
      },
      {
        code: 'COVER-002',
        key: 'openingCoverTwo',
        name: '第二屏封面图',
        current: '湖边人物照片',
        replaceWith: '你的第二张开屏封面',
        spec: '建议横图 2560x1440 或更高，主体位于中右区域更稳定',
        path: 'public/authorized/xp/covers/opening-02.jpg',
      },
      {
        code: 'VIS-003',
        key: 'paintingAtlas',
        name: '主画面图集',
        current: '生成的水彩颜色场',
        replaceWith: '你的绘画、照片、展览图、产品局部',
        spec: '图片文件，横向 2048px 以上',
        path: 'public/authorized/xp/textures/atlas/texture.jpg',
      },
      {
        code: 'VIS-004',
        key: 'cursorFluidPackage',
        name: '??????????',
        current: '?????? dw-components/cursor-fluid.js?app.js ? cursor-fluid-min.css',
        replaceWith: '?????????????????????????????????????',
        spec: '?? public/cursor-fluid/ ???????????? app.js',
        path: 'public/cursor-fluid/',
      },
    ],
  },
  {
    id: 'media-audio',
    title: '04 图片、视频与声音',
    description: '控制体验音轨、按钮声音、未来视频纹理和社交分享素材。',
    items: [
      {
        code: 'MEDIA-001',
        key: 'ambientMain',
        name: '主环境音',
        current: '浏览器音频生成的低频氛围音',
        replaceWith: '你的主循环音频',
        spec: '音频文件，30-90 秒无缝循环',
        path: 'public/authorized/xp/sounds/loop-main.mp3',
      },
      {
        code: 'MEDIA-002',
        key: 'ambientPoem',
        name: '文字段落音轨',
        current: '浏览器音频生成的三角波氛围音',
        replaceWith: '朗读、环境声、乐器或空间声',
        spec: '音频文件，30-90 秒无缝循环',
        path: 'public/authorized/xp/sounds/loop-poem.mp3',
      },
      {
        code: 'MEDIA-003',
        key: 'ambientPainting',
        name: '画面段落音轨',
        current: '浏览器音频生成的低频画面音',
        replaceWith: '更明亮或更具质感的场景音',
        spec: '音频文件，30-90 秒无缝循环',
        path: 'public/authorized/xp/sounds/loop-painting.mp3',
      },
      {
        code: 'MEDIA-004',
        key: 'shareImage',
        name: '分享封面图',
        current: '暂无真实分享图',
        replaceWith: '你的社交分享主图',
        spec: '1200x630 图片文件',
        path: 'public/authorized/social/share-cover.jpg',
      },
    ],
  },
  {
    id: 'commerce-content',
    title: '05 订阅、问答与转化模块',
    description: '控制权益、价格、常见问答、订阅和礼品按钮。',
    items: [
      {
        code: 'BIZ-001',
        key: 'benefits',
        name: '订阅权益三项',
        current: '文字与笔记 / 影像与声音 / 地图与路径',
        replaceWith: '你的服务权益、产品卖点或会员内容',
        spec: '3 项，每项标题 4-8 字，描述 20-45 字',
        path: 'src/content.ts:benefits',
      },
      {
        code: 'BIZ-002',
        key: 'subscriptionCta',
        name: '订阅按钮与价格',
        current: '订阅 - ¥520 / 年',
        replaceWith: '你的价格、周期和结账链接',
        spec: '按钮文字建议 8-14 字',
        path: 'src/App.tsx:SubscriptionSection',
      },
      {
        code: 'BIZ-003',
        key: 'faqItems',
        name: '常见问题',
        current: '5 条中文问题与回答',
        replaceWith: '你的购买说明、授权说明、会员说明',
        spec: '建议 4-7 条，每条回答 1-2 段',
        path: 'src/content.ts:faqItems',
      },
    ],
  },
  {
    id: 'footer-routes',
    title: '06 页脚、奖项与外部链接',
    description: '控制页脚栏目、奖项徽标、政策链接和外部跳转。',
    items: [
      {
        code: 'LINK-001',
        key: 'footerLinks',
        name: '页脚链接组',
        current: '文字档案 / 行走路线 / 现场活动 / 演讲合作 / 授权咨询 / 关于项目',
        replaceWith: '你的站点页脚结构',
        spec: '2-3 组，每组 2-4 项',
        path: 'src/content.ts:footerGroups',
      },
      {
        code: 'LINK-002',
        key: 'awards',
        name: '奖项/外链标签',
        current: '灵感站点 / 视觉收录 / 动效案例',
        replaceWith: '媒体报道、社交账号、合作伙伴',
        spec: '3 个以内，保持短标签',
        path: 'src/App.tsx:Footer',
      },
    ],
  },
];

export const assetSlots = {
  authorizedGlb: '/authorized/xp/models/scene.glb',
  authorizedPaper: '/authorized/xp/textures/paper/texture.jpg',
  authorizedPainting: '/authorized/xp/textures/atlas/texture.jpg',
  authorizedMask: '/authorized/xp/textures/atlas/texture_mask.jpg',
  openingCoverOne: '/authorized/xp/covers/opening-01.jpg',
  openingCoverTwo: '/authorized/xp/covers/opening-02.jpg',
  authorizedLoopMain: '/authorized/xp/sounds/loop-main.mp3',
  authorizedLoopPoem: '/authorized/xp/sounds/loop-poem.mp3',
  authorizedLoopPainting: '/authorized/xp/sounds/loop-painting.mp3',
};
