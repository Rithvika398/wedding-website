import Image from "next/image";
import type { ScheduleDay } from "@/types/wedding";
import { Reveal } from "./Reveal";

export function ScheduleTimeline({ days }: { days: ScheduleDay[] }) {
  return (
    <div className="relative">
      <div className="flex flex-col gap-20 sm:gap-28">
        {days.map((day, dayIndex) => (
          <div key={day.date} className="relative">
            <Reveal>
              <div className="mb-10 flex items-baseline gap-4 sm:mb-14">
                <span className="font-serif text-2xl text-sage-deep sm:text-3xl">
                  {String(dayIndex + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-3xl text-charcoal sm:text-4xl">{day.day}</h3>
              </div>
            </Reveal>

            <div className="relative flex flex-col gap-14 border-l border-line pl-8 sm:gap-20 sm:pl-14">
              {day.events.map((event, eventIndex) => (
                <Reveal key={event.id} delay={eventIndex * 0.08} className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-2.5 w-2.5 rounded-full bg-sage sm:-left-[59px]" />

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-8">
                    <div className="md:col-span-4">
                      <p className="font-serif text-2xl italic text-charcoal sm:text-3xl">{event.time}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-charcoal-soft/70">
                        {event.location}
                      </p>
                      {event.attire ? (
                        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-sage-deep">{event.attire}</p>
                      ) : null}
                    </div>

                    <div className={event.image ? "md:col-span-5" : "md:col-span-8"}>
                      <h4 className="font-serif text-2xl text-charcoal sm:text-3xl">{event.title}</h4>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-charcoal-soft sm:text-base">
                        {event.description}
                      </p>
                    </div>

                    {event.image ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden md:col-span-3">
                        <Image
                          src={event.image.src}
                          alt={event.image.alt}
                          fill
                          sizes="(min-width: 768px) 25vw, 100vw"
                          className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
