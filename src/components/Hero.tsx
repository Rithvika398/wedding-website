"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { Wedding } from "@/types/wedding";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

export function Hero({ wedding }: { wedding: Wedding }) {
  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full items-end overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={wedding.heroImage.src}
          alt={wedding.heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-charcoal/40" />
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex w-full flex-col items-center gap-6 px-6 pb-20 text-center text-ivory sm:pb-24 sm:gap-7"
      >
        <motion.span variants={item} className="text-xs uppercase tracking-[0.4em] text-ivory/80 sm:text-sm">
          {wedding.location.display}
        </motion.span>

        <motion.h1
          variants={item}
          className="flex flex-col items-center font-serif text-5xl leading-[1.05] sm:block sm:text-7xl md:text-8xl"
        >
          {wedding.couple.partnerOne.firstName}
          <span className="my-1 font-script text-4xl leading-none text-ivory/80 sm:mx-5 sm:my-0 sm:text-6xl md:text-7xl">&amp;</span>
          {wedding.couple.partnerTwo.firstName}
        </motion.h1>

        <motion.p variants={item} className="font-serif text-xl italic text-ivory/90 sm:text-2xl">
          {wedding.heroTagline}
        </motion.p>

        <motion.p variants={item} className="text-sm uppercase tracking-[0.3em] text-ivory/80 sm:text-base">
          {wedding.date.display}
        </motion.p>

        <motion.div variants={item} className="mt-4">
          <a
            href="#story"
            className="group inline-flex items-center gap-3 border border-ivory/50 px-8 py-4 text-xs uppercase tracking-[0.25em] text-ivory transition-all duration-300 hover:border-ivory hover:bg-ivory/10"
          >
            Explore the Weekend
            <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" strokeWidth={1.5} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
