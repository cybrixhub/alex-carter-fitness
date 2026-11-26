"use client";

import { Check } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";
import { GOALS } from "@/lib/content";
import { ArrowSwap, buttonClass } from "./Button";

export const GOAL_EVENT = "bd:goal";

const OPTIONS = [...GOALS.map((g) => g.label), "1-on-1 Coaching", "Online Coaching", "The Book", "Something else"];

type Errors = Partial<Record<"name" | "email" | "goal", string>>;

const field =
  "w-full border-b border-ivory/25 bg-transparent py-3 text-[1rem] text-ivory placeholder:text-ivory/35 transition-colors focus:border-lime focus:outline-none aria-[invalid=true]:border-red-400";

/**
 * Enquiry form. Validates on the client; there is no backend in this demo,
 * so a successful submit shows a confirmation and sends nothing.
 */
export function ContactForm() {
  const id = useId();
  const [goal, setGoal] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onGoal = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === "string" && OPTIONS.includes(detail)) setGoal(detail);
    };
    window.addEventListener(GOAL_EVENT, onGoal);
    return () => window.removeEventListener(GOAL_EVENT, onGoal);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (!goal) next.goal = "Choose what you'd like help with.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col justify-center border border-lime/40 p-8 md:p-10" role="status">
        <span className="grid h-14 w-14 place-items-center bg-lime text-ink">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="display mt-8 text-[clamp(2.2rem,4vw,3.4rem)]">Thanks — you&apos;re on the list.</p>
        <p className="mt-4 max-w-md leading-relaxed text-ivory/70">
          This is a demo site, so no message was actually sent. On a live site, Alex&apos;s team would reply within two
          working days to book your free consultation.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setGoal("");
          }}
          className="link-underline eyebrow mt-8 self-start pb-1 text-lime"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="border border-line bg-ink/70 p-6 backdrop-blur-sm md:p-10">
      <p className="eyebrow text-lime">Free consultation request</p>
      <div className="mt-8 grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="eyebrow !text-[0.62rem] text-sage-light">
            Name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            className={field}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
          />
          {errors.name && (
            <p id={`${id}-name-err`} className="mt-2 text-[0.8rem] text-red-300">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="eyebrow !text-[0.62rem] text-sage-light">
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
          />
          {errors.email && (
            <p id={`${id}-email-err`} className="mt-2 text-[0.8rem] text-red-300">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <fieldset className="mt-8">
        <legend className="eyebrow !text-[0.62rem] text-sage-light">I&apos;d like help with</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {OPTIONS.map((o) => {
            const checked = goal === o;
            return (
              <label
                key={o}
                className={`cursor-pointer border px-3.5 py-2.5 text-[0.85rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime ${
                  checked ? "border-lime bg-lime text-ink" : "border-ivory/20 text-ivory/80 hover:border-ivory/50"
                }`}
              >
                <input
                  type="radio"
                  name="goal"
                  value={o}
                  checked={checked}
                  onChange={() => setGoal(o)}
                  className="sr-only"
                  aria-describedby={errors.goal ? `${id}-goal-err` : undefined}
                />
                {o}
              </label>
            );
          })}
        </div>
        {errors.goal && (
          <p id={`${id}-goal-err`} className="mt-3 text-[0.8rem] text-red-300">
            {errors.goal}
          </p>
        )}
      </fieldset>

      <div className="mt-8">
        <label htmlFor={`${id}-msg`} className="eyebrow !text-[0.62rem] text-sage-light">
          Message <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea
          id={`${id}-msg`}
          name="message"
          rows={3}
          className={`${field} resize-none`}
          placeholder="Tell us a little about your training and schedule"
        />
      </div>

      <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
        <p className="max-w-xs text-[0.75rem] leading-relaxed text-ivory/45">
          Demo form — nothing is stored or sent.
        </p>
        <button type="submit" className={buttonClass("lime")}>
          <span>Start Your Journey</span>
          <ArrowSwap />
        </button>
      </div>
    </form>
  );
}
