import React, { useState } from 'react';
import { CornerGoldBorder } from './FloralDividers';
import { Heart } from 'lucide-react';
import couplePhoto from '../assets/images/couple_childhood_photo_1786109308541.jpg';
import { useLanguage } from '../context/LanguageContext';

export const PhotoShowcase: React.FC = () => {
  const [imgError, setImgError] = useState<boolean>(false);
  const { lang, t } = useLanguage();

  return (
    <section className="py-16 px-4 max-w-3xl mx-auto text-center">
      <div className="relative bg-white rounded-2xl gold-border-glow p-6 sm:p-10 luxury-card-shadow overflow-hidden">
        
        {/* Gold Corner Accents */}
        <CornerGoldBorder />

        {/* Section Header */}
        <div className="mb-6">
          <p className={`text-xs uppercase text-[#c5a059] mb-1 ${
            lang === 'ar' ? 'font-cairo font-semibold tracking-wider' : 'font-cinzel tracking-[0.3em]'
          }`}>
            {t.momentsOfLove}
          </p>
          <h2 className={`text-4xl sm:text-5xl text-[#3d2b1f] ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-pinyon'
          }`}>
            {lang === 'ar' ? 'رحلة العمر معاً' : 'Our Childhood'}
          </h2>
        </div>

        {/* Framed Portrait Box */}
        <div className="relative mx-auto max-w-sm sm:max-w-md my-6 p-3 sm:p-4 rounded-2xl bg-gradient-to-b from-[#f5f2ed] via-[#faf7f2] to-[#e6dfd3] gold-border shadow-md">
          <div className="relative rounded-xl overflow-hidden bg-[#f5f2ed] flex items-center justify-center p-1 border border-[#c5a059]/30">
            
            {!imgError ? (
              <img
                src={couplePhoto}
                alt={`${t.namesCombined} Photo`}
                onError={() => setImgError(true)}
                className="w-full h-auto max-h-[480px] object-contain rounded-lg shadow-sm"
                referrerPolicy="no-referrer"
              />
            ) : (
              /* High-End Elegant Vector Placeholder if local file not found */
              <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-white via-[#f5f2ed] to-[#e6dfd3]/50">
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#c5a059]/60 flex items-center justify-center mb-4 text-[#c5a059] animate-pulse-glow">
                  <Heart className="w-8 h-8 fill-current" />
                </div>
                <h3 className={`text-3xl text-[#c5a059] ${
                  lang === 'ar' ? 'font-amiri font-bold' : 'font-pinyon'
                }`}>
                  {t.namesCombined}
                </h3>
                <p className={`text-sm italic text-[#5c4335] mt-2 ${
                  lang === 'ar' ? 'font-amiri' : 'font-cormorant'
                }`}>
                  "{t.quoteSubtext}"
                </p>
              </div>
            )}

            {/* Subtle Overlay Vignette */}
            <div className="absolute inset-0 ring-1 ring-inset ring-[#c5a059]/30 rounded-lg pointer-events-none" />
          </div>
        </div>

        {/* Romantic Caption */}
        <div className="my-6 space-y-2">
          <h3 className={`text-3xl sm:text-5xl text-[#c5a059] drop-shadow-sm ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-pinyon'
          }`}>
            "{t.romanticQuote}"
          </h3>
          <p className={`italic text-base sm:text-lg text-[#5c4335] max-w-lg mx-auto ${
            lang === 'ar' ? 'font-amiri' : 'font-cormorant'
          }`}>
            {t.quoteSubtext}
          </p>
        </div>

      </div>
    </section>
  );
};

