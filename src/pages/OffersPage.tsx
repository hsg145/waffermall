import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useMallStore } from '../hooks/useMallStore';
import { getPublishedOffers } from '../lib/store-logic';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { OfferCard } from '../components/offers/OfferCard';

const PAGE_SIZE = 24;

export const OffersPage: React.FC = () => {
  const { state } = useMallStore();
  const [selectedCat, setSelectedCat] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'discount' | 'price_asc' | 'price_desc'>('newest');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const allPublishedAllCats = useMemo(() => getPublishedOffers(state.offers, 'all', 'newest'), [state.offers]);

  const categoryMap = useMemo(
    () => new Map(state.categories.map((c) => [c.id, c])),
    [state.categories]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const o of allPublishedAllCats) {
      counts.set(o.categoryId, (counts.get(o.categoryId) ?? 0) + 1);
    }
    return counts;
  }, [allPublishedAllCats]);

  const filteredOffers = useMemo(() => {
    const base = getPublishedOffers(
      state.offers,
      selectedCat,
      sortBy === 'price_desc' ? 'newest' : sortBy
    );
    const sorted =
      sortBy === 'price_desc' ? [...base].sort((a, b) => b.price - a.price) : base;

    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        o.description.toLowerCase().includes(q) ||
        o.weightOrSize.toLowerCase().includes(q)
    );
  }, [state.offers, selectedCat, sortBy, query]);

  const displayedOffers = filteredOffers.slice(0, visibleLimit);

  const visibleCategories = useMemo(
    () =>
      state.categories
        .filter((c) => c.visible)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [state.categories]
  );

  return (
    <div>
      <section className="bg-[#063B2C] text-white py-14 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'العروض' }]} light />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#F2D58A] mb-2">
                عروض يوم واحد فقط · السبت 12 / 12 / 2026 — افتتاح فرع بروقين
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                عروض افتتاح وفّر معنا مول ({allPublishedAllCats.length} عرضاً)
              </h1>
              <p className="text-base text-white/80 mt-2 max-w-2xl">
                جميع عروض الافتتاح سارية يوم السبت 12/12/2026 فقط داخل المول، مرتبة حسب الأقسام مع السعر والوزن وتفاصيل كل عرض.
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-white/60 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(PAGE_SIZE);
                }}
                placeholder="ابحث باسم المنتج أو العرض..."
                aria-label="ابحث في العروض"
                className="w-full rounded-xl bg-white/10 border border-white/20 pr-10 pl-4 py-2.5 text-sm text-white placeholder:text-white/60"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedCat('all');
                  setVisibleLimit(PAGE_SIZE);
                }}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  selectedCat === 'all'
                    ? 'text-[#F2D58A]'
                    : 'bg-white text-[#18251E]/80 border border-[#063B2C]/10 hover:border-[#087A49]'
                }`}
              >
                {selectedCat === 'all' && (
                  <motion.span
                    layoutId="offers-page-cat-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#063B2C]"
                  />
                )}
                <span className="relative z-10">كل الأقسام ({allPublishedAllCats.length})</span>
              </button>
              {visibleCategories.map((cat) => {
                const count = categoryCounts.get(cat.id) ?? 0;
                if (count === 0) return null;
                const active = selectedCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCat(cat.id);
                      setVisibleLimit(PAGE_SIZE);
                    }}
                    className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[#F2D58A]'
                        : 'bg-white text-[#18251E]/80 border border-[#063B2C]/10 hover:border-[#087A49]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="offers-page-cat-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#063B2C]"
                      />
                    )}
                    <span className="relative z-10">
                      {cat.name} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="offers-sort" className="text-xs font-bold text-[#18251E]/70">
                ترتيب:
              </label>
              <select
                id="offers-sort"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'newest' | 'discount' | 'price_asc' | 'price_desc')
                }
                className="rounded-xl bg-white border border-[#063B2C]/15 px-3 py-2 text-sm font-semibold text-[#063B2C]"
              >
                <option value="newest">الافتراضي</option>
                <option value="price_asc">الأقل سعراً</option>
                <option value="price_desc">الأعلى سعراً</option>
                <option value="discount">الأعلى خصماً</option>
              </select>
            </div>
          </div>

          {filteredOffers.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-12 text-center">
              <p className="font-display font-bold text-lg text-[#063B2C] mb-2">
                لا توجد عروض مطابقة لمعايير التصفية الحالية
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCat('all');
                  setQuery('');
                  setVisibleLimit(PAGE_SIZE);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#087A49] text-white text-sm font-bold"
              >
                إعادة ضبط الفلترة
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-[#18251E]/65 mb-5 tabular-nums">
                <span>
                  عرض {displayedOffers.length} من أصل {filteredOffers.length} عرض متاح
                </span>
              </div>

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

              {displayedOffers.length < filteredOffers.length && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                    className="cta-shimmer px-7 py-3 rounded-xl bg-[#087A49] text-white text-sm font-bold hover:bg-[#063B2C] transition-colors"
                  >
                    عرض المزيد ({filteredOffers.length - displayedOffers.length} متبقٍ)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit(filteredOffers.length)}
                    className="px-6 py-3 rounded-xl bg-white border border-[#063B2C]/15 text-[#063B2C] text-sm font-bold hover:border-[#087A49] transition-colors"
                  >
                    عرض الكل دفعة واحدة ({filteredOffers.length})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};
