import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "partnerOne", title: "Partner One", type: "person", validation: (r) => r.required() }),
    defineField({ name: "partnerTwo", title: "Partner Two", type: "person", validation: (r) => r.required() }),
    defineField({ name: "hashtag", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "dateIso",
      title: "Ceremony date/time (ISO)",
      type: "datetime",
      description: "Primary ceremony date/time, used for the countdown.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "dateDisplay", title: "Date (display)", type: "string", description: "e.g. \"January 27, 2026\"", validation: (r) => r.required() }),
    defineField({ name: "dayOfWeek", type: "string", validation: (r) => r.required() }),
    defineField({ name: "locationCity", title: "City", type: "string", validation: (r) => r.required() }),
    defineField({ name: "locationRegion", title: "Region", type: "string", validation: (r) => r.required() }),
    defineField({ name: "locationCountry", title: "Country", type: "string", validation: (r) => r.required() }),
    defineField({ name: "locationDisplay", title: "Location (display)", type: "string", description: "e.g. \"Rishikesh, Uttarakhand\"", validation: (r) => r.required() }),
    defineField({ name: "heroTagline", type: "string", validation: (r) => r.required() }),
    defineField({ name: "heroImage", type: "imageWithAlt", validation: (r) => r.required() }),
    defineField({
      name: "nav",
      title: "Navigation links",
      type: "array",
      of: [
        {
          type: "object",
          name: "navLink",
          fields: [
            defineField({ name: "label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "href", type: "string", validation: (r) => r.required() }),
          ],
        },
      ],
    }),
    defineField({ name: "rsvpHeading", title: "RSVP heading", type: "string" }),
    defineField({ name: "rsvpBody", title: "RSVP body", type: "text" }),
    defineField({ name: "rsvpDeadline", title: "RSVP deadline (display)", type: "string" }),
    defineField({ name: "rsvpBackgroundImage", title: "RSVP background image", type: "imageWithAlt" }),
  ],
  preview: {
    select: { title: "partnerOne.firstName", subtitle: "partnerTwo.firstName" },
    prepare: ({ title, subtitle }) => ({ title: `${title ?? "?"} & ${subtitle ?? "?"}`, subtitle: "Site Settings" }),
  },
});
