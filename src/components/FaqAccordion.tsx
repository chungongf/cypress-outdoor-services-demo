"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-charcoal/10 overflow-hidden rounded-3xl bg-white ring-1 ring-charcoal/8">
      {faqs.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-lg font-semibold text-charcoal"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {item.question}
                <span aria-hidden="true" className="text-moss">
                  {open ? "–" : "+"}
                </span>
              </button>
            </h3>
            {open ? (
              <p className="px-5 pb-5 text-base leading-7 text-muted">{item.answer}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
