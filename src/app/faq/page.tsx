import type { Metadata } from "next";
import { getWedding } from "@/lib/sanity/queries";
import { PageHero } from "@/components/PageHero";
import { FAQSection } from "@/components/FAQSection";
import { RSVPCTA } from "@/components/RSVPCTA";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "FAQ | Arundhati & Shubham",
};

export default async function FAQPage() {
  const wedding = await getWedding();
  return (
    <>
      <PageHero
        eyebrow="Good to Know"
        heading="Frequently Asked Questions"
        description="Everything we thought you might want to know before the weekend. Still have a question? Reach out to either of us directly."
      />
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <FAQSection items={wedding.faq} />
        </div>
      </section>
      <RSVPCTA rsvp={wedding.rsvp} />
    </>
  );
}
