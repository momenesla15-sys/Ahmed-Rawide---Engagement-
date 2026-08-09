import React from 'react';
import { LuxuryCrestOrnament } from './FloralDividers';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const FooterSection: React.FC = () => {
  const { lang, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-16 px-4 text-center border-t border-[#c5a059]/30 bg-white/80 backdrop-blur-sm">
      <div className="max-w-xl mx-auto space-y-6">
        
        {/* Monogram Crest */}
        <div className="flex justify-center">
          <LuxuryCrestOrnament size={64} className="text-[#c5a059]" />
        </div>

        <div className="flex flex-col items-center justify-center space-y-1">
          <h2 className={`text-4xl sm:text-5xl text-[#c5a059] ${
            lang === 'ar' ? 'font-aref font-bold' : 'font-pinyon'
          }`}>
            {t.groomName}
          </h2>
          <span className={`text-base sm:text-lg text-[#c5a059] -my-1 ${
            lang === 'ar' ? 'font-aref font-bold' : 'font-cormorant italic text-[#5c4335]'
          }`}>
            {lang === 'ar' ? 'وَ' : '&'}
          </span>
          <h2 className={`text-4xl sm:text-5xl text-[#c5a059] ${
            lang === 'ar' ? 'font-aref font-bold' : 'font-pinyon'
          }`}>
            {t.brideName}
          </h2>
        </div>

        <p className={`text-xs text-[#3d2b1f] ${
          lang === 'ar' ? 'font-amiri font-bold text-sm sm:text-base' : 'font-cinzel tracking-[0.25em] uppercase'
        }`}>
          {t.dateDisplay} • {t.venueHall}
        </p>

        <p className={`text-lg sm:text-xl text-[#5c4335] max-w-lg mx-auto ${
          lang === 'ar' ? 'font-amiri font-bold text-xl sm:text-2xl' : 'font-cormorant italic'
        }`}>
          "{t.footerCantWait}"
        </p>

        <p className={`text-xs font-medium text-[#c5a059] ${
          lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-widest'
        }`}>
          {t.hashtag}
        </p>

        {/* Back to Top Button */}
        <div className="flex justify-center items-center pt-4">
          <button
            onClick={scrollToTop}
            title={lang === 'ar' ? 'الرجوع للأعلى' : 'Scroll to Top'}
            className="p-2.5 rounded-full bg-[#f5f2ed] gold-border text-[#c5a059] hover:border-[#c5a059] hover:scale-110 transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};

