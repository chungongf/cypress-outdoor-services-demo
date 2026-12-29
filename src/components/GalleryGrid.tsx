"use client";

import { useMemo, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import { galleryFilters, galleryItems, type GalleryFilter } from "@/lib/content";

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryFilter>("All");

  const items = useMemo(() => {
    if (filter === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery filters">
        {galleryFilters.map((item) => {
          const selected = item === filter;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${
                selected
                  ? "bg-cypress text-white"
                  : "bg-white text-charcoal ring-1 ring-charcoal/10 hover:bg-sand"
              }`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.src} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-charcoal/8">
            <SiteImage
              src={item.src}
              alt={item.alt}
              width={1152}
              height={864}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-4">
              <p className="text-xs font-semibold tracking-wide text-moss uppercase">
                {item.category}
              </p>
              <h2 className="mt-1 font-heading text-xl font-semibold text-charcoal">
                {item.title}
              </h2>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
