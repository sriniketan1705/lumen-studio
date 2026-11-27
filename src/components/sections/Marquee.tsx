import { clients } from "@/lib/data";

/** Infinite, pure-CSS logo-style ticker (no JS, pauses on hover). */
export function Marquee() {
  const items = [...clients, ...clients];

  return (
    <section aria-label="Brands we have worked with" className="border-y border-border py-8">
      <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.25em] text-muted">
        Trusted by ambitious teams
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
        <ul className="animate-marquee flex w-max gap-14 group-hover:[animation-play-state:paused]">
          {items.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= clients.length}
              className="text-2xl font-semibold tracking-tight whitespace-nowrap text-muted/70 transition-colors hover:text-foreground"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
