import { site } from "@/lib/data";

export function Logo() {
  return (
    <a
      href="#home"
      className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
      aria-label={`${site.name} — back to top`}
    >
      <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-violet-600 via-fuchsia-500 to-cyan-400 shadow-[0_8px_24px_-8px_rgba(139,92,246,0.9)]">
        <svg viewBox="0 0 24 24" className="size-5 text-white" fill="none" aria-hidden>
          <path
            d="M7 4v13a3 3 0 0 0 3 3h7"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="7" r="2.2" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight">
        Lumen<span className="text-muted">.studio</span>
      </span>
    </a>
  );
}
