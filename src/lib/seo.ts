import type { MallStoreState, Offer } from '../types/mall';
import { getPublishedOffers } from './store-logic';

export interface RouteSeoPayload {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogType: 'website' | 'product';
  ogImage: string;
  jsonLd: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE_PATH = '/assets/aistudio/IMG_5540_0e678e3a.jpeg';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function toAbsoluteUrl(origin: string, pathOrUrl: string): string {
  if (!pathOrUrl) return `${origin}${DEFAULT_OG_IMAGE_PATH}`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${cleanOrigin}${cleanPath}`;
}

function buildBreadcrumbList(
  origin: string,
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(origin, item.path),
    })),
  };
}

function buildStoreEntity(origin: string, state: MallStoreState): Record<string, unknown> {
  const { mallInfo } = state;
  const [lat, lng] = mallInfo.coordinates.split(',').map((v) => Number(v.trim()));
  const sameAs = [mallInfo.facebookUrl, mallInfo.messengerUrl].filter(Boolean);

  return {
    '@type': 'GroceryStore',
    '@id': `${origin}/#store`,
    name: mallInfo.nameAr,
    alternateName: [mallInfo.nameEn, 'وفر معنا مول بروقين', 'Waffer Maana Mall Bruqin'],
    description:
      'وفّر معنا مول في بروقين — سوبر ماركت متكامل للمواد الغذائية، المنظفات، الألبان، المستلزمات المنزلية، وعروض الافتتاح الكبرى.',
    url: `${origin}/`,
    image: toAbsoluteUrl(origin, DEFAULT_OG_IMAGE_PATH),
    telephone: `+970${mallInfo.phone.replace(/^0/, '')}`,
    priceRange: '₪',
    currenciesAccepted: state.siteSettings.currencyCode,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${mallInfo.address} - ${mallInfo.landmark}`,
      addressLocality: 'بروقين',
      addressRegion: 'سلفيت',
      addressCountry: 'PS',
    },
    ...(Number.isFinite(lat) && Number.isFinite(lng)
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: lat,
            longitude: lng,
          },
        }
      : {}),
    hasMap: mallInfo.mapsDirectUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '23:00',
      },
    ],
    sameAs,
  };
}

function buildOfferSchema(origin: string, offer: Offer, state: MallStoreState): Record<string, unknown> {
  const category = state.categories.find((c) => c.id === offer.categoryId);
  return {
    '@type': 'Product',
    name: offer.title,
    description: offer.description,
    image: toAbsoluteUrl(origin, offer.image || DEFAULT_OG_IMAGE_PATH),
    category: category?.name ?? 'عروض الافتتاح',
    brand: {
      '@type': 'Brand',
      name: state.mallInfo.nameAr,
    },
    offers: {
      '@type': 'Offer',
      url: toAbsoluteUrl(origin, `/offers/${offer.id}`),
      priceCurrency: state.siteSettings.currencyCode,
      price: String(offer.price),
      availability: 'https://schema.org/InStock',
      validFrom: `${offer.startDate}T08:00:00+02:00`,
      priceValidUntil: offer.endDate,
      seller: {
        '@id': `${origin}/#store`,
      },
    },
  };
}

export function buildRouteSeo(
  pathname: string,
  origin: string,
  state: MallStoreState
): RouteSeoPayload {
  const path = normalizePath(pathname);
  const cleanOrigin = origin.replace(/\/+$/, '');
  const canonicalUrl = toAbsoluteUrl(cleanOrigin, path);
  const defaultKeywords = state.siteSettings.seoKeywords;
  const storeEntity = buildStoreEntity(cleanOrigin, state);

  // /offers/:id
  if (path.startsWith('/offers/')) {
    const id = path.slice('/offers/'.length);
    const offer = state.offers.find((o) => o.id === id);
    if (offer) {
      const offerImage = offer.image?.startsWith('/assets/')
        ? offer.image
        : DEFAULT_OG_IMAGE_PATH;
      return {
        title: `${offer.title} بـ ${offer.price} ${state.siteSettings.currencySymbol} | وفّر معنا مول`,
        description: `${offer.description} — عرض الافتتاح ليوم السبت 12/12/2026 في وفّر معنا مول بروقين مقابل ${offer.price} شيكل فقط.`,
        keywords: `${offer.title}, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'product',
        ogImage: toAbsoluteUrl(cleanOrigin, offerImage),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            buildOfferSchema(cleanOrigin, offer, state),
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'عروض الافتتاح', path: '/offers' },
              { name: offer.title, path },
            ]),
          ],
        },
      };
    }
  }

  // /categories/:slug
  if (path.startsWith('/categories/')) {
    const slug = path.slice('/categories/'.length);
    const category = state.categories.find((c) => c.slug === slug);
    if (category) {
      return {
        title: `${category.name} — أقسام وفّر معنا مول بروقين`,
        description: `تسوّق قسم ${category.name} في وفّر معنا مول بروقين: ${category.description} واستفد من عروض الافتتاح 12/12/2026.`,
        keywords: `${category.name}, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            {
              '@type': 'CollectionPage',
              name: `${category.name} — ${state.mallInfo.nameAr}`,
              description: category.description,
              url: canonicalUrl,
              isPartOf: { '@id': `${cleanOrigin}/#website` },
            },
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'الأقسام', path: '/categories' },
              { name: category.name, path },
            ]),
          ],
        },
      };
    }
  }

  switch (path) {
    case '/offers': {
      const activeCount = getPublishedOffers(state.offers).length;
      return {
        title: `عروض الافتتاح السبت 12/12/2026 (${activeCount} عرضاً) | وفّر معنا مول`,
        description:
          'تصفح جميع عروض افتتاح وفّر معنا مول في بروقين ليوم السبت 12/12/2026 فقط: مواد غذائية، منظفات، ألبان، ومستلزمات المنزل بأقوى الأسعار.',
        keywords: `عروض وفّر معنا مول, عروض بروقين 12/12, تنزيلات سوبر ماركت بروقين, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            {
              '@type': 'CollectionPage',
              name: 'عروض الافتتاح — وفّر معنا مول بروقين',
              description:
                'جميع عروض الافتتاح الحصرية ليوم السبت 12/12/2026 في وفّر معنا مول بوسط بلد بروقين.',
              url: canonicalUrl,
            },
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'عروض الافتتاح', path: '/offers' },
            ]),
          ],
        },
      };
    }
    case '/categories':
      return {
        title: 'أقسام وفّر معنا مول بروقين — 12 قسماً متكاملاً',
        description:
          'استكشف أقسام وفّر معنا مول في بروقين: المواد الغذائية، الأرز والبقوليات، الزيوت، الألبان، المنظفات، الحلويات، ومستلزمات المنزل.',
        keywords: `أقسام وفّر معنا مول, سوبر ماركت بروقين, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            {
              '@type': 'CollectionPage',
              name: 'أقسام وفّر معنا مول',
              url: canonicalUrl,
            },
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'الأقسام', path: '/categories' },
            ]),
          ],
        },
      };
    case '/about':
      return {
        title: 'من نحن | وفّر معنا مول بروقين — التوفير له عنوان',
        description:
          'تعرف على قصة وفّر معنا مول في بروقين، رؤيتنا ورسالتنا في تقديم تجربة تسوق عائلية متكاملة بأفضل الأسعار تحت سقف واحد.',
        keywords: `عن وفّر معنا مول, سوبر ماركت بروقين, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            {
              '@type': 'AboutPage',
              name: 'من نحن — وفّر معنا مول',
              url: canonicalUrl,
            },
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'من نحن', path: '/about' },
            ]),
          ],
        },
      };
    case '/gallery':
      return {
        title: 'معرض الصور وجولة داخل الفرع | وفّر معنا مول بروقين',
        description:
          'شاهد صوراً حقيقية من داخل وفّر معنا مول في بروقين: الثلاجات، الأقسام المرتبة، الممرات الواسعة، وتجهيزات الافتتاح الكبير.',
        keywords: `صور وفّر معنا مول, جولة داخل المول بروقين, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            {
              '@type': 'ImageGallery',
              name: 'معرض صور وفّر معنا مول بروقين',
              url: canonicalUrl,
            },
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'معرض الصور', path: '/gallery' },
            ]),
          ],
        },
      };
    case '/location':
      return {
        title: 'موقع وفّر معنا مول في بروقين — الخريطة وساعات العمل',
        description:
          'عنوان وفّر معنا مول: بروقين - وسط البلد - بالقرب من مدرسة بنات بروقين الثانوية. نعمل يومياً من 8 صباحاً حتى 11 مساءً. هاتف: 0597060560.',
        keywords: `موقع وفّر معنا مول, خريطة بروقين, عنوان وفّر معنا مول, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'موقعنا', path: '/location' },
            ]),
          ],
        },
      };
    case '/contact':
      return {
        title: 'تواصل معنا | وفّر معنا مول بروقين — 0597060560',
        description:
          'تواصل مع وفّر معنا مول في بروقين عبر الهاتف 0597060560، صفحتنا على فيسبوك، قناة المجتمع على ماسنجر، أو أرسل استفسارك مباشرة.',
        keywords: `رقم وفّر معنا مول, تواصل وفّر معنا مول, 0597060560, ${defaultKeywords}`,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            {
              '@type': 'ContactPage',
              name: 'تواصل مع وفّر معنا مول',
              url: canonicalUrl,
            },
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'تواصل معنا', path: '/contact' },
            ]),
          ],
        },
      };
    case '/privacy':
      return {
        title: 'سياسة الخصوصية | وفّر معنا مول بروقين',
        description:
          'سياسة الخصوصية وحماية بيانات المتسوقين والزوار في الموقع الرسمي لوفّر معنا مول بروقين.',
        keywords: defaultKeywords,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'سياسة الخصوصية', path: '/privacy' },
            ]),
          ],
        },
      };
    case '/terms':
      return {
        title: 'شروط الاستخدام | وفّر معنا مول بروقين',
        description:
          'شروط الاستخدام وضوابط سريان العروض والأسعار في وفّر معنا مول — بروقين وسط البلد.',
        keywords: defaultKeywords,
        canonicalUrl,
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            buildBreadcrumbList(cleanOrigin, [
              { name: 'الرئيسية', path: '/' },
              { name: 'شروط الاستخدام', path: '/terms' },
            ]),
          ],
        },
      };
    case '/':
    default:
      return {
        title: 'وفّر معنا مول بروقين | سوبر ماركت وعروض الافتتاح',
        description:
          'وفّر معنا مول في بروقين وسط البلد: مواد غذائية، منظفات، ألبان، ومستلزمات منزلية بأفضل الأسعار وعروض الافتتاح السبت 12/12/2026.',
        keywords: defaultKeywords,
        canonicalUrl: toAbsoluteUrl(cleanOrigin, '/'),
        ogType: 'website',
        ogImage: toAbsoluteUrl(cleanOrigin, DEFAULT_OG_IMAGE_PATH),
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            storeEntity,
            {
              '@type': 'WebSite',
              '@id': `${cleanOrigin}/#website`,
              name: `${state.mallInfo.nameAr} | Waffer Maana Mall`,
              url: `${cleanOrigin}/`,
              inLanguage: 'ar',
              publisher: { '@id': `${cleanOrigin}/#store` },
            },
            {
              '@type': 'FAQPage',
              mainEntity: state.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        },
      };
  }
}
