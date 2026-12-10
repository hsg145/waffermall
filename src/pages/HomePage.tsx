import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Layers, MapPin, MessageSquare, Phone, Tag } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMallStore } from '../hooks/useMallStore';
import { getPublishedOffers } from '../lib/store-logic';
import type { HomeSectionId } from '../types/mall';
import {
  AboutSection,
  CategoriesSection,
  FAQSection,
  FeaturedOffersSection,
  FeaturesSection,
  FinalCTASection,
  GallerySection,
  LocationSection,
  OpeningBannerSection,
  RealBranchTourSection,
  TestimonialsSection,
} from '../components/home/HomeSections';
import { VisualMedia } from '../components/ui/VisualMedia';

const SECTION_COMPONENTS: Record<HomeSectionId, React.FC> = {
  features: FeaturesSection,
  categories: CategoriesSection,
  featured_offers: FeaturedOffersSection,
  opening_banner: OpeningBannerSection,
  about: AboutSection,
  branch_tour: RealBranchTourSection,
  gallery: GallerySection,
  location: LocationSection,
  testimonials: TestimonialsSection,
  faq: FAQSection,
  final_cta: FinalCTASection,
};

export const HomePage: React.FC = () => {
  const { state } = useMallStore();
  const { homepage, mallInfo } = state;
  const reduceMotion = useReducedMotion();
  const publishedOffersCount = getPublishedOffers(state.offers).length;
  const visibleCategoriesCount = state.categories.filter((c) => c.visible).length;

  return (
    <div>
      {/* C. Hero Section */}
      <section className="relative bg-[#063B2C] text-white overflow-hidden">
        {/* Subtle Emerald & Gold atmospheric illumination */}
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.22, 0.34, 0.22] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0CB66A]/25 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.1, 1], opacity: [0.16, 0.28, 0.16] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-[#D6A52B]/20 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-18 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <motion.p
                initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : 0.08 }}
                className="text-sm sm:text-base font-bold text-[#F2D58A]"
              >
                {homepage.heroBadge}
              </motion.p>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-[1.2] max-w-2xl">
                {homepage.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
                {homepage.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/offers"
                  className="cta-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D6A52B] text-[#063B2C] font-extrabold text-sm sm:text-base hover:bg-[#F2D58A] transition-colors shadow-lg whitespace-nowrap"
                >
                  <span>{homepage.heroPrimaryCta}</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
                <Link
                  to="/location"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/30 text-white font-bold text-sm sm:text-base hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#F2D58A]" />
                  <span>{homepage.heroSecondaryCta}</span>
                </Link>
                {mallInfo.messengerUrl && (
                  <a
                    href={mallInfo.messengerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 text-[#F2D58A] font-bold text-sm hover:bg-white/15 transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>قناة المجتمع</span>
                  </a>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-[#D6A52B]/35 shadow-2xl min-h-[280px] sm:min-h-[380px] group"
            >
              <VisualMedia
                src={homepage.heroImage}
                alt="وفّر معنا مول — صالة التسوق الحديثة في بروقين"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#063B2C]/65 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 right-4 left-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
                <span className="font-bold text-[#F2D58A]">
                  {mallInfo.address} — {mallInfo.landmark}
                </span>
                <span className="font-mono tabular-nums text-white/80">12 / 12 / 2026</span>
              </div>
            </motion.div>
          </div>

          {/* Architectural Quick Info Bar */}
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.16 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-white/12"
          >
            <Link
              to="/offers"
              className="min-w-0 overflow-hidden rounded-2xl bg-white/8 hover:bg-white/14 border border-white/12 hover:border-[#D6A52B]/60 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#D6A52B]/20 text-[#F2D58A] flex items-center justify-center shrink-0">
                <Tag className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0 w-full">
                <div className="font-display font-extrabold text-base sm:text-lg lg:text-xl text-white tabular-nums truncate">
                  {publishedOffersCount} عرض
                </div>
                <div className="text-[11px] sm:text-xs text-white/75 truncate">عروض الافتتاح المميزة</div>
              </div>
            </Link>

            <Link
              to="/categories"
              className="min-w-0 overflow-hidden rounded-2xl bg-white/8 hover:bg-white/14 border border-white/12 hover:border-[#D6A52B]/60 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0CB66A]/20 text-[#0CB66A] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0 w-full">
                <div className="font-display font-extrabold text-base sm:text-lg lg:text-xl text-white tabular-nums truncate">
                  {visibleCategoriesCount} قسماً
                </div>
                <div className="text-[11px] sm:text-xs text-white/75 truncate">تنظيم متكامل لكل البيت</div>
              </div>
            </Link>

            <div className="min-w-0 overflow-hidden rounded-2xl bg-white/8 border border-white/12 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#D6A52B]/20 text-[#F2D58A] flex items-center justify-center shrink-0">
                <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0 w-full">
                <div className="font-display font-extrabold text-base sm:text-lg lg:text-xl text-white tabular-nums truncate">
                  12/12/2026
                </div>
                <div className="text-[11px] sm:text-xs text-[#F2D58A]/90 truncate">السبت فقط (يوم الافتتاح)</div>
              </div>
            </div>

            <a
              href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
              className="min-w-0 overflow-hidden rounded-2xl bg-white/8 hover:bg-white/14 border border-white/12 hover:border-[#D6A52B]/60 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0CB66A]/20 text-[#0CB66A] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0 w-full">
                <div className="font-display font-extrabold text-base sm:text-lg lg:text-xl text-white tabular-nums truncate">
                  {mallInfo.phone}
                </div>
                <div className="text-[11px] sm:text-xs text-white/75 truncate">للتواصل والاستفسار</div>
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Sections D–M */}
      {homepage.sectionOrder.map((sectionId) => {
        if (homepage.hiddenSections.includes(sectionId)) return null;
        const Component = SECTION_COMPONENTS[sectionId];
        return Component ? <Component key={sectionId} /> : null;
      })}
    </div>
  );
};
