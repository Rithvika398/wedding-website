import { defineField, defineType } from "sanity";

export const scheduleEvent = defineType({
  name: "scheduleEvent",
  title: "Schedule Event",
  type: "document",
  fields: [
    defineField({ name: "day", type: "string", description: "Grouping label, e.g. \"Sunday, January 25\"", validation: (r) => r.required() }),
    defineField({ name: "date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "time", type: "string", description: "e.g. \"6:00 PM\"", validation: (r) => r.required() }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", validation: (r) => r.required() }),
    defineField({ name: "location", type: "string", validation: (r) => r.required() }),
    defineField({ name: "attire", type: "string" }),
    defineField({ name: "image", type: "imageWithAlt" }),
    defineField({ name: "order", type: "number", description: "Controls ordering within a day.", initialValue: 0 }),
  ],
  orderings: [
    { title: "Date, then order", name: "dateOrder", by: [{ field: "date", direction: "asc" }, { field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "day", time: "time" },
    prepare: ({ title, subtitle, time }) => ({ title, subtitle: `${subtitle} · ${time}` }),
  },
});
