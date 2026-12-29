import Link from "next/link";
import { site } from "@/lib/site";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(28,31,26,0.12)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
        <a
          href={site.phoneHref}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-cypress px-3 text-center text-sm font-semibold text-white"
        >
          Call {site.phoneDisplay}
        </a>
        <Link
          href="/estimate/"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-3 text-center text-sm font-semibold text-white hover:bg-clay-hover"
        >
          Request Estimate
        </Link>
      </div>
    </div>
  );
}
