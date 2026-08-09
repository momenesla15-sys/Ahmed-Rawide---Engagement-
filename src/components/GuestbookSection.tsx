import React, { useState, useEffect } from 'react';
import { GuestWish } from '../types';
import { GoldFlourishDivider } from './FloralDividers';
import { Heart, MessageSquareHeart, Send, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const GuestbookSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [name, setName] = useState<string>('');
  const [relationship, setRelationship] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submittedMessage, setSubmittedMessage] = useState<boolean>(false);

  useEffect(() => {
    const savedWishes = localStorage.getItem('ahmed_rowida_wishes');
    if (savedWishes) {
      try {
        const parsed = JSON.parse(savedWishes);
        // Filter out initial sample wishes and any wishes from 'momen'
        const filtered = parsed.filter(
          (w: GuestWish) =>
            !['w1', 'w2', 'w3'].includes(w.id) &&
            !w.name.toLowerCase().includes('momen') &&
            !w.message.toLowerCase().includes('momen')
        );
        setWishes(filtered);
        localStorage.setItem('ahmed_rowida_wishes', JSON.stringify(filtered));
      } catch (e) {
        setWishes([]);
      }
    } else {
      setWishes([]);
      localStorage.setItem('ahmed_rowida_wishes', JSON.stringify([]));
    }
  }, []);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: GuestWish = {
      id: 'wish-' + Date.now(),
      name: name.trim(),
      relationship: relationship.trim() || (lang === 'ar' ? 'ضيف' : 'Guest'),
      message: message.trim(),
      timestamp: new Date().toISOString().split('T')[0],
      likes: 1,
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem('ahmed_rowida_wishes', JSON.stringify(updated));

    setName('');
    setRelationship('');
    setMessage('');
    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 4000);
  };

  const handleLike = (id: string) => {
    const updated = wishes.map((w) => {
      if (w.id === id) {
        return { ...w, likes: w.likes + 1 };
      }
      return w;
    });
    setWishes(updated);
    localStorage.setItem('ahmed_rowida_wishes', JSON.stringify(updated));
  };

  const handleDeleteWish = (id: string) => {
    const updated = wishes.filter((w) => w.id !== id);
    setWishes(updated);
    localStorage.setItem('ahmed_rowida_wishes', JSON.stringify(updated));
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl gold-border-glow p-6 sm:p-12 luxury-card-shadow text-center">
        
        {/* Section Header */}
        <div className="mb-8">
          <p className={`text-xs uppercase text-[#c5a059] mb-1 ${
            lang === 'ar' ? 'font-cairo font-semibold tracking-wider' : 'font-cinzel tracking-[0.3em]'
          }`}>
            {t.guestbookTitle}
          </p>
          <h2 className={`text-5xl sm:text-6xl text-[#3d2b1f] ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-pinyon'
          }`}>
            {t.guestbookMainHeader}
          </h2>
          <p className={`italic text-base text-[#5c4335] mt-2 ${
            lang === 'ar' ? 'font-cairo' : 'font-cormorant'
          }`}>
            {t.guestbookSubtext}
          </p>
        </div>

        {/* Wish Form */}
        <form onSubmit={handleAddWish} className={`max-w-xl mx-auto p-6 rounded-xl bg-[#f5f2ed] gold-border space-y-4 mb-10 ${
          lang === 'ar' ? 'text-right' : 'text-left'
        }`}>
          <h3 className={`text-xs font-semibold text-[#c5a059] mb-2 flex items-center ${
            lang === 'ar' ? 'font-cairo' : 'font-cinzel tracking-widest uppercase'
          }`}>
            <MessageSquareHeart className="w-4 h-4 ml-2" />
            {t.sendBlessing}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`block text-[11px] uppercase text-[#5c4335] mb-1 ${
                lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-wider'
              }`}>
                {t.yourName} *
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'ar' ? 'اسمك الكريم' : 'Your name'}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-lg bg-white gold-border text-sm text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#c5a059]/50 ${
                  lang === 'ar' ? 'font-cairo' : 'font-cormorant text-base'
                }`}
              />
            </div>

            <div>
              <label className={`block text-[11px] uppercase text-[#5c4335] mb-1 ${
                lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-wider'
              }`}>
                {t.relationship}
              </label>
              <input
                type="text"
                placeholder={lang === 'ar' ? 'مثال: صديق، عائلة، زميل' : 'e.g. Family, Friend, Colleague'}
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-lg bg-white gold-border text-sm text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#c5a059]/50 ${
                  lang === 'ar' ? 'font-cairo' : 'font-cormorant text-base'
                }`}
              />
            </div>
          </div>

          <div>
            <label className={`block text-[11px] uppercase text-[#5c4335] mb-1 ${
              lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-wider'
            }`}>
              {t.yourMessage} *
            </label>
            <textarea
              required
              rows={3}
              placeholder={lang === 'ar' ? 'اكتب تهنئتك ودعواتك الطيبة لأحمد ورويدا...' : 'Write your heartfelt message for Ahmed & Rowida...'}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`w-full px-3 py-2.5 rounded-lg bg-white gold-border text-sm text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#c5a059]/50 resize-none ${
                lang === 'ar' ? 'font-cairo' : 'font-cormorant text-base'
              }`}
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            {submittedMessage ? (
              <span className={`text-xs text-green-700 font-medium ${
                lang === 'ar' ? 'font-cairo' : 'font-montserrat'
              }`}>
                ✨ {t.wishSuccess}
              </span>
            ) : (
              <span className={`text-xs italic text-[#5c4335] ${
                lang === 'ar' ? 'font-cairo' : 'font-cormorant'
              }`}>
                {lang === 'ar' ? 'سيتم حفظ تهنئتك للعروسين' : 'Your wish will be saved for the couple'}
              </span>
            )}

            <button
              type="submit"
              className={`inline-flex items-center px-6 py-2.5 rounded-full bg-[#3d2b1f] hover:bg-[#c5a059] text-[#f5f2ed] text-sm font-medium shadow-md hover:scale-105 transition-all ${
                lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-wider uppercase text-xs'
              }`}
            >
              <Send className="w-3.5 h-3.5 ml-1.5" />
              {lang === 'ar' ? 'إرسال' : t.sendWish}
            </button>
          </div>
        </form>

        {/* Wishes List */}
        {wishes.length > 0 ? (
          <>
            <GoldFlourishDivider className="my-8" />
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${
              lang === 'ar' ? 'text-right' : 'text-left'
            }`}>
              {wishes.map((wish) => (
                <div
                  key={wish.id}
                  className="relative p-5 rounded-xl bg-[#f5f2ed] gold-border luxury-card-shadow flex flex-col justify-between hover:border-[#c5a059] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className={`font-semibold text-lg text-[#3d2b1f] ${
                          lang === 'ar' ? 'font-amiri font-bold' : 'font-playfair'
                        }`}>
                          {wish.name}
                        </h4>
                        {wish.relationship && (
                          <span className={`text-[10px] uppercase text-[#c5a059] ${
                            lang === 'ar' ? 'font-cairo font-semibold' : 'font-montserrat tracking-widest'
                          }`}>
                            {wish.relationship}
                          </span>
                        )}
                      </div>
                      <span className="font-montserrat text-[10px] text-[#5c4335]/60">
                        {wish.timestamp}
                      </span>
                    </div>

                    <p className={`text-base sm:text-lg text-[#5c4335] italic leading-relaxed my-2 ${
                      lang === 'ar' ? 'font-cairo' : 'font-cormorant'
                    }`}>
                      "{wish.message}"
                    </p>
                  </div>

                  {/* Card Actions: Delete & Like */}
                  <div className="pt-3 border-t border-[#c5a059]/20 flex items-center justify-between">
                    <button
                      onClick={() => handleDeleteWish(wish.id)}
                      title={lang === 'ar' ? 'حذف الرسالة' : 'Delete wish'}
                      className="inline-flex items-center space-x-1 space-x-reverse text-xs text-red-700/60 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span className={`text-[10px] ${lang === 'ar' ? 'font-cairo' : 'font-montserrat'}`}>
                        {lang === 'ar' ? 'حذف' : 'Delete'}
                      </span>
                    </button>

                    <button
                      onClick={() => handleLike(wish.id)}
                      className="inline-flex items-center space-x-1.5 space-x-reverse text-xs text-[#c5a059] hover:text-[#3d2b1f] transition-colors"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current text-[#c5a059]" />
                      <span className="font-montserrat">{wish.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center pt-2">
            <p className={`italic text-[#5c4335] text-base ${
              lang === 'ar' ? 'font-cairo' : 'font-cormorant'
            }`}>
              {t.noWishesYet}
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

