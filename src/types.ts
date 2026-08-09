export type Language = 'en' | 'ar';

export interface GuestWish {
  id: string;
  name: string;
  relationship?: string;
  message: string;
  timestamp: string;
  likes: number;
}

export interface RsvpData {
  id: string;
  guestName: string;
  emailPhone: string;
  attending: 'yes' | 'no' | 'maybe';
  guestCount: number;
  dietaryRestrictions?: string;
  songRequest?: string;
  timestamp: string;
}

export interface ScheduleEvent {
  time: string;
  title: string;
  description: string;
  iconName: string;
}

export interface VenueInfo {
  name: string;
  hallName: string;
  address: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  googleMapsUrl: string;
  embedMapUrl: string;
  dressCode: string;
  dressCodeDescription: string;
}
