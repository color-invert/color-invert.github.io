import type { TranslationDict } from '../types';

export const zh: TranslationDict = {
  siteName: 'Color Invert',
  tagline: '纯本地浏览器图像反色、胶片负片还原与色彩无障碍工作台。',
  nav: {
    imageInvert: '图片反色',
    batchInvert: '批量反色',
    filmNegative: '胶片负片',
    colorCode: '颜色代码',
    contrast: '对比度',
    cvd: '色盲模拟',
    guides: '指南',
    privacy: '隐私说明',
    themeToggle: '切换暗房主题',
    languageLabel: '语言',
    menu: '菜单',
  },
  footer: {
    toolsHeading: '工具',
    formatsHeading: '格式与场景',
    resourcesHeading: '文档资源',
    privacyNote: '100% 浏览器本地 Canvas 处理，您的文件绝不离开本机。',
    copyright: 'Color Invert. 免费在线色彩与图像反色工具。',
  },
  ui: {
    uploadTitle: '拖放图片、点击选择或直接粘贴 (Ctrl+V)',
    uploadHint: '支持 PNG、JPG、WebP、AVIF、GIF、BMP、SVG — 本地处理',
    samplesLabel: '试试示例：',
    samplePhoto: '风景照片',
    sampleUi: 'UI 暗黑模式',
    sampleFilm: '35mm 胶片',
    sampleDiagram: '工程图纸',
    viewSplit: '分屏对比',
    viewSide: '并排对比',
    viewAfter: '反色结果',
    viewBefore: '原图',
    beforeLabel: '原图',
    afterLabel: '反色',
    modeLabel: '反色模式',
    modeRgb: '完整 RGB',
    modeHue: '保留色相',
    modeGrayscale: '灰度负片',
    modeFilmC41: 'C-41 彩色负片',
    modeFilmBw: '黑白负片',
    strengthLabel: '反色强度',
    brightnessLabel: '亮度',
    contrastLabel: '对比度',
    saturationLabel: '饱和度',
    temperatureLabel: '色温',
    tintLabel: '色调偏移',
    channelsLabel: '通道与选项',
    preserveAlpha: '保留透明背景',
    autoContrast: '自动对比度',
    exportFormat: '导出格式',
    qualityLabel: '质量',
    downloadBtn: '下载反色图片',
    copyImageBtn: '复制图片',
    copiedLabel: '已复制',
    resetBtn: '重置',
    pixelPrompt: '将鼠标移至图片上可实时查看原像素与反色像素值',
    batchAddBtn: '添加图片（最多 50 张）',
    batchEmpty: '拖放最多 50 张图片到此处或点击选择，全部在浏览器本地一键反色。',
    batchLimitNote: '支持 PNG、JPG、WebP、AVIF、GIF、BMP，零服务器上传。',
    batchDownloadZip: '打包下载 ZIP',
    batchClear: '清空列表',
    batchTogglePreview: '原图 / 反色',
    colorInputLabel: '输入 HEX、RGB、HSL 或 OKLCH 颜色值',
    colorRandomBtn: '随机颜色',
    colorOriginal: '原始颜色',
    colorRgbInverse: 'RGB 数学反色',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'OKLCH 明度反色',
    colorOklchSub: '翻转感知明度 L → 1 − L，保留色相',
    colorHueComplement: '180° 互补色',
    colorHueSub: '色轮正对面的互补色相',
    copyBtn: '复制',
    bulkTitle: '批量 HEX 与 CSS 变量反色',
    bulkHint: '每行粘贴一个 HEX 颜色或 CSS 变量，一次性反转整个调色板。',
    bulkBtn: '反转调色板',
    fgLabel: '前景色（文字）',
    bgLabel: '背景色',
    swapBtn: '互换颜色',
    invertPairBtn: '反转配色',
    autoFixAA: '自动修复至 AA (4.5:1)',
    autoFixAAA: '自动修复至 AAA (7:1)',
    contrastRatioLabel: 'WCAG 2.1 对比度',
    passLabel: '通过',
    failLabel: '未通过',
    aaNormal: 'AA 正文文字 (4.5:1)',
    aaLarge: 'AA 大号文字与 UI (3:1)',
    aaaNormal: 'AAA 正文文字 (7:1)',
    aaaLarge: 'AAA 大号文字 (4.5:1)',
    specimenHeading: '浅色与深色主题下的清晰光学对比度',
    specimenBody: '在上线前依据 WCAG 2.1 相对亮度标准检查正文、辅助标签和交互按钮的可读性。',
    specimenButton: '主要操作',
    cvdProfileLabel: '色觉类型',
    cvdMatrixTitle: '同时对比 8 种色觉配置',
    cvdDownloadBtn: '下载模拟 PNG',
    relatedToolsTitle: '更多本地浏览器色彩工具',
    homeCrumb: '首页',
  },
  pages: {
    home: {
      metaTitle: '在线图片颜色反转工具 — 免费、无上传、本地处理',
      metaDescription: '在浏览器内瞬间反转 PNG、JPG、WebP 图片颜色、还原 C-41 胶片负片或将截图转为暗黑模式。100% 本地 HTML5 Canvas 计算，零上传。',
      h1: '在线图片颜色反转',
      subtitle: '基于 HTML5 Canvas 在浏览器本地反转照片、截图、透明 PNG 和胶片负片。无需上传服务器，无水印。',
      howToTitle: '三步完成图片反色',
      steps: [
        {
          title: '载入或粘贴任意图片',
          desc: '拖入 PNG、JPG、WebP、AVIF、GIF、BMP 或 SVG，按 Ctrl+V 粘贴剪贴板截图，或点击内置示例。',
        },
        {
          title: '选择适合的反色算法',
          desc: '支持完整 RGB 反色 (255 − C)、暗黑模式保留色相明度反色、灰度负片以及 C-41 胶片去橙罩。',
        },
        {
          title: '对比预览并无损导出',
          desc: '拖动分屏滑块检查细节，保留 PNG 透明通道，导出为 PNG、JPG、WebP 或直接复制。',
        },
      ],
      featuresTitle: '精准色彩数学与绝对隐私保护',
      features: [
        {
          title: '零服务器上传',
          desc: '所有像素计算均在浏览器标签页内的 Canvas ImageData 中完成，私密文档和设计稿永不离开设备。',
        },
        {
          title: '保留色相的暗黑模式反转',
          desc: '相比传统 RGB 反色会把蓝色变橙色，保留色相模式仅翻转明度，让按钮与图表色彩依然准确。',
        },
        {
          title: '独立 R、G、B 通道与透明通道控制',
          desc: '自由开关单色通道、调节 0%–100% 强度、启用自动对比度并完整保护 PNG 透明背景。',
        },
      ],
      faqTitle: '常见问题',
      faqs: [
        {
          q: '在线图片反色的原理是什么？',
          a: '完整 RGB 模式将每个像素通道用 255 减去原值（R′ = 255 − R 等）；保留色相模式则仅翻转 HSL 明度，保留原有色相。',
        },
        {
          q: '我的照片会上传到服务器吗？',
          a: '不会。所有处理完全依赖浏览器中的 JavaScript 和 HTML5 Canvas 本地完成，断网也可运行。',
        },
        {
          q: '反转 PNG 图片会丢失透明背景吗？',
          a: '不会。默认开启“保留透明背景”，导出 PNG 或 WebP 时透明区域完好无损。',
        },
        {
          q: '把白色文档或截图改成深色模式该选哪种模式？',
          a: '彩色界面截图推荐“保留色相”，黑白文字文档、乐谱和图纸推荐“灰度负片”。',
        },
      ],
    },
    batch: {
      metaTitle: '批量图片反色工具 — 一次处理最多 50 张并打包 ZIP',
      metaDescription: '在浏览器本地同时反转最多 50 张 PNG、JPG 或 WebP 图片颜色，并一键打包为单个 ZIP 文件下载。',
      h1: '批量图片反色工具',
      subtitle: '在浏览器本地一次性反转最多 50 张照片、图标或扫描件，一键导出为 ZIP 压缩包。',
      howToTitle: '批量反色使用步骤',
      steps: [
        {
          title: '添加最多 50 张图片',
          desc: '一次拖入或选择多张 PNG、JPG、WebP、AVIF 或 BMP 文件。',
        },
        {
          title: '统一配置反色参数',
          desc: '选择反色模式、强度、输出格式和质量，实时应用到全部队列。',
        },
        {
          title: '单张保存或打包 ZIP 下载',
          desc: '可切换任意缩略图的前后对比，并直接在内存中生成 ZIP 下载。',
        },
      ],
      featuresTitle: '本地批量处理的优势',
      features: [
        {
          title: '无需等待上传排队',
          desc: '直接利用本机 CPU 处理，不受网络带宽限制。',
        },
        {
          title: '内置本地 ZIP 打包',
          desc: '零外部请求，自动生成带 -inverted 后缀的标准 ZIP 文件。',
        },
        {
          title: '整批效果一致',
          desc: '适合图标包、PPT 讲义与整卷胶片扫描件统一转换。',
        },
      ],
      faqTitle: '批量反色常见问题',
      faqs: [
        {
          q: '一次最多可以反色多少张图片？',
          a: '每个队列最多支持 50 张图片在浏览器本地同时处理。',
        },
        {
          q: '打包下载 ZIP 需要联网上传吗？',
          a: '不需要，ZIP 文件完全在浏览器内存中本地生成。',
        },
      ],
    },
    film: {
      metaTitle: '胶片负片转正片工具 — 自动去除 C-41 橙色色罩',
      metaDescription: '在浏览器中将 35mm 及中画幅彩色 C-41 与黑白胶片底片扫描件还原为自然正片，支持自动去除橙色片基与色温微调。',
      h1: '胶片负片转正片工具',
      subtitle: '通过逐通道直方图归一化自动中和 C-41 橙色片基，将胶片底片还原为色彩自然的正片。',
      howToTitle: '如何将底片转为正片',
      steps: [
        {
          title: '载入扫描件或翻拍底片',
          desc: '打开底片扫描图、手机背光翻拍图，或点击内置的 35mm C-41 负片示例。',
        },
        {
          title: '自动去除 C-41 橙色色罩',
          desc: '系统分别拉伸 R、G、B 三通道黑白场后再反色，彻底消除偏蓝现象。',
        },
        {
          title: '微调色彩平衡并导出',
          desc: '调节色温、色调、亮度与对比度，保存为高质量 PNG 或 JPG。',
        },
      ],
      featuresTitle: '浏览器里的暗房校色',
      features: [
        {
          title: '逐通道直方图归一化',
          desc: '独立计算红绿蓝三通道端点，准确抵消胶片橙基。',
        },
        {
          title: 'C-41 彩色与黑白双预设',
          desc: '针对彩色负片与黑白银盐胶片分别优化伽马曲线。',
        },
        {
          title: '精细色温与色调滑块',
          desc: '轻松校正 LED 观片台或手机屏幕背光带来的色偏。',
        },
      ],
      faqTitle: '胶片负片转换常见问题',
      faqs: [
        {
          q: '为什么直接用普通反色会让彩色底片发蓝？',
          a: 'C-41 彩色负片自带橙色片基，直接反色会产生强烈青蓝色偏，必须先对各通道单独做黑白色阶归一化。',
        },
        {
          q: '转换前需要裁掉胶片齿孔黑边吗？',
          a: '裁掉边框能让直方图更精准，不过我们的算法默认已通过百分位裁剪忽略少量边缘。',
        },
      ],
    },
    colorCode: {
      metaTitle: '颜色代码反转器 — HEX、RGB、HSL 与 OKLCH 反色计算',
      metaDescription: '瞬间反转任意 HEX、RGB、HSL 或 OKLCH 颜色代码：获取 RGB 反色 (255 - C)、暗黑模式 OKLCH 明度反色与 180° 互补色。',
      h1: '颜色代码反转器',
      subtitle: '输入 HEX、RGB、HSL 或 OKLCH 色值，同时获得 RGB 数学反色、OKLCH 暗黑模式明度反色与 180° 互补色。',
      howToTitle: '三种方式反转颜色代码',
      steps: [
        {
          title: '输入或拾取颜色',
          desc: '输入 HEX、RGB、HSL 或 OKLCH 代码，或使用取色器选择。',
        },
        {
          title: '并排对比三种反色算法',
          desc: '直观查看 RGB 负色、OKLCH 明度反转色及 180° 互补色。',
        },
        {
          title: '一键复制或批量转换 CSS 变量',
          desc: '支持复制各格式色值，或将整段 CSS 变量粘贴到下方批量反转。',
        },
      ],
      featuresTitle: '按场景选择正确的反色模型',
      features: [
        {
          title: 'RGB 数学反色 (255 − C)',
          desc: '逐通道用 255 相减，得到精确的光学负色。',
        },
        {
          title: 'OKLCH 明度反色 (1 − L)',
          desc: '仅反转感知明度而保持色相不变，是设计暗黑模式 Token 的理想方案。',
        },
        {
          title: '180° 互补色',
          desc: '保持原有亮度与饱和度，将色相旋转 180 度。',
        },
      ],
      faqTitle: '颜色代码反色 FAQ',
      faqs: [
        {
          q: 'RGB 反色和 OKLCH 明度反色有什么区别？',
          a: 'RGB 反色同时改变明度和色相（深蓝变亮黄）；OKLCH 明度反色只翻转明暗（深蓝变浅天蓝），非常适合暗黑主题。',
        },
        {
          q: '可以一次反转多个 HEX 颜色或 CSS 变量吗？',
          a: '可以，将多行色值或 CSS 粘贴到下方批量调色板工具即可一次生成。',
        },
      ],
    },
    contrast: {
      metaTitle: 'WCAG 对比度检测与 OKLCH 自动修复工具 (AA / AAA)',
      metaDescription: '实时计算文字与背景的 WCAG 2.1 AA/AAA 对比度，并在保持品牌色相的前提下通过 OKLCH 一键修复至 4.5:1 或 7:1。',
      h1: 'WCAG 对比度检测器',
      subtitle: '依据 WCAG 2.1 标准测量文字与背景对比度，并一键在 OKLCH 空间自动修正不合格配色。',
      howToTitle: '如何检测并修复颜色对比度',
      steps: [
        {
          title: '设置文字色与背景色',
          desc: '输入色值，并支持一键互换或整体反转以测试暗黑主题。',
        },
        {
          title: '检查 AA 与 AAA 标准',
          desc: '实时显示 1:1 至 21:1 对比度以及正文 (4.5:1 / 7:1) 与大字 (3:1 / 4.5:1) 状态。',
        },
        {
          title: 'OKLCH 一键自动达标',
          desc: '点击自动修复即可保留原色相并找到最接近的无障碍明度。',
        },
      ],
      featuresTitle: '严谨实用的无障碍校验',
      features: [
        {
          title: '标准 WCAG 2.1 亮度公式',
          desc: '严格按 IEC 61966-2-1 线性化 sRGB 计算相对亮度。',
        },
        {
          title: '保色相自动修复',
          desc: '在 OKLCH 空间二分搜索最贴近原色的合规明度。',
        },
        {
          title: '实时排版与按钮预览',
          desc: '同时预览标题、正文与按钮效果。',
        },
      ],
      faqTitle: 'WCAG 对比度常见问题',
      faqs: [
        {
          q: 'WCAG AA 要求多高的对比度？',
          a: '普通正文至少需要 4.5:1，大号文字和 UI 控件边界至少需要 3:1。',
        },
        {
          q: '反转一组达标配色后，对比度会完全一致吗？',
          a: '由于 sRGB 伽马曲线是非线性的，反转后数值可能略有变化，建议始终重新检测。',
        },
      ],
    },
    cvd: {
      metaTitle: '在线色盲与色觉障碍模拟器 — 8 种视觉模式对比',
      metaDescription: '使用 Machado 线性 RGB 矩阵在浏览器本地模拟红色盲、绿色盲、蓝色盲和全色盲等 8 种色觉模式，校验图表与界面可访问性。',
      h1: '色盲与色觉模拟器',
      subtitle: '基于 Machado 线性 RGB 矩阵，用 8 种科学色觉配置预览照片、数据图表与界面设计。',
      howToTitle: '如何进行色觉无障碍测试',
      steps: [
        {
          title: '载入界面截图或图表',
          desc: '拖入 PNG、JPG 或 WebP 图片，或直接使用内置状态配色诊断图。',
        },
        {
          title: '同屏对比 8 种色觉模式',
          desc: '涵盖红色盲/弱、绿色盲/弱、蓝色盲/弱及全色盲。',
        },
        {
          title: '导出模拟 PNG',
          desc: '下载模拟结果图用于设计评审和无障碍报告。',
        },
      ],
      featuresTitle: '科学的线性 RGB 色彩模拟',
      features: [
        {
          title: 'Machado (2009) 矩阵算法',
          desc: '先将 sRGB 转为线性光再应用生理视锥细胞矩阵。',
        },
        {
          title: '8 宫格全景对比',
          desc: '一眼发现红绿状态标签与折线图中的辨识冲突。',
        },
        {
          title: '100% 本地安全测试',
          desc: '未发布的产品原型无需上传外部服务器。',
        },
      ],
      faqTitle: '色盲模拟器 FAQ',
      faqs: [
        {
          q: '最常见的色觉障碍是哪一种？',
          a: '红绿色觉障碍（绿色弱与绿色盲、红色弱与红色盲）最为常见，约影响全球 1/12 男性和 1/200 女性。',
        },
        {
          q: '如果图表颜色在模拟中难以区分怎么办？',
          a: '除色相外，请结合明度差异、线条样式、图标与直接文字标注来传递信息。',
        },
      ],
    },
    privacy: {
      metaTitle: '隐私保护与本地处理说明 — Color Invert',
      metaDescription: 'Color Invert 依托 HTML5 Canvas 在浏览器本地完成所有图片与颜色计算，零文件上传、零广告追踪。',
      h1: '隐私保护与本地处理',
      subtitle: '所有像素与色彩计算都在您的浏览器标签页内完成，文件绝不离开您的设备。',
      paragraphs: [
        'Color Invert 是纯静态网页应用。当您拖入或粘贴图片时，浏览器通过 File API 在本地内存中读取文件，并利用 HTML5 Canvas 2D 完成像素变换。',
        '您的照片、底片扫描件或配色方案不会发送到任何服务器或云端存储。您可在浏览器开发者工具的 Network 面板中随时验证。',
        '本地 localStorage 仅用于记录您可选的浅色/暗房主题偏好，本站不含广告追踪器或用户数据收集。',
      ],
    },
  },
};
