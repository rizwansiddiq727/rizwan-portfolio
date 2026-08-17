"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Mail, Phone, MapPin, FileDown, Loader2, Check } from "lucide-react";
import { profile } from "@/data/portfolio";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FORM = { name: "", email: "", message: "", website: "" };

type Status = "idle" | "sending" | "success" | "error";
type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const FIELD_BASE =
  "rounded-xl border bg-surface-2 px-4 py-3 text-sm outline-none placeholder:text-mute disabled:opacity-60";

function fieldClass(hasError: boolean, extra = "") {
  const state = hasError
    ? "border-red-500/70 focus:border-red-500"
    : "border-line focus:border-acid";
  return `${FIELD_BASE} ${state} ${extra}`.trim();
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const update = (field: keyof typeof EMPTY_FORM, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    // Clear this field's error as soon as it's being corrected.
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field as FieldName];
      return next;
    });

    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const validate = (): FieldErrors => {
    const found: FieldErrors = {};
    if (form.name.trim().length < 2) found.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(form.email.trim()))
      found.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10)
      found.message = "Please write a message of at least 10 characters.";
    return found;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setStatus("error");
      setFeedback("");
      return;
    }

    setErrors({});
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback("Thanks! Your message is on its way. I'll get back to you soon.");
      setForm(EMPTY_FORM);
    } catch {
      setStatus("error");
      setFeedback("Couldn't reach the server. Check your connection and try again.");
    }
  };

  const errorList = Object.values(errors);

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-24">
      <div className="noise-card relative overflow-hidden rounded-3xl p-8 sm:p-10">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-acid/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-violet/20 blur-[100px]" />

        <p className="section-label mb-3">05 - Contact</p>
        <h2 className="font-display max-w-lg text-3xl font-semibold tracking-tight sm:text-5xl">
          Let&apos;s build something worth shipping.
        </h2>
        <p className="mt-4 max-w-md text-mute">
          Have a project in mind or just want to say hi? My inbox is always open.
        </p>

        <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_1fr]">
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                disabled={status === "sending"}
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                className={fieldClass(Boolean(errors.name))}
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                disabled={status === "sending"}
                placeholder="Your email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                className={fieldClass(Boolean(errors.email))}
              />
            </div>
            <textarea
              name="message"
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              disabled={status === "sending"}
              placeholder="Tell me about your project"
              rows={4}
              aria-invalid={Boolean(errors.message)}
              className={fieldClass(Boolean(errors.message), "w-full")}
            />

            {/* Honeypot: hidden from people, tempting to bots. */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => update("website", e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-acid px-6 py-3 font-mono text-sm font-medium uppercase tracking-wider text-ink transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
            >
              {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
              {status === "success" && <Check className="h-4 w-4" />}
              {status === "sending" ? "Sending" : status === "success" ? "Sent" : "Send message"}
              {status === "idle" && <ArrowUpRight className="h-4 w-4" />}
              {status === "error" && <ArrowUpRight className="h-4 w-4" />}
            </button>

            {errorList.length > 0 ? (
              <ul
                role="alert"
                aria-live="polite"
                className="space-y-1 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                {errorList.map((msg) => (
                  <li key={msg}>{msg}</li>
                ))}
              </ul>
            ) : feedback ? (
              <p
                role={status === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`rounded-xl border px-4 py-3 text-sm ${
                  status === "error"
                    ? "border-red-500/40 bg-red-500/10 text-red-300"
                    : "border-acid/40 bg-acid/10 text-acid"
                }`}
              >
                {feedback}
              </p>
            ) : null}
          </form>

          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3 font-display text-lg font-semibold sm:text-xl"
              >
                <Mail className="h-5 w-5 shrink-0 text-acid" />
                <span className="group-hover:text-acid">{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="group flex items-center gap-3 font-display text-lg font-semibold sm:text-xl"
              >
                <Phone className="h-5 w-5 shrink-0 text-acid" />
                <span className="group-hover:text-acid">{profile.phone}</span>
              </a>
              <p className="flex items-center gap-3 font-mono text-sm text-mute">
                <MapPin className="h-5 w-5 shrink-0 text-acid" />
                {profile.location}
              </p>
            </div>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-bone transition-colors hover:border-acid hover:text-acid"
            >
              <FileDown className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
