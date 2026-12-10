import React, { useState } from 'react';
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

export const GalleryPage: React.FC = () => {
  const { state } = useMallStore();
  const [activeTab, setActiveTab] = useState<'all' | GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = state.gallery
    .filter((g) => g.visible)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .filter((g) => activeTab === 'all' || g.category === activeTab);

  const realItems = items.filter((g) => g.id.startsWith('real-'));
  const standardItems = items.filter((g) => !g.id.startsWith('real-'));

  return (
    <div>
      <section className="bg-[#063B2C] text-white py-14 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'معرض الصور' }]} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            معرض صور وفّر معنا مول
          </h1>
          <p className="text-base text-white/80 max-w-2xl">
            لقطات حقيقية وتفاصيل بصرية لأجواء التسوق والأقسام والمنتجات والفعاليات في المول.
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
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#063B2C]">
                      لقطات حقيقية من أروقة وفّر معنا مول — بروقين
                    </h2>
                    <span className="text-xs font-bold text-[#087A49] tabular-nums">
                      {realItems.length} صور
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {realItems.map((item) => {
                      const idx = items.indexOf(item);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setLightboxIdx(idx)}
                          aria-label={`تكبير صورة ${item.title}`}
                          className="group relative aspect-3/4 rounded-2xl overflow-hidden bg-[#063B2C] border border-[#063B2C]/15 hover:border-[#D6A52B] text-right shadow-sm hover:shadow-xl transition-all"
                        >
                          <VisualMedia
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full"
                            imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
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
                          className="group relative aspect-4/3 rounded-2xl overflow-hidden bg-white border border-[#063B2C]/10 text-right shadow-xs hover:shadow-md transition-all"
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
