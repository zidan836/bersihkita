import React from 'react';

interface BersihLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'full' | 'badge' | 'compact';
  className?: string;
  showKita?: boolean;
}

export const BersihLogo: React.FC<BersihLogoProps> = ({
  size = 'md',
  variant = 'full',
  className = '',
  showKita = true
}) => {
  // Dimension mapping for responsive vector display
  const scaleMap = {
    xs: { height: 24, width: showKita ? 64 : 58 },
    sm: { height: 32, width: showKita ? 86 : 78 },
    md: { height: 42, width: showKita ? 112 : 102 },
    lg: { height: 60, width: showKita ? 160 : 145 },
    xl: { height: 84, width: showKita ? 220 : 200 },
    '2xl': { height: 110, width: showKita ? 290 : 260 }
  };

  const { height, width } = scaleMap[size] || scaleMap.md;

  const logoContent = (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ height, width: 'auto', maxHeight: '100%' }}
      className="overflow-visible select-none"
    >
      {/* 1. "BERSI" - Bold Black Sans Text */}
      <text
        x="6"
        y="54"
        fill="#000000"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
        fontWeight="900"
        fontSize="54"
        letterSpacing="-0.02em"
      >
        BERSI
      </text>

      {/* 2. Letter "H" with Trash Can inside */}
      <g transform="translate(164, 10)">
        {/* Left vertical bar of H */}
        <rect x="0" y="3" width="12" height="42" rx="0.5" fill="#46A040" />
        
        {/* Right vertical bar of H */}
        <rect x="25" y="3" width="12" height="42" rx="0.5" fill="#46A040" />
        
        {/* Horizontal crossbar of H */}
        <rect x="10" y="19" width="17" height="10" fill="#46A040" />

        {/* --- Trash Bin Emblem Overlay --- */}
        <g transform="translate(7, 8)">
          {/* Top handle on lid */}
          <path
            d="M8.5 2.5 H14.5"
            stroke="#46A040"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Lid */}
          <rect
            x="3.5"
            y="3.8"
            width="16"
            height="3.6"
            rx="1.4"
            fill="#FFFFFF"
            stroke="#46A040"
            strokeWidth="1.6"
          />

          {/* Can Body */}
          <path
            d="M5 7.4 H18 L16.8 24.5 Q16.6 27 14 27 H9 Q6.4 27 6.2 24.5 Z"
            fill="#FFFFFF"
            stroke="#46A040"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Vertical Rib 1 */}
          <line
            x1="9.5"
            y1="11"
            x2="9.5"
            y2="23"
            stroke="#46A040"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Vertical Rib 2 */}
          <line
            x1="13.5"
            y1="11"
            x2="13.5"
            y2="23"
            stroke="#46A040"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* 3. "KITA" text centered below */}
      {showKita && (
        <text
          x="120"
          y="84"
          textAnchor="middle"
          fill="#000000"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="0.32em"
        >
          KITA
        </text>
      )}
    </svg>
  );

  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center justify-center p-2.5 bg-white rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-[#e5e2e1]/80 ${className}`}>
        {logoContent}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      {logoContent}
    </div>
  );
};
