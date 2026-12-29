import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-heading text-4xl font-semibold text-charcoal">Page not found</h1>
        <p className="mt-4 text-base leading-7 text-muted">
          That page is not part of this demonstration. Return home or request an estimate.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-6 font-semibold text-white hover:bg-clay-hover"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
