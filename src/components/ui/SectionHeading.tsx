import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-muted backdrop-blur">
        <span className="size-1.5 rounded-full bg-linear-to-r from-violet-500 to-cyan-400" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}{" "}
        {highlight ? <span className="text-gradient animate-gradient">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{description}</p>
      ) : null}
    </Reveal>
  );
}
