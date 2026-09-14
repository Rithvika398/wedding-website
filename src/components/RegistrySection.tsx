import { Gift } from "lucide-react";
import type { Wedding } from "@/types/wedding";
import { Reveal } from "./Reveal";

export function RegistrySection({ registry }: { registry: Wedding["registry"] }) {
  return (
    <div className="mx-auto max-w-3xl px-6 text-center sm:px-10">
      <Reveal>
        <Gift className="mx-auto h-6 w-6 text-sage-deep" strokeWidth={1.25} />
      </Reveal>
      <Reveal delay={0.08}>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-charcoal-soft sm:text-lg">
          {registry.intro}
        </p>
      </Reveal>

      <div className="mt-14 flex flex-col divide-y divide-line border-t border-line">
        {registry.items.map((item, index) => (
          <Reveal key={item.id} delay={0.1 + index * 0.06}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 py-8 transition-colors"
            >
              <span className="font-serif text-2xl text-charcoal transition-colors group-hover:text-sage-deep">
                {item.name}
              </span>
              <span className="max-w-md text-sm text-charcoal-soft">{item.description}</span>
              <span className="mt-2 text-xs uppercase tracking-[0.25em] text-sage-deep opacity-0 transition-opacity group-hover:opacity-100">
                View
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
