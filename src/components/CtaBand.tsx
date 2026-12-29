import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Ready to talk through your yard?",
  body = "Share a few details on the estimate page, or call to speak with the business directly.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-cypress px-4 py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-3 text-base leading-7 text-white/85">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/estimate/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-6 font-semibold text-white hover:bg-clay-hover"
          >
            Request an Estimate
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 font-semibold text-white hover:bg-white/10"
          >
            Call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
