"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowDown } from "lucide-react";

import { site, stats } from "@/lib/data";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CountUp } from "@/components/ui/CountUp";
import { Magnetic } from "@/components/ui/Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

function AnimatedWords({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span className="flex flex-wrap justify-center gap-x-[0.28em]">
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em]">
          <motion.span
            className={`inline-block ${className}`}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: delay + i * 0.08, ease }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const blobsY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  function handleMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMove}
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-24"
    >
      {/* Background: aurora blobs, grid and a cursor-following glow */}
      <motion.div aria-hidden style={{ y: blobsY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float absolute -top-32 left-[15%] size-[520px] rounded-full bg-violet-500/30 blur-[120px]" />
        <div className="animate-float-slow absolute top-1/4 right-[10%] size-[460px] rounded-full bg-cyan-400/25 blur-[120px]" />
        <div className="animate-float absolute bottom-[-10%] left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-fuchsia-500/25 blur-[120px]" />
        <div className="bg-grid absolute inset-0" />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx, 50%) var(--my, 30%), rgba(139,92,246,0.16), transparent 60%)",
        }}
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted backdrop-blur"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Booking new projects for Q1 2027
        </motion.span>

        <p className="mt-8 font-mono text-sm uppercase tracking-[0.3em] text-muted">{site.name}</p>

        <h1 className="mt-4 max-w-4xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          <AnimatedWords text="Design that makes" delay={0.15} />
          <AnimatedWords text="brands unforgettable." delay={0.45} className="text-gradient animate-gradient" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Magnetic>
            <ButtonLink href="#work">
              View our work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </ButtonLink>
          </Magnetic>
          <Magnetic strength={0.2}>
            <ButtonLink href="#contact" variant="ghost">
              Get started
            </ButtonLink>
          </Magnetic>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.25, ease }}
          className="mt-20 grid w-full max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border backdrop-blur md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background/80 px-4 py-6 text-center">
              <dt className="order-2 mt-1 text-sm text-muted">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-foreground md:block"
      >
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="block">
          <ArrowDown size={20} />
        </motion.span>
      </a>
    </section>
  );
}
