import type { StructureResolver } from "sanity/structure";

const SINGLETONS: Array<{ id: string; type: string; title: string }> = [
  { id: "siteSettings", type: "siteSettings", title: "Site Settings" },
  { id: "storySection", type: "storySection", title: "Our Story" },
  { id: "venue", type: "venue", title: "Venue" },
  { id: "travelInfo", type: "travelInfo", title: "Travel Info" },
  { id: "registryInfo", type: "registryInfo", title: "Registry Info" },
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Wedding Content")
    .items([
      ...SINGLETONS.map(({ id, type, title }) =>
        S.listItem()
          .title(title)
          .child(S.document().schemaType(type).documentId(id))
      ),
      S.divider(),
      S.listItem().title("Schedule Events").child(S.documentTypeList("scheduleEvent").title("Schedule Events")),
      S.listItem().title("Hotels").child(S.documentTypeList("hotel").title("Hotels")),
      S.listItem().title("Activities").child(S.documentTypeList("activityItem").title("Activities")),
      S.listItem().title("Gallery Images").child(S.documentTypeList("galleryImage").title("Gallery Images")),
      S.listItem().title("FAQ Items").child(S.documentTypeList("faqItem").title("FAQ Items")),
      S.listItem().title("Registry Items").child(S.documentTypeList("registryItem").title("Registry Items")),
      S.divider(),
      S.listItem()
        .title("RSVP Responses")
        .child(
          S.documentTypeList("rsvpResponse")
            .title("RSVP Responses")
            .defaultOrdering([{ field: "submittedAt", direction: "desc" }])
        ),
    ]);
