import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Wedding } from "@/types/wedding";
import { Reveal } from "./Reveal";

export function TravelSection({ travel }: { travel: Wedding["travel"] }) {
  const blocks = [travel.gettingThere, travel.transportation];

  return (
    <div className="flex flex-col">
      {/* Getting there / stay intro, alternating editorial rows */}
      <div className="flex flex-col divide-y divide-line">
        <TravelRow block={travel.gettingThere} reverse={false} />
        <TravelRow block={travel.stay} reverse />
      </div>

      {/* Hotels */}
      <section className="border-t border-line bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-sage-deep">Recommended Hotels</span>
          </Reveal>
          <div className="mt-10 flex flex-col divide-y divide-line">
            {travel.hotels.map((hotel, index) => (
              <Reveal key={hotel.id} delay={index * 0.08}>
                <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-center sm:gap-6">
                  <div className="sm:col-span-7">
                    <h3 className="font-serif text-2xl text-charcoal">{hotel.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{hotel.description}</p>
                  </div>
                  <div className="text-sm text-charcoal-soft sm:col-span-3">
                    <p>{hotel.priceRange}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-sage-deep">{hotel.distance}</p>
                  </div>
                  <div className="sm:col-span-2 sm:text-right">
                    <a
                      href={hotel.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-charcoal underline decoration-line underline-offset-4 transition-colors hover:decoration-charcoal"
                    >
                      Book
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TravelRow block={blocks[1]} reverse={false} />

      {/* Things to do */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <span className="text-xs uppercase tracking-[0.3em] text-sage-deep">While You&rsquo;re Here</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">Things to Do in Rishikesh</h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 text-base leading-relaxed text-charcoal-soft">{travel.activities.intro}</p>
              </Reveal>
              <Reveal delay={0.2} className="relative mt-8 aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={travel.activities.image.src}
                  alt={travel.activities.image.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
                {travel.activities.items.map((activity, index) => (
                  <Reveal key={activity.id} delay={index * 0.06}>
                    <div className="border-t border-line pt-5">
                      <h3 className="font-serif text-xl text-charcoal">{activity.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{activity.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function TravelRow({ block, reverse }: { block: Wedding["travel"]["gettingThere"]; reverse: boolean }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          {block.image ? (
            <Reveal className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={block.image.src}
                alt={block.image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          ) : null}
        </div>
        <div className={`flex flex-col justify-center lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">{block.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-charcoal-soft">{block.body}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
