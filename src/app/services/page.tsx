import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sample landscaping, irrigation, tree care, paver, sod, and mulch services for Cypress Outdoor Services Inc in Winter Garden, FL.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sample Service List — To Be Confirmed with Owner"
        title="Outdoor services for Winter Garden homes"
        body="This page shows a sample service list for the demonstration. Confirm each offering with the owner. No prices are listed."
      />

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-cypress ring-1 ring-charcoal/8">
            Sample Service List — To Be Confirmed with Owner
          </p>
          <ul className="mt-8 grid gap-6">
            {services.map((service, index) => (
              <li
                key={service.slug}
                className="grid overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-charcoal/8 md:grid-cols-2"
              >
                <SiteImage
                  src={service.image}
                  alt={service.alt}
                  width={1152}
                  height={864}
                  className={`aspect-[4/3] h-full w-full object-cover ${index % 2 === 1 ? "md:order-2" : ""}`}
                />
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <h2 className="font-heading text-3xl font-semibold text-charcoal">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-muted">{service.details}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-charcoal">
            Questions about this demonstration
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            These answers describe the sample site. Confirm services, hours, and
            coverage with the owner.
          </p>
          <div className="mt-8">
            <FaqAccordion />
          </div>
          <div className="mt-8">
            <Link
              href="/estimate/"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-6 font-semibold text-white hover:bg-clay-hover"
            >
              Request an Estimate
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need an estimate for outdoor work?"
        body="Open the estimate page to try the demonstration form, or call (321) 310-4533."
      />
    </>
  );
}
