"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Code2,
  Fingerprint,
  Megaphone,
  MousePointerClick,
  PenTool,
  type LucideIcon,
} from "lucide-react";

import { services, type Service, type ServiceKey } from "@/lib/data";
import { CountUp } from "@/components/ui/CountUp";
import { Modal, scrollToSection } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceArt } from "@/components/ui/ServiceArt";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const icons: Record<ServiceKey, LucideIcon> = {
  design: PenTool,
  web: Code2,
  branding: Fingerprint,
  marketing: Megaphone,
};

function ServiceDetail({
  service,
  index,
  onNext,
  onStart,
}: {
  service: Service;
  index: number;
  onNext: () => void;
  onStart: () => void;
}) {
  const Icon = icons[service.key];
  const next = services[(index + 1) % services.length];

  return (
    <div>
      {/* Header */}
      <header
        className={`relative overflow-hidden bg-linear-to-br ${service.gradient} px-6 pt-16 pb-10 text-white sm:px-12 sm:pt-20 sm:pb-14`}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <Icon
          aria-hidden
          size={220}
          strokeWidth={1}
          className="absolute -right-8 -bottom-10 text-white/15"
        />
        <div className="relative">
          <p className="font-mono text-xs tracking-[0.25em] text-white/80 uppercase">
            Service 0{index + 1} / 0{services.length}
          </p>
          <h3
            id="service-modal-title"
            className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            {service.title}
          </h3>
          <p className="mt-3 max-w-xl text-lg text-white/90">{service.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3.5 py-1.5 text-sm backdrop-blur">
              <Clock size={14} aria-hidden /> {service.timeline}
            </span>
            {service.features.map((feature) => (
              <span
                key={feature}
                className="rounded-full bg-white/20 px-3.5 py-1.5 text-sm backdrop-blur"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="grid gap-12 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="process-heading">
          <h4 id="process-heading" className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
            How we work
          </h4>
          <ol className="relative mt-6 space-y-8 border-l border-border pl-8">
            {service.process.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.45 }}
                className="relative"
              >
                <span
                  className={`absolute top-0 -left-[3.125rem] grid size-9 place-items-center rounded-full bg-linear-to-br ${service.gradient} text-sm font-bold text-white shadow-lg`}
                >
                  {i + 1}
                </span>
                <h5 className="text-lg font-semibold">{step.title}</h5>
                <p className="mt-1 leading-relaxed text-muted">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        <aside className="space-y-8">
          <div
            className={`rounded-3xl bg-linear-to-br ${service.gradient} p-6 text-white shadow-xl`}
          >
            <p className="text-5xl font-semibold tracking-tight">
              <CountUp to={service.stat.value} suffix={service.stat.suffix} />
            </p>
            <p className="mt-1 text-white/85">{service.stat.label}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">What you get</h4>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-linear-to-br ${service.gradient} text-white`}
                  >
                    <Check size={12} strokeWidth={3} aria-hidden />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">Tools we use</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <li key={tool} className="rounded-full border border-border px-3.5 py-1.5 text-sm">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-border p-6 sm:flex-row sm:items-center sm:px-10">
        <button
          type="button"
          onClick={onNext}
          className="group inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition hover:border-violet-500/50"
        >
          Next: {next.title}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
        </button>
        <button
          type="button"
          onClick={onStart}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_-12px_rgba(139,92,246,0.9)] transition hover:brightness-110"
        >
          Start this project
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </button>
      </footer>
    </div>
  );
}

export function Services() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const close = useCallback(() => setOpen(false), []);
  const service = services[index];

  function openService(i: number) {
    setIndex(i);
    setOpen(true);
  }

  function startProject() {
    setOpen(false);
    scrollToSection("contact");
  }

  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="What we do"
        title="Everything your brand needs to"
        highlight="stand out."
        description="Four disciplines, one tightly-knit team. We combine strategy, design and engineering so nothing gets lost in translation."
      />

      <Reveal delay={0.1} className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
        <MousePointerClick size={16} aria-hidden />
        Click any card to see how we work
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((item, i) => {
          const Icon = icons[item.key];
          return (
            <Reveal key={item.key} delay={i * 0.08}>
              <SpotlightCard className="h-full">
                <article className="flex h-full flex-col p-5">
                  <div
                    className={`relative h-44 overflow-hidden rounded-2xl bg-linear-to-br ${item.gradient}`}
                  >
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:18px_18px]"
                    />
                    <ServiceArt kind={item.key} />
                  </div>

                  <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`grid size-11 place-items-center rounded-xl bg-linear-to-br ${item.gradient} text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}
                      >
                        <Icon size={22} aria-hidden />
                      </div>
                      <span className="font-mono text-sm text-muted">0{i + 1}</span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{item.description}</p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors group-hover:text-violet-500">
                      Explore service
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </article>

                {/* Stretched button: the whole card opens the detail view */}
                <button
                  type="button"
                  onClick={() => openService(i)}
                  aria-haspopup="dialog"
                  aria-label={`Explore ${item.title}`}
                  className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                />
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <Modal open={open} onClose={close} labelledBy="service-modal-title" scrollKey={service.key}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={service.key}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.2 }}
          >
            <ServiceDetail
              service={service}
              index={index}
              onNext={() => setIndex((index + 1) % services.length)}
              onStart={startProject}
            />
          </motion.div>
        </AnimatePresence>
      </Modal>
    </section>
  );
}