import { defineField, defineType } from "sanity";

export const storySection = defineType({
  name: "storySection",
  title: "Our Story",
  type: "document",
  fields: [
    defineField({ name: "eyebrow", type: "string", validation: (r) => r.required() }),
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "paragraphs",
      type: "array",
      of: [{ type: "text" }],
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: "image", type: "imageWithAlt", validation: (r) => r.required() }),
    defineField({ name: "secondaryImage", type: "imageWithAlt", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "heading" } },
});
