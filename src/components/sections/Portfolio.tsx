"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { categories, projects, type Category } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Portfolio() {
  const [active, setActive] = useState<Category>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects we're"
        highlight="proud of."
        description="A small selection of recent collaborations across web, product, brand and growth."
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

      <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card"
            >
              <a
                href="#contact"
                aria-label={`${project.title} — ${project.summary}. Start a similar project`}
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} project thumbnail`}
                    fill
                    placeholder="blur"
                    priority={index < 3}
                    sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                    {project.category} · {project.year}
                  </span>

                  <span className="absolute top-4 right-4 grid size-10 translate-y-2 place-items-center rounded-full bg-white text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-xl font-semibold tracking-tight text-white">{project.title}</h3>
                    <p className="mt-1 translate-y-1 text-sm text-white/70 transition-transform duration-500 group-hover:translate-y-0">
                      {project.summary}
                    </p>
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
