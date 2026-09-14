"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/types/wedding";
import { cn } from "@/lib/utils";

const spanClasses = [
  "sm:col-span-2 sm:row-span-2",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-2",
  "sm:col-span-2 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-2 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
];

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const showNext = () => setActiveIndex((i) => (i === null ? null : (i + 1) % images.length));
  const showPrev = () => setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 sm:gap-4">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "group relative overflow-hidden bg-cream focus-visible:outline-2 focus-visible:outline-offset-2",
              spanClasses[index % spanClasses.length],
              "aspect-square sm:aspect-auto",
            )}
            aria-label={`Open photo: ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <span className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/10" />
          </button>
        ))}
      </div>

      <Dialog.Root open={activeIndex !== null} onOpenChange={(open) => !open && close()}>
        <AnimatePresence>
          {activeIndex !== null && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="fixed inset-0 z-[60] bg-charcoal/95"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount aria-describedby={undefined}>
                <motion.div
                  className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-4 py-10 sm:px-16"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  <Dialog.Title className="sr-only">
                    {activeIndex !== null ? images[activeIndex].alt : "Gallery image"}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      aria-label="Close gallery"
                      className="absolute right-5 top-5 p-2 text-ivory/80 transition-colors hover:text-ivory"
                    >
                      <X className="h-7 w-7" strokeWidth={1.25} />
                    </button>
                  </Dialog.Close>

                  <button
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-ivory/70 transition-colors hover:text-ivory sm:left-6"
                  >
                    <ChevronLeft className="h-8 w-8" strokeWidth={1.25} />
                  </button>

                  {activeIndex !== null ? (
                    <div className="relative h-[70vh] w-full max-w-4xl">
                      <Image
                        src={images[activeIndex].src}
                        alt={images[activeIndex].alt}
                        fill
                        sizes="90vw"
                        className="object-contain"
                        priority
                      />
                    </div>
                  ) : null}

                  <button
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-ivory/70 transition-colors hover:text-ivory sm:right-6"
                  >
                    <ChevronRight className="h-8 w-8" strokeWidth={1.25} />
                  </button>

                  {activeIndex !== null ? (
                    <p className="mt-6 max-w-md text-center text-sm text-ivory/70">{images[activeIndex].alt}</p>
                  ) : null}
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}
