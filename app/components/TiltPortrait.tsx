"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Monogram } from "./Logo";

export default function TiltPortrait({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springX = useSpring(x, { stiffness: 150, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 20, mass: 0.5 });

  const rotateX = useTransform(springY, [0, 1], [7, -7]);
  const rotateY = useTransform(springX, [0, 1], [-7, 7]);
  const glareX = useTransform(springX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(springY, [0, 1], ["0%", "100%"]);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
      className="relative mx-auto w-full max-w-xs lg:max-w-sm"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] w-full border border-brass-light/30 bg-navy-light p-2"
      >
        <div className="corner-frame relative h-full w-full overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 24rem, 20rem"
            className="object-cover object-center"
          />
          <GlareOverlay glareX={glareX} glareY={glareY} />
        </div>
      </motion.div>

      <motion.div
        style={{ translateZ: 40 }}
        className="absolute -bottom-6 -left-6 flex h-16 w-16 items-center justify-center bg-ink ring-1 ring-brass-light/40"
      >
        <Monogram className="h-11 w-11 text-brass-light" />
      </motion.div>

      {caption && (
        <p className="mt-8 text-center text-xs uppercase tracking-[0.25em] text-paper/40">
          {caption}
        </p>
      )}
    </div>
  );
}

function GlareOverlay({
  glareX,
  glareY,
}: {
  glareX: MotionValue<string>;
  glareY: MotionValue<string>;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{
        background: useTransform(
          [glareX, glareY],
          ([gx, gy]) =>
            `radial-gradient(circle at ${gx} ${gy}, rgba(201,162,79,0.22), transparent 55%)`
        ),
      }}
    />
  );
}
