import { asset } from '../lib/assets'

export const BRAND = {
  name: 'ميمو ستور',
  nameEn: 'MEMO STORE',
  emblem: '🦅',
  tagline: 'المتجر الرسمي والرئيسي للخدمات والشحن',
  taglineEn: 'The official main store for gaming services & shipping',
  bioAr:
    'صاحب أقوى الحسابات في سيرفر مينا 🦅👑 — خاتم اللعبة في كل شيء 🥇🔥',
  stats: [
    { value: '188.8K+', label: 'متابع المتجر' },
    { value: '140.3K+', label: 'متابع المحتوى' },
    { value: '510K+', label: 'إعجاب ويزيد' },
    { value: '100%', label: 'ثقة عبر واتساب' },
  ],
  whatsapp: {
    main: 'https://api.whatsapp.com/send/?phone=201091349700&text&type=phone_number&app_absent=0',
    assistant: 'https://api.whatsapp.com/send/?phone=201035171616&text&type=phone_number&app_absent=0',
    shipping: 'https://api.whatsapp.com/send/?phone=201035231313&text&type=phone_number&app_absent=0',
  },
  links: {
    instagramStore: 'https://www.instagram.com/memo__store11',
    instagramGamer: 'https://www.instagram.com/memo_gamer11',
    tiktokStore: 'https://www.tiktok.com/@memo_store111',
    tiktokGamer: 'https://www.tiktok.com/@memo_gamer11',
    website: 'https://memo-store.vercel.app/',
  },
} as const

export const NAV_LINKS = [
  { label: 'من أنا', href: '#about' },
  { label: 'الخدمات', href: '#services' },
  { label: 'المشاريع', href: '#projects' },
  { label: 'الفيديوهات', href: '#videos' },
  { label: 'تواصل معي', href: '#contact' },
] as const

export const IMAGES = {
  avatarStore: asset('/assets/tiktok/avatar-store.jpg'),
  avatarGamer: asset('/assets/tiktok/avatar-gamer.jpg'),
  background: asset('/assets/background.jpg'),
  channelLogo: asset('/assets/channel-logo.jpg'),
  marquee: [
    asset('/assets/tiktok/t1.jpg'),
    asset('/assets/tiktok/t2.jpg'),
    asset('/assets/tiktok/t3.jpg'),
    asset('/assets/tiktok/t4.jpg'),
    asset('/assets/tiktok/t5.jpg'),
    asset('/assets/tiktok/t6.jpg'),
    asset('/assets/tiktok/t7.jpg'),
    asset('/assets/tiktok/t8.jpg'),
    asset('/assets/tiktok/t9.jpg'),
    asset('/assets/tiktok/t10.jpg'),
    asset('/assets/tiktok/t11.jpg'),
    asset('/assets/tiktok/t12.jpg'),
    asset('/assets/tiktok/t13.jpg'),
    asset('/assets/tiktok/t14.jpg'),
    asset('/assets/tiktok/t15.jpg'),
  ],
} as const

export const ABOUT_BIO = {
  ar: 'ميمو ستور هو المتجر الرسمي والرئيسي للخدمات والشحن في عالم الألعاب. صاحب أقوى الحسابات في سيرفر مينا، وخاتم اللعبة في كل شيء. من الشحن الفوري لكل الألعاب والحسابات المميزة، إلى صناعة محتوى يضرب الملايين، كل تعاملاتنا على واتساب بسرعة وأمان وثقة.',
  en: 'Memo Store is the official main store for gaming services and shipping. Owner of the strongest accounts on the Mina server — the champion of the game in everything.',
}

export const SERVICES = [
  {
    id: '01',
    title: 'شحن جميع الألعاب',
    titleEn: 'Game Top-Ups & Recharge',
    description:
      'شحن فوري لكل الألعاب — دايموند ويوسي وعملات اللعبة تتصلك في دقائق عبر الطلب المباشر على واتساب، ليل ونهار.',
    icon: 'zap',
  },
  {
    id: '02',
    title: 'حسابات قوية ومميزة',
    titleEn: 'Premium Strong Accounts',
    description:
      'أقوى الحسابات في سيرفر مينا. حسابات أبطال موثقة بالكامل للاعبين اللي ميقبلوش أي شيء أقل من القمة.',
    icon: 'trophy',
  },
  {
    id: '03',
    title: 'شحن سريع وآمن',
    titleEn: 'Fast Shipping & Delivery',
    description:
      'خط شحن مخصص للتحويل الفوري الآمن لكل طلباتك. متابعة كاملة وثقة، وخط رقم منفصل متخصص في الشحن فقط.',
    icon: 'rocket',
  },
  {
    id: '04',
    title: 'صناعة المحتوى',
    titleEn: 'Gaming Content Creation',
    description:
      'علامة محتوى بـ 140 ألف+ متابع على تيك توك وإنستغرام — مواقف مضحكة، هايلايتات، ولحظات جيم بلاي تلمس الملايين.',
    icon: 'clapperboard',
  },
  {
    id: '05',
    title: 'المسابقات والجوائز',
    titleEn: 'Contests & Giveaways',
    description:
      'مسابقات مجتمعية دورية وجوائز على القناة — الساحة اللي بيتتوّج فيها أبطال اللعبة.',
    icon: 'crown',
  },
] as const

export const PROJECTS = [
  {
    id: '01',
    title: 'سلسلة برج الحرية',
    category: 'محتوى فيروسي',
    stats: ['492.3K مشاهدة', 'مثبّت في القمة', '🔥 تريند'],
    description:
      'السلسلة الأشهر في الكوميديا والجيم بلاي اللي وضعت ميمو ستور على الخريطة — فيديوهات القمة كسرت نصف مليون مشاهدة على تيك توك.',
    images: [asset('/assets/tiktok/t2.jpg'), asset('/assets/tiktok/t11.jpg'), asset('/assets/tiktok/t1.jpg')],
    videoId: '7601877861229792530',
    videoViews: '492.3K',
    link: BRAND.links.tiktokStore,
    linkLabel: 'شاهد على تيك توك',
  },
  {
    id: '02',
    title: 'ميمو جيمر — مصنع المحتوى',
    category: 'علامة المحتوى',
    stats: ['140.3K متابع', '370.7K إعجاب', '🇪🇬 صنع في مصر'],
    description:
      'الحساب المخصص لصناعة المحتوى: إنتاج يومي من الهايلايت والميمز وسحر الجيم بلاي — الشخصية اللي ورا المتجر.',
    images: [asset('/assets/tiktok/t5.jpg'), asset('/assets/tiktok/t8.jpg'), asset('/assets/tiktok/t14.jpg')],
    videoId: '7669898439672548628',
    videoViews: '194.9K',
    link: BRAND.links.tiktokGamer,
    linkLabel: 'تابع الصانع',
  },
  {
    id: '03',
    title: 'تجربة المتجر',
    category: 'أعمال وخدمات',
    stats: ['188.8K متابع', 'واتساب أولاً', 'خدمة 24/7'],
    description:
      'الواجهة الرئيسية اللي بيحصل فيها كل حاجة: الشحن الرسمي، الحسابات القوية، والشحن السريع — كل عملية تتم على واتساب.',
    images: [asset('/assets/tiktok/avatar-store.jpg'), asset('/assets/tiktok/t6.jpg'), asset('/assets/tiktok/t3.jpg')],
    videoId: '7601577699827567890',
    videoViews: '130.1K',
    link: BRAND.links.website,
    linkLabel: 'زور المتجر',
  },
] as const

export const VIDEOS = [
  { videoId: '7601877861229792530', title: 'ختمنا البويا باس 😂🔥', views: '492.3K' },
  { videoId: '7602293353123761415', title: 'مهم! ⚠️', views: '408.5K' },
  { videoId: '7669898439672548628', title: 'القوة؟ 💪', views: '194.9K' },
  { videoId: '7670944841810939157', title: 'باين؟ 👀', views: '131.2K' },
  { videoId: '7601577699827567890', title: 'هدية في الطريق 🎁⏳', views: '130.1K' },
  { videoId: '7602958724226911495', title: 'ببرودة شديدة 🥶🔥', views: '98.5K' },
  { videoId: '7670569764850388245', title: 'ملك 👌🫅', views: '76.5K' },
  { videoId: '7671355849075412244', title: 'بطولة ذهبية 🥇', views: '62.3K' },
] as const

export const FEATURED_VIDEO = {
  videoId: '7670411330041416980',
  title: 'مش عارف وين الغريب؟',
  views: '73.6K',
  badge: '⭐ الفيديو المميز',
  description:
    'أشهر فيديو وصل من الجمهور — الخدمة اللي الكل بيكلم فيها وتقدر تطلبها دلوقتي على واتساب!',
} as const
