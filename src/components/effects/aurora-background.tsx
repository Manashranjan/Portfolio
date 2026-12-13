const blobs = [
  { c: "#ec4899", t: "24s", pos: "-left-[20vmax] -top-[25vmax]" },
  { c: "#8b5cf6", t: "28s", pos: "-right-[25vmax] top-[5vh]" },
  { c: "#3b82f6", t: "30s", pos: "-bottom-[30vmax] left-[5vw]" },
  { c: "#ec4899", t: "22s", pos: "-bottom-[35vmax] -right-[15vmax]" },
];

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Fixed, site-wide backdrop: drifting colour blobs under a fine grain. */
export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((blob) => (
        <div
          key={blob.pos}
          className={`blob ${blob.pos}`}
          style={{ "--c": blob.c, "--t": blob.t } as React.CSSProperties}
        />
      ))}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: grain }} />
    </div>
  );
}
