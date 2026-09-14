import Image from "next/image";
import type { Wedding } from "@/types/wedding";
import { Reveal } from "./Reveal";
import { ButtonLink } from "./Button";

export function RSVPCTA({ rsvp }: { rsvp: Wedding["rsvp"] }) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden py-28">
      <Image
        src={rsvp.backgroundImage.src}
        alt={rsvp.backgroundImage.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/70" />

      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-ivory sm:px-10">
        <Reveal>
          <span className="font-script text-4xl text-ivory/90 sm:text-5xl">Join us</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 font-serif text-4xl leading-tight text-balance sm:text-5xl">{rsvp.heading}</h2>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-ivory/80">{rsvp.body}</p>
        </Reveal>
        <Reveal delay={0.26} className="mt-10">
          <ButtonLink href="/rsvp" variant="light">
            RSVP
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
