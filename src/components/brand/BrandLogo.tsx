import React from 'react';

export type BrandLogoVariant = 'horizontal' | 'square' | 'white' | 'transparent' | 'icon';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  showEnglish?: boolean;
}

export function BrandMarkSvg({
  darkBg = false,
  whiteOnly = false,
  className = 'w-10 h-10',
}: {
  darkBg?: boolean;
  whiteOnly?: boolean;
  className?: string;
}) {
  const fillBg = whiteOnly ? 'transparent' : darkBg ? '#087A49' : '#063B2C';
  const strokeAccent = whiteOnly ? '#FFFFFF' : '#D6A52B';
  const wStroke = '#FFFFFF';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill={fillBg}
        stroke={strokeAccent}
        strokeWidth="2.5"
      />
      {/* Stylized shopping cart basket integrated with W */}
      <path
        d="M11 19H17L21.5 39H46.5L51 23H20"
        stroke={strokeAccent}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 26.5L27.5 35.5L32.5 27.5L37.5 35.5L41.5 26.5"
        stroke={wStroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="46.5" r="2.8" fill={strokeAccent} />
      <circle cx="43" cy="46.5" r="2.8" fill={strokeAccent} />
    </svg>
  );
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  className = '',
  showEnglish = false,
}) => {
  if (variant === 'icon') {
    return <BrandMarkSvg className={className || 'w-10 h-10'} />;
  }

  if (variant === 'square') {
    return (
      <div
        className={`inline-flex flex-col items-center justify-center rounded-2xl bg-[#063B2C] border border-[#D6A52B]/50 p-5 text-center shadow-sm ${className}`}
      >
        <BrandMarkSvg darkBg className="w-14 h-14 mb-3" />
        <span className="font-display font-extrabold text-xl text-white leading-tight whitespace-nowrap">
          وفّر معنا <span className="text-[#F2D58A]">مول</span>
        </span>
        <span className="mt-1 text-[10px] tracking-[0.18em] font-semibold text-[#F2D58A]/90 uppercase whitespace-nowrap">
          WAFFER MAANA MALL
        </span>
      </div>
    );
  }

  if (variant === 'white') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <BrandMarkSvg whiteOnly className="w-10 h-10 shrink-0" />
        <div className="flex flex-col leading-tight">
          <span className="font-display font-extrabold text-lg text-white whitespace-nowrap">
            وفّر معنا مول
          </span>
          {showEnglish && (
            <span className="text-[10px] tracking-[0.14em] text-white/80 font-semibold whitespace-nowrap">
              WAFFER MAANA MALL
            </span>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'transparent') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <BrandMarkSvg className="w-10 h-10 shrink-0" />
        <div className="flex flex-col leading-tight">
          <span className="font-display font-extrabold text-lg text-[#063B2C] whitespace-nowrap">
            وفّر معنا <span className="text-[#087A49]">مول</span>
          </span>
          {showEnglish && (
            <span className="text-[10px] tracking-[0.14em] text-[#063B2C]/70 font-semibold whitespace-nowrap">
              WAFFER MAANA MALL
            </span>
          )}
        </div>
      </div>
    );
  }

  // Default horizontal header lockup (strictly concise single line per Top Bar Contract)
  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <BrandMarkSvg className="w-9 h-9 shrink-0" />
      <span className="font-display font-extrabold text-lg sm:text-xl text-[#063B2C] whitespace-nowrap shrink-0">
        وفّر معنا <span className="text-[#D6A52B]">مول</span>
      </span>
    </div>
  );
};
