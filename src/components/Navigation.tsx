"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import type { NavLink } from "@/types/wedding";
import { cn } from "@/lib/utils";

interface NavigationProps {
  nav: NavLink[];
  coupleInitials: string;
}

export function Navigation({ nav, coupleInitials }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "bg-ivory/95 backdrop-blur-sm shadow-[0_1px_0_0_var(--color-line)]" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <Link
          href="/"
          className={cn(
            "font-script text-3xl leading-none transition-colors duration-500",
            solid ? "text-charcoal" : "text-ivory",
          )}
        >
          {coupleInitials}
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "text-xs uppercase tracking-[0.2em] transition-colors duration-300",
                solid ? "text-charcoal-soft hover:text-charcoal" : "text-ivory/90 hover:text-ivory",
                item.label === "RSVP" &&
                  (solid
                    ? "border border-charcoal/40 px-5 py-2.5 hover:bg-charcoal hover:text-ivory"
                    : "border border-ivory/50 px-5 py-2.5 hover:bg-ivory/10"),
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              aria-label="Open menu"
              className={cn(
                "flex items-center justify-center p-2 lg:hidden transition-colors duration-300",
                solid ? "text-charcoal" : "text-ivory",
              )}
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </Dialog.Trigger>
          <AnimatePresence>
            {open && (
              <Dialog.Portal forceMount>
                <Dialog.Overlay asChild forceMount>
                  <motion.div
                    className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </Dialog.Overlay>
                <Dialog.Content asChild forceMount aria-describedby={undefined}>
                  <motion.div
                    className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-sm flex-col bg-ivory px-8 py-6"
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
                  >
                    <div className="flex items-center justify-between">
                      <Dialog.Title className="font-script text-3xl text-charcoal">{coupleInitials}</Dialog.Title>
                      <Dialog.Close asChild>
                        <button aria-label="Close menu" className="p-2 text-charcoal">
                          <X className="h-6 w-6" strokeWidth={1.5} />
                        </button>
                      </Dialog.Close>
                    </div>
                    <nav className="mt-16 flex flex-1 flex-col gap-2">
                      {nav.map((item, index) => (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block border-b border-line py-5 font-serif text-3xl text-charcoal transition-colors hover:text-sage-deep"
                          >
                            {item.label}
                          </Link>
                        </motion.div>
                      ))}
                    </nav>
                    <p className="pb-4 text-xs uppercase tracking-[0.2em] text-charcoal-soft/70">
                      Rishikesh, India — January 27, 2026
                    </p>
                  </motion.div>
                </Dialog.Content>
              </Dialog.Portal>
            )}
          </AnimatePresence>
        </Dialog.Root>
      </div>
    </header>
  );
}
