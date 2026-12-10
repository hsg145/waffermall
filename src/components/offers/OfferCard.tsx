import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowLeft } from 'lucide-react';
import type { Category, Offer } from '../../types/mall';
import {
  calculateDiscountPercent,
  formatCurrency,
  formatOfferValidity,
} from '../../lib/formatters';
import { VisualMedia } from '../ui/VisualMedia';

interface OfferCardProps {
  offer: Offer;
  category?: Category;
  currencySymbol: string;
}

export const OfferCard: React.FC<OfferCardProps> = React.memo(({ offer, category, currencySymbol }) => {
  const discount = calculateDiscountPercent(offer.price, offer.previousPrice);

  return (
    <article className="cv-auto group relative flex flex-col rounded-2xl bg-white border border-[#063B2C]/10 hover:border-[#D6A52B] shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-250 overflow-hidden">
      <Link
        to={`/offers/${offer.id}`}
        className="relative block aspect-square bg-[#FBF9F2] overflow-hidden"
      >
        <VisualMedia
          src={offer.image}
          alt={offer.title}
          artworkKey={offer.artworkKey}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#063B2C]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250"
        />
        {offer.featured && !offer.image?.startsWith('/assets/aistudio/') && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#063B2C]/92 text-[#F2D58A] text-xs font-bold tracking-wide shadow-xs backdrop-blur-xs">
            عرض الافتتاح
          </span>
        )}
        {discount !== null && !offer.image?.startsWith('/assets/aistudio/') && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#D6A52B] text-[#063B2C] text-xs font-extrabold tabular-nums shadow-xs">
            خصم {discount}%
          </span>
        )}
      </Link>

      <div className="flex-1 flex flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#18251E]/65 mb-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-[#087A49] truncate">
              {category?.name ?? 'عروض المول'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{offer.weightOrSize}</span>
          </div>
          {offer.featured && (
            <span className="shrink-0 px-2 py-0.5 rounded-md bg-[#063B2C]/8 text-[#063B2C] font-bold text-[11px]">
              مميز
            </span>
          )}
        </div>

        <Link to={`/offers/${offer.id}`}>
          <h3 className="font-display font-bold text-lg text-[#18251E] group-hover:text-[#087A49] transition-colors line-clamp-2 mb-2">
            {offer.title}
          </h3>
        </Link>

        <p className="text-sm text-[#18251E]/70 line-clamp-2 leading-relaxed mb-4">
          {offer.description}
        </p>

        <div className="mt-auto pt-4 border-t border-[#063B2C]/8 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display font-extrabold text-2xl text-[#087A49] tabular-nums">
                {formatCurrency(offer.price, currencySymbol)}
              </span>
              {offer.previousPrice && offer.previousPrice > offer.price && (
                <span className="text-sm text-[#18251E]/45 line-through tabular-nums">
                  {formatCurrency(offer.previousPrice, currencySymbol)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#18251E]/65 mt-1 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#D6A52B] shrink-0" />
              <span>{formatOfferValidity(offer.startDate, offer.endDate)}</span>
            </div>
          </div>

          <Link
            to={`/offers/${offer.id}`}
            aria-label={`تفاصيل ${offer.title}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F9F6] text-[#063B2C] group-hover:bg-[#087A49] group-hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>التفاصيل</span>
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
});
