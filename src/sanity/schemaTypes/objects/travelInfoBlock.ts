import { defineField, defineType } from "sanity";

export const travelInfoBlock = defineType({
  name: "travelInfoBlock",
  title: "Travel Info Block",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "body", type: "text", validation: (r) => r.required() }),
    defineField({ name: "image", type: "imageWithAlt" }),
  ],
});
