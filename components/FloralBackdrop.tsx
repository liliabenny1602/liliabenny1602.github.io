// Hand-drawn style line florals, repeated across the whole page.

const petal = "M0 0 C -46 -28 -52 -100 0 -118 C 52 -100 46 -28 0 0";
const petalVein = "M0 -14 C -9 -46 -7 -80 0 -100";
const leaf = "M0 0 C 30 -40 82 -50 116 -22 C 82 10 32 20 0 0";
const leafRib = "M4 -1 C 40 -14 76 -20 112 -22";
const sprigLeaf = "M0 0 C 9 -9 22 -10 32 0 C 22 9 9 9 0 0";

function Bloom({ x, y, scale, turn }: { x: number; y: number; scale: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={petal} />
          <path d={petalVein} />
        </g>
      ))}
      <circle r="11" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} r="3.5" transform={`rotate(${a}) translate(0 -18)`} />
      ))}
    </g>
  );
}

function Sprig({ x, y, turn }: { x: number; y: number; turn: number }) {
  const leaves = [
    { t: 20, a: -60 },
    { t: 45, a: -130 },
    { t: 70, a: -55 },
    { t: 95, a: -125 },
    { t: 118, a: -70 },
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0 0 C 8 -40 6 -90 0 -140" />
      {leaves.map(({ t, a }) => (
        <path key={t} d={sprigLeaf} transform={`translate(${t % 2 ? 2 : 4} ${-t}) rotate(${a})`} />
      ))}
      <path d={sprigLeaf} transform="translate(0 -140) rotate(-90)" />
    </g>
  );
}

function Bud({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0 0 C -6 30 -4 60 4 96" />
      <path d="M0 0 C -30 -10 -30 -50 -12 -64 C -6 -46 6 -46 12 -64 C 30 -50 30 -10 0 0" />
      <path d="M0 -4 C -4 -24 -2 -40 0 -50" />
      <path d={leaf} transform="translate(2 60) rotate(-35) scale(0.45)" />
    </g>
  );
}

export function FloralBackdrop() {
  return (
    <svg aria-hidden className="pointer-events-none fixed inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern
          id="florals"
          width="560"
          height="560"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-8)"
        >
          <g fill="none" stroke="var(--line)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <Bloom x={160} y={170} scale={1} turn={12} />
            <Bloom x={430} y={430} scale={0.6} turn={-20} />
            <g transform="translate(330 90) rotate(-10)">
              <path d={leaf} />
              <path d={leafRib} />
            </g>
            <g transform="translate(60 470) rotate(-40) scale(0.85)">
              <path d={leaf} />
              <path d={leafRib} />
            </g>
            <Sprig x={470} y={260} turn={18} />
            <Sprig x={250} y={530} turn={-25} />
            <Bud x={330} y={250} turn={-15} />
            <Bud x={40} y={330} turn={20} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#florals)" />
    </svg>
  );
}
