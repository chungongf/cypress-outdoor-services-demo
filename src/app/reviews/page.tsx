import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { reviewThemes } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Google shows 4.9 stars from 54 reviews for Cypress Outdoor Services Inc in Winter Garden, FL.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Public reputation"
        title="Google reviews"
        body="Google shows a 4.9 star rating from 54 reviews. This page reports that public badge and uses placeholder themes until real excerpts are approved."
      />

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[2rem] bg-cypress px-6 py-10 text-white md:px-10">
            <p className="text-sm font-semibold tracking-[0.16em] text-sand uppercase">
              Public Google rating
            </p>
            <p className="mt-3 font-heading text-4xl font-semibold tracking-tight md:text-5xl">
              {site.ratingBadge}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
              This badge is a factual summary of the public Google rating shown
              for Cypress Outdoor Services Inc in Winter Garden, FL.
            </p>
          </div>

          <div className="mt-12">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-charcoal">
              Review Highlights — Placeholder Themes to Replace with Real Public Review Excerpts (with owner permission)
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
              The cards below are generic themes only. They are not quotations,
              and they are not attributed to any reviewer.
            </p>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {reviewThemes.map((theme) => (
                <li key={theme.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-charcoal/8">
                  <h3 className="font-heading text-2xl font-semibold text-charcoal">
                    {theme.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-muted">{theme.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-charcoal/8">
            <h2 className="font-heading text-2xl font-semibold text-charcoal">
              Read public Google reviews
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Open a Google search for Cypress Outdoor Services Inc reviews in
              Winter Garden, FL.
            </p>
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-6 font-semibold text-white hover:bg-clay-hover"
            >
              Search Google reviews
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
