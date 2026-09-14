export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Person {
  firstName: string;
  fullName: string;
  parents?: string;
}

export interface Couple {
  partnerOne: Person;
  partnerTwo: Person;
  hashtag: string;
}

export interface WeddingDate {
  iso: string; // ISO 8601 date-time of the primary ceremony, used for countdowns
  display: string; // Human readable, e.g. "January 27, 2026"
  dayOfWeek: string;
}

export interface WeddingLocation {
  city: string;
  region: string;
  country: string;
  display: string; // e.g. "Rishikesh, Uttarakhand"
}

export interface ScheduleEvent {
  id: string;
  day: string; // grouping label, e.g. "Sunday, January 25"
  date: string; // ISO date for the event's day
  time: string;
  title: string;
  description: string;
  location: string;
  attire?: string;
  image?: ImageAsset;
}

export interface ScheduleDay {
  day: string;
  date: string;
  events: ScheduleEvent[];
}

export interface Venue {
  name: string;
  location: string;
  address: string;
  description: string;
  mapUrl: string;
  image: ImageAsset;
  secondaryImage?: ImageAsset;
}

export interface Hotel {
  id: string;
  name: string;
  description: string;
  priceRange: string;
  distance: string;
  bookingUrl: string;
}

export interface TravelInfoBlock {
  id: string;
  title: string;
  body: string;
  image?: ImageAsset;
}

export interface ActivityItem {
  id: string;
  name: string;
  description: string;
}

export interface GalleryImage extends ImageAsset {
  id: string;
  featured?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface RegistryItem {
  id: string;
  name: string;
  description: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Wedding {
  couple: Couple;
  date: WeddingDate;
  location: WeddingLocation;
  heroTagline: string;
  heroImage: ImageAsset;
  story: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: ImageAsset;
    secondaryImage: ImageAsset;
  };
  schedule: ScheduleDay[];
  venue: Venue;
  travel: {
    gettingThere: TravelInfoBlock;
    stay: TravelInfoBlock;
    hotels: Hotel[];
    transportation: TravelInfoBlock;
    activities: {
      intro: string;
      items: ActivityItem[];
      image: ImageAsset;
    };
  };
  gallery: GalleryImage[];
  faq: FAQItem[];
  registry: {
    intro: string;
    items: RegistryItem[];
  };
  rsvp: {
    heading: string;
    body: string;
    deadline: string;
    backgroundImage: ImageAsset;
  };
  nav: NavLink[];
}
