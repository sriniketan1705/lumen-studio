"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** id of the heading inside the modal (for screen readers) */
  labelledBy: string;
  /** change this value to scroll the modal back to the top (e.g. when switching item) */
  scrollKey?: string;
  children: ReactNode;
};

/** Smoothly scrolls to a section after a short delay (lets a closing modal unlock the page first). */
export function scrollToSection(id: string, delay = 120) {
  window.setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, delay);
}

/**
 * Accessible modal dialog: portal, backdrop, ESC to close, focus trap,
 * scroll lock and focus restore. Rendered in <body> so transformed
 * ancestors (scroll-reveal wrappers) can't break `position: fixed`.
 */
export function Modal({ open, onClose, labelledBy, scrollKey, children }: ModalProps) {
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const prevGutter = root.style.scrollbarGutter;
    root.style.scrollbarGutter = "stable"; // no layout shift when the scrollbar disappears
    root.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = prevOverflow;
      root.style.scrollbarGutter = prevGutter;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [scrollKey]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
        >
          <div
            aria-hidden
            onClick={() => onCloseRef.current()}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            initial={{ opacity: 0, y: 48, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 48, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-t-3xl border border-border bg-background text-foreground shadow-2xl sm:rounded-3xl"
          >
            {/* zero-height sticky row keeps the close button visible while scrolling */}
            <div className="sticky top-0 z-30 h-0">
              <button
                ref={closeRef}
                type="button"
                onClick={() => onCloseRef.current()}
                aria-label="Close"
                className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}