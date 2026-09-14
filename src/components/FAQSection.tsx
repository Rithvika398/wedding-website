"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { FAQItem } from "@/types/wedding";

export function FAQSection({ items }: { items: FAQItem[] }) {
  return (
    <Accordion.Root type="single" collapsible className="flex flex-col divide-y divide-line border-t border-line">
      {items.map((item) => (
        <Accordion.Item key={item.id} value={item.id} className="group">
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-6 py-7 text-left transition-colors hover:text-sage-deep">
              <span className="font-serif text-xl text-charcoal group-hover:text-sage-deep sm:text-2xl">
                {item.question}
              </span>
              <Plus
                className="h-5 w-5 shrink-0 text-charcoal-soft transition-transform duration-300 group-data-[state=open]:rotate-45"
                strokeWidth={1.5}
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden text-sm leading-relaxed text-charcoal-soft data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up sm:text-base">
            <p className="max-w-2xl pb-8">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
