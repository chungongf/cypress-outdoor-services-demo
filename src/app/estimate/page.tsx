import type { Metadata } from "next";
import { EstimateForm } from "@/components/EstimateForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request an Estimate",
  description:
    "Request an estimate from Cypress Outdoor Services Inc in Winter Garden, FL. Call (321) 310-4533.",
};

export default function EstimatePage() {
  return (
    <>
      <PageHero
        eyebrow="Winter Garden, FL"
        title="Request an Estimate"
        body="Use the demonstration form to preview an estimate request. The form stays in your browser. Real visitors should call (321) 310-4533."
      />

      <section className="px-4 py-14">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <EstimateForm variant="full" />

          <aside className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-charcoal/8">
              <h2 className="font-heading text-2xl font-semibold text-charcoal">
                Contact
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                {site.name}
                <br />
                {site.addressLine}
                <br />
                {site.cityLine}
              </p>
              <p className="mt-4">
                <a className="inline-flex min-h-11 items-center font-semibold text-cypress underline" href={site.phoneHref}>
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a className="inline-flex min-h-11 items-center break-all font-semibold text-cypress underline" href={site.emailHref}>
                  {site.email}
                </a>
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-charcoal/8">
              <h2 className="font-heading text-2xl font-semibold text-charcoal">
                Sample Hours — To Be Confirmed
              </h2>
              <ul className="mt-4 space-y-3">
                {site.sampleHours.map((row) => (
                  <li key={row.day} className="flex items-center justify-between gap-4 text-sm">
                    <span className="font-medium text-charcoal">{row.day}</span>
                    <span className="text-muted">{row.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-charcoal/8">
              <div className="p-6 pb-4">
                <h2 className="font-heading text-2xl font-semibold text-charcoal">
                  Map
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">{site.fullAddress}</p>
              </div>
              <iframe
                title="Map of 733 S Woodland St, Winter Garden, FL 34787"
                src={site.mapEmbedUrl}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
