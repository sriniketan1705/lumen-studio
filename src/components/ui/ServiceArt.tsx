"use client";

import { motion } from "motion/react";
import { ArrowRight, MousePointer2 } from "lucide-react";

import type { ServiceKey } from "@/lib/data";

/** UI/UX: a dashed wireframe "turns into" a finished interface. */
function DesignArt() {
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-5 px-6">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="h-28 w-24 rounded-xl border-2 border-dashed border-white/60 p-2.5"
      >
        <div className="h-9 rounded-md border border-dashed border-white/60" />
        <div className="mt-2 h-2 w-4/5 rounded bg-white/35" />
        <div className="mt-1.5 h-2 w-3/5 rounded bg-white/35" />
        <div className="mt-3 h-5 w-full rounded-md border border-dashed border-white/60" />
      </motion.div>

      <motion.div
        animate={{ x: [0, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="text-white/90"
      >
        <ArrowRight size={22} aria-hidden />
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="h-28 w-24 rounded-xl bg-white p-2.5 shadow-xl"
      >
        <div className="h-9 rounded-md bg-linear-to-br from-violet-500 to-fuchsia-500" />
        <div className="mt-2 h-2 w-4/5 rounded bg-slate-300" />
        <div className="mt-1.5 h-2 w-3/5 rounded bg-slate-200" />
        <div className="mt-3 h-5 w-full rounded-md bg-slate-900" />
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute right-[24%] bottom-5 text-white"
        animate={{ x: [0, -16, 0], y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <MousePointer2 size={22} fill="white" />
      </motion.div>
    </div>
  );
}

const codeLines = [
  { w: "w-1/2", c: "bg-pink-300" },
  { w: "w-3/4", c: "bg-cyan-200" },
  { w: "w-2/3", c: "bg-white/70" },
  { w: "w-5/6", c: "bg-yellow-200" },
  { w: "w-1/3", c: "bg-emerald-200" },
];

/** Web dev: a code editor that keeps typing itself. */
function WebArt() {
  return (
    <div className="relative flex h-full w-full items-center justify-center px-6">
      <div className="w-full max-w-xs rounded-xl bg-slate-950/70 p-3.5 shadow-2xl backdrop-blur">
        <div className="mb-3 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-yellow-400" />
          <span className="size-2.5 rounded-full bg-green-400" />
        </div>
        <div className="space-y-2.5">
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              className={`h-2 origin-left rounded ${line.w} ${line.c}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 1, 1, 0] }}
              transition={{
                duration: 4.5,
                delay: i * 0.35,
                repeat: Infinity,
                times: [0, 0.3, 0.8, 1],
                ease: "easeOut",
              }}
            />
          ))}
          <motion.span
            className="inline-block h-3 w-1.5 bg-white"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>
      </div>
    </div>
  );
}

/** Branding: orbiting colour blobs around a logo mark. */
function BrandArt() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <motion.div
        aria-hidden
        className="relative size-36"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute top-0 left-1/2 size-[72px] -translate-x-1/2 rounded-full bg-white/45 mix-blend-screen" />
        <span className="absolute bottom-0 left-0 size-[72px] rounded-full bg-yellow-200/60 mix-blend-screen" />
        <span className="absolute right-0 bottom-0 size-[72px] rounded-full bg-fuchsia-200/60 mix-blend-screen" />
      </motion.div>

      <div className="absolute grid size-14 place-items-center rounded-2xl bg-white text-2xl font-bold text-slate-900 shadow-xl">
        L
      </div>

      <div className="absolute bottom-3 flex gap-2">
        {["bg-white", "bg-yellow-200", "bg-fuchsia-200", "bg-slate-900"].map((c) => (
          <span key={c} className={`size-3.5 rounded-full border border-white/50 ${c}`} />
        ))}
      </div>
    </div>
  );
}

const bars = [30, 45, 40, 60, 75, 95];

/** Marketing: bars that grow, with a floating growth badge. */
function MarketingArt() {
  return (
    <div className="relative flex h-full w-full items-end justify-center gap-3 px-8 pb-6">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="w-6 origin-bottom rounded-t-md bg-white/85"
          style={{ height: `${height}%` }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: [0, 1, 1, 0] }}
          transition={{
            duration: 4.5,
            delay: i * 0.18,
            repeat: Infinity,
            times: [0, 0.3, 0.85, 1],
            ease: "easeOut",
          }}
        />
      ))}
      <motion.span
        className="absolute top-4 right-6 rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-600 shadow-lg"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        +220%
      </motion.span>
    </div>
  );
}

const art: Record<ServiceKey, () => React.JSX.Element> = {
  design: DesignArt,
  web: WebArt,
  branding: BrandArt,
  marketing: MarketingArt,
};

export function ServiceArt({ kind }: { kind: ServiceKey }) {
  const Art = art[kind];
  return <Art />;
}