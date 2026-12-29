export function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow?: string;
  title: string;
  body: string;
}) {
  return (
    <section className="bg-cypress px-4 py-12 text-white md:py-16">
      <div className="mx-auto max-w-6xl">
        {eyebrow ? (
          <p className="text-sm font-semibold tracking-[0.16em] text-sand uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight font-semibold tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 md:text-lg">
          {body}
        </p>
      </div>
    </section>
  );
}
