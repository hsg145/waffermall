import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useMallStore } from '../hooks/useMallStore';
import { getPublishedOffers } from '../lib/store-logic';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { OfferCard } from '../components/offers/OfferCard';
import { ProductCard } from '../components/products/ProductCard';
import { VisualMedia } from '../components/ui/VisualMedia';

export const CategoryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { state } = useMallStore();
  const [query, setQuery] = useState('');

  const category = state.categories.find((c) => c.slug === slug && c.visible);

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-extrabold text-2xl text-[#063B2C]">
          القسم غير موجود أو غير متاح حالياً
        </h1>
        <Link
          to="/categories"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087A49] text-white text-sm font-bold"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى جميع الأقسام</span>
        </Link>
      </div>
    );
  }

  const normalizedQuery = query.trim().toLowerCase();
  const offers = getPublishedOffers(state.offers, category.id).filter(
    (o) =>
      !normalizedQuery ||
      o.title.toLowerCase().includes(normalizedQuery) ||
      o.description.toLowerCase().includes(normalizedQuery)
  );

  const products = state.products
    .filter((p) => p.published && p.categoryId === category.id)
    .filter(
      (p) =>
        !normalizedQuery ||
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery)
    );

  return (
    <div>
      <section className="bg-[#063B2C] text-white py-12 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs
              items={[
                { label: 'الرئيسية', to: '/' },
                { label: 'الأقسام', to: '/categories' },
                { label: category.name },
              ]}
              light
            />
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              {category.name}
            </h1>
            <p className="text-base text-white/85 leading-relaxed max-w-2xl">
              {category.description}
            </p>
            <div className="relative max-w-md pt-2">
              <Search className="w-4 h-4 text-white/60 absolute right-3.5 top-1/2 -translate-y-1/2 mt-1" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`ابحث داخل قسم ${category.name}...`}
                aria-label={`ابحث داخل قسم ${category.name}`}
                className="w-full rounded-xl bg-white/10 border border-white/20 pr-10 pl-4 py-2.5 text-sm text-white placeholder:text-white/60"
              />
            </div>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#D6A52B]/35 aspect-16/10">
            <VisualMedia
              src={category.image}
              alt={category.name}
              artworkKey={category.artworkKey}
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9F6] space-y-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl text-[#063B2C] mb-6">
            العروض النشطة في {category.name}
          </h2>
          {offers.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-8 text-center text-sm text-[#18251E]/70">
              لا توجد عروض ترويجية منشورة لهذا القسم حالياً.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  category={category}
                  currencySymbol={state.siteSettings.currencySymbol}
                />
              ))}
            </div>
          )}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl text-[#063B2C] mb-6">
            منتجات {category.name}
          </h2>
          {products.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-8 text-center text-sm text-[#18251E]/70">
              لا توجد منتجات مطابقة للبحث في هذا القسم.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  category={category}
                  currencySymbol={state.siteSettings.currencySymbol}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
