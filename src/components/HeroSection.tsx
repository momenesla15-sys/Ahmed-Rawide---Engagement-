import React from 'react';
import { GoldFlourishDivider, LuxuryCrestOrnament } from './FloralDividers';
import { useLanguage } from '../context/LanguageContext';

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 pt-16 pb-12 overflow-hidden">
      {/* Gentle Radial Light Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(197,160,89,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Decorative Top Arch Frame */}
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        
        {/* Monogram Ring */}
        <div className="relative mb-6">
          <LuxuryCrestOrnament size={88} className="animate-float-slow text-[#c5a059]" />
          <span className={`absolute inset-0 flex items-center justify-center text-[#c5a059] ${
            lang === 'ar' ? 'font-aref text-lg font-bold' : 'font-cinzel text-xl font-bold tracking-widest'
          }`}>
            {t.monogram}
          </span>
        </div>

        {/* Invitation Eyebrow */}
        <p className={`text-xs sm:text-sm text-[#5c4335] mb-3 ${
          lang === 'ar' ? 'font-amiri font-bold text-sm sm:text-base text-[#5c4335]' : 'font-cinzel tracking-[0.35em] uppercase'
        }`} dir={lang === 'ar' ? 'rtl' : undefined}>
          {t.exclusiveInvitation}
        </p>

        <p className={`text-lg sm:text-xl text-[#3d2b1f]/90 max-w-md mx-auto ${
          lang === 'ar' ? 'font-amiri text-xl sm:text-2xl font-normal leading-relaxed' : 'font-cormorant italic text-lg sm:text-xl'
        }`} dir={lang === 'ar' ? 'rtl' : undefined}>
          "{t.togetherWithFamilies}"
        </p>

        {/* Names Typography Group */}
        <div className="my-5 py-1 flex flex-col items-center justify-center" dir={lang === 'ar' ? 'rtl' : undefined}>
          <h1 className={`text-6xl sm:text-7xl md:text-8xl text-[#c5a059] leading-tight drop-shadow-sm ${
            lang === 'ar' ? 'font-aref font-bold py-0.5' : 'font-pinyon'
          }`}>
            {t.groomName}
          </h1>
          <div className={`text-xl sm:text-2xl text-[#c5a059] ${
            lang === 'ar' ? 'font-aref font-bold -my-2 sm:-my-3' : 'font-cormorant italic text-2xl sm:text-3xl text-[#5c4335] my-1'
          }`}>
            {lang === 'ar' ? 'وَ' : '&'}
          </div>
          <h1 className={`text-6xl sm:text-7xl md:text-8xl text-[#c5a059] leading-tight drop-shadow-sm ${
            lang === 'ar' ? 'font-aref font-bold py-0.5' : 'font-pinyon'
          }`}>
            {t.brideName}
          </h1>
        </div>

        <GoldFlourishDivider className="my-4" />

        {/* Date and Location */}
        <div className="space-y-2 mt-2" dir={lang === 'ar' ? 'rtl' : undefined}>
          <p className={`text-[#3d2b1f] ${
            lang === 'ar' ? 'font-amiri font-bold text-xl sm:text-2xl leading-snug' : 'font-cinzel text-base sm:text-lg font-semibold tracking-[0.2em] uppercase'
          }`}>
            {t.dateDisplay}
          </p>
          <p className={`text-[#5c4335] ${
            lang === 'ar' ? 'font-amiri text-sm sm:text-base' : 'font-montserrat text-xs tracking-[0.25em] uppercase'
          }`}>
            {t.venueHall} • {t.venueAddress}
          </p>
        </div>

        {/* Romantic Motto */}
        <p className={`mt-8 text-xl sm:text-2xl text-[#c5a059]/90 ${
          lang === 'ar' ? 'font-amiri font-bold text-2xl sm:text-3xl' : 'font-cormorant italic'
        }`} dir={lang === 'ar' ? 'rtl' : undefined}>
          "{t.romanticQuote}"
        </p>
        <p className={`mt-1 text-sm text-[#5c4335]/80 ${
          lang === 'ar' ? 'font-amiri text-base' : 'font-cormorant'
        }`} dir={lang === 'ar' ? 'rtl' : undefined}>
          {t.quoteSubtext}
        </p>
      </div>
    </section>
  );
};

