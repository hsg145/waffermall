import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[]; light?: boolean }> = ({
  items,
  light = false,
}) => {
  return (
    <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <ChevronLeft
                className={`w-3.5 h-3.5 shrink-0 ${light ? 'text-white/50' : 'text-[#18251E]/40'}`}
                aria-hidden="true"
              />
            )}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`transition-colors whitespace-nowrap ${
                  light ? 'text-white/75 hover:text-[#F2D58A]' : 'text-[#18251E]/65 hover:text-[#087A49]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`font-semibold whitespace-nowrap ${
                  light ? 'text-[#F2D58A]' : 'text-[#063B2C]'
                }`}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
