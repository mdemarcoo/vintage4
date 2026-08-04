'use client';

const items = [
  'Blindados',
  'AimLab',
  'RedZone',
  'Bandas',
  'Eventos',
  'Optimización',
];

export function Marquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-border/40 py-5">
      <div className="flex w-max animate-marquee items-center gap-12">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="font-display text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
          </div>
        ))}
      </div>
    </div>
  );
}
