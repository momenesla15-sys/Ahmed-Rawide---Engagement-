import React from 'react';

export const GoldFlourishDivider: React.FC<{ className?: string }> = ({ className = 'my-8' }) => {
  return (
    <div className={`flex items-center justify-center space-x-3 opacity-90 ${className}`}>
      <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#c5a059]/60 to-[#c5a059]" />
      <svg className="w-6 h-6 text-[#c5a059]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 21L10.5 19.5C5.4 14.9 2 11.8 2 8C2 4.9 4.4 2.5 7.5 2.5C9.2 2.5 10.9 3.3 12 4.5C13.1 3.3 14.8 2.5 16.5 2.5C19.6 2.5 22 4.9 22 8C22 11.8 18.6 14.9 13.5 19.5L12 21Z" fill="rgba(197, 160, 89, 0.15)"/>
        <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 2" />
      </svg>
      <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#c5a059]/60 to-[#c5a059]" />
    </div>
  );
};

export const LuxuryCrestOrnament: React.FC<{ size?: number; className?: string }> = ({ size = 64, className = '' }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`text-[#c5a059] ${className}`}>
      <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.75" />
      {/* Decorative floral petals around circle */}
      <path d="M50 8C52 16 58 22 66 24C58 26 52 32 50 40C48 32 42 26 34 24C42 22 48 16 50 8Z" fill="currentColor" opacity="0.3" />
      <path d="M50 60C52 68 58 74 66 76C58 78 52 84 50 92C48 84 42 78 34 76C42 74 48 68 50 60Z" fill="currentColor" opacity="0.3" />
      <path d="M8 50C16 52 22 58 24 66C26 58 32 52 40 50C32 48 26 42 24 34C22 42 16 48 8 50Z" fill="currentColor" opacity="0.3" />
      <path d="M60 50C68 52 74 58 76 66C78 58 84 52 92 50C84 48 78 42 76 34C74 42 68 48 60 50Z" fill="currentColor" opacity="0.3" />
    </svg>
  );
};

export const CornerGoldBorder: React.FC = () => {
  return (
    <>
      {/* Top Left */}
      <svg className="absolute top-2 left-2 w-10 h-10 text-[#c5a059]/60 pointer-events-none" viewBox="0 0 40 40" fill="none">
        <path d="M0 40V12C0 5.37258 5.37258 0 12 0H40" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6" cy="6" r="2" fill="currentColor" />
      </svg>
      {/* Top Right */}
      <svg className="absolute top-2 right-2 w-10 h-10 text-[#c5a059]/60 pointer-events-none" viewBox="0 0 40 40" fill="none">
        <path d="M40 40V12C40 5.37258 34.6274 0 28 0H0" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="34" cy="6" r="2" fill="currentColor" />
      </svg>
      {/* Bottom Left */}
      <svg className="absolute bottom-2 left-2 w-10 h-10 text-[#c5a059]/60 pointer-events-none" viewBox="0 0 40 40" fill="none">
        <path d="M0 0V28C0 34.6274 5.37258 40 12 40H40" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6" cy="34" r="2" fill="currentColor" />
      </svg>
      {/* Bottom Right */}
      <svg className="absolute bottom-2 right-2 w-10 h-10 text-[#c5a059]/60 pointer-events-none" viewBox="0 0 40 40" fill="none">
        <path d="M40 0V28C40 34.6274 34.6274 40 28 40H0" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="34" cy="34" r="2" fill="currentColor" />
      </svg>
    </>
  );
};
