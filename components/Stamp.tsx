// A postage stamp with punched, wavy edges. The edge holes are cut out of the
// background, so the pink page shows through them.

export function Stamp({ children }: { children: React.ReactNode }) {
  const r = "14px";
  return (
    <div
      className="relative"
      style={{
        padding: `calc(2.4 * ${r})`,
        filter: "drop-shadow(0 18px 28px rgba(120, 40, 62, 0.28)) drop-shadow(0 2px 3px rgba(120, 40, 62, 0.2))",
        background: `radial-gradient(${r}, #0000 97%, var(--stamp)) round calc(-1.5 * ${r}) calc(-1.5 * ${r}) / calc(3 * ${r}) calc(3 * ${r}), linear-gradient(var(--stamp) 0 0) no-repeat 50% / calc(100% - 3 * ${r}) calc(100% - 3 * ${r})`,
      }}
    >
      {/* Faint pressed-in frame, like the embossed edge on a real stamp */}
      <div
        aria-hidden
        className="pointer-events-none absolute rounded-[3px]"
        style={{
          inset: `calc(1.6 * ${r})`,
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.55), inset 0 0 0 2px rgba(160,70,95,0.12)",
        }}
      />
      {children}
    </div>
  );
}
