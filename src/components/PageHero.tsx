import { Reveal } from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  heading: string;
  description?: string;
}

export function PageHero({ eyebrow, heading, description }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-cream px-6 pb-16 pt-40 text-center sm:px-10 sm:pb-20 sm:pt-48">
      <Reveal>
        <span className="text-xs uppercase tracking-[0.35em] text-sage-deep">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-[1.08] text-balance sm:text-6xl md:text-7xl">
          {heading}
        </h1>
      </Reveal>
      {description ? (
        <Reveal delay={0.18}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-charcoal-soft sm:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}
    </section>
  );
}
