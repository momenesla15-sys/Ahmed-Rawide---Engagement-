import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { lang, setLang } = useLanguage();

  const toggleLanguage = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <div className="fixed top-4 left-4 z-40">
      <button
        onClick={toggleLanguage}
        title={lang === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
        className="group flex items-center space-x-2 space-x-reverse px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md gold-border-glow text-[#3d2b1f] hover:text-[#c5a059] shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 cursor-pointer text-xs font-montserrat font-medium"
      >
        <Globe className="w-4 h-4 text-[#c5a059] group-hover:rotate-45 transition-transform duration-300" />
        <span className={lang === 'ar' ? 'font-cairo font-bold text-sm' : 'font-montserrat font-bold'}>
          {lang === 'ar' ? 'English' : 'العربية'}
        </span>
      </button>
    </div>
  );
};
