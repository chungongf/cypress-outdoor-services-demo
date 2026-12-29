import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Cypress Outdoor Services Inc is a landscaping contractor at 733 S Woodland St, Winter Garden, FL 34787.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Winter Garden, FL"
        title="A local landscaping contractor"
        body="Cypress Outdoor Services Inc is based at 733 S Woodland St in Winter Garden, with a demonstration focus on West Orange County homeowners."
      />

      <section className="px-4 py-14">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <SiteImage
            src="/images/about.webp"
            alt="Illustrative tree-lined residential street in a Florida neighborhood"
            width={1280}
            height={720}
            className="aspect-[16/10] w-full rounded-[2rem] object-cover"
          />
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-charcoal">
              Based in Winter Garden
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Cypress Outdoor Services Inc is a landscaping contractor located at{" "}
              {site.fullAddress}. This demonstration presents the business as a
              local outdoor-services company for homeowners in West Orange County.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              Call{" "}
              <a className="font-semibold text-cypress underline" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a className="font-semibold text-cypress underline" href={site.emailHref}>
                {site.email}
              </a>
              . This demonstration focuses on residential outdoor work for West
              Orange County homeowners.
            </p>
            <dl className="mt-6 grid gap-4 rounded-3xl bg-white p-5 ring-1 ring-charcoal/8">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Address
                </dt>
                <dd className="mt-1 text-charcoal">{site.fullAddress}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a className="font-semibold text-cypress underline" href={site.phoneHref}>
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Email
                </dt>
                <dd className="mt-1">
                  <a className="break-all font-semibold text-cypress underline" href={site.emailHref}>
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-charcoal">
            Sample focus for this concept
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article className="rounded-3xl bg-sand p-6">
              <h3 className="font-heading text-xl font-semibold">Home landscapes</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                The sample list centers on residential outdoor work: beds, lawns,
                irrigation, trees, pavers, mulch, and rock.
              </p>
            </article>
            <article className="rounded-3xl bg-sand p-6">
              <h3 className="font-heading text-xl font-semibold">West Orange County</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                The sample service area includes Winter Garden, Windermere, Ocoee,
                Oakland, Horizon West, Clermont, and West Orange County, to be
                confirmed with the owner.
              </p>
            </article>
            <article className="rounded-3xl bg-sand p-6">
              <h3 className="font-heading text-xl font-semibold">Direct contact</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Visitors can call {site.phoneDisplay} or email {site.email}. Forms
                on this demonstration do not send messages.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
