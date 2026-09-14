import { defineField, defineType } from "sanity";

export const rsvpResponse = defineType({
  name: "rsvpResponse",
  title: "RSVP Response",
  type: "document",
  fields: [
    defineField({ name: "guestName", type: "string", validation: (r) => r.required() }),
    defineField({ name: "email", type: "string", validation: (r) => r.required().email() }),
    defineField({ name: "attending", type: "boolean", validation: (r) => r.required() }),
    defineField({ name: "guestCount", type: "number", validation: (r) => r.required().min(1).max(10) }),
    defineField({ name: "dietaryNotes", type: "text" }),
    defineField({ name: "message", type: "text" }),
    defineField({ name: "submittedAt", type: "datetime", readOnly: true }),
  ],
  orderings: [{ title: "Submitted, newest first", name: "submittedAtDesc", by: [{ field: "submittedAt", direction: "desc" }] }],
  preview: {
    select: { title: "guestName", attending: "attending", count: "guestCount" },
    prepare: ({ title, attending, count }) => ({
      title,
      subtitle: attending ? `Attending · party of ${count}` : "Not attending",
    }),
  },
});
