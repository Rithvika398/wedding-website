"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  targetIso: string;
  light?: boolean;
}

function getTimeParts(target: number) {
  const diff = Math.max(target - Date.now(), 0);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function Countdown({ targetIso, light = false }: CountdownProps) {
  const target = new Date(targetIso).getTime();
  const [parts, setParts] = useState(() => getTimeParts(target));

  useEffect(() => {
    const interval = setInterval(() => setParts(getTimeParts(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  const display = parts;
  const units: Array<[string, number]> = [
    ["Days", display.days],
    ["Hours", display.hours],
    ["Minutes", display.minutes],
    ["Seconds", display.seconds],
  ];

  return (
    <div className="flex items-center justify-center gap-6 sm:gap-10" suppressHydrationWarning>
      {units.map(([label, value], index) => (
        <div key={label} className="flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center gap-2">
            <span
              className={`font-serif text-4xl tabular-nums sm:text-5xl ${light ? "text-ivory" : "text-charcoal"}`}
              suppressHydrationWarning
            >
              {String(value).padStart(2, "0")}
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.25em] sm:text-xs ${light ? "text-ivory/70" : "text-charcoal-soft"}`}
            >
              {label}
            </span>
          </div>
          {index < units.length - 1 ? (
            <span className={`font-serif text-2xl ${light ? "text-ivory/30" : "text-charcoal/20"}`}>·</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
