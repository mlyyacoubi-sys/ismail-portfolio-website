export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-line bg-ink text-paper">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-10">
        <p className="text-xs uppercase tracking-[0.4em] text-brass-light">
          {eyebrow}
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-paper/70">{description}</p>
        )}
      </div>
    </section>
  );
}
