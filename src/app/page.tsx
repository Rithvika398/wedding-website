import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getWedding } from "@/lib/sanity/queries";
import { Hero } from "@/components/Hero";
import { Countdown } from "@/components/Countdown";
import { StorySection } from "@/components/StorySection";
import { ScheduleTimeline } from "@/components/ScheduleTimeline";
import { VenueSection } from "@/components/VenueSection";
import { Gallery } from "@/components/Gallery";
import { FAQSection } from "@/components/FAQSection";
import { RSVPCTA } from "@/components/RSVPCTA";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";

export const revalidate = 60;

export default async function Home() {
  const wedding = await getWedding();
  const scheduleTeaser = wedding.schedule.map((day) => ({
    ...day,
    events: day.events.slice(0, 1),
  }));

  return (
    <>
      <Hero wedding={wedding} />

      <section className="border-y border-line bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-10">
          <Reveal>
            <p className="mb-8 text-xs uppercase tracking-[0.3em] text-sage-deep">Counting down to Rishikesh</p>
          </Reveal>
          <Reveal delay={0.08}>
            <Countdown targetIso={wedding.date.iso} />
          </Reveal>
        </div>
      </section>

      <StorySection wedding={wedding} />

      <section id="schedule-preview" className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <SectionHeading eyebrow="The Wedding Weekend" heading="Four days in the mountains" />
          <div className="mt-16 sm:mt-20">
            <ScheduleTimeline days={scheduleTeaser} />
          </div>
          <Reveal className="mt-16 flex justify-center sm:mt-20">
            <ButtonLink href="/schedule" variant="outline">
              View Full Itinerary
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <VenueSection venue={wedding.venue} />

      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-6">
            <Image
              src={wedding.travel.gettingThere.image?.src ?? ""}
              alt={wedding.travel.gettingThere.image?.alt ?? ""}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.3em] text-sage-deep">Travel</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                Everything you need to plan your trip
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
                Flights, hotel blocks, shuttles, and a few of our favorite things to do in Rishikesh — all in one
                place.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <ButtonLink href="/travel" variant="outline">
                Plan Your Trip
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <SectionHeading eyebrow="Gallery" heading="Moments along the way" className="mb-14 sm:mb-20" />
          <Gallery images={wedding.gallery} />
        </div>
      </section>

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <SectionHeading eyebrow="Good to Know" heading="Frequently Asked Questions" className="mb-14 sm:mb-16" />
          <FAQSection items={wedding.faq.slice(0, 3)} />
          <Reveal className="mt-14 flex justify-center">
            <ButtonLink href="/faq" variant="outline">
              View All Questions
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-6 text-center sm:px-10">
          <SectionHeading eyebrow="Registry" heading="Your presence is the gift" className="mb-8" />
          <Reveal delay={0.1}>
            <p className="mx-auto max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
              {wedding.registry.intro}
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10">
            <ButtonLink href="/registry" variant="outline">
              View Registry
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <RSVPCTA rsvp={wedding.rsvp} />
    </>
  );
}
