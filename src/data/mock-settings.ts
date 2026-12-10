import type {
  ActivityLog,
  AdminUser,
  ContactMessage,
  FAQItem,
  HomepageConfig,
  MallInfo,
  MallStoreState,
  SiteSettings,
  Testimonial,
} from '../types/mall';
import { IMAGES, INITIAL_CATEGORIES } from './mock-categories';
import { INITIAL_GALLERY, INITIAL_MEDIA } from './mock-gallery';
import { INITIAL_OFFERS } from './mock-offers';
import { INITIAL_PRODUCTS } from './mock-products';

export const INITIAL_HOMEPAGE: HomepageConfig = {
  heroBadge: 'الافتتاح الكبير يوم السبت 12/12/2026 — بروقين وسط البلد',
  heroTitle: 'كل احتياجات بيتك.. في مكان واحد',
  heroSubtitle:
    'في وفّر معنا مول بقلب بروقين، بنجمع لك تنوع المنتجات وعروض الافتتاح القوية ليوم السبت 12/12/2026 فقط وتجربة تسوق مريحة تحت سقف واحد.',
  heroPrimaryCta: 'اكتشف عروض الافتتاح (75 عرضاً)',
  heroSecondaryCta: 'اعرف موقعنا',
  heroImage: IMAGES.HERO_MALL,
  openingBannerTitle: 'افتتاحنا الكبير يوم السبت 12/12/2026.. عروض ليوم واحد فقط',
  openingBannerSubtitle:
    '75 عرض افتتاح حصري يسري يوم السبت 12/12/2026 فقط في جميع أقسام وفّر معنا مول — بروقين، وسط البلد، بالقرب من مدرسة بنات بروقين الثانوية.',
  openingDate: '2026-12-12T10:00:00',
  openingCountdownEnabled: true,
  openingBannerImage: IMAGES.BRAND_RIBBON,
  aboutTitle: 'تجربة تسوق عائلية تجمع الجودة والتوفير',
  aboutDescription:
    'في وفّر معنا مول، نؤمن أن التسوق الذكي يبدأ من اختيار المكان المناسب. نسعى إلى توفير تشكيلة متنوعة من احتياجات الأسرة في بروقين والمنطقة، مع عروض افتتاحية حقيقية وخدمة مريحة.',
  aboutVision: 'أن نكون الوجهة الأولى للتسوق العائلي في بروقين والمنطقة من حيث التنوع والأسعار التنافسية.',
  aboutMission: 'تقديم منتجات موثوقة وعروض حقيقية متجددة في بيئة تسوق منظمة ومريحة لكل أفراد الأسرة.',
  aboutValues: 'الأمانة في السعر، جودة الاختيار، احترام وقت العميل، والتطوير المستمر لخدمتنا.',
  aboutImage: IMAGES.STOREFRONT,
  finalCtaTitle: 'مستنيين زيارتكم في افتتاح وفّر معنا مول يوم 12/12/2026',
  finalCtaSubtitle:
    'زورونا في بروقين – وسط البلد – بالقرب من مدرسة بنات بروقين الثانوية، واستمتعوا بأقوى عروض الافتتاح.',
  features: [
    {
      id: 'feat-1',
      title: 'تنوع المنتجات',
      description: 'مئات الأصناف من المواد الغذائية والألبان والمنظفات ومستلزمات المنزل في مكان واحد.',
      iconName: 'layers',
    },
    {
      id: 'feat-2',
      title: 'عروض الافتتاح الكبرى',
      description: '75 عرض افتتاح حقيقي ومدروس تمنح أسرتك توفيراً فورياً دون التنازل عن الجودة.',
      iconName: 'percent',
    },
    {
      id: 'feat-3',
      title: 'مكان واحد لاحتياجات المنزل',
      description: 'تنظيم واضح للأقسام يختصر وقت التسوق ويلبي جميع طلبات البيت بسهولة.',
      iconName: 'home',
    },
    {
      id: 'feat-4',
      title: 'تجربة تسوق مريحة',
      description: 'ممرات واسعة، إضاءة مريحة، وخدمة سريعة تجعل زيارتك ممتعة في كل مرة.',
      iconName: 'sparkles',
    },
  ],
  sectionOrder: [
    'features',
    'categories',
    'featured_offers',
    'opening_banner',
    'about',
    'branch_tour',
    'gallery',
    'location',
    'testimonials',
    'faq',
    'final_cta',
  ],
  hiddenSections: [],
};

export const INITIAL_MALL_INFO: MallInfo = {
  nameAr: 'وفّر معنا مول',
  nameEn: 'WAFFER MAANA MALL',
  tagline: 'التوفير له عنوان',
  phone: '0597060560',
  whatsapp: '',
  email: '',
  address: 'بروقين - وسط البلد',
  landmark: 'بالقرب من مدرسة بنات بروقين الثانوية',
  workingHours: 'يومياً من 8:00 صباحاً حتى 11:00 مساءً',
  mapsEmbedQuery: '32.076724, 35.094378',
  mapsDirectUrl: 'https://www.google.com/maps/search/?api=1&query=32.076724,35.094378',
  coordinates: '32.076724, 35.094378',
  facebookUrl: 'https://www.facebook.com/waffermanamall',
  instagramUrl: '',
  messengerUrl: 'https://www.messenger.com/channel/waffermanamall',
  coverImage: IMAGES.STOREFRONT,
};

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  announcementEnabled: true,
  announcementText: 'افتتاح وفّر معنا مول في بروقين يوم السبت 12/12/2026 — عروض الافتتاح سارية ليوم السبت فقط! للاستفسار: 0597060560',
  currencySymbol: '₪',
  currencyCode: 'ILS',
  language: 'ar',
  primaryColor: '#063B2C',
  accentGold: '#D6A52B',
  seoTitle: 'وفّر معنا مول | Waffer Maana Mall',
  seoDescription: 'وفّر معنا مول في بروقين - وسط البلد — المواد الغذائية، المستلزمات المنزلية، وعروض الافتتاح 12/12/2026.',
  seoKeywords: 'وفّر معنا مول, سوبر ماركت بروقين, عروض بروقين, عروض مواد غذائية, تسوق بروقين',
  footerBrief:
    'وجهتكم الشاملة للتسوق العائلي في بروقين - وسط البلد، حيث يجتمع تنوع المنتجات مع العروض التوفيرية وتجربة التسوق المريحة.',
};

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'أين يقع وفّر معنا مول؟',
    answer: 'يقع وفّر معنا مول في بروقين – وسط البلد – بالقرب من مدرسة بنات بروقين الثانوية، مع سهولة الوصول من جميع الأحياء.',
    displayOrder: 1,
  },
  {
    id: 'faq-2',
    question: 'متى موعد الافتتاح الكبير؟',
    answer: 'موعد افتتاح الفرع الجديد يوم السبت 12/12/2026 مع تشكيلة واسعة من عروض الافتتاح في جميع الأقسام.',
    displayOrder: 2,
  },
  {
    id: 'faq-3',
    question: 'ما هي ساعات العمل والرقم المخصص للاستفسار؟',
    answer: 'نستقبلكم يومياً من الساعة 8:00 صباحاً وحتى الساعة 11:00 مساءً. للتواصل والاستفسار: 0597060560.',
    displayOrder: 3,
  },
  {
    id: 'faq-4',
    question: 'ما الأقسام المتوفرة داخل المول؟',
    answer:
      'يضم المول 12 قسماً متكاملاً تشمل المواد الغذائية، الأرز والحبوب والبقوليات، الزيوت والسمن، المعلبات، الألبان والجبن، المشروبات، الحلويات والشوكولاتة، السناكس والمقرمشات، المنظفات، مستلزمات المنزل، العناية الشخصية، والأقسام الموسمية.',
    displayOrder: 4,
  },
  {
    id: 'faq-5',
    question: 'كيف أتابع أحدث العروض وقناة المجتمع؟',
    answer:
      'يمكنكم تصفح صفحة العروض المحدثة هنا عبر الموقع، أو الانضمام إلى قناة المجتمع الرسمية عبر ماسنجر لمتابعة العروض لحظة بلحظة.',
    displayOrder: 5,
  },
  {
    id: 'faq-6',
    question: 'ما هي مدة سريان عروض الافتتاح؟',
    answer: 'جميع عروض الافتتاح المعروضة تسري ليوم واحد فقط — يوم السبت 12/12/2026 (يوم الافتتاح الكبير) داخل وفّر معنا مول في بروقين حتى نفاذ الكمية.',
    displayOrder: 6,
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    authorName: 'علاء عبد الله',
    authorRole: 'متسوق — بروقين، حي وسط البلد',
    rating: 5,
    comment:
      'والله ترتيب الأقسام جوا وفّر معنا مول بيريح الواحد كثير، بتفوت بتلاقي كل أغراض الدار بسرعة وأسعاره عن جد ممتازة.',
    publishedAt: '2026-12-05',
    approved: true,
    visible: true,
    isSamplePreview: true,
  },
  {
    id: 'test-2',
    authorName: 'سارة محمود',
    authorRole: 'ربة منزل — بروقين، حارة المدارس',
    rating: 5,
    comment:
      'عروض الافتتاح في وفّر معنا مول شاملة المنظفات والمونة والألبان، وبصراحة بتوفّر بمصروف البيت فرق واضح إلنا ولكل العيلة.',
    publishedAt: '2026-12-06',
    approved: true,
    visible: true,
    isSamplePreview: true,
  },
  {
    id: 'test-3',
    authorName: 'يوسف جرار',
    authorRole: 'زبون — بروقين، شارع البلدة القديم',
    rating: 5,
    comment:
      'موقع وفّر معنا مول بوسط البلد جنب مدرسة البنات قريب عالكل ومريح كثير، وكل احتياجات البيت موجودة تحت سقف واحد.',
    publishedAt: '2026-12-07',
    approved: true,
    visible: true,
    isSamplePreview: true,
  },
];

export const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-101',
    name: 'رائد خلوف',
    phone: '0599112233',
    subject: 'استفسار عن عروض افتتاح 12/12',
    message: 'السلام عليكم، هل جميع عروض الافتتاح متوفرة من ساعات الصباح الأولى يوم 12/12؟',
    createdAt: '2026-12-09T11:30:00Z',
    status: 'new',
  },
  {
    id: 'msg-102',
    name: 'منى سمير',
    phone: '0598445566',
    subject: 'إعجاب بتنوع قسم المنظفات',
    message: 'عروض مساحيق الغسيل ليلك وأوكسي وبرادايس ممتازة جداً، بالتوفيق في الافتتاح الكبير.',
    createdAt: '2026-12-08T16:15:00Z',
    status: 'in_review',
  },
];

export const INITIAL_USERS: AdminUser[] = [
  {
    id: 'usr-1',
    name: 'إدارة وفّر معنا مول',
    email: 'admin@waffermaana.example',
    role: 'super_admin',
    active: true,
    createdAt: '2026-11-20',
  },
  {
    id: 'usr-2',
    name: 'منسق العروض اليومية',
    email: 'offers@waffermaana.example',
    role: 'offers_manager',
    active: true,
    createdAt: '2026-11-25',
  },
  {
    id: 'usr-3',
    name: 'محرر المحتوى والصور',
    email: 'content@waffermaana.example',
    role: 'content_manager',
    active: true,
    createdAt: '2026-12-01',
  },
  {
    id: 'usr-4',
    name: 'محرر المنتجات',
    email: 'editor@waffermaana.example',
    role: 'editor',
    active: false,
    createdAt: '2026-12-03',
  },
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    action: 'اعتماد 75 عرض افتتاح لفرع بروقين',
    target: 'عروض افتتاح 12/12/2026',
    timestamp: '2026-12-10T09:15:00Z',
    actor: 'إدارة وفّر معنا مول',
  },
  {
    id: 'log-2',
    action: 'تحديث بيانات الموقع وإحداثيات بروقين',
    target: '32.076724, 35.094378',
    timestamp: '2026-12-10T08:40:00Z',
    actor: 'إدارة وفّر معنا مول',
  },
  {
    id: 'log-3',
    action: 'ربط قناة المجتمع الرسمية على ماسنجر',
    target: 'معلومات التواصل',
    timestamp: '2026-12-10T08:10:00Z',
    actor: 'محرر المحتوى والصور',
  },
];

export const INITIAL_STORE_STATE: MallStoreState = {
  categories: INITIAL_CATEGORIES,
  products: INITIAL_PRODUCTS,
  offers: INITIAL_OFFERS,
  gallery: INITIAL_GALLERY,
  media: INITIAL_MEDIA,
  testimonials: INITIAL_TESTIMONIALS,
  messages: INITIAL_MESSAGES,
  faqs: INITIAL_FAQS,
  homepage: INITIAL_HOMEPAGE,
  mallInfo: INITIAL_MALL_INFO,
  siteSettings: INITIAL_SITE_SETTINGS,
  users: INITIAL_USERS,
  activityLogs: INITIAL_ACTIVITY_LOGS,
};
