// Hand-drawn scrapbook bits: sparkles, paper clips, tape, daisies, flourishes,
// fairy wings and the ornate oval frame. All drawn in code, no image files.

import { useId } from "react";

function cleanId(id: string) {
  return id.replace(/[^a-zA-Z0-9]/g, "");
}

/* Four-point silver star, like the little charms in the inspiration */
export function Sparkle({ className = "", size = 34 }: { className?: string; size?: number }) {
  const id = cleanId(useId());
  return (
    <svg aria-hidden width={size} height={size} viewBox="-22 -22 44 44" className={className}>
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbfaf7" />
          <stop offset="0.55" stopColor="#c9c6cf" />
          <stop offset="1" stopColor="#8e8b96" />
        </linearGradient>
      </defs>
      <path
        d="M0 -20 C 2 -6 6 -2 20 0 C 6 2 2 6 0 20 C -2 6 -6 2 -20 0 C -6 -2 -2 -6 0 -20 Z"
        fill={`url(#s${id})`}
        stroke="#6f6c76"
        strokeWidth="0.8"
      />
      <path d="M0 -12 L0 12 M-12 0 L12 0" stroke="#ffffff" strokeWidth="0.7" opacity="0.8" />
    </svg>
  );
}

export function PaperClip({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="26" height="64" viewBox="0 0 26 64" className={className}>
      <path
        d="M8 14 V48 a6 6 0 0 0 12 0 V9 a4.5 4.5 0 0 0 -9 0 V44"
        fill="none"
        stroke="#9a98a3"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M8 14 V48 a6 6 0 0 0 12 0 V9 a4.5 4.5 0 0 0 -9 0 V44"
        fill="none"
        stroke="#e9e7ee"
        strokeWidth="0.9"
        strokeLinecap="round"
        transform="translate(-0.6 -0.6)"
      />
    </svg>
  );
}

export function Tape({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`tape absolute h-7 w-24 bg-butter/75 shadow-sm ${className}`} />;
}

export function Daisy({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="-20 -20 40 40" className={className}>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-10" rx="3.4" ry="9" fill="#ffffff" stroke="#e6ded0" strokeWidth="0.5" transform={`rotate(${i * 30})`} />
      ))}
      <circle r="4.6" fill="#f0c94f" />
      <circle r="4.6" fill="none" stroke="#d7a83a" strokeWidth="0.6" />
    </svg>
  );
}

/* Swirly line used above and below headings */
export function Flourish({ className = "" }: { className?: string }) {
  const half =
    "M0 0 C 10 -9 22 -9 30 -2 C 36 4 46 4 52 -2 C 58 -8 70 -10 80 -4 C 88 1 90 10 82 12 C 76 13 74 6 79 4";
  return (
    <svg aria-hidden viewBox="-100 -16 200 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d={half} />
      <path d={half} transform="scale(-1 1)" />
      <circle r="2.4" fill="currentColor" stroke="none" />
      <path d="M-4 -6 C -2 -11 2 -11 4 -6" />
    </svg>
  );
}

/* A soft, blurry meadow with daisies, used inside frames and photos */
export function Meadow({ id }: { id: string }) {
  const daisies = [
    [40, 250, 1.1], [120, 300, 1.4], [205, 262, 0.9], [270, 315, 1.3], [62, 345, 1.6],
    [180, 350, 1.5], [250, 230, 0.7], [20, 300, 0.9], [150, 220, 0.6], [300, 270, 1],
  ];
  return (
    <>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfdde9" />
          <stop offset="0.42" stopColor="#dfe6d6" />
          <stop offset="0.5" stopColor="#a9ba83" />
          <stop offset="1" stopColor="#7f9459" />
        </linearGradient>
        <filter id={`blur${id}`}>
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <rect x="-20" y="-20" width="380" height="420" fill={`url(#sky${id})`} />
      <g filter={`url(#blur${id})`}>
        <ellipse cx="90" cy="190" rx="120" ry="18" fill="#c3cfa5" opacity="0.8" />
        {daisies.map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            {Array.from({ length: 8 }, (_, k) => (
              <ellipse key={k} cx="0" cy="-6" rx="2.6" ry="6" fill="#fffdf6" transform={`rotate(${k * 45})`} />
            ))}
            <circle r="3" fill="#efcb5a" />
          </g>
        ))}
      </g>
    </>
  );
}

/* Pink fairy wings, one side drawn then mirrored */
function Wing({ id }: { id: string }) {
  return (
    <g>
      <path
        d="M0 96 C 18 40 70 -4 150 4 C 192 8 198 42 176 72 C 150 106 80 110 0 100 Z"
        fill={`url(#wf${id})`}
        stroke="var(--wingline)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M0 103 C 40 110 112 122 132 162 C 142 186 116 202 90 192 C 50 176 14 142 0 106 Z"
        fill={`url(#wf${id})`}
        stroke="var(--wingline)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="var(--wingline)" strokeWidth="1.3" strokeLinecap="round" opacity="0.85">
        <path d="M10 92 C 30 60 70 30 140 18" />
        <path d="M10 94 C 50 76 110 62 172 58" />
        <path d="M12 96 C 60 94 110 92 160 84" />
        <path d="M24 88 C 50 50 90 26 120 14" />
        <path d="M30 90 C 70 66 120 40 160 34" />
        <path d="M10 106 C 50 130 80 160 100 186" />
        <path d="M12 106 C 60 124 100 140 124 168" />
        <path d="M14 108 C 36 140 56 168 80 182" />
      </g>
      <path
        d="M14 94 C 34 52 78 22 140 22 C 170 24 172 46 158 66 C 136 92 80 96 14 98"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.2"
        opacity="0.7"
      />
    </g>
  );
}

export function FairyWings({ className = "", flutter = true }: { className?: string; flutter?: boolean }) {
  const id = cleanId(useId());
  return (
    <svg aria-hidden viewBox="-210 -10 420 220" className={className}>
      <defs>
        <linearGradient id={`wf${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdeef3" />
          <stop offset="1" stopColor="var(--wing)" />
        </linearGradient>
      </defs>
      <g className={flutter ? "animate-flutter" : ""} style={{ transformOrigin: "0px 100px", transformBox: "view-box" }}>
        <g transform="translate(14 0)">
          <Wing id={id} />
        </g>
      </g>
      <g className={flutter ? "animate-flutter" : ""} style={{ transformOrigin: "0px 100px", transformBox: "view-box" }}>
        <g transform="translate(-14 0) scale(-1 1)">
          <Wing id={id} />
        </g>
      </g>
    </svg>
  );
}

/* Curly vine flourish used around the oval frame */
function Curl({ x, y, r, flip = false, s = 1 }: { x: number; y: number; r: number; flip?: boolean; s?: number }) {
  return (
    <path
      d="M0 0 C 0 -16 20 -20 24 -6 C 26 3 16 8 11 3 C 7 -1 11 -5 15 -3"
      transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}
    />
  );
}

function Blossom({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-3.6" rx="2.6" ry="3.6" transform={`rotate(${a})`} fill="var(--wing)" />
      ))}
      <circle r="1.4" fill="#fff" stroke="none" />
    </g>
  );
}

/* Oval mirror with vines and blossoms. Pass `src` to show a photo instead of the meadow. */
export function OrnateFrame({
  className = "",
  src,
  alt = "",
}: {
  className?: string;
  src?: string;
  alt?: string;
}) {
  const id = cleanId(useId());
  return (
    <svg viewBox="-40 -50 420 500" className={className} role={src ? "img" : undefined} aria-label={src ? alt : undefined} aria-hidden={src ? undefined : true}>
      <defs>
        <clipPath id={`oval${id}`}>
          <ellipse cx="170" cy="200" rx="150" ry="200" />
        </clipPath>
      </defs>
      <g clipPath={`url(#oval${id})`}>
        {src ? (
          <image href={src} x="20" y="0" width="300" height="400" preserveAspectRatio="xMidYMid slice" />
        ) : (
          <Meadow id={id} />
        )}
      </g>
      <g fill="none" stroke="var(--wingline)" strokeWidth="3" strokeLinecap="round">
        <ellipse cx="170" cy="200" rx="150" ry="200" />
        <ellipse cx="170" cy="200" rx="160" ry="210" strokeWidth="1.4" opacity="0.7" />
        {/* top crest */}
        <Curl x={170} y={-12} r={-90} s={1.6} />
        <Curl x={170} y={-12} r={-90} s={1.6} flip />
        <Curl x={110} y={6} r={-130} s={1.2} />
        <Curl x={230} y={6} r={-50} s={1.2} flip />
        {/* sides */}
        <Curl x={12} y={110} r={-160} s={1.3} />
        <Curl x={8} y={250} r={160} s={1.3} flip />
        <Curl x={328} y={110} r={-20} s={1.3} flip />
        <Curl x={332} y={250} r={20} s={1.3} />
        {/* bottom crest */}
        <Curl x={170} y={412} r={90} s={1.7} />
        <Curl x={170} y={412} r={90} s={1.7} flip />
        <Curl x={100} y={392} r={130} s={1.2} flip />
        <Curl x={240} y={392} r={50} s={1.2} />
        <path d="M150 420 C 160 440 180 440 190 420" />
      </g>
      <g stroke="var(--wingline)" strokeWidth="0.8">
        <Blossom x={170} y={-30} />
        <Blossom x={84} y={16} />
        <Blossom x={256} y={16} />
        <Blossom x={6} y={180} />
        <Blossom x={334} y={180} />
        <Blossom x={60} y={360} />
        <Blossom x={280} y={360} />
        <Blossom x={170} y={438} />
      </g>
    </svg>
  );
}

/* The oval frame flanked by fluttering fairy wings */
export function WingedFrame({
  className = "",
  src,
  alt,
  flutter = true,
}: {
  className?: string;
  src?: string;
  alt?: string;
  flutter?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      <FairyWings flutter={flutter} className="absolute left-1/2 top-[16%] w-[160%] -translate-x-1/2 drop-shadow-[0_6px_10px_rgba(160,70,100,0.18)]" />
      <OrnateFrame src={src} alt={alt} className="relative w-full drop-shadow-[0_8px_16px_rgba(90,60,50,0.18)]" />
    </div>
  );
}

/* Instant photo with a handwritten caption. Pass `src` to show a real photo. */
export function Polaroid({
  caption,
  src,
  alt = "",
  className = "",
}: {
  caption?: string;
  src?: string;
  alt?: string;
  className?: string;
}) {
  const id = cleanId(useId());
  return (
    <figure className={`relative bg-[#fffdf8] p-3 pb-4 shadow-[0_1px_0_rgba(0,0,0,0.05),0_18px_30px_-12px_rgba(70,55,40,0.45)] ${className}`}>
      <div className="aspect-[4/4.4] overflow-hidden bg-sky">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <svg aria-hidden viewBox="0 120 340 280" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
            <Meadow id={id} />
          </svg>
        )}
      </div>
      {caption && <figcaption className="pt-2 text-center font-script text-[2.1rem] leading-none text-ink/85">{caption}</figcaption>}
    </figure>
  );
}

/* Four-leaf clover made of four little hearts */
export function Clover({ className = "", size = 110 }: { className?: string; size?: number }) {
  const id = cleanId(useId());
  const leaf = "M0 0 C -14 -6 -23 -18 -19 -29 C -16 -37 -5 -37 0 -29 C 5 -37 16 -37 19 -29 C 23 -18 14 -6 0 0 Z";
  return (
    <svg aria-hidden width={size} height={size} viewBox="-48 -48 96 110" className={className}>
      <defs>
        <linearGradient id={`c${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d3a6" />
          <stop offset="1" stopColor="#9fae74" />
        </linearGradient>
      </defs>
      <path d="M0 2 C 4 20 12 38 26 56" fill="none" stroke="#7f8f55" strokeWidth="3" strokeLinecap="round" />
      {[45, 135, 225, 315].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={leaf} fill={`url(#c${id})`} stroke="#7f8f55" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M0 -3 L0 -24" stroke="#eef2dc" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
      <circle r="2.4" fill="#7f8f55" />
    </svg>
  );
}

/* Little pink padlock */
export function Padlock({ className = "mx-auto w-14" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 76" className={className}>
      <path d="M18 34 V22 a14 14 0 0 1 28 0 V34" fill="none" stroke="#9a98a3" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 34 V22 a14 14 0 0 1 28 0 V34" fill="none" stroke="#e9e7ee" strokeWidth="1.4" strokeLinecap="round" transform="translate(-1 -1)" />
      <rect x="6" y="32" width="52" height="40" rx="8" fill="var(--wing)" stroke="var(--wingline)" strokeWidth="2" />
      <circle cx="32" cy="49" r="5" fill="var(--berry)" />
      <path d="M32 52 V61" stroke="var(--berry)" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}
