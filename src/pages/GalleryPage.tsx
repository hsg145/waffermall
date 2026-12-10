import React, { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { useMallStore } from '../hooks/useMallStore';
import type { GalleryCategory } from '../types/mall';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { GalleryLightbox } from '../components/gallery/GalleryLightbox';
import { VisualMedia } from '../components/ui/VisualMedia';

const TABS: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'mall', label: 'المول' },
  { id: 'products', label: 'المنتجات' },
  { id: 'categories', label: 'الأقسام' },
  { id: 'offers', label: 'العروض' },
  { id: 'events', label: 'الفعاليات' },
];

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
  if (total === 1) return 'sm:col-span-2 lg:col-span-6 aspect-4/3';
  if (total === 2) return 'lg:col-span-6 aspect-4/3';
  if (total === 7) {
    if (idx === 0) return 'sm:col-span-2 lg:col-span-6 aspect-4/3';
    if (idx === 1 || idx >= 5) return 'lg:col-span-6 aspect-4/3';
    return 'lg:col-span-4 aspect-4/3';
  }
  return 'lg:col-span-4 aspect-4/3';
}

export const GalleryPage: React.FC = () => {
  const { state } = useMallStore();
  const [activeTab, setActiveTab] = useState<'all' | GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = useMemo(
    () =>
      state.gallery
        .filter((g) => g.visible)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .filter((g) => activeTab === 'all' || g.category === activeTab),
    [state.gallery, activeTab]
  );

  const realItems = useMemo(() => items.filter((g) => g.id.startsWith('real-')), [items]);
  const realLandscapeItems = useMemo(
    () => realItems.filter((g) => LANDSCAPE_REAL_IDS.has(g.id)),
    [realItems]
  );
  const realPortraitItems = useMemo(
    () => realItems.filter((g) => !LANDSCAPE_REAL_IDS.has(g.id)),
    [realItems]
  );
  const standardItems = useMemo(() => items.filter((g) => !g.id.startsWith('real-')), [items]);

  return (
    <div>
      <section className="bg-[#063B2C] text-white py-14 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'معرض الصور' }]} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            معرض صور وفّر معنا مول
          </h1>
          <p className="text-base text-white/80 max-w-2xl">
            لقطات حقيقية وتفاصيل بصرية لأجواء التسوق والممرات والأقسام والمنتجات والفعاليات في المول.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-wrap items-center gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#063B2C] text-[#F2D58A]'
                    : 'bg-white text-[#18251E]/80 border border-[#063B2C]/10 hover:border-[#087A49]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {items.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-12 text-center">
              <p className="font-display font-bold text-lg text-[#063B2C]">
                لا توجد صور مضافة في هذا التصنيف حالياً
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {realItems.length > 0 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#063B2C]">
                      لقطات حقيقية من أروقة وفّر معنا مول — بروقين
                    </h2>
                    <span className="text-xs font-bold text-[#087A49] tabular-nums">
                      {realItems.length} صور
                    </span>
                  </div>

                  {realLandscapeItems.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
                      {realLandscapeItems.map((item, rIdx) => {
                        const idx = items.indexOf(item);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setLightboxIdx(idx)}
                            aria-label={`تكبير صورة ${item.title}`}
                            className={`cv-auto group relative rounded-2xl overflow-hidden bg-[#063B2C] border border-[#063B2C]/15 hover:border-[#D6A52B] text-right shadow-sm hover:shadow-xl transition-all ${getLandscapeSpanClass(
                              rIdx,
                              realLandscapeItems.length
                            )}`}
                          >
                            <VisualMedia
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full"
                              imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-[#042219]/70 backdrop-blur-xs border border-white/15 text-[#F2D58A] flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#D6A52B] group-hover:text-[#063B2C] transition-all">
                              <Maximize2 className="w-4 h-4" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#031F17]/90 via-[#031F17]/20 to-transparent flex flex-col justify-end p-5 text-white">
                              <h3 className="font-display font-bold text-base sm:text-lg text-[#F2D58A]">
                                {item.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-white/85 line-clamp-2 mt-1">
                                {item.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {realPortraitItems.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {realPortraitItems.map((item) => {
                        const idx = items.indexOf(item);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setLightboxIdx(idx)}
                            aria-label={`تكبير صورة ${item.title}`}
                            className="cv-auto group relative aspect-3/4 rounded-2xl overflow-hidden bg-[#063B2C] border border-[#063B2C]/15 hover:border-[#D6A52B] text-right shadow-sm hover:shadow-xl transition-all"
                          >
                            <VisualMedia
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full"
                              imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-[#042219]/70 backdrop-blur-xs border border-white/15 text-[#F2D58A] flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#D6A52B] group-hover:text-[#063B2C] transition-all">
                              <Maximize2 className="w-4 h-4" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#031F17]/90 via-[#031F17]/20 to-transparent flex flex-col justify-end p-5 text-white">
                              <h3 className="font-display font-bold text-base sm:text-lg text-[#F2D58A]">
                                {item.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-white/85 line-clamp-2 mt-1">
                                {item.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {standardItems.length > 0 && (
                <div className="space-y-4">
                  {realItems.length > 0 && (
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#063B2C]">
                      صور الأقسام وعروض الافتتاح
                    </h2>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {standardItems.map((item) => {
                      const idx = items.indexOf(item);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setLightboxIdx(idx)}
                          aria-label={`تكبير صورة ${item.title}`}
                          className="cv-auto group relative aspect-4/3 rounded-2xl overflow-hidden bg-white border border-[#063B2C]/10 hover:border-[#D6A52B] text-right shadow-xs hover:shadow-md transition-all"
                        >
                          <VisualMedia
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full"
                            imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex flex-col justify-end p-5 text-white">
                            <h3 className="font-display font-bold text-base text-[#F2D58A]">
                              {item.title}
                            </h3>
                            <p className="text-xs text-white/85 line-clamp-2 mt-1">
                              {item.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          <GalleryLightbox
            items={items}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onChangeIndex={setLightboxIdx}
          />
        </div>
      </section>
    </div>
  );
};
