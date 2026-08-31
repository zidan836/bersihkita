import React from 'react';
import { BersihLogo } from './BersihLogo';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showText?: boolean;
  className?: string;
  variant?: 'light' | 'dark' | 'white';
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = true,
  className = ''
}) => {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <BersihLogo size={size} />
      {showTagline && (
        <span className="text-[11px] text-[#707a6c] mt-1 font-medium tracking-normal text-center">
          Kelola Sampah, Dapatkan Manfaat
        </span>
      )}
    </div>
  );
};
