export function Monogram({
  className,
  ring = true,
}: {
  className?: string;
  ring?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {ring && (
        <>
          <circle cx="60" cy="60" r="57" stroke="currentColor" strokeWidth="1" opacity="0.9" />
          <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="0.5" opacity="0.45" />
        </>
      )}
      <path d="M60 27L63 34L57 34Z" fill="currentColor" />
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fontFamily="var(--font-montserrat), Montserrat, Arial, sans-serif"
        fontWeight="700"
        fontSize="38"
        letterSpacing="-2"
        fill="currentColor"
      >
        IY
      </text>
    </svg>
  );
}

export default function Logo({
  className,
  markClassName = "h-9 w-9 text-brass",
  textClassName = "font-display text-lg uppercase tracking-[0.25em] text-ink",
}: {
  className?: string;
  markClassName?: string;
  textClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <Monogram className={markClassName} />
      <span className={textClassName}>Ismail Yacoubi</span>
    </span>
  );
}
