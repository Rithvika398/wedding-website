import Link from "next/link";
import type { Wedding } from "@/types/wedding";

export function Footer({ wedding }: { wedding: Wedding }) {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-16 text-center sm:px-10">
        <p className="font-script text-4xl text-charcoal">
          {wedding.couple.partnerOne.firstName} &amp; {wedding.couple.partnerTwo.firstName}
        </p>
        <p className="text-xs uppercase tracking-[0.3em] text-charcoal-soft">
          {wedding.date.display} &middot; {wedding.location.display}
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {wedding.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] text-charcoal-soft transition-colors hover:text-charcoal"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="h-px w-16 bg-line" />

        <p className="max-w-md font-serif text-lg italic text-charcoal-soft">
          &ldquo;With gratitude for the family and friends who shaped our story — thank you for celebrating with
          us.&rdquo;
        </p>

        <p className="text-[11px] uppercase tracking-[0.25em] text-charcoal-soft/60">{wedding.couple.hashtag}</p>
      </div>
    </footer>
  );
}
