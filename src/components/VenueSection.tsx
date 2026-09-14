import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Venue } from "@/types/wedding";
import { Reveal } from "./Reveal";
import { ButtonLink } from "./Button";

export function VenueSection({ venue }: { venue: Venue }) {
  return (
    <section id="venue" className="relative bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-7">
          <Reveal className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/12]">
            <Image
              src={venue.image.src}
              alt={venue.image.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          {venue.secondaryImage ? (
            <Reveal
              delay={0.3}
              className="relative -mt-14 ml-auto mr-6 aspect-[4/5] w-1/3 overflow-hidden border-8 border-charcoal shadow-2xl sm:-mt-20 sm:mr-10 sm:w-1/3"
            >
              <Image
                src={venue.secondaryImage.src}
                alt={venue.secondaryImage.alt}
                fill
                sizes="(min-width: 1024px) 18vw, 33vw"
                className="object-cover"
              />
            </Reveal>
          ) : null}
        </div>

        <div className="flex flex-col justify-center lg:col-span-5">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-ivory/60">The Venue</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">{venue.name}</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-3 flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-ivory/60">
              <MapPin className="h-4 w-4" strokeWidth={1.5} />
              {venue.location}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ivory/80 sm:text-lg">{venue.description}</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <ButtonLink href={venue.mapUrl} variant="ghost">
              Get Directions
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
