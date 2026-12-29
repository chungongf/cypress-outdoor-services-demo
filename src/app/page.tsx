import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { EstimateForm } from "@/components/EstimateForm";
import { RatingBadge } from "@/components/RatingBadge";
import { SiteImage } from "@/components/SiteImage";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Cypress Outdoor Services Inc | Landscaping in Winter Garden, FL",
  },
  description:
    "Landscaping, irrigation, tree care, pavers, sod and mulch in Winter Garden, FL. Call Cypress Outdoor Services Inc at (321) 310-4533 to request an estimate.",
};

const steps = [
  {
    number: "01",
    title: "Share the property details",
    body: "Tell us the address, the outdoor work you have in mind, and a preferred time.",
  },
  {
    number: "02",
    title: "Request an estimate",
    body: "Use the demonstration form on this page, or call to talk through the project.",
  },
  {
    number: "03",
    title: "Confirm next steps by phone",
    body: "This demo does not send requests. Real visitors should call (321) 310-4533.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cypress text-white">
        <SiteImage
          src="/images/hero.webp"
          alt="Illustrative Florida home with lawn, palms, and landscape beds"
          width={1280}
          height={720}
          priority
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cypress/92 via-cypress/78 to-cypress/45" />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-8 lg:py-14">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-sand uppercase">
              Winter Garden landscaping contractor
            </p>
            <h1 className="mt-3 max-w-xl font-heading text-[2.05rem] leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Landscaping, Irrigation & Outdoor Upgrades in Winter Garden, FL
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/90 md:text-lg">
              Dependable landscaping, irrigation, tree, paver, sod, and mulch work
              for West Orange County homes.
            </p>
            <div className="mt-5">
              <RatingBadge />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/estimate/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-6 font-semibold text-white hover:bg-clay-hover"
              >
                Request an Estimate
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 font-semibold text-white hover:bg-white/15"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
          <EstimateForm variant="compact" />
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-moss uppercase">
            Sample Service List — To Be Confirmed with Owner
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-charcoal">
            Outdoor services for local homes
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            These cards preview a sample list for this demonstration. Confirm the
            live offering with the owner. No prices are shown.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-charcoal/8">
                <SiteImage
                  src={service.image}
                  alt={service.alt}
                  width={1152}
                  height={864}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-heading text-xl font-semibold text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{service.summary}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              href="/services/"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-cypress px-6 font-semibold text-white"
            >
              View sample services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-charcoal">
            A simple three-step process
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="rounded-3xl bg-sand p-6">
                <p className="font-heading text-sm font-semibold tracking-[0.18em] text-clay">
                  {step.number}
                </p>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-cypress px-6 py-10 text-white md:px-10">
          <p className="text-sm font-semibold tracking-[0.16em] text-sand uppercase">
            {site.serviceAreaNote}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight">
            Sample service area
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/85">
            This demonstration lists West Orange County communities to confirm
            with the owner.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-full bg-white/12 px-4 py-2 text-sm font-medium"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
