import type { SchemaTypeDefinition } from "sanity";

import { imageWithAlt } from "./objects/imageWithAlt";
import { person } from "./objects/person";
import { travelInfoBlock } from "./objects/travelInfoBlock";

import { siteSettings } from "./documents/siteSettings";
import { storySection } from "./documents/storySection";
import { venue } from "./documents/venue";
import { travelInfo } from "./documents/travelInfo";
import { registryInfo } from "./documents/registryInfo";
import { scheduleEvent } from "./documents/scheduleEvent";
import { hotel } from "./documents/hotel";
import { activityItem } from "./documents/activityItem";
import { galleryImage } from "./documents/galleryImage";
import { faqItem } from "./documents/faqItem";
import { registryItem } from "./documents/registryItem";
import { rsvpResponse } from "./documents/rsvpResponse";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // objects
    imageWithAlt,
    person,
    travelInfoBlock,
    // singletons
    siteSettings,
    storySection,
    venue,
    travelInfo,
    registryInfo,
    // repeatable
    scheduleEvent,
    hotel,
    activityItem,
    galleryImage,
    faqItem,
    registryItem,
    // submissions
    rsvpResponse,
  ],
};

export const SINGLETON_TYPES = new Set([
  "siteSettings",
  "storySection",
  "venue",
  "travelInfo",
  "registryInfo",
]);
