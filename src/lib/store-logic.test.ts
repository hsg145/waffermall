import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDiscountPercent,
  computeCountdown,
  formatCurrency,
  getEffectiveOfferStatus,
  isOfferPubliclyVisible,
} from './formatters';
import { contactFormSchema, extractZodErrors, offerFormSchema } from './validations';
import { getDashboardStats, getPublishedOffers, mallReducer } from './store-logic';
import { buildRouteSeo } from './seo';
import { IMAGES, INITIAL_CATEGORIES } from '../data/mock-categories';
import { INITIAL_GALLERY, INITIAL_MEDIA, REAL_BRANCH_PHOTOS } from '../data/mock-gallery';
import {
  INITIAL_MALL_INFO,
  INITIAL_HOMEPAGE,
  INITIAL_STORE_STATE,
  INITIAL_TESTIMONIALS,
} from '../data/mock-settings';
import { INITIAL_PRODUCTS } from '../data/mock-products';
import { INITIAL_OFFERS } from '../data/mock-offers';
import type { MallStoreState, Offer } from '../types/mall';

function makeOffer(overrides: Partial<Offer>): Offer {
  return {
    id: 'offer-1',
    title: 'أرز بسمتي ذهبي',
    description: 'أرز بسمتي فاخر طويل الحبة',
    weightOrSize: '5 كغم',
    price: 34,
    previousPrice: 45,
    startDate: '2026-01-01',
    endDate: '2027-01-01',
    terms: 'حتى نفاذ الكمية',
    categoryId: 'cat-rice',
    image: '/img.jpg',
    artworkKey: 'rice',
    featured: true,
    displayOrder: 1,
    status: 'published',
    createdAt: '2026-12-01T10:00:00Z',
    ...overrides,
  };
}

const minimalState: MallStoreState = {
  categories: [
    {
      id: 'cat-rice',
      slug: 'rice-grains',
      name: 'الأرز والحبوب',
      description: 'أرز وبقوليات مختارة',
      image: '/img.jpg',
      artworkKey: 'rice',
      displayOrder: 1,
      visible: true,
    },
  ],
  products: [],
  offers: [
    makeOffer({ id: 'pub-1', status: 'published', endDate: '2027-12-31' }),
    makeOffer({ id: 'draft-1', status: 'draft', endDate: '2027-12-31' }),
    makeOffer({ id: 'exp-1', status: 'published', endDate: '2025-01-01' }),
    makeOffer({ id: 'sched-1', status: 'scheduled', startDate: '2028-01-01', endDate: '2028-02-01' }),
  ],
  gallery: [],
  media: [],
  testimonials: [],
  messages: [],
  faqs: [],
  homepage: {
    heroBadge: 'التوفير له عنوان',
    heroTitle: 'كل احتياجات بيتك',
    heroSubtitle: 'وصف',
    heroPrimaryCta: 'العروض',
    heroSecondaryCta: 'الموقع',
    heroImage: '/hero.jpg',
    openingBannerTitle: 'افتتاحنا',
    openingBannerSubtitle: 'وصف',
    openingDate: '2027-01-01T12:00:00Z',
    openingCountdownEnabled: true,
    openingBannerImage: '/open.jpg',
    aboutTitle: 'من نحن',
    aboutDescription: 'وصف',
    aboutVision: 'رؤيتنا',
    aboutMission: 'رسالتنا',
    aboutValues: 'قيمنا',
    aboutImage: '/about.jpg',
    finalCtaTitle: 'مستنيين زيارتكم',
    finalCtaSubtitle: 'وصف',
    features: [],
    sectionOrder: ['features', 'categories', 'featured_offers'],
    hiddenSections: [],
  },
  mallInfo: {
    nameAr: 'وفّر معنا مول',
    nameEn: 'WAFFER MAANA MALL',
    tagline: 'التوفير له عنوان',
    phone: '0590000000',
    whatsapp: '970590000000',
    email: 'info@example.com',
    address: 'بروقين - وسط البلد',
    landmark: 'بالقرب من مدرسة بنات بروقين الثانوية',
    workingHours: '8 صباحاً - 11 مساءً',
    mapsEmbedQuery: '32.076724, 35.094378',
    mapsDirectUrl: '',
    coordinates: '32.076724, 35.094378',
    facebookUrl: '',
    instagramUrl: '',
    coverImage: '/cover.jpg',
  },
  siteSettings: {
    announcementEnabled: true,
    announcementText: 'أهلاً بكم',
    currencySymbol: '₪',
    currencyCode: 'ILS',
    language: 'ar',
    primaryColor: '#063B2C',
    accentGold: '#D6A52B',
    seoTitle: 'وفّر معنا مول',
    seoDescription: 'وصف',
    seoKeywords: 'مول',
    footerBrief: 'نبذة',
  },
  users: [],
  activityLogs: [],
};

test('formatCurrency formats integers and decimals with default shekel symbol', () => {
  assert.equal(formatCurrency(25, '₪'), '25 ₪');
  assert.equal(formatCurrency(19.5, '₪'), '19.50 ₪');
});

test('calculateDiscountPercent handles valid and invalid prices safely', () => {
  assert.equal(calculateDiscountPercent(30, 40), 25);
  assert.equal(calculateDiscountPercent(40, 30), null);
  assert.equal(calculateDiscountPercent(40, undefined), null);
});

test('offer lifecycle hides draft, scheduled future, and expired offers from public view', () => {
  const refDate = new Date('2026-12-10T10:00:00Z');
  assert.equal(getEffectiveOfferStatus(minimalState.offers[0], refDate), 'published');
  assert.equal(getEffectiveOfferStatus(minimalState.offers[1], refDate), 'draft');
  assert.equal(getEffectiveOfferStatus(minimalState.offers[2], refDate), 'expired');
  assert.equal(getEffectiveOfferStatus(minimalState.offers[3], refDate), 'scheduled');

  const publicOffers = getPublishedOffers(minimalState.offers, 'all', 'newest', refDate);
  assert.equal(publicOffers.length, 1);
  assert.equal(publicOffers[0].id, 'pub-1');
  assert.equal(isOfferPubliclyVisible(minimalState.offers[2], refDate), false);
});

test('computeCountdown returns null for past dates and valid parts for future dates', () => {
  const nowMs = Date.parse('2026-12-10T00:00:00Z');
  assert.equal(computeCountdown('2026-12-09T00:00:00Z', nowMs), null);
  const future = computeCountdown('2026-12-12T03:04:05Z', nowMs);
  assert.deepEqual(future, { days: 2, hours: 3, minutes: 4, seconds: 5 });
});

test('Zod validation enforces Arabic error messages for contact & offer forms', () => {
  const badContact = contactFormSchema.safeParse({
    name: 'أ',
    phone: 'abc',
    subject: 'ا',
    message: 'قصيرة',
  });
  assert.equal(badContact.success, false);
  if (!badContact.success) {
    const errors = extractZodErrors(badContact.error);
    assert.ok(errors.name.includes('الاسم'));
    assert.ok(errors.phone.includes('هاتف'));
  }

  const badOffer = offerFormSchema.safeParse({
    title: 'عرض ممتاز',
    description: 'وصف كافي للعرض',
    weightOrSize: '1 كغم',
    price: 50,
    previousPrice: 40,
    startDate: '2026-12-15',
    endDate: '2026-12-10',
    terms: 'شروط العرض',
    categoryId: 'cat-rice',
    image: '/img.jpg',
    featured: true,
    displayOrder: 1,
    status: 'published',
  });
  assert.equal(badOffer.success, false);
});

test('mallReducer adds offers, submits contact messages, and updates dashboard stats', () => {
  const refDate = new Date('2026-12-10T10:00:00Z');
  const next = mallReducer(minimalState, {
    type: 'SUBMIT_MESSAGE',
    payload: {
      id: 'msg-1',
      name: 'سامي خليل',
      phone: '0599123456',
      subject: 'استفسار عن العروض',
      message: 'هل العرض ساري لنهاية الأسبوع؟',
      createdAt: '2026-12-10T10:00:00Z',
      status: 'new',
    },
  });
  assert.equal(next.messages.length, 1);
  assert.equal(next.activityLogs.length, 1);
  const stats = getDashboardStats(next, refDate);
  assert.equal(stats.unreadMessages, 1);
  assert.equal(stats.publishedOffersCount, 1);
  assert.equal(stats.unpublishedOffersCount, 3);
});

test('all 75 uploaded opening-offer flyers and verified Bruqin business details are configured', () => {
  assert.equal(INITIAL_PRODUCTS.length, 75);
  assert.equal(INITIAL_OFFERS.length, 75);

  const uniqueImages = new Set(INITIAL_OFFERS.map((o) => o.image));
  assert.equal(uniqueImages.size, 75);
  assert.ok(INITIAL_OFFERS.every((o) => o.price > 0 && o.status === 'published'));
  assert.ok(INITIAL_OFFERS.every((o) => o.startDate === '2026-12-12' && o.endDate === '2026-12-12'));

  const refBeforeOpening = new Date('2026-12-10T10:00:00Z');
  assert.equal(getPublishedOffers(INITIAL_OFFERS, 'all', 'newest', refBeforeOpening).length, 75);

  const refAfterOpening = new Date('2026-12-13T10:00:00Z');
  assert.equal(getPublishedOffers(INITIAL_OFFERS, 'all', 'newest', refAfterOpening).length, 0);

  assert.equal(INITIAL_CATEGORIES.length, 12);
  assert.ok(INITIAL_CATEGORIES.every((c) => !c.image.startsWith('artwork:')));
  assert.ok(
    INITIAL_CATEGORIES.every((c) => c.image !== IMAGES.HERO_MALL && c.image !== IMAGES.STOREFRONT),
    'shopping hall and storefront facade removed from categories'
  );

  assert.equal(INITIAL_TESTIMONIALS.length, 3);
  assert.ok(
    INITIAL_TESTIMONIALS.every(
      (t) => t.comment.includes('وفّر معنا مول') && t.authorRole.includes('بروقين')
    )
  );

  assert.equal(INITIAL_MALL_INFO.phone, '0597060560');
  assert.equal(INITIAL_MALL_INFO.whatsapp, '');
  assert.equal(INITIAL_MALL_INFO.instagramUrl, '');
  assert.equal(INITIAL_MALL_INFO.facebookUrl, 'https://www.facebook.com/waffermanamall');
  assert.equal(INITIAL_MALL_INFO.address, 'بروقين - وسط البلد');
  assert.equal(INITIAL_MALL_INFO.landmark, 'بالقرب من مدرسة بنات بروقين الثانوية');
  assert.equal(INITIAL_MALL_INFO.coordinates, '32.076724, 35.094378');
  assert.equal(INITIAL_MALL_INFO.messengerUrl, 'https://www.messenger.com/channel/waffermanamall');
  assert.ok(INITIAL_HOMEPAGE.openingDate.startsWith('2026-12-12'));
  assert.ok(INITIAL_HOMEPAGE.sectionOrder.includes('branch_tour'));

  assert.equal(REAL_BRANCH_PHOTOS.length, 13);
  const galleryIds = new Set(INITIAL_GALLERY.map((g) => g.id));
  assert.equal(galleryIds.has('gal-1'), false, 'gal-1 (shopping hall) removed from gallery');
  assert.equal(galleryIds.has('gal-2'), false, 'gal-2 (exterior facade) removed from gallery');
  assert.ok(
    INITIAL_GALLERY.every((g) => g.image !== IMAGES.HERO_MALL && g.image !== IMAGES.STOREFRONT),
    'shopping hall and storefront facade images excluded from gallery'
  );
  for (let i = 3; i <= 7; i += 1) {
    assert.ok(galleryIds.has(`gal-${i}`), `existing gallery item gal-${i} preserved`);
  }
  for (const realPhoto of REAL_BRANCH_PHOTOS) {
    assert.ok(galleryIds.has(realPhoto.id));
    assert.ok(INITIAL_MEDIA.some((m) => m.url === realPhoto.image));
  }
});

test('buildRouteSeo generates valid Google SEO metadata, canonical URLs, and Schema.org JSON-LD per route', () => {
  const origin = 'https://waffermaana.example';

  const homeSeo = buildRouteSeo('/', origin, INITIAL_STORE_STATE);
  assert.ok(homeSeo.title.length >= 30 && homeSeo.title.length <= 60);
  assert.ok(homeSeo.description.length >= 110 && homeSeo.description.length <= 165);
  assert.equal(homeSeo.canonicalUrl, `${origin}/`);
  assert.equal(homeSeo.ogType, 'website');
  assert.ok(homeSeo.ogImage.startsWith(`${origin}/assets/aistudio/`));
  const homeGraph = homeSeo.jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.ok(Array.isArray(homeGraph));
  assert.ok(homeGraph.some((node) => node['@type'] === 'GroceryStore'));
  assert.ok(homeGraph.some((node) => node['@type'] === 'WebSite'));
  assert.ok(homeGraph.some((node) => node['@type'] === 'FAQPage'));

  const firstOffer = INITIAL_OFFERS[0];
  const offerSeo = buildRouteSeo(`/offers/${firstOffer.id}`, origin, INITIAL_STORE_STATE);
  assert.ok(offerSeo.title.includes(firstOffer.title));
  assert.equal(offerSeo.ogType, 'product');
  assert.equal(offerSeo.canonicalUrl, `${origin}/offers/${firstOffer.id}`);
  const offerGraph = offerSeo.jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.ok(offerGraph.some((node) => node['@type'] === 'Product'));
  assert.ok(offerGraph.some((node) => node['@type'] === 'BreadcrumbList'));

  const categorySeo = buildRouteSeo('/categories/food-essentials/', origin, INITIAL_STORE_STATE);
  assert.equal(categorySeo.canonicalUrl, `${origin}/categories/food-essentials`);
  assert.ok(categorySeo.title.includes('المواد الغذائية'));
  const categoryGraph = categorySeo.jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.ok(categoryGraph.some((node) => node['@type'] === 'CollectionPage'));

  const locationSeo = buildRouteSeo('/location', origin, INITIAL_STORE_STATE);
  assert.ok(locationSeo.description.includes('0597060560'));
  assert.ok(locationSeo.description.includes('بروقين'));
});

