import { site } from "@/lib/site";

export function DemoBanner() {
  return (
    <div className="bg-clay px-4 py-2.5 text-center text-[0.78rem] leading-5 font-medium text-white sm:text-sm">
      {site.demoBanner}
    </div>
  );
}
