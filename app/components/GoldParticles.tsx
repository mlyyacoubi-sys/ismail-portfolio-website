"use client";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  driftX: number;
  driftY: number;
  delay: number;
};

function round(n: number) {
  return Math.round(n * 100) / 100;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: round(seededRandom(i * 12.9898) * 100),
    top: round(seededRandom(i * 78.233) * 100),
    size: round(seededRandom(i * 37.719) * 2 + 1),
    duration: round(6 + seededRandom(i * 4.671) * 6),
    driftX: round((seededRandom(i * 91.345) - 0.5) * 40),
    driftY: round((seededRandom(i * 15.812) - 0.5) * 40),
    delay: round(seededRandom(i * 3.14159) * 6),
  }));
}

export default function GoldParticles({ count = 18 }: { count?: number }) {
  const particles = generateParticles(count);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="gold-mote absolute rounded-full bg-brass-light"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              "--drift-x": `${p.driftX}px`,
              "--drift-y": `${p.driftY}px`,
              "--drift-duration": `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
