import React, { useState, useEffect } from 'react';
import { WEDDING_DETAILS } from '../data/weddingData';
import { Calendar as CalendarIcon, Heart, Download, ExternalLink } from 'lucide-react';
import { GoldFlourishDivider } from './FloralDividers';
import { useLanguage } from '../context/LanguageContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownCalendar: React.FC = () => {
  const { lang, t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(WEDDING_DETAILS.weddingDateISO).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Generate Google Calendar Link
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Wedding of ${t.groomName} & ${t.brideName}`
  )}&dates=20260910T150000Z/20260910T220000Z&details=${encodeURIComponent(
    `Join us in celebrating the wedding of ${t.groomName} and ${t.brideName} at Vienna Hall!`
  )}&location=${encodeURIComponent('Vienna Hall, Al-Bahr Al-A\'zam Street, Giza, Egypt')}`;

  // Download .ics File for Apple / Outlook
  const downloadIcs = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Ahmed and Rowida Wedding//EN
BEGIN:VEVENT
SUMMARY:Wedding of ${t.groomName} & ${t.brideName}
DESCRIPTION:Celebrating the wedding of ${t.groomName} and ${t.brideName}
LOCATION:Vienna Hall, Al-Bahr Al-A'zam Street, Giza, Egypt
DTSTART:20260910T150000Z
DTEND:20260910T220000Z
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Ahmed_and_Rowida_Wedding.ics';
    link.click();
  };

  const daysInMonth = 30;
  const startDayOffset = 2; // Tuesday start

  const calendarDays = [];
  for (let i = 0; i < startDayOffset; i++) {
    calendarDays.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push(d);
  }

  const weekHeaders = lang === 'ar' 
    ? ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <div className="bg-white rounded-2xl gold-border-glow p-6 sm:p-12 luxury-card-shadow">
        
        {/* Section Header */}
        <div className="mb-8">
          <p className={`text-xs uppercase text-[#c5a059] mb-1 ${
            lang === 'ar' ? 'font-cairo font-semibold tracking-wider' : 'font-cinzel tracking-[0.3em]'
          }`}>
            {t.bigDayTitle}
          </p>
          <h2 className={`text-5xl sm:text-6xl text-[#3d2b1f] ${
            lang === 'ar' ? 'font-amiri font-bold' : 'font-pinyon'
          }`}>
            {t.saveTheDate}
          </h2>
        </div>

        {/* Live Countdown Cards */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto mb-10">
          {[
            { label: t.days, value: timeLeft.days },
            { label: t.hours, value: timeLeft.hours },
            { label: t.minutes, value: timeLeft.minutes },
            { label: t.seconds, value: timeLeft.seconds },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-[#f5f2ed] gold-border luxury-card-shadow"
            >
              <span className="font-cinzel text-2xl sm:text-4xl font-bold text-[#c5a059]">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className={`text-[10px] sm:text-xs uppercase text-[#5c4335] mt-1 ${
                lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat tracking-widest'
              }`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <GoldFlourishDivider className="my-8" />

        {/* Interactive Calendar September 2026 */}
        <div className="max-w-md mx-auto bg-[#f5f2ed] rounded-xl gold-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b border-[#c5a059]/30 pb-3">
            <span className={`text-lg font-semibold text-[#3d2b1f] ${
              lang === 'ar' ? 'font-amiri text-xl font-bold' : 'font-cinzel tracking-wider'
            }`}>
              {lang === 'ar' ? 'سبتمبر 2026' : 'September 2026'}
            </span>
            <div className="flex items-center space-x-1 space-x-reverse text-[#c5a059] text-xs">
              <CalendarIcon className="w-4 h-4 ml-1" />
              <span className={lang === 'ar' ? 'font-cairo' : 'font-montserrat'}>
                {t.venueHall}
              </span>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className={`grid grid-cols-7 gap-1 text-center text-xs font-medium text-[#5c4335]/80 mb-2 ${
            lang === 'ar' ? 'font-cairo font-semibold' : 'font-montserrat'
          }`}>
            {weekHeaders.map((w, idx) => (
              <span key={idx}>{w}</span>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1.5 text-center font-cormorant text-base sm:text-lg">
            {calendarDays.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="h-9 sm:h-10" />;
              }

              const isWeddingDay = day === 10;

              return (
                <div
                  key={day}
                  className={`relative flex items-center justify-center h-9 sm:h-10 rounded-full transition-all duration-300 ${
                    isWeddingDay
                      ? 'bg-[#3d2b1f] text-[#f5f2ed] font-bold ring-4 ring-[#c5a059]/30 scale-110 shadow-md'
                      : 'hover:bg-[#e6dfd3]/50 text-[#3d2b1f]'
                  }`}
                >
                  {day}
                  {isWeddingDay && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5a059] opacity-75"></span>
                      <Heart className="relative inline-flex h-3 w-3 text-[#c5a059] fill-current" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-[#c5a059]/20 flex items-center justify-center space-x-2 space-x-reverse text-xs text-[#c5a059]">
            <Heart className="w-3.5 h-3.5 fill-current text-[#c5a059]" />
            <span className={`font-medium ${lang === 'ar' ? 'font-cairo' : 'font-montserrat'}`}>
              {lang === 'ar' ? '10 سبتمبر — موعد حفل الزفاف المبارك' : 'September 10 — Our Special Wedding Day'}
            </span>
          </div>
        </div>

        {/* Add to Calendar Action Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center px-5 py-2.5 rounded-full bg-[#f5f2ed] gold-border text-[#3d2b1f] text-xs hover:border-[#c5a059] hover:bg-[#e6dfd3]/40 transition-all shadow-sm ${
              lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat uppercase tracking-wider'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5 ml-2 text-[#c5a059]" />
            {t.addToCalendar}
          </a>

          <button
            onClick={downloadIcs}
            className={`inline-flex items-center px-5 py-2.5 rounded-full bg-[#f5f2ed] gold-border text-[#3d2b1f] text-xs hover:border-[#c5a059] hover:bg-[#e6dfd3]/40 transition-all shadow-sm ${
              lang === 'ar' ? 'font-cairo font-bold' : 'font-montserrat uppercase tracking-wider'
            }`}
          >
            <Download className="w-3.5 h-3.5 ml-2 text-[#c5a059]" />
            {t.downloadIcs}
          </button>
        </div>

      </div>
    </section>
  );
};

