/**
 * One-off script to seed Sanity with the content currently hardcoded in
 * src/data/wedding.ts / src/data/images.ts, so the live site isn't empty
 * the moment pages start reading from Sanity instead of the static file.
 *
 * Usage (after `npx sanity init` and setting env vars in .env.local):
 *   npx tsx scripts/migrate-to-sanity.ts
 */
import { config } from "dotenv";
import { createClient, type SanityClient } from "@sanity/client";

config({ path: ".env.local" });

import { wedding } from "../src/data/wedding";
import { images } from "../src/data/images";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, or SANITY_API_WRITE_TOKEN in .env.local"
  );
}

const client = createClient({ projectId, dataset, token, apiVersion: "2024-01-01", useCdn: false });

async function uploadImage(client: SanityClient, url: string, alt: string) {
  const res = await fetch(url);
  const buffer = Buffer.from(await res.arrayBuffer());
  const asset = await client.assets.upload("image", buffer, { filename: alt.slice(0, 60) });
  return { _type: "imageWithAlt" as const, alt, asset: { _type: "reference" as const, _ref: asset._id } };
}

type UploadedImage = Awaited<ReturnType<typeof uploadImage>>;

async function main() {
  console.log("Uploading images…");
  const [
    heroImg,
    rsvpBackgroundImg,
    storyImg,
    storySecondaryImg,
    venueImg,
    venueSecondaryImg,
    welcomeImg,
    mehendiImg,
    sangeetImg,
    ceremonyImg,
    receptionImg,
    brunchImg,
    gettingThereImg,
    stayImg,
    transportationImg,
    exploreImg,
  ] = await Promise.all([
    uploadImage(client, images.hero.src, images.hero.alt),
    uploadImage(client, images.rsvpBackground.src, images.rsvpBackground.alt),
    uploadImage(client, images.storyPortrait.src, images.storyPortrait.alt),
    uploadImage(client, images.storySecondary.src, images.storySecondary.alt),
    uploadImage(client, images.venue.src, images.venue.alt),
    uploadImage(client, images.venueSecondary.src, images.venueSecondary.alt),
    uploadImage(client, images.schedule.welcome.src, images.schedule.welcome.alt),
    uploadImage(client, images.schedule.mehendi.src, images.schedule.mehendi.alt),
    uploadImage(client, images.schedule.sangeet.src, images.schedule.sangeet.alt),
    uploadImage(client, images.schedule.ceremony.src, images.schedule.ceremony.alt),
    uploadImage(client, images.schedule.reception.src, images.schedule.reception.alt),
    uploadImage(client, images.schedule.brunch.src, images.schedule.brunch.alt),
    uploadImage(client, images.travel.gettingThere.src, images.travel.gettingThere.alt),
    uploadImage(client, images.travel.stay.src, images.travel.stay.alt),
    uploadImage(client, images.travel.transportation.src, images.travel.transportation.alt),
    uploadImage(client, images.travel.explore.src, images.travel.explore.alt),
  ]);

  const scheduleImageByEventId: Record<string, UploadedImage> = {
    "welcome-drinks": welcomeImg,
    mehendi: mehendiImg,
    sangeet: sangeetImg,
    ceremony: ceremonyImg,
    reception: receptionImg,
    "farewell-brunch": brunchImg,
  };

  console.log("Uploading gallery images…");
  const galleryImages = await Promise.all(images.gallery.map((g) => uploadImage(client, g.src, g.alt)));

  console.log("Writing documents…");
  const tx = client.transaction();

  tx.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    partnerOne: wedding.couple.partnerOne,
    partnerTwo: wedding.couple.partnerTwo,
    hashtag: wedding.couple.hashtag,
    dateIso: wedding.date.iso,
    dateDisplay: wedding.date.display,
    dayOfWeek: wedding.date.dayOfWeek,
    locationCity: wedding.location.city,
    locationRegion: wedding.location.region,
    locationCountry: wedding.location.country,
    locationDisplay: wedding.location.display,
    heroTagline: wedding.heroTagline,
    heroImage: heroImg,
    nav: wedding.nav,
    rsvpHeading: wedding.rsvp.heading,
    rsvpBody: wedding.rsvp.body,
    rsvpDeadline: wedding.rsvp.deadline,
    rsvpBackgroundImage: rsvpBackgroundImg,
  });

  tx.createOrReplace({
    _id: "storySection",
    _type: "storySection",
    eyebrow: wedding.story.eyebrow,
    heading: wedding.story.heading,
    paragraphs: wedding.story.paragraphs,
    image: storyImg,
    secondaryImage: storySecondaryImg,
  });

  tx.createOrReplace({
    _id: "venue",
    _type: "venue",
    name: wedding.venue.name,
    location: wedding.venue.location,
    address: wedding.venue.address,
    description: wedding.venue.description,
    mapUrl: wedding.venue.mapUrl,
    image: venueImg,
    secondaryImage: venueSecondaryImg,
  });

  tx.createOrReplace({
    _id: "travelInfo",
    _type: "travelInfo",
    gettingThere: { title: wedding.travel.gettingThere.title, body: wedding.travel.gettingThere.body, image: gettingThereImg },
    stay: { title: wedding.travel.stay.title, body: wedding.travel.stay.body, image: stayImg },
    transportation: {
      title: wedding.travel.transportation.title,
      body: wedding.travel.transportation.body,
      image: transportationImg,
    },
    activitiesIntro: wedding.travel.activities.intro,
    activitiesImage: exploreImg,
  });

  tx.createOrReplace({
    _id: "registryInfo",
    _type: "registryInfo",
    intro: wedding.registry.intro,
  });

  for (const day of wedding.schedule) {
    for (const [index, event] of day.events.entries()) {
      tx.createOrReplace({
        _id: `scheduleEvent-${event.id}`,
        _type: "scheduleEvent",
        day: event.day,
        date: event.date,
        time: event.time,
        title: event.title,
        description: event.description,
        location: event.location,
        attire: event.attire,
        image: scheduleImageByEventId[event.id],
        order: index,
      });
    }
  }

  wedding.travel.hotels.forEach((hotel, order) => {
    tx.createOrReplace({
      _id: `hotel-${hotel.id}`,
      _type: "hotel",
      name: hotel.name,
      description: hotel.description,
      priceRange: hotel.priceRange,
      distance: hotel.distance,
      bookingUrl: hotel.bookingUrl,
      order,
    });
  });

  wedding.travel.activities.items.forEach((activity, order) => {
    tx.createOrReplace({
      _id: `activityItem-${activity.id}`,
      _type: "activityItem",
      name: activity.name,
      description: activity.description,
      order,
    });
  });

  wedding.gallery.forEach((g, order) => {
    tx.createOrReplace({
      _id: `galleryImage-${g.id}`,
      _type: "galleryImage",
      image: galleryImages[order],
      featured: g.featured ?? false,
      order,
    });
  });

  wedding.faq.forEach((item, order) => {
    tx.createOrReplace({
      _id: `faqItem-${item.id}`,
      _type: "faqItem",
      question: item.question,
      answer: item.answer,
      order,
    });
  });

  wedding.registry.items.forEach((item, order) => {
    tx.createOrReplace({
      _id: `registryItem-${item.id}`,
      _type: "registryItem",
      name: item.name,
      description: item.description,
      url: item.url,
      order,
    });
  });

  await tx.commit();
  console.log("Done. Content migrated to Sanity.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
