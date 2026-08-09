import React, { useState, useEffect } from 'react';
import { RsvpData } from '../types';
import { GoldFlourishDivider } from './FloralDividers';
import { CheckCircle2, Send, User, Users, Music2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const RsvpSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState<{
    guestName: string;
    emailPhone: string;
    attending: 'yes' | 'no' | 'maybe';
    guestCount: number;
    dietaryRestrictions: string;
    songRequest: string;
  }>({
    guestName: '',
    emailPhone: '',
    attending: 'yes',
    guestCount: 1,
    dietaryRestrictions: '',
    songRequest: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [lastSubmission, setLastSubmission] = useState<RsvpData | null>(null);

  useEffect(() => {
    const savedRsvp = localStorage.getItem('ahmed_rowida_rsvp');
    if (savedRsvp) {
      try {
        const parsed = JSON.parse(savedRsvp);
        setLastSubmission(parsed);
        setSubmitted(true);
      } catch (e) {
        // ignore error
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName.trim()) return;

    const newRsvp: RsvpData = {
      id: 'rsvp-' + Date.now(),
      ...formData,
      timestamp: new Date().toISOString(),
    };

    localStorage.setItem('ahmed_rowida_rsvp', JSON.stringify(newRsvp));
    setLastSubmission(newRsvp);
    setSubmitted(true);
  };

  const handleEdit = () => {
    setSubmitted(false);
  };

  return (
    <section className="py-16 px-4 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl gold-border-glow p-6 sm:p-12 luxury-card-shadow text-center">
        
        {/* Section Header */}
        <div className="mb-8">
          <p className={`text-xs uppercase text-[#c5a059] mb-1 ${
            lang === 'ar' ? 'font-cairo font-semibold tracking-wider' : 'font-cinzel tracking-[0.3em]'
          }`}>
            {t.rsvpTitle}
          </p>
          <h2 className={`text-5xl sm:text-6xl text-[#3d2b1f] ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-pinyon'
          }`}>
            {t.rsvpMainHeader}
          </h2>
          <p className={`italic text-base text-[#5c4335] mt-2 ${
            lang === 'ar' ? 'font-cairo' : 'font-cormorant'
          }`}>
            {t.rsvpSubtext}
          </p>
        </div>

        {submitted && lastSubmission ? (
          /* RSVP Confirmation View */
          <div className="max-w-md mx-auto p-8 rounded-xl bg-[#f5f2ed] gold-border text-center space-y-4 my-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#c5a059]/20 flex items-center justify-center text-[#c5a059]">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className={`text-2xl font-medium text-[#3d2b1f] ${
              lang === 'ar' ? 'font-amiri font-bold' : 'font-playfair'
            }`}>
              {lang === 'ar' ? `شكراً لك، ${lastSubmission.guestName}!` : `Thank You, ${lastSubmission.guestName}!`}
            </h3>
            <p className={`text-lg text-[#5c4335] leading-relaxed ${
              lang === 'ar' ? 'font-cairo' : 'font-cormorant'
            }`}>
              {lastSubmission.attending === 'yes'
                ? (lang === 'ar' 
                    ? `يسعدنا تأكيد حضورك مع عدد ${lastSubmission.guestCount} من الضيوف. ننتظر لقاءكم بشوق في قاعة فيينا!`
                    : `We are delighted to confirm your attendance for ${lastSubmission.guestCount} guest(s). We look forward to celebrating together in Vienna!`)
                : lastSubmission.attending === 'maybe'
                ? (lang === 'ar'
                    ? 'شكراً لتحديث حالة الحضور. نتمنى أن تتمكن من مشاركتنا في يومنا المميز!'
                    : 'Thank you for updating us. We hope you will be able to join us on our special day!')
                : (lang === 'ar'
                    ? 'شكراً لإبلاغنا. سنفتقد وجودك معنا في هذا اليوم المبارك!'
                    : 'Thank you for letting us know. You will be missed dearly on our wedding day!')}
            </p>
            <div className="pt-4 border-t border-[#c5a059]/30 flex justify-center">
              <button
                onClick={handleEdit}
                className={`text-xs text-[#c5a059] underline hover:text-[#5c4335] transition-colors ${
                  lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-widest'
                }`}
              >
                {t.updateRsvp}
              </button>
            </div>
          </div>
        ) : (
          /* RSVP Input Form */
          <form onSubmit={handleSubmit} className={`max-w-xl mx-auto space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
            
            {/* Guest Name */}
            <div>
              <label className={`block text-xs uppercase text-[#5c4335] mb-1 ${
                lang === 'ar' ? 'font-cairo font-bold tracking-wider' : 'font-cinzel tracking-wider'
              }`}>
                {t.yourName} *
              </label>
              <div className="relative">
                <User className={`absolute top-3.5 w-4 h-4 text-[#c5a059] ${lang === 'ar' ? 'right-3.5' : 'left-3.5'}`} />
                <input
                  type="text"
                  required
                  placeholder={lang === 'ar' ? 'مثال: طارق وليلى منصور' : 'e.g. Tarek & Layla Mansour'}
                  value={formData.guestName}
                  onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                  className={`w-full py-3 rounded-xl bg-[#f5f2ed] gold-border text-sm text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#c5a059]/50 ${
                    lang === 'ar' ? 'pr-10 pl-4 font-cairo' : 'pl-10 pr-4 font-cormorant text-lg'
                  }`}
                />
              </div>
            </div>

            {/* Number of Guests */}
            <div>
              <label className={`block text-xs uppercase text-[#5c4335] mb-1 ${
                lang === 'ar' ? 'font-cairo font-bold tracking-wider' : 'font-cinzel tracking-wider'
              }`}>
                {t.guestCount}
              </label>
              <div className="relative">
                <Users className={`absolute top-3.5 w-4 h-4 text-[#c5a059] ${lang === 'ar' ? 'right-3.5' : 'left-3.5'}`} />
                <select
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value) })}
                  className={`w-full py-3 rounded-xl bg-[#f5f2ed] gold-border text-sm text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#c5a059]/50 ${
                    lang === 'ar' ? 'pr-10 pl-4 font-cairo' : 'pl-10 pr-4 font-cormorant text-lg'
                  }`}
                >
                  <option value={1}>{lang === 'ar' ? 'ضيف واحد (أنا فقط)' : '1 Guest (Just Me)'}</option>
                  <option value={2}>{lang === 'ar' ? 'ضيفان (أنا ومرافق)' : '2 Guests (Me + Plus One)'}</option>
                  <option value={3}>{lang === 'ar' ? '3 ضيوف (العائلة)' : '3 Guests (Family)'}</option>
                  <option value={4}>{lang === 'ar' ? '4 ضيوف أو أكثر' : '4+ Guests'}</option>
                </select>
              </div>
            </div>

            {/* Song Request */}
            <div>
              <label className={`block text-xs uppercase text-[#5c4335] mb-1 ${
                lang === 'ar' ? 'font-cairo font-bold tracking-wider' : 'font-cinzel tracking-wider'
              }`}>
                {t.songRequest}
              </label>
              <div className="relative">
                <Music2 className={`absolute top-3.5 w-4 h-4 text-[#c5a059] ${lang === 'ar' ? 'right-3.5' : 'left-3.5'}`} />
                <input
                  type="text"
                  placeholder={lang === 'ar' ? 'ما الأغنية التي تحب أن ترقص عليها؟' : 'What song will get you on the dancefloor?'}
                  value={formData.songRequest}
                  onChange={(e) => setFormData({ ...formData, songRequest: e.target.value })}
                  className={`w-full py-3 rounded-xl bg-[#f5f2ed] gold-border text-sm text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#c5a059]/50 ${
                    lang === 'ar' ? 'pr-10 pl-4 font-cairo' : 'pl-10 pr-4 font-cormorant text-lg'
                  }`}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                className={`inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#3d2b1f] hover:bg-[#c5a059] text-[#f5f2ed] text-sm font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 ${
                  lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-[0.2em] uppercase text-xs'
                }`}
              >
                <Send className="w-4 h-4 ml-2" />
                {lang === 'ar' ? 'إرسال' : t.submitRsvp}
              </button>
            </div>
          </form>
        )}

        <GoldFlourishDivider className="my-8" />

      </div>
    </section>
  );
};

