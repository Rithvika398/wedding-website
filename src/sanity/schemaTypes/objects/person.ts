import { defineField, defineType } from "sanity";

export const person = defineType({
  name: "person",
  title: "Person",
  type: "object",
  fields: [
    defineField({ name: "firstName", type: "string", validation: (r) => r.required() }),
    defineField({ name: "fullName", type: "string", validation: (r) => r.required() }),
    defineField({ name: "parents", type: "string", description: "e.g. \"daughter of Meera & Vikram Sharma\"" }),
  ],
});
