import Link from "next/link";
import { navItems, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-cypress text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-heading text-xl font-semibold">{site.name}</p>
          <p className="mt-2 text-sm text-white/80">Landscaping contractor</p>
          <p className="mt-4 text-sm leading-6 text-white/85">
            {site.addressLine}
            <br />
            {site.cityLine}
          </p>
        </div>
        <div>
          <p className="font-heading text-lg font-semibold">Contact</p>
          <p className="mt-3">
            <a className="inline-flex min-h-11 items-center text-white underline-offset-4 hover:underline" href={site.phoneHref}>
              {site.phoneDisplay}
            </a>
          </p>
          <p>
            <a className="inline-flex min-h-11 items-center break-all text-white underline-offset-4 hover:underline" href={site.emailHref}>
              {site.email}
            </a>
          </p>
        </div>
        <div>
          <p className="font-heading text-lg font-semibold">Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm text-white/90 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm leading-6 text-white/80">
          {site.footerDisclaimer}
        </p>
      </div>
    </footer>
  );
}
