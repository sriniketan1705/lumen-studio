"use client";

import { useCallback, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lightbulb, Target } from "lucide-react";

import { categories, projects, type Category, type Project } from "@/lib/data";
import { CountUp } from "@/components/ui/CountUp";
import { Modal, scrollToSection } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Bento layout on a 6-column grid: how many columns each visible card spans (desktop). */
const layouts: Record<number, number[]> = {
  1: [6],
  2: [3, 3],
  3: [2, 2, 2],
  4: [4, 2, 2, 4],
  5: [4, 2, 2, 2, 2],
  6: [4, 2, 2, 2, 2, 6],
};

// Full class names so Tailwind can detect them
const spanClass: Record<number, string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
};

/* -------------------------------------------------------------------------- */
/*  Card with 3D tilt + cursor-following "View" bubble                        */
/* -------------------------------------------------------------------------- */

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const rotX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const bubbleX = useSpring(useMotionValue(0), { stiffness: 350, damping: 30 });
  const bubbleY = useSpring(useMotionValue(0), { stiffness: 350, damping: 30 });

  function handleMove(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotY.set((px - 0.5) * 8);
    rotX.set((0.5 - py) * 8);
    bubbleX.set(e.clientX - rect.left);
    bubbleY.set(e.clientY - rect.top);
  }

  function reset() {
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      aria-haspopup="dialog"
      aria-label={`View ${project.title} case study`}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}
      className="group relative block h-[340px] w-full cursor-pointer overflow-hidden rounded-3xl border border-border text-left shadow-lg shadow-black/10 sm:h-[400px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
    >
      <Image
        src={project.image}
        alt={`${project.title} project thumbnail`}
        fill
        placeholder="blur"
        priority={index < 3}
        sizes="(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-transparent" />

      <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
        {project.category} · {project.year}
      </span>

      <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45 lg:opacity-0 lg:group-hover:opacity-100">
        <ArrowUpRight size={18} aria-hidden />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
        <p className="mt-1 text-white/75">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2 transition-all duration-500 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          {project.tools.slice(0, 3).map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-xs text-white backdrop-blur"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>

      {/* Cursor-following bubble (desktop only) */}
      <motion.span
        aria-hidden
        style={{ x: bubbleX, y: bubbleY }}
        className="pointer-events-none absolute top-0 left-0 -mt-[44px] -ml-[44px] hidden size-[88px] scale-50 place-items-center rounded-full bg-white text-xs font-semibold text-black opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 lg:grid"
      >
        View
        <br />
        project
      </motion.span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Case-study popup                                                          */
/* -------------------------------------------------------------------------- */

function ProjectDetail({
  project,
  index,
  prev,
  next,
  onPrev,
  onNext,
  onStart,
}: {
  project: Project;
  index: number;
  prev: Project;
  next: Project;
  onPrev: () => void;
  onNext: () => void;
  onStart: () => void;
}) {
  const meta = [
    ["Client", project.client],
    ["Role", project.role],
    ["Timeline", project.timeline],
    ["Year", project.year],
  ] as const;

  return (
    <div>
      {/* Cover */}
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[21/9]">
        <Image
          src={project.image}
          alt={`${project.title} cover`}
          fill
          placeholder="blur"
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {project.category} · Case study {index + 1}/{projects.length}
          </span>
          <h3
            id="project-modal-title"
            className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            {project.title}
          </h3>
          <p className="mt-2 max-w-xl text-lg text-white/80">{project.summary}</p>
        </div>
      </div>

      <div className="space-y-12 p-6 sm:p-10">
        {/* Meta */}
        <dl className="grid grid-cols-2 gap-6 border-b border-border pb-10 md:grid-cols-4">
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{label}</dt>
              <dd className="mt-1.5 font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Overview */}
        <p className="max-w-3xl text-xl leading-relaxed text-pretty">{project.overview}</p>

        {/* Challenge / Solution */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-rose-500/15 text-rose-500">
              <Target size={20} aria-hidden />
            </span>
            <h4 className="mt-4 text-lg font-semibold">The challenge</h4>
            <p className="mt-2 leading-relaxed text-muted">{project.challenge}</p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-500">
              <Lightbulb size={20} aria-hidden />
            </span>
            <h4 className="mt-4 text-lg font-semibold">Our solution</h4>
            <p className="mt-2 leading-relaxed text-muted">{project.solution}</p>
          </div>
        </div>

        {/* Results */}
        <div>
          <h4 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">The results</h4>
          <dl className="mt-5 grid gap-5 sm:grid-cols-3">
            {project.results.map((result) => (
              <div
                key={result.label}
                className="rounded-3xl border border-border bg-card p-6 text-center"
              >
                <dd className="text-gradient text-5xl font-semibold tracking-tight">
                  <CountUp to={result.value} suffix={result.suffix} />
                </dd>
                <dt className="mt-2 text-sm text-muted">{result.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Tools */}
        <div>
          <h4 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">Built with</h4>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <li key={tool} className="rounded-full border border-border px-4 py-1.5 text-sm">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer navigation */}
      <footer className="flex flex-col gap-4 border-t border-border p-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onPrev}
            className="group flex items-center gap-3 rounded-2xl border border-border p-3 pr-5 text-left transition hover:border-violet-500/50"
          >
            <span className="grid size-10 place-items-center rounded-full bg-card">
              <ArrowLeft size={18} aria-hidden />
            </span>
            <span>
              <span className="block text-xs text-muted">Previous</span>
              <span className="font-medium">{prev.title}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={onNext}
            className="group flex items-center gap-3 rounded-2xl border border-border p-3 pr-5 text-left transition hover:border-violet-500/50"
          >
            <span className="grid size-10 place-items-center rounded-full bg-card">
              <ArrowRight size={18} aria-hidden />
            </span>
            <span>
              <span className="block text-xs text-muted">Next</span>
              <span className="font-medium">{next.title}</span>
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_40px_-12px_rgba(139,92,246,0.9)] transition hover:brightness-110"
        >
          Start a similar project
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

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export function Portfolio() {
  const [active, setActive] = useState<Category>("All");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const close = useCallback(() => setOpen(false), []);

  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);
  const layout = layouts[visible.length] ?? [];

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  function openProject(slug: string) {
    setIndex(projects.findIndex((p) => p.slug === slug));
    setOpen(true);
  }

  function startProject() {
    setOpen(false);
    scrollToSection("contact");
  }

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects we're"
        highlight="proud of."
        description="A small selection of recent collaborations across web, product, brand and growth. Open any project to read the full story."
      />

      <Reveal delay={0.1} className="mt-12 flex justify-center">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-1.5 rounded-full border border-border bg-card p-1.5 backdrop-blur"
        >
          {categories.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(category)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-violet-500 ${
                  isActive ? "text-white" : "text-muted hover:text-foreground"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="portfolio-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {category}
              </button>
            );
          })}
        </div>
      </Reveal>

      <p aria-live="polite" className="mt-6 text-center font-mono text-xs text-muted">
        Showing {visible.length} of {projects.length} projects
      </p>

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <motion.div
              layout
              key={item.slug}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`${visible.length === 1 ? "sm:col-span-2" : ""} ${spanClass[layout[i] ?? 2]}`}
            >
              <ProjectCard project={item} index={i} onOpen={() => openProject(item.slug)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Modal open={open} onClose={close} labelledBy="project-modal-title" scrollKey={project.slug}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
          >
            <ProjectDetail
              project={project}
              index={index}
              prev={prev}
              next={next}
              onPrev={() => setIndex((index - 1 + projects.length) % projects.length)}
              onNext={() => setIndex((index + 1) % projects.length)}
              onStart={startProject}
            />
          </motion.div>
        </AnimatePresence>
      </Modal>
    </section>
  );
}