import { defineField, defineType } from "sanity";

export const registryInfo = defineType({
  name: "registryInfo",
  title: "Registry Info",
  type: "document",
  fields: [defineField({ name: "intro", type: "text", validation: (r) => r.required() })],
  preview: { prepare: () => ({ title: "Registry Info" }) },
});
