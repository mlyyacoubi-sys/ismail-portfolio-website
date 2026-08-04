export default function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 flex items-start gap-4">
      <span className="font-display text-2xl text-brass">{index}</span>
      <div>
        <h2 className="font-display text-3xl text-ink sm:text-4xl">{title}</h2>
        {description && (
          <p className="mt-2 max-w-2xl text-slate">{description}</p>
        )}
      </div>
    </div>
  );
}
