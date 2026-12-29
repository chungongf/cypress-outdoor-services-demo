import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Illustrative concept showcase of landscaping, irrigation, tree, paver, sod, and mulch scenes for the Cypress Outdoor Services demonstration.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Illustrative Concept Showcase"
        title="Project gallery"
        body="These photographs are original illustrative images created for this demonstration. They are placeholders to confirm with the owner and are not photos from Cypress Outdoor Services Inc."
      />
      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-cypress ring-1 ring-charcoal/8">
            Illustrative Concept Showcase
          </p>
          <GalleryGrid />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
