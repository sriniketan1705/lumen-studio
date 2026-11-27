import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-linear-to-r from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-[0_12px_40px_-12px_rgba(139,92,246,0.9)] hover:brightness-110",
  ghost:
    "border border-border bg-card text-foreground backdrop-blur hover:border-violet-500/50 hover:bg-violet-500/10",
} as const;

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
