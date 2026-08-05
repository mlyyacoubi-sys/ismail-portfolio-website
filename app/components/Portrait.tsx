import Image from "next/image";
import SignatureDivider from "./SignatureDivider";

export default function Portrait({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-xs lg:max-w-sm">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-brass-light/25 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.55)]">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 24rem, 20rem"
          className="object-cover object-center"
        />
      </div>

      {caption && (
        <div className="mt-6">
          <SignatureDivider />
          <p className="mt-3 text-center text-xs uppercase tracking-[0.25em] text-paper/50">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
}
