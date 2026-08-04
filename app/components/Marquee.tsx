const KEYWORDS = [
  "DFSA COMPLIANCE",
  "KYC / AML GOVERNANCE",
  "DIGITAL TRANSFORMATION",
  "RPA & AI AUTOMATION",
  "EXECUTIVE REPORTING",
  "UAE VISION 2031",
  "PRODUCT OWNERSHIP",
  "BANKING & FINTECH",
];

export default function Marquee() {
  const items = [...KEYWORDS, ...KEYWORDS];

  return (
    <div className="overflow-hidden border-y border-brass-light/30 bg-ink py-4">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 text-xs uppercase tracking-[0.3em] text-paper/60"
          >
            {item}
            <span className="text-brass">&#9670;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
