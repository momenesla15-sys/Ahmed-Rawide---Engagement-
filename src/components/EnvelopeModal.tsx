import React, { useState } from 'react';
import { WEDDING_DETAILS, VENUE_DETAILS } from '../data/weddingData';
import { LuxuryCrestOrnament, GoldFlourishDivider } from './FloralDividers';
import { Sparkles, Heart, Globe, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface EnvelopeModalProps {
  onOpen: () => void;
}

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({ onOpen }) => {
  const { lang, setLang, t } = useLanguage();
  const [step, setStep] = useState<'envelope' | 'language'>('envelope');
  const [selectedLang, setSelectedLang] = useState<Language>(lang);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpenComplete, setIsOpenComplete] = useState(false);

  const handleOpenEnvelopeClick = () => {
    // Show language choice modal step
    setStep('language');
  };

  const handleSelectLanguage = (selected: Language) => {
    setSelectedLang(selected);
    setLang(selected);
    setIsOpening(true);
    onOpen();
    setTimeout(() => {
      setIsOpenComplete(true);
    }, 1000);
  };

  if (isOpenComplete) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3d2b1f]/85 backdrop-blur-md transition-all duration-1000 ${
        isOpening ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
    >
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.25)_0%,transparent_70%)]" />

      {/* Main Outer Card Container */}
      <div className="relative w-full max-w-lg mx-auto bg-white rounded-2xl gold-border-glow p-6 sm:p-10 text-center luxury-card-shadow overflow-hidden transform transition-all duration-500">
        
        {/* Subtle Decorative Gold Inner Border */}
        <div className="absolute inset-2.5 sm:inset-3 border border-[#c5a059]/30 rounded-xl pointer-events-none" />

        {/* Top Ornament */}
        <div className="flex justify-center mb-3 sm:mb-4">
          <LuxuryCrestOrnament size={52} className="animate-float-slow text-[#c5a059]" />
        </div>

        {step === 'envelope' ? (
          <>
            {/* Monogram / Names */}
            <p className={`text-xs text-[#c5a059] mb-2 ${
              lang === 'ar' ? 'font-amiri font-bold text-sm' : 'font-cinzel tracking-[0.3em] uppercase'
            }`}>
              {t.exclusiveInvitation}
            </p>
            
            <div className="my-3 flex flex-col items-center justify-center">
              <h1 className={`text-4xl sm:text-5xl text-[#c5a059] leading-tight drop-shadow-sm ${
                lang === 'ar' ? 'font-aref font-bold' : 'font-pinyon'
              }`}>
                {t.groomName}
              </h1>
              <div className={`text-base sm:text-lg text-[#c5a059] -my-1 ${
                lang === 'ar' ? 'font-aref font-bold' : 'font-cormorant italic text-[#5c4335] my-0.5'
              }`}>
                {lang === 'ar' ? 'وَ' : '&'}
              </div>
              <h1 className={`text-4xl sm:text-5xl text-[#c5a059] leading-tight drop-shadow-sm ${
                lang === 'ar' ? 'font-aref font-bold' : 'font-pinyon'
              }`}>
                {t.brideName}
              </h1>
            </div>

            <p className={`text-lg sm:text-xl text-[#5c4335] mb-6 ${
              lang === 'ar' ? 'font-amiri leading-relaxed' : 'font-cormorant italic'
            }`}>
              "{t.togetherWithFamilies}"
            </p>

            <div className="my-6 py-4 border-y border-[#c5a059]/20 flex flex-col items-center justify-center space-y-1">
              <span className={`text-[#3d2b1f] ${
                lang === 'ar' ? 'font-amiri font-bold text-lg' : 'font-cinzel text-sm tracking-widest'
              }`}>
                {t.dateDisplay}
              </span>
              <span className={`text-[#5c4335]/80 ${
                lang === 'ar' ? 'font-amiri text-sm' : 'font-montserrat text-xs tracking-wider'
              }`}>
                {t.venueHall} — {t.venueCityCountry}
              </span>
            </div>

            {/* Interactive Wax Seal Button */}
            <div className="mt-8 flex flex-col items-center justify-center space-y-4">
              <button
                onClick={handleOpenEnvelopeClick}
                className="group relative inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#3d2b1f] hover:bg-[#c5a059] text-[#f5f2ed] font-montserrat text-xs tracking-[0.25em] uppercase font-medium shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 mr-2.5 text-[#f5f2ed] animate-spin-slow" />
                <span>{t.openInvitation}</span>
                <Heart className="w-3.5 h-3.5 ml-2.5 text-[#f5f2ed] fill-current" />
                
                {/* Shimmer Overlay */}
                <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>

              <p className="font-cormorant text-sm text-[#5c4335]/70 italic">
                {t.clickToUnfold}
              </p>
            </div>
          </>
        ) : (
          /* Step 2: Refined Language Choice Dialog Box */
          <div className="space-y-4 sm:space-y-5 animate-fadeIn">
            {/* Header / Titles Block */}
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f5f2ed] border border-[#c5a059]/40 text-[#c5a059] mb-2 shadow-xs">
                <Globe className="w-4 h-4" />
              </div>

              {/* Stacked Titles without slash */}
              <h2 className="font-amiri font-bold text-2xl sm:text-3xl text-[#3d2b1f] leading-tight">
                اختر لغة الدعوة
              </h2>
              <h3 className="font-cormorant font-semibold text-base sm:text-lg text-[#c5a059] tracking-widest uppercase mt-0.5">
                Select Your Language
              </h3>

              {/* Subtitles */}
              <div className="mt-2 space-y-0.5 text-center max-w-md mx-auto">
                <p className="font-amiri text-xs sm:text-sm text-[#5c4335] leading-relaxed">
                  يرجى اختيار اللغة المفضلة لعرض تفاصيل حفل الزفاف
                </p>
                <p className="font-cormorant text-xs sm:text-sm text-[#5c4335]/80 italic">
                  Please choose your preferred language to view the wedding invitation
                </p>
              </div>
            </div>

            <GoldFlourishDivider className="my-2.5 opacity-75" />

            {/* Language Selection Buttons */}
            <div className="grid grid-cols-1 gap-3.5 pt-1">
              {/* Arabic Option */}
              <button
                type="button"
                onClick={() => handleSelectLanguage('ar')}
                className={`group relative p-4 rounded-xl border transition-all duration-300 flex items-center justify-between text-right cursor-pointer ${
                  selectedLang === 'ar'
                    ? 'bg-[#3d2b1f] text-[#f5f2ed] border-[#c5a059] shadow-lg scale-[1.01]'
                    : 'bg-[#f5f2ed] hover:bg-[#3d2b1f] text-[#3d2b1f] hover:text-[#f5f2ed] border-[#c5a059]/40 hover:border-[#c5a059] shadow-xs hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-3 space-x-reverse">
                  {/* Subtle Flag Badge */}
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/90 text-xs border border-[#c5a059]/30 shrink-0 shadow-2xs">
                    🇪🇬
                  </span>
                  <div>
                    <div className="flex items-baseline space-x-2 space-x-reverse">
                      <h4 className="font-amiri font-bold text-xl sm:text-2xl leading-none">
                        العربية
                      </h4>
                      <span className="text-[11px] font-cormorant uppercase tracking-wider opacity-70">
                        (Arabic)
                      </span>
                    </div>
                    <p className="font-amiri text-xs opacity-80 mt-1 leading-snug">
                      دعوة كاملة باللغة العربية وبخطوط عربية أصيلة
                    </p>
                  </div>
                </div>

                {/* Check Icon */}
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  selectedLang === 'ar'
                    ? 'border-[#c5a059] bg-[#c5a059] text-[#3d2b1f]'
                    : 'border-[#c5a059]/60 group-hover:border-[#c5a059] text-transparent group-hover:text-[#c5a059]'
                }`}>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </button>

              {/* English Option */}
              <button
                type="button"
                onClick={() => handleSelectLanguage('en')}
                className={`group relative p-4 rounded-xl border transition-all duration-300 flex items-center justify-between text-left cursor-pointer ${
                  selectedLang === 'en'
                    ? 'bg-[#3d2b1f] text-[#f5f2ed] border-[#c5a059] shadow-lg scale-[1.01]'
                    : 'bg-[#f5f2ed] hover:bg-[#3d2b1f] text-[#3d2b1f] hover:text-[#f5f2ed] border-[#c5a059]/40 hover:border-[#c5a059] shadow-xs hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {/* Subtle Flag Badge */}
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/90 text-xs border border-[#c5a059]/30 shrink-0 shadow-2xs">
                    🇬🇧
                  </span>
                  <div>
                    <div className="flex items-baseline space-x-2">
                      <h4 className="font-cormorant font-bold text-xl sm:text-2xl leading-none">
                        English
                      </h4>
                    </div>
                    <p className="font-cormorant text-xs opacity-80 mt-1 leading-snug italic">
                      Full invitation experience in English
                    </p>
                  </div>
                </div>

                {/* Check Icon */}
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  selectedLang === 'en'
                    ? 'border-[#c5a059] bg-[#c5a059] text-[#3d2b1f]'
                    : 'border-[#c5a059]/60 group-hover:border-[#c5a059] text-transparent group-hover:text-[#c5a059]'
                }`}>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

