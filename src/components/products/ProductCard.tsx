import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Category, Product } from '../../types/mall';
import { formatCurrency } from '../../lib/formatters';
import { VisualMedia } from '../ui/VisualMedia';

interface ProductCardProps {
  product: Product;
  category?: Category;
  currencySymbol: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  category,
  currencySymbol,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-2xl bg-white border border-[#063B2C]/10 hover:border-[#087A49]/55 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      <div className="aspect-square bg-[#FBF9F2] overflow-hidden">
        <VisualMedia
          src={product.image}
          alt={product.name}
          artworkKey={product.artworkKey}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex-1 flex flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#18251E]/65 mb-1.5">
          <span className="font-semibold text-[#087A49]">{category?.name ?? 'منتجات المول'}</span>
          <span aria-hidden="true">·</span>
          <span>{product.weightOrSize}</span>
        </div>
        <h3 className="font-display font-bold text-base sm:text-lg text-[#18251E] group-hover:text-[#087A49] transition-colors mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-[#18251E]/70 line-clamp-2 mb-4">{product.description}</p>
        <div className="mt-auto pt-3 border-t border-[#063B2C]/8 flex items-baseline gap-2">
          <span className="font-display font-extrabold text-xl text-[#063B2C] tabular-nums">
            {formatCurrency(product.price, currencySymbol)}
          </span>
          {product.previousPrice && product.previousPrice > product.price && (
            <span className="text-xs text-[#18251E]/45 line-through tabular-nums">
              {formatCurrency(product.previousPrice, currencySymbol)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};
