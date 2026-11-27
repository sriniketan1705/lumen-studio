import { ArrowUpRight, Code2, Fingerprint, Megaphone, PenTool, type LucideIcon } from "lucide-react";

import { services, type ServiceKey } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const icons: Record<ServiceKey, LucideIcon> = {
  design: PenTool,
  web: Code2,
  branding: Fingerprint,
  marketing: Megaphone,
};

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="What we do"
        title="Everything your brand needs to"
        highlight="stand out."
        description="Four disciplines, one tightly-knit team. We combine strategy, design and engineering so nothing gets lost in translation."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = icons[service.key];
          return (
            <Reveal key={service.key} delay={index * 0.08}>
              <SpotlightCard className="h-full">
                <article className="flex h-full flex-col p-8">
                  <div className="flex items-start justify-between">
                    <div
                      className={`grid size-14 place-items-center rounded-2xl bg-linear-to-br ${service.gradient} text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}
                    >
                      <Icon size={26} strokeWidth={2} aria-hidden />
                    </div>
                    <span className="font-mono text-sm text-muted">0{index + 1}</span>
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{service.description}</p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-8 inline-flex items-center gap-1.5 self-start text-sm font-medium text-foreground transition-colors group-hover:text-violet-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
                  >
                    Start a project
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </article>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
