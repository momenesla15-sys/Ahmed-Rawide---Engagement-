import { ScheduleEvent, VenueInfo, GuestWish } from '../types';

export const WEDDING_DETAILS = {
  groomName: 'Ahmed',
  brideName: 'Rowida',
  monogram: 'A & R',
  weddingDateISO: '2026-09-10T17:00:00+02:00', // September 10, 2026
  displayDate: 'Thursday, September 10, 2026',
  displayTime: '5:00 PM CEST',
  year: '2026',
  month: 'September',
  day: 10,
  romanticQuote: 'Wait To Celebrate With You',
  quoteSubtext: 'Two souls, one heart, a lifetime of love and togetherness.',
  hashtag: '#AhmedAndRowida2026',
  couplePhoto: 'input_file_0.png', // Or embedded high quality portrait asset fallback
};

export const VENUE_DETAILS: VenueInfo = {
  name: 'Vienna Hall',
  hallName: 'Vienna Hall',
  address: "Al-Bahr Al-A'zam Street",
  city: 'Giza',
  country: 'Egypt',
  latitude: 29.996667,
  longitude: 31.215028,
  googleMapsUrl: 'https://maps.app.goo.gl/6P6CptHiYMebngrp6',
  embedMapUrl: 'https://maps.google.com/maps?q=29.996667,31.215028&hl=en&z=16&output=embed',
  dressCode: 'Black Tie Optional / Formal Elegance',
  dressCodeDescription: 'Gentlemen in dark suits or tuxedos; Ladies in formal floor-length or cocktail gowns. Soft neutral, champagne, and gold tones are welcomed.'
};

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  {
    time: '5:00 PM',
    title: 'Guest Arrival & Welcome Drinks',
    description: 'Welcome reception with light refreshments, soft violin melodies, and guestbook signing.',
    iconName: 'GlassWater'
  },
  {
    time: '6:00 PM',
    title: 'Holy Matrimony & Ring Exchange',
    description: 'The formal wedding ceremony celebrating the union of Ahmed and Rowida.',
    iconName: 'Heart'
  },
  {
    time: '7:30 PM',
    title: 'Grand Dinner & Speeches',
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
];

export const INITIAL_GUEST_WISHES: GuestWish[] = [];
