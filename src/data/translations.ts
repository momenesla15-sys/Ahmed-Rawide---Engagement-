import { Language } from '../types';

export interface TranslationSchema {
  // Common & Names
  groomName: string;
  brideName: string;
  namesCombined: string;
  monogram: string;
  exclusiveInvitation: string;
  togetherWithFamilies: string;
  dateDisplay: string;
  timeDisplay: string;
  venueDisplay: string;
  venueCityCountry: string;
  romanticQuote: string;
  quoteSubtext: string;
  openInvitation: string;
  clickToUnfold: string;

  // Language Selection Dialog
  selectLanguageTitle: string;
  selectLanguageSub: string;
  arabicLabel: string;
  englishLabel: string;
  arabicDesc: string;
  englishDesc: string;

  // Hero Section
  saveTheDate: string;
  rsvpButton: string;

  // Photo Showcase
  momentsOfLove: string;
  momentsSubtext: string;

  // Countdown & Calendar
  bigDayTitle: string;
  bigDaySubtext: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  addToCalendar: string;
  downloadIcs: string;

  // Schedule / Events
  scheduleTitle: string;
  scheduleSubtext: string;
  events: Array<{
    time: string;
    title: string;
    description: string;
    iconName: string;
  }>;

  // Venue Section
  venueTitle: string;
  venueSubtext: string;
  venueName: string;
  venueHall: string;
  venueAddress: string;
  coordinates: string;
  openInGoogleMaps: string;
  dressCodeTitle: string;
  dressCodeName: string;
  dressCodeDesc: string;

  // RSVP Section
  rsvpTitle: string;
  rsvpMainHeader: string;
  rsvpSubtext: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  attendanceLabel: string;
  attendanceYes: string;
  attendanceNo: string;
  guestCountLabel: string;
  guestCountPlaceholder: string;
  songRequestLabel: string;
  songRequestPlaceholder: string;
  sendRsvp: string;
  rsvpSuccessMsg: string;

  // Guestbook Section
  guestbookTitle: string;
  guestbookMainHeader: string;
  guestbookSubtext: string;
  yourNameLabel: string;
  yourNamePlaceholder: string;
  relationshipLabel: string;
  relationshipPlaceholder: string;
  wishMessageLabel: string;
  wishMessagePlaceholder: string;
  sendWishBtn: string;
  wishSuccessMsg: string;
  noWishesYet: string;
  deleteBtn: string;

  // Footer
  footerCantWait: string;
  backToTop: string;
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    groomName: 'Ahmed',
    brideName: 'Rowida',
    namesCombined: 'Ahmed & Rowida',
    monogram: 'A & R',
    exclusiveInvitation: 'Exclusive Invitation',
    togetherWithFamilies: 'Together with their families',
    dateDisplay: 'Thursday, September 10, 2026',
    timeDisplay: '5:00 PM CEST',
    venueDisplay: 'Vienna Hall',
    venueCityCountry: 'Al-Bahr Al-A\'zam Street, Giza, Egypt',
    romanticQuote: 'Wait To Celebrate With You',
    quoteSubtext: 'Two souls, one heart, a lifetime of love and togetherness.',
    openInvitation: 'Open Invitation',
    clickToUnfold: 'Click to unfold our story & details',

    selectLanguageTitle: 'Select Invitation Language',
    selectLanguageSub: 'Choose your preferred language to view the wedding details',
    arabicLabel: 'العربية',
    englishLabel: 'English',
    arabicDesc: 'دعوة باللغة العربية مع كافة التفاصيل',
    englishDesc: 'Full invitation in English',

    saveTheDate: 'Save The Date',
    rsvpButton: 'Confirm Attendance',

    momentsOfLove: 'Moments of Love',
    momentsSubtext: 'A glimpse into our journey together towards our big day',

    bigDayTitle: 'The Big Day',
    bigDaySubtext: 'Counting down the moments until we say "I Do"',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    addToCalendar: 'Add to Google Calendar',
    downloadIcs: 'Download .ics Calendar File',

    scheduleTitle: 'Order of Events',
    scheduleSubtext: 'What to expect on our special day',
    events: [
      {
        time: '5:00 PM',
        title: 'Guest Arrival & Welcome Drinks',
        description: 'Welcome reception with light refreshments, soft violin melodies, and guestbook signing.',
        iconName: 'GlassWater'
      },
      {
        time: '6:00 PM',
        title: 'Wedding Ceremony & Vows',
        description: 'The formal wedding ceremony celebrating the union of Ahmed and Rowida.',
        iconName: 'Heart'
      },
      {
        time: '7:30 PM',
        title: 'Grand Dinner Banquet',
        description: 'A multi-course gourmet banquet featuring European and Oriental culinary delights.',
        iconName: 'Utensils'
      },
      {
        time: '9:00 PM',
        title: 'First Dance & Cake Cutting',
        description: 'Cutting of the wedding cake followed by Ahmed & Rowida’s romantic first dance.',
        iconName: 'Sparkles'
      },
      {
        time: '10:00 PM',
        title: 'Music & Celebration',
        description: 'Dance, laughter, and unforgettable moments as we celebrate late into the night.',
        iconName: 'Music'
      }
    ],

    venueTitle: 'Wedding Location',
    venueSubtext: 'Join us at our special venue on the Nile',
    venueName: 'Vienna Hall',
    venueHall: 'Vienna Hall',
    venueAddress: 'Al-Bahr Al-A\'zam Street',
    coordinates: 'Coordinates: 29°59\'48.0"N 31°12\'54.1"E',
    openInGoogleMaps: 'Open in Google Maps',
    dressCodeTitle: 'Dress Code',
    dressCodeName: 'Formal Elegance / Black Tie Optional',
    dressCodeDesc: 'Gentlemen in dark suits or tuxedos; Ladies in formal floor-length or cocktail gowns. Soft neutral, champagne, and gold tones are welcomed.',

    rsvpTitle: 'RSVP',
    rsvpMainHeader: 'Kindly RSVP',
    rsvpSubtext: 'Kindly respond before August 25, 2026',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Enter your full name',
    attendanceLabel: 'Will you be attending?',
    attendanceYes: 'Joyfully Accepts',
    attendanceNo: 'Regretfully Declines',
    guestCountLabel: 'Number of Guests',
    guestCountPlaceholder: '1, 2, 3...',
    songRequestLabel: 'Song Request for the Celebration',
    songRequestPlaceholder: 'What song will get you on the dancefloor?',
    sendRsvp: 'Send Confirmation',
    rsvpSuccessMsg: 'Thank you! Your response has been received. We look forward to celebrating with you!',

    guestbookTitle: 'Guestbook',
    guestbookMainHeader: 'Guestbook Wishes',
    guestbookSubtext: 'Leave a warm message and loving wish for the bride and groom',
    yourNameLabel: 'Your Name',
    yourNamePlaceholder: 'Enter your name',
    relationshipLabel: 'Relationship',
    relationshipPlaceholder: 'Family, Friend, Colleague...',
    wishMessageLabel: 'Your Wish or Message',
    wishMessagePlaceholder: 'Write a loving wish for Ahmed & Rowida...',
    sendWishBtn: 'Send Wish',
    wishSuccessMsg: '✨ Thank you! Your wish has been added to the guestbook.',
    noWishesYet: 'No wishes yet. Be the first to leave a message for Ahmed & Rowida!',
    deleteBtn: 'Delete',

    footerCantWait: 'We wait with joy to celebrate this momentous day with you.',
    backToTop: 'Back to Top'
  },
  ar: {
    groomName: 'أحمد',
    brideName: 'رويدا',
    namesCombined: 'أحمد ورويدا',
    monogram: 'أ & ر',
    exclusiveInvitation: 'دعوة خاصة لحضور حفل زفاف',
    togetherWithFamilies: 'يسرنا وعائلاتنا دعوتكم لتشاركونا فرحتنا',
    dateDisplay: 'الخميس، 10 سبتمبر 2026',
    timeDisplay: '5:00 مساءً',
    venueDisplay: 'قاعة فيينا',
    venueCityCountry: 'شارع البحر الأعظم، الجيزة، مصر',
    romanticQuote: 'في انتظار مشاركتكم فرحتنا',
    quoteSubtext: 'قلبان يجمعهما الحب، ويبدآن معاً أجمل رحلة في الحياة.',
    openInvitation: 'افتح الدعوة',
    clickToUnfold: 'اضغط لاستكشاف التفاصيل ولحظات الفرح',

    selectLanguageTitle: 'اختر لغة الدعوة',
    selectLanguageSub: 'يرجى اختيار اللغة المفضلة لعرض تفاصيل حفل الزفاف',
    arabicLabel: 'العربية',
    englishLabel: 'English',
    arabicDesc: 'دعوة كاملة باللغة العربية مع كافة التفاصيل',
    englishDesc: 'Full invitation in English',

    saveTheDate: 'احفظ التاريخ',
    rsvpButton: 'تأكيد الحضور',

    momentsOfLove: 'لحظات الحب والسعادة',
    momentsSubtext: 'لمحات نعتز بها من رحلتنا معاً نحو ليلة العمر',

    bigDayTitle: 'يوم الزفاف الموعود',
    bigDaySubtext: 'نحتسب اللحظات والأيام حتى نلتقي بكم في ليلة العمر',
    days: 'أيام',
    hours: 'ساعات',
    minutes: 'دقائق',
    seconds: 'ثواني',
    addToCalendar: 'إضافة إلى تقويم جوجل',
    downloadIcs: 'تحميل ملف التقويم (.ics)',

    scheduleTitle: 'برنامج حفل الزفاف',
    scheduleSubtext: 'فقرات ومواعيد الحفل المبارك',
    events: [
      {
        time: '5:00 مساءً',
        title: 'استقبال الضيوف والمشروبات',
        description: 'استقبال حار ومشروبات ترحيبية مع أنغام الكمان الهادئة والتوقيع في سجل التهنئة.',
        iconName: 'GlassWater'
      },
      {
        time: '6:00 مساءً',
        title: 'مراسم عقد القران والزفاف',
        description: 'مراسم الزفاف الرسمية وتبادل عهود المحبة والمودة بين أحمد ورويدة.',
        iconName: 'Heart'
      },
      {
        time: '7:30 مساءً',
        title: 'مأدبة العشاء الفاخرة',
        description: 'تقديم وجبة العشاء الشهية والمشروبات المتنوعة احتفالاً بالعروسين.',
        iconName: 'Utensils'
      },
      {
        time: '9:00 مساءً',
        title: 'الرقصة الأولى وتقطيع الكيك',
        description: 'تقطيع كيكة الزفاف وتليها الرقصة الأولى الشاعرية للعروسين.',
        iconName: 'Sparkles'
      },
      {
        time: '10:00 مساءً',
        title: 'الموسيقى والاحتفال',
        description: 'أجواء مبهجة ورقص ولحظات لا تُنسى ونحن نحتفل سوياً حتى نهاية السهرة.',
        iconName: 'Music'
      }
    ],

    venueTitle: 'موقع حفل الزفاف',
    venueSubtext: 'تشرفنا بحضوركم في مقر الاحتفال على كورنيش النيل',
    venueName: 'قاعة فيينا',
    venueHall: 'قاعة فيينا (Vienna Hall)',
    venueAddress: 'شارع البحر الأعظم',
    coordinates: 'الإحداثيات: 29°59\'48.0"N 31°12\'54.1"E',
    openInGoogleMaps: 'فتح في خرائط جوجل',
    dressCodeTitle: 'الزي المطلوب',
    dressCodeName: 'زي رسمي أنيق (Formal Elegance)',
    dressCodeDesc: 'السادة: بدلة رسمية داكنة أو توكسيدو. السيدات: فساتين سهرة أنيقة. يُفضل الألوان الهادئة مثل الذهبي، البيج، والأوف وايت.',

    rsvpTitle: 'تأكيد الحضور',
    rsvpMainHeader: 'تأكيد الحضور',
    rsvpSubtext: 'يرجى التكرم بتأكيد الحضور قبل 25 أغسطس 2026',
    fullNameLabel: 'الاسم بالكامل',
    fullNamePlaceholder: 'أدخل اسمك بالكامل',
    attendanceLabel: 'هل ستشرفنا بالحضور؟',
    attendanceYes: 'نعم، يسعدني الحضور جداً',
    attendanceNo: 'نعتذر عن الحضور',
    guestCountLabel: 'عدد المرافقين',
    guestCountPlaceholder: '1، 2، 3...',
    songRequestLabel: 'أغنية تحب سماعها في الحفل',
    songRequestPlaceholder: 'ما هي الأغنية التي تحب أن ترقص عليها؟',
    sendRsvp: 'إرسال تأكيد الحضور',
    rsvpSuccessMsg: 'شكراً لك! تم استلام تأكيد حضورك بنجاح. ننتظر حضوركم بشغف للاحتفال معاً!',

    guestbookTitle: 'سجل الزوار',
    guestbookMainHeader: 'سجل أمنيات وتهاني الضيوف',
    guestbookSubtext: 'اترك كلمة دافئة وأمنية طيبة للعروسين أحمد ورويدة',
    yourNameLabel: 'اسمك',
    yourNamePlaceholder: 'أدخل اسمك',
    relationshipLabel: 'صلة القرابة أو الصداقة',
    relationshipPlaceholder: 'صديق، قريب، زميل...',
    wishMessageLabel: 'أمنيتك أو تهنئتك',
    wishMessagePlaceholder: 'اكتب تهنئة قلبية للعروسين أحمد ورويدة...',
    sendWishBtn: 'إرسال التهنئة',
    wishSuccessMsg: '✨ شكراً لك! تم إضافة تهنئتك بنجاح إلى السجل.',
    noWishesYet: 'لا توجد تهاني بعد. كن أول من يترك كلمة دافئة لأحمد ورويدة!',
    deleteBtn: 'حذف',

    footerCantWait: 'في انتظاركم لتشاركونا أجمل لحظات العمر!',
    backToTop: 'العودة للأعلى'
  }
};
