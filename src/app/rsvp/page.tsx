import type { Metadata } from "next";
import { getWedding } from "@/lib/sanity/queries";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { RSVPForm } from "@/components/RSVPForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "RSVP | Arundhati & Shubham",
};

export default async function RSVPPage() {
  const wedding = await getWedding();
  return (
    <>
      <PageHero
        eyebrow="Join Us"
        heading={wedding.rsvp.heading}
        description={wedding.rsvp.body}
      />
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-8 px-6 text-center sm:px-10">
          <Reveal delay={0.24}>
            <p className="text-xs uppercase tracking-[0.25em] text-sage-deep">
              Kindly respond by {wedding.rsvp.deadline}
            </p>
          </Reveal>
          <Reveal delay={0.3} className="w-full flex justify-center">
            <RSVPForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
