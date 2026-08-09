import React, { useState } from 'react';
import { VENUE_DETAILS } from '../data/weddingData';
import { Navigation, Copy, Check, Shirt } from 'lucide-react';
import { GoldFlourishDivider } from './FloralDividers';
import { useLanguage } from '../context/LanguageContext';

export const VenueSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { lang, t } = useLanguage();

  const copyAddress = () => {
    const fullAddress = `${t.venueHall}, ${t.venueAddress}, ${t.venueCityCountry}`;
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl gold-border-glow p-6 sm:p-12 luxury-card-shadow text-center">
        
        {/* Section Header */}
        <div className="mb-8">
          <p className={`text-xs uppercase text-[#c5a059] mb-1 ${
            lang === 'ar' ? 'font-cairo font-semibold tracking-wider' : 'font-cinzel tracking-[0.3em]'
          }`}>
            {t.venueTitle}
          </p>
          <h2 className={`text-5xl sm:text-6xl text-[#3d2b1f] ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-pinyon'
          }`}>
            {t.venueName}
          </h2>
        </div>

        {/* Venue Information */}
        <div className="max-w-xl mx-auto space-y-3 mb-8">
          <h3 className={`text-2xl sm:text-3xl font-semibold text-[#c5a059] ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-playfair'
          }`}>
            {t.venueHall}
          </h3>
          <p className={`text-lg text-[#5c4335] ${
            lang === 'ar' ? 'font-cairo' : 'font-cormorant'
          }`}>
            {t.venueAddress} — {t.venueCityCountry}
          </p>
          <p className={`text-xs text-[#5c4335]/70 ${
            lang === 'ar' ? 'font-cairo' : 'font-montserrat tracking-widest'
          }`}>
            {t.coordinates}
          </p>
        </div>

        {/* Embedded Map Container */}
        <div className="relative w-full aspect-[16/9] max-h-[380px] rounded-xl overflow-hidden gold-border luxury-card-shadow my-6 bg-[#f5f2ed]">
          <iframe
            title="Vienna Hall Map Location"
            src={VENUE_DETAILS.embedMapUrl}
            className="w-full h-full border-0 grayscale-[20%] opacity-90 hover:grayscale-0 transition-all duration-500"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* Subtle Corner Frame Border */}
          <div className="absolute inset-0 ring-1 ring-inset ring-[#c5a059]/40 pointer-events-none rounded-xl" />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3 my-6">
          <a
            href={VENUE_DETAILS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center px-6 py-3 rounded-full bg-[#3d2b1f] hover:bg-[#c5a059] text-[#f5f2ed] text-xs font-medium shadow-md hover:scale-105 transition-all duration-300 ${
              lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-widest uppercase'
            }`}
          >
            <Navigation className="w-4 h-4 ml-2" />
            {t.openInGoogleMaps}
          </a>

          <button
            onClick={copyAddress}
            className={`inline-flex items-center px-6 py-3 rounded-full bg-[#f5f2ed] gold-border text-[#3d2b1f] text-xs hover:border-[#c5a059] hover:bg-[#e6dfd3]/50 transition-all shadow-sm ${
              lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-widest uppercase'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 ml-2 text-green-600" />
                {lang === 'ar' ? 'تم نسخ العنوان!' : 'Address Copied!'}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 ml-2 text-[#c5a059]" />
                {lang === 'ar' ? 'نسخ عنوان القاعة' : 'Copy Venue Address'}
              </>
            )}
          </button>
        </div>

        <GoldFlourishDivider className="my-10" />

        {/* Dress Code Section */}
        <div className="max-w-xl mx-auto p-6 rounded-xl bg-[#f5f2ed] gold-border text-center">
          <div className="flex justify-center mb-3">
            <div className="p-2 rounded-full bg-white gold-border text-[#c5a059]">
              <Shirt className="w-6 h-6" />
            </div>
          </div>
          <p className={`text-xs uppercase text-[#c5a059] mb-1 ${
            lang === 'ar' ? 'font-cairo font-semibold tracking-wider' : 'font-cinzel tracking-[0.25em]'
          }`}>
            {t.dressCodeTitle}
          </p>
          <h4 className={`text-xl font-medium text-[#3d2b1f] mb-2 ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-playfair'
          }`}>
            {t.dressCodeName}
          </h4>
          <p className={`text-base text-[#5c4335] leading-relaxed ${
            lang === 'ar' ? 'font-cairo' : 'font-cormorant'
          }`}>
            {t.dressCodeDesc}
          </p>
        </div>

      </div>
    </section>
  );
};

