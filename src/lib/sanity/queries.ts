import { client } from "./client";
import { resolveImage, type SanityImageWithAlt } from "./image";
import type {
  ActivityItem,
  FAQItem,
  GalleryImage,
  Hotel,
  NavLink,
  RegistryItem,
  ScheduleDay,
  Venue,
  Wedding,
} from "@/types/wedding";

const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  partnerOne, partnerTwo, hashtag,
  dateIso, dateDisplay, dayOfWeek,
  locationCity, locationRegion, locationCountry, locationDisplay,
  heroTagline, heroImage, nav,
  rsvpHeading, rsvpBody, rsvpDeadline, rsvpBackgroundImage
}`;

const STORY_QUERY = `*[_type == "storySection"][0]{
  eyebrow, heading, paragraphs, image, secondaryImage
}`;

const VENUE_QUERY = `*[_type == "venue"][0]{
  name, location, address, description, mapUrl, image, secondaryImage
}`;

const TRAVEL_INFO_QUERY = `*[_type == "travelInfo"][0]{
  gettingThere, stay, transportation, activitiesIntro, activitiesImage
}`;

const REGISTRY_INFO_QUERY = `*[_type == "registryInfo"][0]{ intro }`;

const SCHEDULE_EVENTS_QUERY = `*[_type == "scheduleEvent"] | order(date asc, order asc){
  "id": _id, day, date, time, title, description, location, attire, image
}`;

const HOTELS_QUERY = `*[_type == "hotel"] | order(order asc){
  "id": _id, name, description, priceRange, distance, bookingUrl
}`;

const ACTIVITIES_QUERY = `*[_type == "activityItem"] | order(order asc){
  "id": _id, name, description
}`;

const GALLERY_QUERY = `*[_type == "galleryImage"] | order(order asc){
  "id": _id, image, featured
}`;

const FAQ_QUERY = `*[_type == "faqItem"] | order(order asc){
  "id": _id, question, answer
}`;

const REGISTRY_ITEMS_QUERY = `*[_type == "registryItem"] | order(order asc){
  "id": _id, name, description, url
}`;

type RawSiteSettings = {
  partnerOne: Wedding["couple"]["partnerOne"];
  partnerTwo: Wedding["couple"]["partnerTwo"];
  hashtag: string;
  dateIso: string;
  dateDisplay: string;
  dayOfWeek: string;
  locationCity: string;
  locationRegion: string;
  locationCountry: string;
  locationDisplay: string;
  heroTagline: string;
  heroImage: SanityImageWithAlt;
  nav: NavLink[];
  rsvpHeading: string;
  rsvpBody: string;
  rsvpDeadline: string;
  rsvpBackgroundImage?: SanityImageWithAlt;
} | null;

type RawStory = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  image: SanityImageWithAlt;
  secondaryImage: SanityImageWithAlt;
} | null;

type RawVenue = {
  name: string;
  location: string;
  address: string;
  description: string;
  mapUrl: string;
  image: SanityImageWithAlt;
  secondaryImage?: SanityImageWithAlt;
} | null;

type RawTravelBlock = { title: string; body: string; image?: SanityImageWithAlt };

type RawTravelInfo = {
  gettingThere: RawTravelBlock;
  stay: RawTravelBlock;
  transportation: RawTravelBlock;
  activitiesIntro?: string;
  activitiesImage?: SanityImageWithAlt;
} | null;

type RawRegistryInfo = { intro: string } | null;

type RawScheduleEvent = {
  id: string;
  day: string;
  date: string;
  time: string;
  title: string;
  description: string;
  location: string;
  attire?: string;
  image?: SanityImageWithAlt;
};

type RawGalleryImage = { id: string; image: SanityImageWithAlt; featured?: boolean };

function groupSchedule(events: RawScheduleEvent[]): ScheduleDay[] {
  const byDay = new Map<string, ScheduleDay>();
  for (const event of events) {
    if (!byDay.has(event.day)) {
      byDay.set(event.day, { day: event.day, date: event.date, events: [] });
    }
    byDay.get(event.day)!.events.push({
      id: event.id,
      day: event.day,
      date: event.date,
      time: event.time,
      title: event.title,
      description: event.description,
      location: event.location,
      attire: event.attire,
      image: resolveImage(event.image),
    });
  }
  return Array.from(byDay.values());
}

export async function getWedding(): Promise<Wedding> {
  const [settings, story, venueData, travelInfo, registryInfo, scheduleEvents, hotels, activities, gallery, faq, registryItems] =
    await Promise.all([
      client.fetch<RawSiteSettings>(SITE_SETTINGS_QUERY),
      client.fetch<RawStory>(STORY_QUERY),
      client.fetch<RawVenue>(VENUE_QUERY),
      client.fetch<RawTravelInfo>(TRAVEL_INFO_QUERY),
      client.fetch<RawRegistryInfo>(REGISTRY_INFO_QUERY),
      client.fetch<RawScheduleEvent[]>(SCHEDULE_EVENTS_QUERY),
      client.fetch<Hotel[]>(HOTELS_QUERY),
      client.fetch<ActivityItem[]>(ACTIVITIES_QUERY),
      client.fetch<RawGalleryImage[]>(GALLERY_QUERY),
      client.fetch<FAQItem[]>(FAQ_QUERY),
      client.fetch<RegistryItem[]>(REGISTRY_ITEMS_QUERY),
    ]);

  if (!settings || !story || !venueData || !travelInfo || !registryInfo) {
    throw new Error(
      "Wedding content is incomplete in Sanity. Make sure siteSettings, storySection, venue, travelInfo, and registryInfo documents exist."
    );
  }

  const venue: Venue = {
    name: venueData.name,
    location: venueData.location,
    address: venueData.address,
    description: venueData.description,
    mapUrl: venueData.mapUrl,
    image: resolveImage(venueData.image)!,
    secondaryImage: resolveImage(venueData.secondaryImage),
  };

  const gallery_: GalleryImage[] = gallery.map((g) => ({
    id: g.id,
    ...resolveImage(g.image)!,
    featured: g.featured,
  }));

  return {
    couple: {
      partnerOne: settings.partnerOne,
      partnerTwo: settings.partnerTwo,
      hashtag: settings.hashtag,
    },
    date: {
      iso: settings.dateIso,
      display: settings.dateDisplay,
      dayOfWeek: settings.dayOfWeek,
    },
    location: {
      city: settings.locationCity,
      region: settings.locationRegion,
      country: settings.locationCountry,
      display: settings.locationDisplay,
    },
    heroTagline: settings.heroTagline,
    heroImage: resolveImage(settings.heroImage)!,
    story: {
      eyebrow: story.eyebrow,
      heading: story.heading,
      paragraphs: story.paragraphs,
      image: resolveImage(story.image)!,
      secondaryImage: resolveImage(story.secondaryImage)!,
    },
    schedule: groupSchedule(scheduleEvents),
    venue,
    travel: {
      gettingThere: { id: "getting-there", title: travelInfo.gettingThere.title, body: travelInfo.gettingThere.body, image: resolveImage(travelInfo.gettingThere.image) },
      stay: { id: "where-to-stay", title: travelInfo.stay.title, body: travelInfo.stay.body, image: resolveImage(travelInfo.stay.image) },
      hotels,
      transportation: { id: "transportation", title: travelInfo.transportation.title, body: travelInfo.transportation.body, image: resolveImage(travelInfo.transportation.image) },
      activities: {
        intro: travelInfo.activitiesIntro ?? "",
        items: activities,
        image: resolveImage(travelInfo.activitiesImage)!,
      },
    },
    gallery: gallery_,
    faq,
    registry: {
      intro: registryInfo.intro,
      items: registryItems,
    },
    rsvp: {
      heading: settings.rsvpHeading,
      body: settings.rsvpBody,
      deadline: settings.rsvpDeadline,
      backgroundImage: resolveImage(settings.rsvpBackgroundImage)!,
    },
    nav: settings.nav,
  };
}
