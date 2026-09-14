import Image from "next/image";
import type { Wedding } from "@/types/wedding";
import { Reveal } from "./Reveal";

export function StorySection({ wedding }: { wedding: Wedding }) {
  const { story } = wedding;

  return (
    <section id="story" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pt-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-sage-deep">{story.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl md:text-6xl">
              {story.heading}
            </h2>
          </Reveal>

          <div className="mt-8 space-y-5">
            {story.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.15 + index * 0.08}>
                <p className="text-base leading-relaxed text-charcoal-soft sm:text-lg">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <Reveal delay={0.1} className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/11]">
            <Image
              src={story.image.src}
              alt={story.image.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal
            delay={0.35}
            className="relative -mt-16 ml-8 aspect-[3/4] w-2/5 overflow-hidden border-8 border-ivory shadow-xl sm:-mt-24 sm:ml-16 sm:w-1/3"
          >
            <Image
              src={story.secondaryImage.src}
              alt={story.secondaryImage.alt}
              fill
              sizes="(min-width: 1024px) 20vw, 40vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
