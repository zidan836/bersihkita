import React from 'react';

interface BersihLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'full' | 'horizontal' | 'icon-only' | 'badge';
  className?: string;
  showText?: boolean;
  textColor?: string;
}

export const BersihLogo: React.FC<BersihLogoProps> = ({
  size = 'md',
  variant = 'horizontal',
  className = '',
  showText = true
}) => {
  // Dimension mapping
  const sizeMap = {
    xs: { iconSize: 22, fontSize: 'text-[10px]', gap: 'gap-1' },
    sm: { iconSize: 28, fontSize: 'text-xs', gap: 'gap-1.5' },
    md: { iconSize: 36, fontSize: 'text-[13px] sm:text-[14px]', gap: 'gap-2' },
    lg: { iconSize: 52, fontSize: 'text-base sm:text-lg', gap: 'gap-2.5' },
    xl: { iconSize: 72, fontSize: 'text-xl sm:text-2xl', gap: 'gap-3' },
    '2xl': { iconSize: 96, fontSize: 'text-2xl sm:text-3xl', gap: 'gap-3.5' }
  };

  const { iconSize, gap } = sizeMap[size] || sizeMap.md;

  // The stylized B Leaf + Bin + Sparkles Emblem SVG
  const EmblemSvg = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0 drop-shadow-2xs overflow-visible select-none"
    >
      {/* 1. Upper Loop & Left Stem of "B" (Deep Forest Green) */}
      <path
        d="M68 28 C92 28, 128 28, 142 48 C154 65, 146 88, 128 98 C108 108, 92 108, 68 108 Z"
        fill="#0f592d"
      />
      
      {/* Left Vertical Spine */}
      <rect x="36" y="28" width="38" height="136" rx="14" fill="#0f592d" />

      {/* 2. Lower Loop of "B" (Vibrant Leaf Green) */}
      <path
        d="M68 88 C96 88, 148 84, 160 114 C170 138, 154 164, 126 164 C96 164, 68 164, 52 164 Z"
        fill="#5ea333"
      />

      {/* Smooth connecting bridge between spine and lower loop */}
      <path
        d="M48 64 C48 120, 48 140, 76 164 C64 164, 44 164, 38 148 C36 128, 36 64, 48 64 Z"
        fill="#0f592d"
      />

      {/* 3. White Leaf Cut-out in Upper Part of B */}
      <path
        d="M48 114 C48 88, 66 52, 114 42 C108 64, 88 88, 64 104 C54 110, 48 114, 48 114 Z"
        fill="#ffffff"
      />
      {/* Delicate inner leaf spine */}
      <path
        d="M52 108 C68 84, 88 64, 112 44"
        stroke="#0f592d"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* 4. White Clean Trash Bin in Lower Loop */}
      <g transform="translate(94, 98)">
        {/* Bin Top Handle */}
        <path
          d="M16 4 H28"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Bin Lid */}
        <rect
          x="8"
          y="7"
          width="28"
          height="6.5"
          rx="3.2"
          fill="#ffffff"
        />

        {/* Bin Body */}
        <path
          d="M10 14.5 H34 L31.5 42 C31.2 46.5, 27.5 49, 23 49 H21 C16.5 49, 12.8 46.5, 12.5 42 Z"
          fill="#ffffff"
        />

        {/* 3 Vertical Slits/Cutouts on Bin */}
        <line
          x1="16.5"
          y1="22"
          x2="16.5"
          y2="39"
          stroke="#5ea333"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line
          x1="22"
          y1="22"
          x2="22"
          y2="39"
          stroke="#5ea333"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line
          x1="27.5"
          y1="22"
          x2="27.5"
          y2="39"
          stroke="#5ea333"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* 5. Golden Amber Sparkles (Top Right of B) */}
      {/* Sparkle 1 (Large 4-point star) */}
      <path
        d="M172 38 C172 45, 178 51, 185 51 C178 51, 172 57, 172 64 C172 57, 166 51, 159 51 C166 51, 172 45, 172 38 Z"
        fill="#f59e0b"
      />
      {/* Sparkle 2 (Small 4-point star) */}
      <path
        d="M188 66 C188 71, 192 75, 197 75 C192 75, 188 79, 188 84 C188 79, 184 75, 179 75 C184 75, 188 71, 188 66 Z"
        fill="#f59e0b"
      />
    </svg>
  );

  // Render "BersihKita" stylized text (compact and sleek)
  const TextComponent = (
    <div className={`font-heading font-black tracking-tight leading-none select-none flex items-center justify-center ${
      size === 'xs' ? 'text-[10px]' :
      size === 'sm' ? 'text-[11px]' :
      size === 'md' ? 'text-[13px]' :
      size === 'lg' ? 'text-base' :
      size === 'xl' ? 'text-xl' : 'text-2xl'
    }`}>
      <span className="text-[#0f592d]">Bersih</span>
      <span className="text-[#5ea333] ml-0.5">Kita</span>
    </div>
  );

  if (variant === 'icon-only' || !showText) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {EmblemSvg}
      </div>
    );
  }

  if (variant === 'full' || size === 'xl' || size === '2xl') {
    // Vertical / Stacked Presentation (for Splash & Auth)
    return (
      <div className={`inline-flex flex-col items-center justify-center gap-2 ${className}`}>
        <div className="relative">
          {EmblemSvg}
        </div>
        {TextComponent}
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div className={`inline-flex flex-col items-center justify-center gap-1 p-2 bg-white rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-[#e5e2e1]/80 ${className}`}>
        {EmblemSvg}
        {TextComponent}
      </div>
    );
  }

  // Default: Vertical Layout (Logo on top, Text "BersihKita" underneath for clean, non-cramped spacing)
  return (
    <div className={`inline-flex flex-col items-center justify-center gap-0.5 ${className}`}>
      {EmblemSvg}
      {showText && TextComponent}
    </div>
  );
};
