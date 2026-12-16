"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { track } from "@vercel/analytics";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Database,
  Globe,
  Loader2,
  Megaphone,
  MoreHorizontal,
  Palette,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { ENQUIRY, PROJECT_TYPES } from "@/constants/contact";
import { TurnstileWidget } from "@/components/contact/TurnstileWidget";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- options */

const SERVICE_ICONS: Record<(typeof PROJECT_TYPES)[number], LucideIcon> = {
  "Web Development": Globe,
  "Mobile App Development": Smartphone,
  "Backend & API Development": Server,
  SEO: Search,
  "Digital Marketing": Megaphone,
  "UI/UX Design": Palette,
  "AI Integration": Bot,
  "Web Scraping": Database,
  "Other / Not sure yet": MoreHorizontal,
};

const STEPS = [
  { title: "What can we help with?", hint: "Choose one or more." },
  { title: "What's your budget?", hint: "A rough range is fine." },
  { title: "When do you want to start?", hint: "Pick the closest option." },
  { title: "How can we reach you?", hint: "We only use this to reply to you." },
  { title: "Tell us about your project", hint: "Goals, features, links, anything useful." },
];
const LAST = STEPS.length - 1;
const DONE = STEPS.length;

type Draft = {
  services: string[];
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
  message: string;
  contactMethod: string;
  phone: string;
  bestTime: string;
};

const EMPTY: Draft = {
  services: [],
  budget: "",
  timeline: "",
  name: "",
  email: "",
  company: "",
  message: "",
  contactMethod: "Email",
  phone: "",
  bestTime: "",
};

/** Service page slugs that can pre-select a service on the form. */
const SERVICE_FROM_PARAM: Record<string, (typeof PROJECT_TYPES)[number]> = {
  "web-development": "Web Development",
  "mobile-app-development": "Mobile App Development",
  "backend-api-development": "Backend & API Development",
  seo: "SEO",
  "digital-marketing": "Digital Marketing",
  "ui-ux-design": "UI/UX Design",
  "ai-integration": "AI Integration",
  "web-scraping": "Web Scraping",
};

const STORAGE_KEY = "axenity-enquiry-draft";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Errors = Partial<Record<keyof Draft, string>>;
const CONTACT_FIELDS: (keyof Draft)[] = ["name", "email", "company", "contactMethod", "phone", "bestTime"];

function contactErrors(d: Draft): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(d.email.trim())) e.email = "Enter a valid email address.";
  if (d.contactMethod !== "Email" && d.phone.replace(/\D/g, "").length < 8)
    e.phone = "Add a number we can reach you on.";
  return e;
}

function messageErrors(d: Draft): Errors {
  return d.message.trim().length < 10 ? { message: "Please add a little more detail (10+ characters)." } : {};
}

/* ---------------------------------------------------------------- wizard */

export function EnquiryWizard() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [token, setToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [restored, setRestored] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  // Bring back an unfinished enquiry, so a visitor who left halfway keeps their answers.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as (Draft & { step?: number }) | null;
      const answered =
        saved &&
        (saved.services?.length || saved.budget || saved.timeline || saved.name || saved.email || saved.message);
      if (saved && answered) {
        const { step: savedStep = 0, ...rest } = saved;
        setDraft({ ...EMPTY, ...rest });
        setStep(Math.min(savedStep, LAST));
        setRestored(true);
      } else {
        // Arriving from a service page (/contact?service=digital-marketing) ticks that service.
        const fromPage = SERVICE_FROM_PARAM[new URLSearchParams(window.location.search).get("service") ?? ""];
        if (fromPage) setDraft({ ...EMPTY, services: [fromPage] });
      }
    } catch {
      /* storage unavailable: start fresh */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    // Never save before the stored answers have been read back, or they would be overwritten.
    if (!loaded || step > LAST) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...draft, step }));
    } catch {
      /* storage unavailable: nothing to save */
    }
  }, [draft, step, loaded]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    if (!started.current) {
      started.current = true;
      track("enquiry_started");
    }
    setDraft((d) => ({ ...d, [key]: value }));
    // Clear a field's error as soon as it is edited.
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
    setServerError(null);
  };

  const go = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    if (next <= LAST) track("enquiry_step", { step: next + 1, question: STEPS[next].title });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  const answered = [draft.services.length > 0, draft.budget !== "", draft.timeline !== ""];

  const next = () => {
    if (step < 3) return go(step + 1);
    if (step === 3) {
      const found = contactErrors(draft);
      setErrors(found);
      if (Object.keys(found).length === 0) go(4);
      return;
    }
    void submit();
  };

  const pick = (key: "budget" | "timeline", value: string) => {
    set(key, value);
    // Single choice: move on by itself after a short beat, so the choice is seen.
    setTimeout(() => go(step + 1), reduced ? 0 : 280);
  };

  const toggleService = (service: string) =>
    set(
      "services",
      draft.services.includes(service)
        ? draft.services.filter((s) => s !== service)
        : [...draft.services, service],
    );

  async function submit() {
    const contact = contactErrors(draft);
    if (Object.keys(contact).length) {
      setErrors(contact);
      go(3);
      return;
    }
    const found = messageErrors(draft);
    setErrors(found);
    if (Object.keys(found).length) return;
    if (!token) {
      setServerError("Please complete the security check above.");
      return;
    }
    setSending(true);
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draft.name,
          email: draft.email,
          company: draft.company,
          message: draft.message,
          projectType: draft.services[0] ?? "Other / Not sure yet",
          services: draft.services,
          budget: draft.budget,
          timeline: draft.timeline,
          contactMethod: draft.contactMethod,
          phone: draft.contactMethod === "Email" ? "" : draft.phone,
          bestTime: draft.contactMethod === "Phone call" ? draft.bestTime : "",
          token,
          website: honeypot,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string; fieldErrors?: Record<string, string[]> }
        | null;
      if (res.ok && data?.success) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          /* nothing to clear */
        }
        go(DONE);
        return;
      }
      if (data?.fieldErrors) {
        const mapped: Errors = {};
        for (const [key, messages] of Object.entries(data.fieldErrors)) {
          if (key in EMPTY && messages?.[0]) mapped[key as keyof Draft] = messages[0];
        }
        setErrors(mapped);
        // A problem with the contact details is fixed on the step that asks for them.
        if (CONTACT_FIELDS.some((key) => mapped[key])) go(3);
      }
      setServerError(data?.error ?? "Something went wrong. Please try again.");
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      // A token can only be used once, so get a fresh one for any retry.
      setToken(null);
      setTurnstileKey((k) => k + 1);
      setSending(false);
    }
  }

  const done = step === DONE;
  const slide = reduced ? {} : { x: direction * 40, opacity: 0 };

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_30px_70px_-40px_rgba(17,24,39,0.35)] sm:p-7">
      <div className="h-1.5 overflow-hidden rounded-full bg-[#EEF2EE]" aria-hidden>
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={false}
          animate={{ width: `${((Math.min(step, LAST) + 1) / STEPS.length) * 100}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Header: one line each for status, title and hint, so it is always the same height. */}
      <div className="mt-4 flex h-5 items-center justify-between gap-3 text-sm">
        <p className="font-semibold text-primary" aria-live="polite">
          {done ? "Done" : `Step ${step + 1} of ${STEPS.length}`}
        </p>
        {restored && !done ? (
          <p className="truncate text-xs text-[#6B7280]">
            Answers saved ·{" "}
            <button
              type="button"
              className="font-semibold text-primary underline-offset-2 hover:underline"
              onClick={() => {
                setDraft(EMPTY);
                setErrors({});
                setRestored(false);
                go(0);
              }}
            >
              Start over
            </button>
          </p>
        ) : (
          <p className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
            Private &amp; secure
          </p>
        )}
      </div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-2 h-8 truncate text-xl font-bold leading-8 tracking-tight text-foreground outline-none min-[400px]:text-2xl sm:text-[1.75rem]"
      >
        {done ? "Thanks, we've got it." : STEPS[step].title}
      </h2>
      <p className="mt-1 h-6 truncate text-sm leading-6 text-[#6B7280] sm:text-base">
        {done ? "We've emailed you a copy." : STEPS[step].hint}
      </p>

      {/* Fixed-height body: every step fits inside it, so the card never grows or shrinks. */}
      <div className="relative -mx-1 mt-5 h-[500px] overflow-y-auto overflow-x-hidden px-1 py-1 sm:h-[372px]">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={step}
            className="h-full"
            initial={slide}
            animate={{ x: 0, opacity: 1 }}
            exit={reduced ? {} : { x: direction * -40, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {PROJECT_TYPES.map((service, i) => {
                  const Icon = SERVICE_ICONS[service];
                  const on = draft.services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleService(service)}
                      className={cn(
                        "relative flex h-[88px] flex-col items-start justify-between rounded-xl border p-3.5 text-left text-sm font-semibold leading-snug transition-all duration-300 sm:h-[112px] sm:p-4",
                        // An odd one out on phones spans the row rather than sitting alone.
                        i === PROJECT_TYPES.length - 1 && "col-span-2 sm:col-span-1",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        on
                          ? "border-primary bg-primary/[0.06] shadow-[0_0_0_3px_rgba(90,187,74,0.15)]"
                          : "border-[#E5E7EB] bg-white hover:border-primary/50 hover:bg-[#FAFDF9]",
                      )}
                    >
                      <Icon className="h-5 w-5 text-primary" strokeWidth={1.75} aria-hidden />
                      <span className="pr-1 text-foreground">{service === "Other / Not sure yet" ? "Not sure yet" : service}</span>
                      <span
                        aria-hidden
                        className={cn(
                          "absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300",
                          on ? "scale-100" : "scale-0",
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {(step === 1 || step === 2) && (
              <div className="grid gap-2.5" role="radiogroup" aria-label={STEPS[step].title}>
                {(step === 1 ? ENQUIRY.budgets : ENQUIRY.timelines).map((option) => {
                  const key = step === 1 ? "budget" : "timeline";
                  const on = draft[key] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => pick(key, option)}
                      className={cn(
                        "flex h-[60px] items-center gap-3.5 rounded-xl border px-4 text-left text-base font-semibold transition-all duration-300",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        on
                          ? "border-primary bg-primary/[0.06] text-foreground shadow-[0_0_0_3px_rgba(90,187,74,0.15)]"
                          : "border-[#E5E7EB] bg-white text-foreground hover:border-primary/50 hover:bg-[#FAFDF9]",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300",
                          on ? "border-primary bg-primary text-white" : "border-[#D1D5DB]",
                        )}
                      >
                        {on && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      {option}
                      <ArrowRight
                        aria-hidden
                        className={cn("ml-auto h-4 w-4 text-primary transition-opacity duration-300", on ? "opacity-100" : "opacity-0")}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-4">
                {/* Honeypot: hidden from people, filled in by bots. */}
                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="enquiry-website">Website</label>
                  <input id="enquiry-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                </div>
                <Field id="enquiry-name" label="Your name" value={draft.name} onChange={(v) => set("name", v)} error={errors.name} autoComplete="name" className="col-span-2 sm:col-span-1" />
                <Field id="enquiry-email" label="Email address" type="email" value={draft.email} onChange={(v) => set("email", v)} error={errors.email} autoComplete="email" className="col-span-2 sm:col-span-1" />

                <fieldset className="col-span-2">
                  <legend className="mb-1.5 text-sm font-semibold text-foreground">How should we reply?</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {ENQUIRY.contactMethods.map((method) => (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={draft.contactMethod === method}
                        onClick={() => set("contactMethod", method)}
                        className={cn(
                          "h-11 rounded-xl border px-2 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          draft.contactMethod === method
                            ? "border-primary bg-primary text-white"
                            : "border-[#E5E7EB] bg-white text-foreground hover:border-primary/50",
                        )}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <Field id="enquiry-company" label="Company" placeholder="Optional" value={draft.company} onChange={(v) => set("company", v)} autoComplete="organization" />
                <Field
                  id="enquiry-phone"
                  label={draft.contactMethod === "Email" ? "Phone (optional)" : "Phone number"}
                  type="tel"
                  value={draft.phone}
                  onChange={(v) => set("phone", v)}
                  error={errors.phone}
                  autoComplete="tel"
                />
                {draft.contactMethod === "Phone call" && (
                  <Field
                    id="enquiry-best-time"
                    label="Best time to call (optional)"
                    value={draft.bestTime}
                    onChange={(v) => set("bestTime", v)}
                    placeholder="e.g. weekday mornings"
                    className="col-span-2"
                  />
                )}
              </div>
            )}

            {step === 4 && (
              <div className="grid gap-3.5">
                <Field
                  id="enquiry-message"
                  label="Your message"
                  value={draft.message}
                  onChange={(v) => set("message", v)}
                  error={errors.message}
                  placeholder="What are you building, and what does success look like?"
                  multiline
                />
                <div className="flex flex-wrap gap-1.5">
                  {[...draft.services, draft.budget, draft.timeline].filter(Boolean).map((answer) => (
                    <span key={answer} className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary-700">
                      {answer}
                    </span>
                  ))}
                </div>
                <TurnstileWidget key={turnstileKey} onVerify={setToken} onExpire={() => setToken(null)} />
                {serverError && (
                  <p role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    {serverError}
                  </p>
                )}
              </div>
            )}

            {done && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <motion.span
                  initial={reduced ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white"
                >
                  <Check className="h-9 w-9" strokeWidth={3} aria-hidden />
                </motion.span>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[#6B7280] sm:text-lg">
                  We&apos;ll reply within {ENQUIRY.replyPromise}. A copy of your enquiry is on its way to your inbox.
                </p>
                <Link
                  href="/portfolio"
                  className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-600"
                >
                  See our recent work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden />
                </Link>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* The footer keeps its height on every step, including the thank-you screen. */}
      <div className={cn("mt-5 flex h-12 items-center justify-between gap-4 border-t border-[#F0F0F0] pt-5 box-content", done && "invisible")}>
        <button
          type="button"
          onClick={() => go(step - 1)}
          tabIndex={done ? -1 : undefined}
          className={cn(
            "inline-flex h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-semibold text-[#6B7280] transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            step === 0 && "invisible",
          )}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back
        </button>
        <button
          type="button"
          disabled={step < 3 ? !answered[step] : sending}
          tabIndex={done ? -1 : undefined}
          onClick={next}
          className={cn(
            "inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(90,187,74,0.55)] transition-all duration-300 sm:text-base",
            "hover:-translate-y-0.5 hover:bg-primary-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            "disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none",
          )}
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {step < LAST ? "Continue" : sending ? "Sending…" : "Send enquiry"}
          {!sending && <ArrowRight className="h-4 w-4" aria-hidden />}
        </button>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  multiline = false,
  autoComplete,
  placeholder,
  className,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
  placeholder?: string;
  className?: string;
}) {
  const input =
    "w-full rounded-xl border bg-[#FAFAFA] px-4 text-[15px] text-foreground outline-none transition-all duration-200 placeholder:text-[#9CA3AF] focus:bg-white focus:shadow-[0_0_0_4px_rgba(90,187,74,0.12)]";
  const tone = error ? "border-red-300 focus:border-red-400" : "border-[#E5E7EB] hover:border-[#D1D5DB] focus:border-primary";
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-foreground">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(input, tone, "resize-none py-3")}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(input, tone, "h-11")}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
