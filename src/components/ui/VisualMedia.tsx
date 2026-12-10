import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface VisualMediaProps {
  src: string;
  alt: string;
  artworkKey?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function resolveMediaSrc(src: string): string {
  if (!src) return src;
  if (/^(https?:|data:|blob:|artwork:)/i.test(src)) return src;
  const base = import.meta.env.BASE_URL || '/';
  if (base === '/' || !src.startsWith('/')) return src;
  const cleanBase = base.replace(/\/+$/, '');
  if (src.startsWith(`${cleanBase}/`)) return src;
  return `${cleanBase}${src}`;
}

function DepartmentArtwork({ artworkKey, title }: { artworkKey: string; title: string }) {
  switch (artworkKey) {
    case 'rice':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#F3EFE4] via-[#E9E2CE] to-[#D8CCA8] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <ellipse cx="120" cy="148" rx="76" ry="12" fill="#063B2C" fillOpacity="0.08" />
            {/* Woven burlap sack */}
            <path
              d="M66 64C66 56 76 50 120 50C164 50 174 56 174 64L182 138C182 146 156 150 120 150C84 150 58 146 58 138L66 64Z"
              fill="#C7A97E"
              stroke="#8C6D46"
              strokeWidth="2"
            />
            <path d="M74 62C96 70 144 70 166 62" stroke="#8C6D46" strokeWidth="2" fill="none" />
            {/* White rice dome */}
            <ellipse cx="120" cy="56" rx="46" ry="12" fill="#FFFDF8" />
            {/* Glass jar of lentils */}
            <rect x="34" y="84" width="44" height="60" rx="8" fill="#E38B4F" fillOpacity="0.9" stroke="#7A4922" strokeWidth="1.5" />
            <rect x="38" y="76" width="36" height="9" rx="3" fill="#063B2C" />
            {/* Golden wheat stalks */}
            <path d="M188 140C192 108 198 84 206 54" stroke="#D6A52B" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="195" cy="82" rx="5" ry="9" transform="rotate(-20 195 82)" fill="#D6A52B" />
            <ellipse cx="201" cy="68" rx="5" ry="9" transform="rotate(-20 201 68)" fill="#D6A52B" />
            <ellipse cx="206" cy="54" rx="4" ry="8" transform="rotate(-10 206 54)" fill="#F2D58A" />
          </svg>
        </div>
      );
    case 'oils':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#EDF3EC] via-[#E1ECE2] to-[#C8DEC9] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <ellipse cx="120" cy="148" rx="72" ry="11" fill="#063B2C" fillOpacity="0.1" />
            {/* Olive oil tall bottle */}
            <path
              d="M94 60L98 34H116L120 60C128 66 132 76 132 88V138C132 143 127 146 120 146H94C87 146 82 143 82 138V88C82 76 86 66 94 60Z"
              fill="#D6A52B"
              stroke="#063B2C"
              strokeWidth="2"
            />
            <rect x="97" y="24" width="20" height="11" rx="2" fill="#063B2C" />
            <rect x="89" y="88" width="36" height="34" rx="4" fill="#FFFDF7" stroke="#087A49" strokeWidth="1.5" />
            <circle cx="107" cy="105" r="7" fill="#087A49" />
            {/* Golden ghee jar */}
            <rect x="142" y="92" width="48" height="52" rx="10" fill="#F2D58A" stroke="#A67A14" strokeWidth="2" />
            <rect x="145" y="83" width="42" height="10" rx="3" fill="#087A49" />
            {/* Olives */}
            <circle cx="58" cy="136" r="10" fill="#087A49" />
            <circle cx="72" cy="140" r="8" fill="#063B2C" />
          </svg>
        </div>
      );
    case 'canned':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#F4F6F3] via-[#E5ECE6] to-[#D2DFD4] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <ellipse cx="120" cy="148" rx="78" ry="11" fill="#063B2C" fillOpacity="0.1" />
            {/* Back tall can */}
            <rect x="92" y="42" width="56" height="98" rx="8" fill="#063B2C" stroke="#D6A52B" strokeWidth="2" />
            <rect x="92" y="64" width="56" height="52" fill="#FFFFFF" />
            <circle cx="120" cy="90" r="14" fill="#D6A52B" />
            {/* Front left can */}
            <rect x="44" y="86" width="54" height="58" rx="7" fill="#087A49" stroke="#063B2C" strokeWidth="1.5" />
            <rect x="44" y="100" width="54" height="28" fill="#F2D58A" />
            {/* Front right glass jar */}
            <rect x="144" y="76" width="50" height="68" rx="10" fill="#C94A38" fillOpacity="0.88" stroke="#063B2C" strokeWidth="1.5" />
            <rect x="148" y="68" width="42" height="9" rx="3" fill="#D6A52B" />
          </svg>
        </div>
      );
    case 'beverages':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#EFF6F2] via-[#DFF0E7] to-[#C3E0D1] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <ellipse cx="120" cy="148" rx="74" ry="11" fill="#063B2C" fillOpacity="0.1" />
            {/* Pitcher */}
            <path d="M68 50H124L118 142H74L68 50Z" fill="#E89E24" fillOpacity="0.92" stroke="#063B2C" strokeWidth="2" />
            <path d="M124 64C140 64 142 98 122 104" stroke="#063B2C" strokeWidth="3" fill="none" />
            {/* Coffee pack */}
            <rect x="136" y="66" width="48" height="76" rx="6" fill="#063B2C" stroke="#D6A52B" strokeWidth="2" />
            <circle cx="160" cy="100" r="12" fill="#D6A52B" />
            {/* Citrus slice */}
            <circle cx="52" cy="134" r="14" fill="#F2D58A" stroke="#D6A52B" strokeWidth="2" />
          </svg>
        </div>
      );
    case 'snacks':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#FBF6EB] via-[#F3E8CE] to-[#E5D2A7] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <ellipse cx="120" cy="148" rx="76" ry="11" fill="#063B2C" fillOpacity="0.1" />
            {/* Crisp pouch */}
            <rect x="64" y="42" width="66" height="96" rx="12" fill="#087A49" stroke="#063B2C" strokeWidth="2" />
            <rect x="74" y="68" width="46" height="40" rx="8" fill="#F2D58A" />
            <circle cx="97" cy="88" r="11" fill="#D6A52B" />
            {/* Ceramic bowl with nuts */}
            <path d="M124 112C124 134 140 144 162 144C184 144 200 134 200 112H124Z" fill="#063B2C" />
            <circle cx="144" cy="108" r="8" fill="#D6A52B" />
            <circle cx="162" cy="104" r="9" fill="#C78A3B" />
            <circle cx="180" cy="108" r="8" fill="#F2D58A" />
          </svg>
        </div>
      );
    case 'household':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#F3F6F4] via-[#E5ECE8] to-[#D1DDD7] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <ellipse cx="120" cy="148" rx="76" ry="11" fill="#063B2C" fillOpacity="0.1" />
            {/* Glass storage containers */}
            <rect x="52" y="96" width="66" height="44" rx="8" fill="#FFFFFF" stroke="#087A49" strokeWidth="2" />
            <rect x="49" y="88" width="72" height="10" rx="4" fill="#063B2C" />
            <rect x="60" y="64" width="50" height="24" rx="6" fill="#FFFFFF" stroke="#087A49" strokeWidth="2" />
            <rect x="57" y="57" width="56" height="8" rx="3" fill="#D6A52B" />
            {/* Paper towel roll */}
            <rect x="138" y="54" width="44" height="86" rx="10" fill="#FFFFFF" stroke="#063B2C" strokeWidth="2" />
            <ellipse cx="160" cy="54" rx="22" ry="6" fill="#E5ECE8" stroke="#063B2C" strokeWidth="2" />
            <ellipse cx="160" cy="54" rx="7" ry="2.5" fill="#063B2C" />
          </svg>
        </div>
      );
    case 'personal_care':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#EEF6F2] via-[#DCECE4] to-[#C2DFD0] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <ellipse cx="120" cy="148" rx="74" ry="11" fill="#063B2C" fillOpacity="0.1" />
            {/* Pump dispenser */}
            <rect x="66" y="66" width="44" height="76" rx="10" fill="#087A49" stroke="#063B2C" strokeWidth="2" />
            <rect x="82" y="48" width="12" height="18" fill="#D6A52B" />
            <path d="M76 48H102" stroke="#063B2C" strokeWidth="4" strokeLinecap="round" />
            {/* Cream bottle */}
            <rect x="122" y="82" width="42" height="60" rx="10" fill="#FFFFFF" stroke="#063B2C" strokeWidth="2" />
            <rect x="131" y="70" width="24" height="12" rx="3" fill="#D6A52B" />
            {/* Natural soap bar */}
            <rect x="148" y="122" width="46" height="22" rx="8" fill="#82A878" stroke="#063B2C" strokeWidth="1.5" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#063B2C] via-[#087A49] to-[#0A5A3C] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[230px]" aria-label={title}>
            <circle cx="120" cy="90" r="56" fill="#D6A52B" fillOpacity="0.16" stroke="#D6A52B" strokeWidth="2" />
            <path
              d="M78 82H162L152 132H88L78 82Z"
              fill="#FFFFFF"
              fillOpacity="0.95"
              stroke="#D6A52B"
              strokeWidth="2.5"
            />
            <path d="M98 82C98 62 142 62 142 82" stroke="#F2D58A" strokeWidth="4" fill="none" />
            <circle cx="120" cy="107" r="10" fill="#087A49" />
          </svg>
        </div>
      );
  }
}

export const VisualMedia: React.FC<VisualMediaProps> = ({
  src,
  alt,
  artworkKey,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
}) => {
  const [errored, setErrored] = useState(false);

  if (src?.startsWith('artwork:')) {
    const key = src.replace('artwork:', '') || artworkKey || 'other';
    return (
      <div className={`overflow-hidden ${className}`}>
        <DepartmentArtwork artworkKey={key} title={alt} />
      </div>
    );
  }

  if (!src || errored) {
    if (artworkKey) {
      return (
        <div className={`overflow-hidden ${className}`}>
          <DepartmentArtwork artworkKey={artworkKey} title={alt} />
        </div>
      );
    }
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#063B2C] to-[#087A49] text-white p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 text-[#F2D58A] mb-2" />
        <span className="text-xs font-medium text-white/90 line-clamp-2">{alt}</span>
      </div>
    );
  }

  const resolvedSrc = resolveMediaSrc(src);

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={resolvedSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={imgClassName}
      />
    </div>
  );
};
