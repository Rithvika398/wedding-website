import type { Metadata } from "next";
import { getWedding } from "@/lib/sanity/queries";
import { PageHero } from "@/components/PageHero";
import { TravelSection } from "@/components/TravelSection";
import { RSVPCTA } from "@/components/RSVPCTA";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Travel | Arundhati & Shubham",
};

export default async function TravelPage() {
  const wedding = await getWedding();
  return (
    <>
      <PageHero
        eyebrow="Plan Your Trip"
        heading="Getting to Rishikesh"
        description="Everything you need to know about flights, hotels, and getting around for the weekend."
      />
      <TravelSection travel={wedding.travel} />
      <RSVPCTA rsvp={wedding.rsvp} />
    </>
  );
}
