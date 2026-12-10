import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Home as HomeIcon,
  Layers,
  MapPin,
  Maximize2,
  MessageSquare,
  Navigation,
  Percent,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { REAL_BRANCH_PHOTOS } from '../../data/mock-gallery';
import { useMallStore } from '../../hooks/useMallStore';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsLink,
  computeCountdown,
  formatArabicDate,
} from '../../lib/formatters';
import { getPublishedOffers } from '../../lib/store-logic';
import type { FeaturePillar, GalleryItem } from '../../types/mall';
import { GalleryLightbox } from '../gallery/GalleryLightbox';
import { OfferCard } from '../offers/OfferCard';
import { VisualMedia } from '../ui/VisualMedia';

const FEATURE_ICONS: Record<FeaturePillar['iconName'], React.ReactNode> = {
  layers: <Layers className="w-6 h-6" />,
  percent: <Percent className="w-6 h-6" />,
  home: <HomeIcon className="w-6 h-6" />,
  sparkles: <Sparkles className="w-6 h-6" />,
};

export const FeaturesSection: React.FC = () => {
  const { state } = useMallStore();
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" className="py-16 bg-white border-b border-[#063B2C]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {state.homepage.features.map((feat, idx) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : idx * 0.06 }}
              className="group rounded-2xl bg-[#F7F9F6] border border-[#063B2C]/10 hover:border-[#D6A52B] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-[#063B2C] text-[#F2D58A] flex items-center justify-center mb-4 group-hover:bg-[#087A49] group-hover:scale-105 transition-all duration-300">
                {FEATURE_ICONS[feat.iconName]}
              </div>
              <h3 className="font-display font-bold text-lg text-[#063B2C] mb-2">{feat.title}</h3>
              <p className="text-sm text-[#18251E]/75 leading-relaxed">{feat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CategoriesSection: React.FC = () => {
  const { state } = useMallStore();
  const reduceMotion = useReducedMotion();

  const visibleCategories = useMemo(
    () =>
      state.categories
        .filter((c) => c.visible)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [state.categories]
  );

  const offersByCategory = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getPublishedOffers>>();
    for (const offer of getPublishedOffers(state.offers)) {
      const list = map.get(offer.categoryId);
      if (list) list.push(offer);
      else map.set(offer.categoryId, [offer]);
    }
    return map;
  }, [state.offers]);

  return (
    <section
      id="categories"
      className="cv-auto relative py-20 bg-gradient-to-b from-[#04281E] via-[#063B2C] to-[#042A1F] text-white overflow-hidden border-y border-[#D6A52B]/25"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-[#0CB66A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-[24rem] h-[24rem] rounded-full bg-[#D6A52B]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-bold text-[#F2D58A] mb-2">أقسام وفّر معنا مول</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
              تشكيلة متكاملة لكل احتياجات المنزل
            </h2>
            <p className="text-sm sm:text-base text-white/75 mt-2 max-w-2xl">
              12 قسماً رئيسياً منظماً بعناية لتجمع لك أساسيات البيت وعروض يوم الافتتاح السبت 12/12/2026 تحت سقف واحد.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-[#D6A52B]/35 text-sm font-bold text-[#F2D58A] hover:bg-[#D6A52B] hover:text-[#063B2C] transition-colors whitespace-nowrap shrink-0 group"
          >
            <span>عرض دليل الأقسام الكامل</span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleCategories.map((cat, idx) => {
            const catOffers = offersByCategory.get(cat.id) ?? [];
            const previewOffers = catOffers.slice(0, 3);
            const deptNum = String(idx + 1).padStart(2, '0');
            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: reduceMotion ? 0 : 0.22,
                  delay: reduceMotion ? 0 : Math.min(idx * 0.02, 0.14),
                }}
                className="group luxury-card-glow flex flex-col rounded-2xl bg-[#084533] border border-[#D6A52B]/25 hover:border-[#D6A52B] overflow-hidden shadow-lg"
              >
                <Link
                  to={`/categories/${cat.slug}`}
                  className="aspect-4/3 overflow-hidden block bg-[#04281E] relative"
                >
                  <VisualMedia
                    src={cat.image}
                    alt={cat.name}
                    artworkKey={cat.artworkKey}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#084533] via-[#084533]/25 to-transparent"
                  />
                  <span className="absolute bottom-3 right-4 font-mono text-xs font-bold text-[#F2D58A]/90 tracking-wider tabular-nums">
                    {deptNum}
                  </span>
                </Link>

                <div className="flex-1 flex flex-col p-5 pt-3">
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <Link to={`/categories/${cat.slug}`} className="min-w-0">
                      <h3 className="font-display font-extrabold text-lg text-white group-hover:text-[#F2D58A] transition-colors truncate">
                        {cat.name}
                      </h3>
                    </Link>
                    {catOffers.length > 0 && (
                      <span className="text-xs font-bold text-[#F2D58A] tabular-nums shrink-0">
                        {catOffers.length} عرض
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-white/75 line-clamp-2 leading-relaxed mb-4">
                    {cat.description}
                  </p>

                  {previewOffers.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center gap-2">
                        {previewOffers.map((offer) => (
                          <Link
                            key={offer.id}
                            to={`/offers/${offer.id}`}
                            title={offer.title}
                            className="w-11 h-11 rounded-lg overflow-hidden border border-white/20 hover:border-[#D6A52B] bg-[#FBF9F2] shrink-0 transition-transform hover:scale-105"
                          >
                            <VisualMedia
                              src={offer.image}
                              alt={offer.title}
                              className="w-full h-full"
                              imgClassName="w-full h-full object-cover"
                            />
                          </Link>
                        ))}
                        {catOffers.length > 3 && (
                          <Link
                            to={`/categories/${cat.slug}`}
                            className="w-11 h-11 rounded-lg bg-white/10 border border-white/15 hover:border-[#D6A52B] flex items-center justify-center text-xs font-bold text-[#F2D58A] tabular-nums shrink-0 transition-colors"
                          >
                            +{catOffers.length - 3}
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-auto pt-3.5 border-t border-white/12">
                    <Link
                      to={`/categories/${cat.slug}`}
                      className="inline-flex items-center justify-between w-full text-sm font-bold text-[#F2D58A] hover:text-white transition-colors"
                    >
                      <span>استكشف القسم</span>
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const FeaturedOffersSection: React.FC = () => {
  const { state } = useMallStore();
  const [selectedCat, setSelectedCat] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc'>('newest');

  const categoryMap = useMemo(
    () => new Map(state.categories.map((c) => [c.id, c])),
    [state.categories]
  );

  const allPublished = useMemo(
    () => getPublishedOffers(state.offers, 'all', sortBy),
    [state.offers, sortBy]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const o of allPublished) {
      counts.set(o.categoryId, (counts.get(o.categoryId) ?? 0) + 1);
    }
    return counts;
  }, [allPublished]);

  const filterCategories = useMemo(
    () => state.categories.filter((c) => c.visible && (categoryCounts.get(c.id) ?? 0) > 0),
    [state.categories, categoryCounts]
  );

  const displayedOffers = useMemo(() => {
    const filtered =
      selectedCat === 'all'
        ? allPublished
        : allPublished.filter((o) => o.categoryId === selectedCat);
    const featuredFirst =
      selectedCat === 'all' && sortBy === 'newest'
        ? [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured))
        : filtered;
    return featuredFirst.slice(0, 9);
  }, [allPublished, selectedCat, sortBy]);

  return (
    <section id="featured-offers" className="cv-auto py-20 bg-white border-y border-[#063B2C]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-bold text-[#D6A52B] mb-2">
              عروض يوم واحد فقط · السبت 12 / 12 / 2026
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C]">
              أبرز عروض الافتتاح في وفّر معنا مول
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F7F9F6] border border-[#063B2C]/10">
              <button
                type="button"
                onClick={() => setSortBy('newest')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  sortBy === 'newest'
                    ? 'bg-[#063B2C] text-white'
                    : 'text-[#18251E]/75 hover:text-[#063B2C]'
                }`}
              >
                الأبرز والأحدث
              </button>
              <button
                type="button"
                onClick={() => setSortBy('price_asc')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  sortBy === 'price_asc'
                    ? 'bg-[#063B2C] text-white'
                    : 'text-[#18251E]/75 hover:text-[#063B2C]'
                }`}
              >
                الأقل سعراً
              </button>
            </div>

            <Link
              to="/offers"
              className="cta-shimmer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#087A49] text-white text-xs sm:text-sm font-bold hover:bg-[#063B2C] transition-colors whitespace-nowrap"
            >
              <span>عرض كل العروض ({allPublished.length})</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs with smooth spring indicator */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
              selectedCat === 'all'
                ? 'text-[#F2D58A]'
                : 'bg-[#F7F9F6] text-[#18251E]/80 hover:bg-[#063B2C]/8'
            }`}
          >
            {selectedCat === 'all' && (
              <motion.span
                layoutId="home-offer-filter-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#063B2C] shadow-xs"
              />
            )}
            <span className="relative z-10">كل العروض ({allPublished.length})</span>
          </button>
          {filterCategories.map((cat) => {
            const count = categoryCounts.get(cat.id) ?? 0;
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#F2D58A]'
                    : 'bg-[#F7F9F6] text-[#18251E]/80 hover:bg-[#063B2C]/8'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="home-offer-filter-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#063B2C] shadow-xs"
                  />
                )}
                <span className="relative z-10">
                  {cat.name} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {displayedOffers.length === 0 ? (
          <div className="rounded-2xl bg-[#F7F9F6] border border-[#063B2C]/10 p-12 text-center">
            <p className="font-display font-bold text-lg text-[#063B2C] mb-2">
              لا توجد عروض منشورة في هذا القسم حالياً
            </p>
            <p className="text-sm text-[#18251E]/70 mb-4">
              تابعوا جميع الأقسام للاطلاع على العروض المتوفرة داخل المول.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className="px-4 py-2 rounded-xl bg-[#087A49] text-white text-sm font-bold"
            >
              عرض كل العروض
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedOffers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                category={categoryMap.get(offer.categoryId)}
                currencySymbol={state.siteSettings.currencySymbol}
              />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            to="/offers"
            className="cta-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#063B2C] text-[#F2D58A] font-bold text-sm hover:bg-[#087A49] hover:text-white transition-colors shadow-sm"
          >
            <span>تصفح جميع عروض الافتتاح ({allPublished.length} عرضاً)</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export const OpeningBannerSection: React.FC = () => {
  const { state } = useMallStore();
  const { homepage, mallInfo } = state;
  const reduceMotion = useReducedMotion();
  const [countdown, setCountdown] = useState(() =>
    homepage.openingCountdownEnabled ? computeCountdown(homepage.openingDate) : null
  );

  useEffect(() => {
    if (!homepage.openingCountdownEnabled) {
      setCountdown(null);
      return;
    }
    setCountdown(computeCountdown(homepage.openingDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(homepage.openingDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [homepage.openingDate, homepage.openingCountdownEnabled]);

  return (
    <section className="py-16 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.4 }}
          className="relative rounded-3xl bg-gradient-to-l from-[#063B2C] via-[#074A36] to-[#087A49] text-white overflow-hidden border border-[#D6A52B]/40 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
              <p className="text-sm font-bold text-[#F2D58A] mb-3">
                {countdown
                  ? `موعد الافتتاح الكبير: السبت ${formatArabicDate(homepage.openingDate)} · عروض ليوم واحد فقط`
                  : 'عروض الافتتاح في وفّر معنا مول — بروقين'}
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight mb-4">
                {homepage.openingBannerTitle}
              </h2>
              <p className="text-base text-white/85 leading-relaxed max-w-xl mb-6">
                {homepage.openingBannerSubtitle}
              </p>

              {/* Dynamic Countdown (auto-hides if expired) */}
              {countdown && (
                <div
                  aria-label="العد التنازلي للافتتاح"
                  className="grid grid-cols-4 gap-3 max-w-md mb-8"
                >
                  {[
                    { label: 'يوم', value: countdown.days },
                    { label: 'ساعة', value: countdown.hours },
                    { label: 'دقيقة', value: countdown.minutes },
                    { label: 'ثانية', value: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-xl bg-black/25 border border-[#D6A52B]/40 py-3 px-2 text-center shadow-inner"
                    >
                      <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#F2D58A] tabular-nums">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div className="text-xs text-white/75 mt-1">{unit.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/offers"
                  className="cta-shimmer px-6 py-3 rounded-xl bg-[#D6A52B] text-[#063B2C] font-bold text-sm hover:bg-[#F2D58A] transition-colors whitespace-nowrap"
                >
                  مشاهدة العروض
                </Link>
                <Link
                  to="/location"
                  className="px-6 py-3 rounded-xl border border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  معرفة الموقع
                </Link>
                {mallInfo.messengerUrl && (
                  <a
                    href={mallInfo.messengerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 border border-white/20 text-[#F2D58A] font-bold text-sm hover:bg-white/20 transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>انضم لقناة المجتمع</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 min-h-[260px] lg:min-h-full relative">
              <VisualMedia
                src={homepage.openingBannerImage}
                alt={homepage.openingBannerTitle}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const AboutSection: React.FC = () => {
  const { state } = useMallStore();
  const { homepage } = state;
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 bg-white border-y border-[#063B2C]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
        >
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#063B2C]/10 min-h-[320px] group shadow-sm">
            <VisualMedia
              src={homepage.aboutImage}
              alt="عن وفّر معنا مول في بروقين"
              className="w-full h-full"
              imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div>
              <p className="text-sm font-bold text-[#087A49] mb-2">من نحن</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C] mb-4">
                {homepage.aboutTitle}
              </h2>
              <p className="text-base text-[#18251E]/80 leading-relaxed">
                {homepage.aboutDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#063B2C]/10">
              <div>
                <h3 className="font-display font-bold text-base text-[#063B2C] mb-1.5">رؤيتنا</h3>
                <p className="text-sm text-[#18251E]/75 leading-relaxed">{homepage.aboutVision}</p>
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#063B2C] mb-1.5">رسالتنا</h3>
                <p className="text-sm text-[#18251E]/75 leading-relaxed">{homepage.aboutMission}</p>
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#063B2C] mb-1.5">قيمنا</h3>
                <p className="text-sm text-[#18251E]/75 leading-relaxed">{homepage.aboutValues}</p>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#087A49] hover:text-[#063B2C] group"
              >
                <span>اقرأ قصة وفّر معنا مول كاملة</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const LANDSCAPE_REAL_IDS = new Set([
  'real-7',
  'real-8',
  'real-9',
  'real-10',
  'real-11',
  'real-12',
  'real-13',
]);

function getLandscapeSpanClass(idx: number, total: number): string {
  if (total === 1) return 'sm:col-span-2 lg:col-span-12 aspect-16/10';
  if (total === 2) return 'lg:col-span-6 aspect-4/3';
  if (total === 7) {
    if (idx === 0) return 'sm:col-span-2 lg:col-span-6 aspect-4/3';
    if (idx === 1 || idx >= 5) return 'lg:col-span-6 aspect-4/3';
    return 'lg:col-span-4 aspect-4/3';
  }
  return 'lg:col-span-4 aspect-4/3';
}

export const RealBranchTourSection: React.FC = () => {
  const { state } = useMallStore();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const branchPhotos: GalleryItem[] = useMemo(() => {
    const storeRealPhotos = state.gallery.filter((g) => g.id.startsWith('real-') && g.visible);
    return (storeRealPhotos.length > 0 ? storeRealPhotos : REAL_BRANCH_PHOTOS).sort(
      (a, b) => a.displayOrder - b.displayOrder
    );
  }, [state.gallery]);

  const portraitPhotos = useMemo(
    () => branchPhotos.filter((p) => !LANDSCAPE_REAL_IDS.has(p.id)),
    [branchPhotos]
  );
  const landscapePhotos = useMemo(
    () => branchPhotos.filter((p) => LANDSCAPE_REAL_IDS.has(p.id)),
    [branchPhotos]
  );

  const renderPhotoCard = (item: GalleryItem, extraClass: string) => {
    const idx = branchPhotos.indexOf(item);
    const shotNum = String(idx + 1).padStart(2, '0');
    return (
      <motion.button
        key={item.id}
        type="button"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={reduceMotion ? undefined : { y: -5 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: reduceMotion ? 0 : 0.25,
          delay: reduceMotion ? 0 : Math.min((idx % 6) * 0.03, 0.15),
          ease: [0.16, 1, 0.3, 1],
        }}
        onClick={() => setLightboxIdx(idx)}
        aria-label={`معاينة صورة حقيقية: ${item.title}`}
        className={`group luxury-card-glow relative rounded-3xl overflow-hidden bg-[#042219] border border-[#D6A52B]/25 hover:border-[#D6A52B] text-right shadow-xl ${extraClass}`}
      >
        <VisualMedia
          src={item.image}
          alt={item.title}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031F17] via-[#031F17]/35 to-transparent opacity-90 group-hover:opacity-95 transition-opacity"
        />

        <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-[#F2D58A] tracking-widest tabular-nums bg-[#042219]/75 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#D6A52B]/30">
            {shotNum}
          </span>
          <span className="w-9 h-9 rounded-xl bg-[#042219]/75 backdrop-blur-xs border border-white/15 text-[#F2D58A] flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#D6A52B] group-hover:text-[#063B2C] transition-all duration-200">
            <Maximize2 className="w-4 h-4" />
          </span>
        </div>

        <div className="absolute bottom-0 right-0 left-0 p-5 sm:p-6 text-white">
          <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#F2D58A] group-hover:text-white transition-colors">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-white/85 line-clamp-2 mt-1.5 leading-relaxed">
            {item.description}
          </p>
        </div>
      </motion.button>
    );
  };

  return (
    <section
      id="branch-tour"
      className="cv-auto relative py-20 bg-gradient-to-b from-[#04281E] via-[#063B2C] to-[#042A1F] text-white overflow-hidden border-y border-[#D6A52B]/25"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#0CB66A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[24rem] h-[24rem] rounded-full bg-[#D6A52B]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-bold text-[#F2D58A] mb-2">
              من قلب فرع بروقين — وسط البلد
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
              لقطات حقيقية من أروقة وفّر معنا مول
            </h2>
            <p className="text-sm sm:text-base text-white/75 mt-2 max-w-2xl leading-relaxed">
              تجوّل بين الممرات والأرفف والثلاجات المجهّزة لاستقبالكم يوم الافتتاح الكبير السبت 12/12/2026 بتنظيم مريح وتشكيلة واسعة.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-[#D6A52B]/35 text-sm font-bold text-[#F2D58A] hover:bg-[#D6A52B] hover:text-[#063B2C] transition-colors whitespace-nowrap shrink-0 group"
          >
            <span>معرض الصور الكامل</span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        {landscapePhotos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 mb-6">
            {landscapePhotos.map((item, idx) =>
              renderPhotoCard(item, getLandscapeSpanClass(idx, landscapePhotos.length))
            )}
          </div>
        )}

        {portraitPhotos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portraitPhotos.map((item) => renderPhotoCard(item, 'aspect-3/4'))}
          </div>
        )}

        <GalleryLightbox
          items={branchPhotos}
          activeIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      </div>
    </section>
  );
};

export const GallerySection: React.FC = () => {
  const { state } = useMallStore();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const visibleItems: GalleryItem[] = state.gallery
    .filter((g) => g.visible)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, 6);

  return (
    <section id="gallery" className="py-20 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold text-[#087A49] mb-2">جولة مصوّرة داخل المول</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C]">
              معرض الصور والأقسام
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#087A49] hover:text-[#063B2C] whitespace-nowrap shrink-0 group"
          >
            <span>تصفح المعرض الكامل</span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {visibleItems.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'sm:col-span-2 lg:col-span-6 aspect-16/10'
                : idx === 1
                ? 'sm:col-span-2 lg:col-span-6 aspect-16/10'
                : 'lg:col-span-3 aspect-4/5';
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : idx * 0.05 }}
                onClick={() => setLightboxIdx(idx)}
                aria-label={`عرض صورة: ${item.title}`}
                className={`group relative rounded-2xl overflow-hidden border border-[#063B2C]/12 hover:border-[#D6A52B] ${
                  item.id.startsWith('gal-flyer-') ? 'bg-[#FBF9F2]' : 'bg-white'
                } text-right shadow-xs hover:shadow-xl transition-all ${spanClass}`}
              >
                <VisualMedia
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full"
                  imgClassName={`w-full h-full ${
                    item.id.startsWith('gal-flyer-') ? 'object-contain p-1.5' : 'object-cover'
                  } transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04281E]/90 via-[#04281E]/20 to-transparent flex flex-col justify-end p-5 text-white">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#F2D58A]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 line-clamp-2 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <GalleryLightbox
          items={visibleItems}
          activeIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      </div>
    </section>
  );
};

export const LocationSection: React.FC = () => {
  const { state, showToast } = useMallStore();
  const { mallInfo } = state;
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const fullAddress = `${mallInfo.address} — ${mallInfo.landmark}`;
  const embedUrl = buildGoogleMapsEmbedUrl(mallInfo.mapsEmbedQuery, mallInfo.coordinates);
  const directUrl = buildGoogleMapsLink(
    mallInfo.mapsDirectUrl,
    mallInfo.mapsEmbedQuery,
    mallInfo.coordinates
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      showToast('تم نسخ عنوان وفّر معنا مول');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('تعذر النسخ التلقائي — العنوان موضح أدناه', 'info');
    }
  };

  return (
    <section id="location" className="py-20 bg-white border-y border-[#063B2C]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-sm font-bold text-[#087A49] mb-2">زورونا في بروقين</p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C]">
            موقع وفّر معنا مول
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.38 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F7F9F6] border border-[#063B2C]/10 p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#063B2C] text-[#F2D58A] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#063B2C]">العنوان الرئيسي</h3>
                  <p className="text-sm text-[#18251E]/85 mt-1">{mallInfo.address}</p>
                  <p className="text-xs text-[#18251E]/65 mt-1">أقرب معلم: {mallInfo.landmark}</p>
                  {mallInfo.coordinates && (
                    <p className="text-xs font-mono text-[#087A49] mt-1 tabular-nums" dir="ltr">
                      {mallInfo.coordinates}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#087A49]/12 text-[#087A49] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#063B2C]">للتواصل والاستفسار</h3>
                  <a
                    href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                    className="text-sm font-bold text-[#087A49] hover:underline mt-1 inline-block tabular-nums"
                  >
                    {mallInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#087A49]/12 text-[#087A49] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#063B2C]">ساعات العمل</h3>
                  <p className="text-sm text-[#18251E]/85 mt-1">{mallInfo.workingHours}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={directUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087A49] text-white text-sm font-bold hover:bg-[#063B2C] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>فتح الاتجاهات</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#063B2C]/15 text-[#063B2C] text-sm font-bold hover:border-[#087A49] transition-colors whitespace-nowrap"
              >
                {copied ? <Check className="w-4 h-4 text-[#087A49]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'تم النسخ' : 'نسخ العنوان'}</span>
              </button>
              <a
                href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#087A49]/25 text-[#087A49] text-sm font-bold hover:bg-[#087A49]/5 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>اتصل الآن</span>
              </a>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#063B2C]/10 aspect-16/9">
              <VisualMedia
                src={mallInfo.coverImage}
                alt="واجهة وفّر معنا مول في بروقين"
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#063B2C]/12 min-h-[380px] bg-[#E8EFEA] shadow-sm">
            <iframe
              title="خريطة موقع وفّر معنا مول في بروقين"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[380px] border-0"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC = () => {
  const { state } = useMallStore();
  const reduceMotion = useReducedMotion();
  const approved = state.testimonials.filter((t) => t.approved && t.visible);

  return (
    <section id="testimonials" className="py-20 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold text-[#087A49] mb-2">ثقة عملائنا</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C]">
              آراء وتجارب المتسوقين
            </h2>
          </div>
          <p className="text-xs text-[#18251E]/60">
            تظهر هنا التقييمات المعتمدة من الإدارة فقط
          </p>
        </div>

        {approved.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-10 text-center">
            <p className="font-display font-bold text-lg text-[#063B2C] mb-1">
              نستعد لاستقبال تقييماتكم الحقيقية بعد الافتتاح
            </p>
            <p className="text-sm text-[#18251E]/70">
              يمكنكم مشاركة تجربتكم معنا عبر صفحة تواصل معنا في أي وقت.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approved.map((t, idx) => (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : idx * 0.06 }}
                className="rounded-2xl bg-white border border-[#063B2C]/10 hover:border-[#D6A52B]/60 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-[#D6A52B]" aria-label={`التقييم ${t.rating} من 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < t.rating ? 'fill-[#D6A52B]' : 'text-[#18251E]/20'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#18251E]/55 tabular-nums">
                      {formatArabicDate(t.publishedAt)}
                    </span>
                  </div>
                  <p className="text-sm text-[#18251E]/85 leading-relaxed mb-6">«{t.comment}»</p>
                </div>

                <div className="pt-4 border-t border-[#063B2C]/8">
                  <p className="font-display font-bold text-sm text-[#063B2C]">{t.authorName}</p>
                  <p className="text-xs text-[#18251E]/60 mt-0.5">{t.authorRole}</p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const FAQSection: React.FC = () => {
  const { state } = useMallStore();
  const [openId, setOpenId] = useState<string | null>(state.faqs[0]?.id ?? null);
  const reduceMotion = useReducedMotion();
  const sortedFaqs = [...state.faqs].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section id="faq" className="py-20 bg-white border-t border-[#063B2C]/8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="text-sm font-bold text-[#087A49] mb-2">إجابات واضحة</p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C]">
            الأسئلة الشائعة
          </h2>
        </div>

        <div className="divide-y divide-[#063B2C]/10 rounded-2xl border border-[#063B2C]/10 bg-[#F7F9F6] overflow-hidden">
          {sortedFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-right font-display font-bold text-base text-[#063B2C] hover:bg-[#F7F9F6]/70 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#087A49] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-[#18251E]/80 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const FinalCTASection: React.FC = () => {
  const { state } = useMallStore();
  const { homepage, mallInfo } = state;
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-16 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.35 }}
          className="rounded-3xl bg-[#063B2C] text-white p-8 sm:p-14 border border-[#D6A52B]/35 text-center shadow-lg relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F2D58A] mb-3">
              {homepage.finalCtaTitle}
            </h2>
            <p className="text-base text-white/85 max-w-2xl mx-auto mb-8 leading-relaxed">
              {homepage.finalCtaSubtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/location"
                className="cta-shimmer px-7 py-3.5 rounded-xl bg-[#D6A52B] text-[#063B2C] font-bold text-sm hover:bg-[#F2D58A] transition-colors whitespace-nowrap"
              >
                اعرف مكاننا
              </Link>
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-xl border border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                تواصل معنا
              </Link>
              {mallInfo.messengerUrl && (
                <a
                  href={mallInfo.messengerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#087A49] text-white font-bold text-sm hover:bg-[#0CB66A] transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>قناة المجتمع</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
