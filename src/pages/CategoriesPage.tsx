import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMallStore } from '../hooks/useMallStore';
import { getPublishedOffers } from '../lib/store-logic';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { VisualMedia } from '../components/ui/VisualMedia';

export const CategoriesPage: React.FC = () => {
  const { state } = useMallStore();
  const [query, setQuery] = useState('');
  const reduceMotion = useReducedMotion();
  const offersByCategory = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getPublishedOffers>>();
    for (const offer of getPublishedOffers(state.offers)) {
      const list = map.get(offer.categoryId);
      if (list) list.push(offer);
      else map.set(offer.categoryId, [offer]);
    }
    return map;
  }, [state.offers]);

  const visibleCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.categories
      .filter((c) => c.visible)
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
  }, [state.categories, query]);

  return (
    <div>
      <section className="bg-[#063B2C] text-white py-14 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'الأقسام' }]} light />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#F2D58A] mb-2">
                أقسام وفّر معنا مول · بروقين
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                جميع أقسام وفّر معنا مول
              </h1>
              <p className="text-base text-white/80 mt-2 max-w-2xl">
                استعرض أقسام المول الـ 12 المنظمة بعناية لتجد كافة احتياجات البيت وعروض يوم الافتتاح السبت 12/12/2026.
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-white/60 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن قسم..."
                aria-label="ابحث عن قسم"
                className="w-full rounded-xl bg-white/10 border border-white/20 pr-10 pl-4 py-2.5 text-sm text-white placeholder:text-white/60 focus:bg-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gradient-to-b from-[#04281E] via-[#063B2C] to-[#042A1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {visibleCategories.length === 0 ? (
            <div className="rounded-2xl bg-[#084533] border border-[#D6A52B]/25 p-12 text-center">
              <p className="font-display font-bold text-lg text-white mb-2">
                لم يتم العثور على قسم مطابق لبحثك
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-5 py-2.5 rounded-xl bg-[#D6A52B] text-[#063B2C] text-sm font-bold"
              >
                عرض جميع الأقسام
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleCategories.map((cat, idx) => {
                const catOffers = offersByCategory.get(cat.id) ?? [];
                const previewOffers = catOffers.slice(0, 3);
                const deptNum = String(idx + 1).padStart(2, '0');
                return (
                  <motion.article
                    key={cat.id}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reduceMotion ? undefined : { y: -6 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      delay: reduceMotion ? 0 : Math.min(idx * 0.03, 0.2),
                    }}
                    className="group luxury-card-glow flex flex-col rounded-2xl bg-[#084533] border border-[#D6A52B]/25 hover:border-[#D6A52B] overflow-hidden shadow-lg"
                  >
                    <Link to={`/categories/${cat.slug}`} className="aspect-4/3 overflow-hidden block relative bg-[#04281E]">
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
                          <h2 className="font-display font-extrabold text-lg text-white group-hover:text-[#F2D58A] transition-colors truncate">
                            {cat.name}
                          </h2>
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
                        <div className="mb-4 flex items-center gap-2">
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
                              className="w-11 h-11 rounded-lg bg-white/10 border border-white/15 hover:border-[#D6A52B] flex items-center justify-center text-xs font-bold text-[#F2D58A] tabular-nums shrink-0"
                            >
                              +{catOffers.length - 3}
                            </Link>
                          )}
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
          )}
        </div>
      </section>
    </div>
  );
};
