"use client";

import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Loader2, Mail, MapPin, Send } from "lucide-react";

import { site } from "@/lib/data";
import { contactSchema } from "@/lib/schema";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "loading" | "success" | "error";

const emptyValues = { name: "", email: "", message: "", website: "" };

function validate(values: typeof emptyValues): Errors {
  const result = contactSchema.safeParse(values);
  if (result.success) return {};
  const fields = result.error.flatten().fieldErrors;
  return { name: fields.name?.[0], email: fields.email?.[0], message: fields.message?.[0] };
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-sm text-rose-500"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const inputClass =
  "w-full rounded-2xl border border-border bg-background/60 px-4 py-3.5 text-base text-foreground placeholder:text-muted/60 outline-none backdrop-blur transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15 aria-[invalid=true]:border-rose-500 aria-[invalid=true]:ring-rose-500/10";

export function Contact() {
  const uid = useId();
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const ids = { name: `${uid}-name`, email: `${uid}-email`, message: `${uid}-message` };

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // Once a field has shown an error, re-check it live so the message clears as soon as it's fixed.
    if (name in errors && errors[name as FieldName]) {
      setErrors((prev) => ({ ...prev, [name]: validate(next)[name as FieldName] }));
    }
  }

  function handleBlur(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const name = e.target.name as FieldName;
    if (!values[name]) return; // don't nag about untouched, empty fields
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      const first = (["name", "email", "message"] as const).find((f) => found[f]);
      if (first) document.getElementById(ids[first])?.focus();
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.status === 422) {
        const data = (await res.json()) as { errors?: Record<string, string[] | undefined> };
        setErrors({
          name: data.errors?.name?.[0],
          email: data.errors?.email?.[0],
          message: data.errors?.message?.[0],
        });
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error("Request failed");

      setValues(emptyValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative isolate mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[420px] max-w-3xl -translate-y-1/2 rounded-full bg-violet-500/20 blur-[140px]"
      />

      <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contact"
            title="Have an idea?"
            highlight="Let's build it."
            description="Tell us about your project — goals, timeline, budget. We reply to every message within one business day."
          />

          <Reveal delay={0.15} className="mt-10 space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 backdrop-blur transition hover:border-violet-500/50"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-violet-500/15 text-violet-500">
                <Mail size={20} aria-hidden />
              </span>
              <span>
                <span className="block text-xs text-muted">Email us</span>
                <span className="font-medium">{site.email}</span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 backdrop-blur">
              <span className="grid size-11 place-items-center rounded-xl bg-cyan-500/15 text-cyan-500">
                <MapPin size={20} aria-hidden />
              </span>
              <span>
                <span className="block text-xs text-muted">Studio</span>
                <span className="font-medium">{site.location}</span>
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 backdrop-blur-xl sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="grid size-20 place-items-center rounded-full bg-emerald-500/15">
                    <svg viewBox="0 0 24 24" className="size-10 text-emerald-500" fill="none" aria-hidden>
                      <motion.path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                      />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold">Message sent!</h3>
                  <p className="mt-2 max-w-xs text-muted">
                    Thanks for reaching out — we&apos;ll get back to you within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full border border-border px-6 py-2.5 text-sm font-medium transition hover:border-violet-500/50"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <Field id={ids.name} label="Your name" error={errors.name}>
                    <input
                      id={ids.name}
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Cooper"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                      className={inputClass}
                    />
                  </Field>

                  <Field id={ids.email} label="Email address" error={errors.email}>
                    <input
                      id={ids.email}
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jane@company.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                      className={inputClass}
                    />
                  </Field>

                  <Field id={ids.message} label="Project details" error={errors.message}>
                    <textarea
                      id={ids.message}
                      name="message"
                      rows={5}
                      placeholder="Tell us about your goals, timeline and budget…"
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? `${ids.message}-error` : undefined}
                      className={`${inputClass} resize-none`}
                    />
                  </Field>

                  {/* Honeypot — hidden from people, tempting for bots */}
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={handleChange}
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-7 py-4 font-semibold text-white shadow-[0_12px_40px_-12px_rgba(139,92,246,0.9)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={18} className="animate-spin" aria-hidden /> Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <Send
                          size={16}
                          aria-hidden
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
                        />
                      </>
                    )}
                  </button>

                  <p aria-live="polite" className="min-h-5 text-center text-sm text-rose-500">
                    {status === "error"
                      ? `Something went wrong. Please try again or email ${site.email}.`
                      : ""}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
