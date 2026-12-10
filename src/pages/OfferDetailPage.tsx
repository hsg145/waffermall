import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, Check, FileText, MapPin, Phone, Share2 } from 'lucide-react';
import { useMallStore } from '../hooks/useMallStore';
import {
  calculateDiscountPercent,
  formatArabicDate,
  formatCurrency,
  isOfferPubliclyVisible,
} from '../lib/formatters';
import { getPublishedOffers } from '../lib/store-logic';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { OfferCard } from '../components/offers/OfferCard';
import { VisualMedia } from '../components/ui/VisualMedia';

export const OfferDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, showToast } = useMallStore();
  const [linkCopied, setLinkCopied] = useState(false);
  const offer = state.offers.find((o) => o.id === id);

  const categoryMap = useMemo(
    () => new Map(state.categories.map((c) => [c.id, c])),
    [state.categories]
  );

  const handleShareOffer = async () => {
    if (!offer) return;
    const shareUrl = window.location.href;
    const shareText = `${offer.title} — ${formatCurrency(offer.price, state.siteSettings.currencySymbol)} في وفّر معنا مول بروقين`;
    if (navigator.share) {
      try {
        await navigator.share({ title: offer.title, text: shareText, url: shareUrl });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      showToast('تم نسخ رابط العرض للمشاركة');
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      showToast('يمكنك نسخ الرابط من شريط العنوان لمشاركته', 'info');
    }
  };

  if (!offer || !isOfferPubliclyVisible(offer)) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-extrabold text-2xl text-[#063B2C]">
          العرض غير متاح أو انتهت مدته
        </h1>
        <p className="text-sm text-[#18251E]/75">
          قد يكون العرض منتهياً أو غير متوفر حالياً. يمكنك استعراض العروض النشطة حالياً.
        </p>
        <Link
          to="/offers"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087A49] text-white text-sm font-bold"
        >
          <ArrowRight className="w-4 h-4" />
          <span>عرض جميع العروض المتاحة</span>
        </Link>
      </div>
    );
  }

  const category = state.categories.find((c) => c.id === offer.categoryId);
  const discount = calculateDiscountPercent(offer.price, offer.previousPrice);
  const similarOffers = getPublishedOffers(state.offers)
    .filter((o) => o.id !== offer.id && (o.categoryId === offer.categoryId || o.featured))
    .slice(0, 3);

  return (
    <div className="bg-[#F7F9F6] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', to: '/' },
            { label: 'العروض', to: '/offers' },
            { label: offer.title },
          ]}
        />

        <div className="rounded-3xl bg-white border border-[#063B2C]/10 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 w-full min-w-0 bg-[#FBF9F2] p-5 sm:p-7 flex items-center justify-center border-b lg:border-b-0 lg:border-l border-[#063B2C]/10">
              <div className="relative w-full max-w-[440px] aspect-square rounded-2xl overflow-hidden shadow-md bg-[#FBF9F2]">
                <VisualMedia
                  src={offer.image}
                  alt={offer.title}
                  artworkKey={offer.artworkKey}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-contain"
                />
                {discount !== null && !offer.image?.startsWith('/assets/aistudio/') && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-[#D6A52B] text-[#063B2C] text-xs sm:text-sm font-extrabold tabular-nums shadow-sm">
                    توفير {discount}%
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#18251E]/65">
                  {category && (
                    <Link
                      to={`/categories/${category.slug}`}
                      className="font-bold text-[#087A49] hover:underline"
                    >
                      {category.name}
                    </Link>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{offer.weightOrSize}</span>
                </div>

                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C] leading-snug">
                  {offer.title}
                </h1>

                <p className="text-base text-[#18251E]/80 leading-relaxed">{offer.description}</p>

                <div className="pt-4 pb-4 border-y border-[#063B2C]/10 flex flex-wrap items-baseline gap-4">
                  <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#087A49] tabular-nums">
                    {formatCurrency(offer.price, state.siteSettings.currencySymbol)}
                  </span>
                  {offer.previousPrice && offer.previousPrice > offer.price && (
                    <span className="text-lg text-[#18251E]/45 line-through tabular-nums">
                      {formatCurrency(offer.previousPrice, state.siteSettings.currencySymbol)}
                    </span>
                  )}
                </div>

                <div className="space-y-3 text-sm text-[#18251E]/80">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#D6A52B] shrink-0 mt-1" />
                    <span>
                      {offer.startDate === offer.endDate
                        ? `مدة العرض: يوم واحد فقط — السبت ${formatArabicDate(offer.startDate)} (يوم الافتتاح)`
                        : `مدة العرض: من ${formatArabicDate(offer.startDate)} حتى ${formatArabicDate(offer.endDate)}`}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <FileText className="w-4 h-4 text-[#087A49] shrink-0 mt-1" />
                    <span>شروط العرض: {offer.terms}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#063B2C] shrink-0 mt-1" />
                    <span>
                      متوفر في {state.mallInfo.address} — {state.mallInfo.landmark}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <Link
                  to="/location"
                  className="cta-shimmer px-6 py-3 rounded-xl bg-[#087A49] text-white font-bold text-sm hover:bg-[#063B2C] transition-colors"
                >
                  اعرف موقع المول للاستفادة من العرض
                </Link>
                <a
                  href={`tel:${state.mallInfo.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#063B2C] text-[#F2D58A] font-bold text-sm hover:bg-[#087A49] hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>اتصل للاستفسار: {state.mallInfo.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={handleShareOffer}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#087A49]/25 text-[#087A49] font-bold text-sm hover:bg-[#087A49]/5 transition-colors"
                >
                  {linkCopied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                  <span>{linkCopied ? 'تم نسخ الرابط' : 'مشاركة العرض'}</span>
                </button>
                <Link
                  to="/offers"
                  className="px-5 py-3 rounded-xl border border-[#063B2C]/15 text-[#063B2C] font-bold text-sm hover:bg-[#F7F9F6] transition-colors"
                >
                  العودة للعروض
                </Link>
              </div>
            </div>
          </div>
        </div>

        {similarOffers.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-display font-bold text-2xl text-[#063B2C]">عروض مشابهة قد تهمك</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarOffers.map((item) => (
                <OfferCard
                  key={item.id}
                  offer={item}
                  category={categoryMap.get(item.categoryId)}
                  currencySymbol={state.siteSettings.currencySymbol}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
