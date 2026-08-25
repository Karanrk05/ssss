import React from 'react';
import { CAFE_INFO, CAFE_LOGO } from '../data/cafeData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  className?: string;
  glow?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  showSubtitle = true,
  className = '',
  glow = true,
}) => {
  const sizeClasses = {
    xs: {
      img: 'w-7 h-7',
      title: 'text-sm',
      subtitle: 'text-[9px]',
    },
    sm: {
      img: 'w-9 h-9',
      title: 'text-base',
      subtitle: 'text-[10px]',
    },
    md: {
      img: 'w-11 h-11',
      title: 'text-lg sm:text-xl',
      subtitle: 'text-[11px]',
    },
    lg: {
      img: 'w-14 h-14',
      title: 'text-2xl',
      subtitle: 'text-xs',
    },
    xl: {
      img: 'w-20 h-20 sm:w-24 sm:h-24',
      title: 'text-3xl sm:text-4xl',
      subtitle: 'text-sm',
    },
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Emblem Image Container with Gold Border Ring */}
      <div className="relative shrink-0">
        {glow && (
          <div className="absolute -inset-1 bg-[#d4af37]/35 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none" />
        )}
        <div className={`relative ${currentSize.img} rounded-full p-[2px] bg-gradient-to-br from-[#f3e5ab] via-[#d4af37] to-[#8a6b18] shadow-lg shadow-black/60 overflow-hidden`}>
          <img
            src={CAFE_LOGO}
            alt="The Glitters Cafe Official Emblem Logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full bg-[#120d09]"
          />
        </div>
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-serif ${currentSize.title} font-bold tracking-wide text-white group-hover:text-[#d4af37] transition-colors flex items-center gap-1.5 leading-tight`}>
            {CAFE_INFO.name}
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] inline-block"></span>
          </span>
          {showSubtitle && (
            <span className={`${currentSize.subtitle} text-[#c4b5a5]/85 font-medium tracking-wider -mt-0.5 font-sans`}>
              {CAFE_INFO.marathiName} · Pune
            </span>
          )}
        </div>
      )}
    </div>
  );
};
