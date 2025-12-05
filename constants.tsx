import { NavGroup, SectionId, ColorSwatch, LogoRule, Language } from './types';

// BRAND ASSETS
export const BRAND_NAME = "SHOPLINE";

export const getNavGroups = (lang: Language): NavGroup[] => [
  {
    title: lang === 'en' ? 'Basics' : '基础规范',
    items: [
      { id: SectionId.LOGO, label: lang === 'en' ? 'Logo' : '标志' },
      { id: SectionId.COLOR, label: lang === 'en' ? 'Color' : '色彩' },
      { id: SectionId.TYPOGRAPHY, label: lang === 'en' ? 'Typography' : '字体' },
    ]
  },
  {
    title: lang === 'en' ? 'Sub-brand' : '子品牌',
    items: [
      { id: SectionId.SUB_BRAND_LOGO, label: lang === 'en' ? 'Sub-brand logo' : '子品牌标志' },
      { id: SectionId.SUB_BRAND_SYMBOL, label: lang === 'en' ? 'Sub-brand symbol' : '子品牌图形' },
    ]
  },
  {
    title: lang === 'en' ? 'Visual language' : '视觉语言',
    items: [
      { id: SectionId.GRAPHIC_DEVICE, label: lang === 'en' ? 'Graphic device' : '辅助图形' },
      { id: SectionId.PHOTOGRAPHY, label: lang === 'en' ? 'Photography' : '摄影风格' },
      { id: SectionId.ILLUSTRATION, label: lang === 'en' ? 'Illustration' : '插画风格' },
    ]
  }
];

export const getPrimaryColors = (lang: Language): ColorSwatch[] => [
  {
    name: lang === 'en' ? 'Midnight Blue' : '午夜蓝',
    hex: '#00142D',
    pantone: 'PMS 282U / 282C',
    cmyk: '100, 55, 0, 80',
    rgb: '0, 20, 45',
    usage: '',
    textColor: 'text-white'
  }
];

export const getSecondaryColors = (lang: Language): ColorSwatch[] => [
  {
    name: 'Green Vogue',
    hex: '#052855',
    rgb: '5, 40, 85',
    cmyk: '95, 55, 0, 65',
    pantone: '295U / 295C',
    usage: '',
    textColor: 'text-white'
  },
  {
    name: 'Athens Gray',
    hex: '#F7F8F9',
    rgb: '247, 248, 249',
    cmyk: '1, 0, 0, 2',
    pantone: 'Pending',
    usage: '',
    textColor: 'text-slate-900'
  },
  {
    name: 'Blue Ribbon',
    hex: '#0061FF',
    rgb: '0, 97, 255',
    cmyk: '80, 55, 0, 0',
    pantone: '2175U / 2387C',
    usage: '',
    textColor: 'text-white'
  },
  {
    name: 'Flamenco',
    hex: '#FE7200',
    rgb: '254, 114, 0',
    cmyk: '0, 55, 100, 0',
    pantone: '151U / 1505C',
    usage: '',
    textColor: 'text-white'
  }
];

export const getNeutralColors = (lang: Language): ColorSwatch[] => [
  {
    name: 'Midnight',
    hex: '#00142D',
    rgb: '0, 20, 45',
    cmyk: '100, 55, 0, 80',
    usage: '',
    textColor: 'text-white'
  },
  {
    name: 'Big Stone',
    hex: '#1F3147',
    rgb: '31, 49, 71',
    cmyk: '56, 31, 0, 72',
    usage: '',
    textColor: 'text-white'
  },
  {
    name: 'Fiord',
    hex: '#3E4D60',
    rgb: '62, 77, 96',
    cmyk: '35, 20, 0, 62',
    usage: '',
    textColor: 'text-white'
  },
  {
    name: 'Shuttle Gray',
    hex: '#5D6A7A',
    rgb: '93, 106, 122',
    cmyk: '24, 13, 0, 52',
    usage: '',
    textColor: 'text-white'
  },
  {
    name: 'Storm Gray',
    hex: '#7C808B',
    rgb: '124, 128, 139',
    cmyk: '11, 8, 0, 45',
    usage: '',
    textColor: 'text-white'
  },
  {
    name: 'Gray Chateau',
    hex: '#929BA4',
    rgb: '146, 155, 164',
    cmyk: '11, 5, 0, 36',
    usage: '',
    textColor: 'text-slate-900'
  },
  {
    name: 'Gray Chateau',
    hex: '#B1B7BE',
    rgb: '177, 183, 190',
    cmyk: '7, 4, 0, 25',
    usage: '',
    textColor: 'text-slate-900'
  },
  {
    name: 'Athens Gray',
    hex: '#D0D3D8',
    rgb: '208, 211, 216',
    cmyk: '4, 2, 0, 15',
    usage: '',
    textColor: 'text-slate-900'
  },
  {
    name: 'Athens Gray',
    hex: '#EFF0F1',
    rgb: '239, 240, 241',
    cmyk: '1, 0, 0, 5',
    usage: '',
    textColor: 'text-slate-900'
  },
  {
    name: 'White',
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    cmyk: '0, 0, 0, 0',
    usage: '',
    textColor: 'text-slate-900'
  }
];

export const getLogoRules = (lang: Language): LogoRule[] => [
  {
    title: lang === 'en' ? 'Clear Space' : '安全空间',
    description: lang === 'en' ? 'Always maintain the minimum clear space to ensure visibility.' : '始终保持最小的安全空间以确保标志的清晰度。',
    isDo: true,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    title: lang === 'en' ? 'High Contrast' : '高对比度',
    description: lang === 'en' ? 'Ensure sufficient contrast between the logo and background.' : '确保标志与背景之间有足够的对比度。',
    isDo: true,
    imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e0b7a8?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    title: lang === 'en' ? 'Do Not Rotate' : '请勿旋转',
    description: lang === 'en' ? 'Keep the logo horizontal. Do not rotate or skew.' : '保持标志水平，请勿旋转或倾斜。',
    isDo: false,
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    title: lang === 'en' ? 'Do Not Recolor' : '请勿更改颜色',
    description: lang === 'en' ? 'Do not use non-brand colors for the logo.' : '请勿使用非品牌颜色作为标志颜色。',
    isDo: false,
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600&h=400'
  }
];

export const getPageContent = (lang: Language) => {
  if (lang === 'zh') {
    return {
      common: {
        download: '下载资源',
        guidelines: '规范',
        internalUse: '仅限内部使用',
        updated: 'v2.4 已更新',
        brandSupport: '品牌支持'
      },
      logo: {
        title: '标志',
        intro: [
          '品牌标志是品牌身份的重要体现，承载着品牌的愿景与信念。',
          'SHOPLINE 标志结合了英文字母与图形元素。"SHOP" 强调了品牌所属的行业，是整个词汇 "SHOPLINE" 的视觉焦点，其中字母 "O" 采用了加粗设计。',
          '字母 "O" 融入了 "标签" 的意象，强调了品牌与商店、商品及交易的紧密联系。',
          '为了营造对比效果和节奏感，"LINE" 采用了纤细的字体设计，唤起从厚重到轻盈的过渡感，留下深刻印象。SHOPLINE 标志独特、充满活力且极具辨识度。'
        ],
        primary: '主要标志',
        primaryReverse: '主要标志 (反白)',
        construction: '标志结构',
        isolation: '安全区域',
        usageTitle: '使用规范'
      },
      color: {
        title: '色彩',
        subtitle: '我们的色彩体系建立了独特且易于识别的视觉形象。主色调 Midnight Blue 彰显专业与稳重。',
        primaryPalette: '品牌主色',
        primaryDesc: 'Midnight Blue 仅用于标志。',
        secondaryTitle: '辅助色',
        secondaryDesc: '我们的辅助色板旨在补充我们的主色。应用我们的品牌色板将通过在所有品牌接触点建立强有力的联系来建立品牌知名度。',
        neutralTitle: '中性色',
        neutralDesc: '主要用于灰阶或背景文本颜色。'
      },
      typography: {
        title: '字体',
        subtitle: 'Inter 是我们的企业专用字体。它清晰度高、现代且中性，能够让我们的内容更加突出。',
        display: '展示 (Bold)',
        headline: '标题 (Semibold)',
        body: '正文 (Regular)',
        bodySample: 'SHOPLINE 为品牌出海提供全链路解决方案。我们的设计语言体现了简洁、可靠与创新的理念。',
        regularUse: '用于正文、长篇内容和一般 UI 元素。',
        boldUse: '用于标题、按钮和强调内容。'
      },
      subBrand: {
        logoTitle: '子品牌标志',
        logoSubtitle: '我们的产品生态系统拥有统一的命名和视觉架构。子品牌标志由主标志后跟产品描述词构成。',
        construction: '结构',
        space: '1x 间距',
        approved: '已批准的变体',
        symbolTitle: '子品牌图形',
        symbolSubtitle: '在空间受限或 App 图标中，子品牌可以使用独立的 "S" 图形，搭配特定的颜色标识或容器。',
        darkBgTitle: '深色背景应用',
        darkBgDesc: '确保高对比度。白色图形搭配午夜蓝是企业子品牌的首选。'
      },
      visual: {
        graphicTitle: '辅助图形',
        graphicSubtitle: '我们的视觉语言使用 "连接线"——一种源自标志几何形状的动态线条元素——来引导视线并连接创意。',
        flowLine: '流动线条',
        flowLineDesc: '用于连接两个不同的元素，如问题与解决方案，或商家与顾客。它应始终从左向右移动，象征进步。',
        focusPoint: '焦点',
        focusPointDesc: '使用圆形元素突出关键数据点或产品功能。',
        elevation: '层级与深度',
        elevationDesc: '使用微妙的阴影和重叠元素创造深度，代表我们多层次的生态系统。',
        photoTitle: '摄影风格',
        photoSubtitle: '我们的图像捕捉商业的真实精神。聚焦于真实的人、真实的产品和真正的成功时刻。',
        merchantFocus: '聚焦商家',
        merchantDesc: '展示业务背后的人。',
        productQuality: '产品品质',
        productDesc: '突出质感、细节和工艺。',
        artDirection: '艺术指导规范',
        artDir1: '自然光',
        artDir1Desc: '避免刺眼的闪光灯。使用柔和的定向自然光营造温暖感。',
        artDir2: '真实动作',
        artDir2Desc: '捕捉动态瞬间。如打包快递、检查库存、握手等。',
        artDir3: '品牌色彩',
        artDir3Desc: '在道具或服装中巧妙融入品牌橙色或深蓝色，但不要过于刻意。',
        illTitle: '插画风格',
        illSubtitle: '我们的插画将复杂的概念转化为亲切、引人入胜的视觉效果。使用扁平形状、品牌色彩和极简细节。',
        flatGeo: '扁平与几何',
        flatGeoDesc: '使用基本几何形状构建物体。避免复杂的阴影或渐变。',
        limitedPal: '有限配色',
        limitedPalDesc: '坚持使用品牌主色，辅以不同深浅的板岩色。',
        metaphor: '隐喻表达',
        metaphorDesc: '注重概念传达（如 "增长"、"连接"），而非软件 UI 的字面描绘。'
      }
    };
  }

  // English Fallback
  return {
    common: {
      download: 'Download Assets',
      guidelines: 'Guidelines',
      internalUse: 'Internal Use Only',
      updated: 'v2.4 Updated',
      brandSupport: 'Brand Support'
    },
    logo: {
      title: 'Logo',
      intro: [
        'The brand logo is a vital representation of a brand\'s identity, embodying its vision and beliefs.',
        'The SHOPLINE logo combines English letters and graphics. The word "SHOP" emphasises the brand\'s industry and serves as the focal point within the complete word "SHOPLINE," with the letter "O" appearing in bold.',
        'The letter "O" incorporates the imagery of a "label," emphasising the brand\'s connection to stores, goods and transactions.',
        'To create a contrasting effect and a sense of rhythm, the word "LINE" is depicted in thin letters, evoking a transition from heaviness to lightness and leaving a lasting impression. The SHOPLINE logo is distinctive, vibrant and recognisable.'
      ],
      primary: 'Primary Logo',
      primaryReverse: 'Primary Logo (Reverse)',
      construction: 'Standard Construction',
      isolation: 'Isolation Area',
      usageTitle: 'Usage Guidelines'
    },
    color: {
      title: 'Color',
      subtitle: 'Our color palette creates a distinct and recognizable look. The primary Midnight Blue represents professionalism and stability.',
      primaryPalette: 'Primary colour',
      primaryDesc: 'Midnight Blue for logo only.',
      secondaryTitle: 'Secondary colour',
      secondaryDesc: 'Our secondary colour palette was designed to complement our primary color. Applying our brand color palette will build brand awareness by creating a strong connection cross all of our brand touchpoints.',
      neutralTitle: 'Neutral colour',
      neutralDesc: 'Mainly used for grayscale, or background text colour.'
    },
    typography: {
      title: 'Typography',
      subtitle: 'Inter is our corporate typeface. It is highly legible, modern, and neutral, allowing our content to shine.',
      display: 'Display (Bold)',
      headline: 'Headline (Semibold)',
      body: 'Body (Regular)',
      bodySample: 'SHOPLINE provides a comprehensive solution for brands to go global. Our design language reflects simplicity, reliability, and innovation.',
      regularUse: 'Used for body text, long-form content, and general UI elements.',
      boldUse: 'Used for headlines, buttons, and emphasis.'
    },
    subBrand: {
      logoTitle: 'Sub-brand Logo',
      logoSubtitle: 'Our product ecosystem shares a unified naming and visual architecture. Sub-brand logos are constructed using the master logo followed by the product descriptor.',
      construction: 'Construction',
      space: '1x Space',
      approved: 'Approved Variations',
      symbolTitle: 'Sub-brand Symbol',
      symbolSubtitle: 'For limited spaces or app icons, sub-brands may use the standalone \'S\' symbol paired with a specific color designation or container.',
      darkBgTitle: 'Application on Dark Backgrounds',
      darkBgDesc: 'Ensure high contrast. The white symbol on navy is preferred for corporate sub-brands.'
    },
    visual: {
      graphicTitle: 'Graphic Device',
      graphicSubtitle: 'Our visual language uses the \'Connector\'—a dynamic line element derived from the geometry of our logo—to guide the eye and connect ideas.',
      flowLine: 'The Flow Line',
      flowLineDesc: 'Used to connect two distinct elements, such as a problem and a solution, or a merchant and a customer. It should always move from left to right, indicating progress.',
      focusPoint: 'Focus Point',
      focusPointDesc: 'Use circular elements to highlight key data points or product features.',
      elevation: 'Elevation & Depth',
      elevationDesc: 'Use subtle shadows and overlapping elements to create depth, representing our layered ecosystem.',
      photoTitle: 'Photography',
      photoSubtitle: 'Our imagery captures the authentic spirit of commerce. It focuses on real people, real products, and genuine moments of success.',
      merchantFocus: 'Merchant Focus',
      merchantDesc: 'Show the people behind the business.',
      productQuality: 'Product Quality',
      productDesc: 'Highlight textures, details, and craftsmanship.',
      artDirection: 'Art Direction Guidelines',
      artDir1: 'Natural Light',
      artDir1Desc: 'Avoid harsh flash. Use soft, directional natural light to create warmth.',
      artDir2: 'Authentic Action',
      artDir2Desc: 'Capture moments in motion. Packing boxes, checking inventory, shaking hands.',
      artDir3: 'Brand Colors',
      artDir3Desc: 'Subtly integrate the primary orange or navy in props or wardrobe, but don\'t force it.',
      illTitle: 'Illustration',
      illSubtitle: 'Our illustrations simplify complex concepts into friendly, engaging visuals. They use flat shapes, brand colors, and minimal details.',
      flatGeo: 'Flat & Geometric',
      flatGeoDesc: 'Use basic geometric shapes to build objects. Avoid complex shading or gradients.',
      limitedPal: 'Limited Palette',
      limitedPalDesc: 'Stick to the primary brand colors, supported by tints of slate.',
      metaphor: 'Metaphorical',
      metaphorDesc: 'Focus on the concept (e.g., "Growth", "Connection") rather than literal depictions of software UI.'
    }
  };
};