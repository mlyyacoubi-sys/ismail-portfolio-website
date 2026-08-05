export default function SignatureDivider({ className }: { className?: string }) {
  return (
    <div className={`signature-divider text-brass-light ${className ?? ""}`}>
      <span className="h-1.5 w-1.5 rotate-45 border border-brass-light" />
    </div>
  );
}
