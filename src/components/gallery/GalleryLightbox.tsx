import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { GalleryItem } from '../../types/mall';
import { VisualMedia, resolveMediaSrc } from '../ui/VisualMedia';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

const CATEGORY_LABELS: Record<GalleryItem['category'], string> = {
  mall: 'المول',
  products: 'المنتجات',
  categories: 'الأقسام',
  offers: 'العروض',
  events: 'الفعاليات',
};

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (items.length > 1) {
      const nextImg = new Image();
      nextImg.src = resolveMediaSrc(items[(activeIndex + 1) % items.length].image);
      const prevImg = new Image();
      prevImg.src = resolveMediaSrc(items[(activeIndex - 1 + items.length) % items.length].image);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl bg-[#063B2C] border border-[#D6A52B]/35 overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-[#F2D58A] font-semibold">{CATEGORY_LABELS[item.category]}</span>
            <span className="text-white/40" aria-hidden="true">·</span>
            <span className="tabular-nums text-white/75">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق عرض الصورة"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative h-[min(72vh,620px)] bg-[#031F17] flex items-center justify-center p-2 sm:p-4">
          <VisualMedia
            src={item.image}
            alt={item.title}
            className="w-full h-full"
            imgClassName="w-full h-full object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="الصورة السابقة"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#063B2C]/85 text-white hover:bg-[#087A49] border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="الصورة التالية"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#063B2C]/85 text-white hover:bg-[#087A49] border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="p-5 bg-[#063B2C] text-white">
          <h3 className="font-display font-bold text-lg text-[#F2D58A] mb-1">{item.title}</h3>
          <p className="text-sm text-white/80 leading-relaxed">{item.description}</p>
        </div>
      </motion.div>
    </div>
  );
};
