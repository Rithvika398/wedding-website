import type { Metadata } from "next";
import { getWedding } from "@/lib/sanity/queries";
import { PageHero } from "@/components/PageHero";
import { RegistrySection } from "@/components/RegistrySection";
import { RSVPCTA } from "@/components/RSVPCTA";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Registry | Arundhati & Shubham",
};

export default async function RegistryPage() {
  const wedding = await getWedding();
  return (
    <>
      <PageHero eyebrow="Registry" heading="Your presence is the gift" />
      <section className="bg-ivory py-24 sm:py-32">
        <RegistrySection registry={wedding.registry} />
      </section>
      <RSVPCTA rsvp={wedding.rsvp} />
    </>
  );
}
