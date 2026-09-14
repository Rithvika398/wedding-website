import type { Metadata } from "next";
import { getWedding } from "@/lib/sanity/queries";
import { PageHero } from "@/components/PageHero";
import { ScheduleTimeline } from "@/components/ScheduleTimeline";
import { RSVPCTA } from "@/components/RSVPCTA";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Schedule | Arundhati & Shubham",
};

export default async function SchedulePage() {
  const wedding = await getWedding();
  return (
    <>
      <PageHero
        eyebrow="January 25–28, 2026"
        heading="The Wedding Weekend"
        description="Four days of celebration in Rishikesh — from welcome drinks by the river to a farewell brunch in the mountains."
      />
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <ScheduleTimeline days={wedding.schedule} />
        </div>
      </section>
      <RSVPCTA rsvp={wedding.rsvp} />
    </>
  );
}
