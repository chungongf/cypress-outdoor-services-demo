import { site } from "@/lib/site";

export function RatingBadge({ className = "" }: { className?: string }) {
  return (
    <p
      className={`inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-semibold tracking-wide text-white ${className}`}
    >
      {site.ratingBadge}
    </p>
  );
}
