import { defineField, defineType } from "sanity";

export const travelInfo = defineType({
  name: "travelInfo",
  title: "Travel Info",
  type: "document",
  fields: [
    defineField({ name: "gettingThere", type: "travelInfoBlock", validation: (r) => r.required() }),
    defineField({ name: "stay", type: "travelInfoBlock", validation: (r) => r.required() }),
    defineField({ name: "transportation", type: "travelInfoBlock", validation: (r) => r.required() }),
    defineField({ name: "activitiesIntro", title: "Activities intro", type: "text" }),
    defineField({ name: "activitiesImage", title: "Activities image", type: "imageWithAlt" }),
  ],
  preview: { prepare: () => ({ title: "Travel Info" }) },
});
