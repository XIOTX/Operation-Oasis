"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { clsx } from "clsx";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-xl border border-ink-900/15 bg-sand-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-clay-500 focus:outline-none focus:ring-2 focus:ring-clay-500/20";

const labelClasses = "mb-1.5 block text-sm font-medium text-ink-800";

function SelectField({
  children,
  ...props
}: { children: ReactNode } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={clsx(inputClasses, "appearance-none pr-10")}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      // NEXT_PUBLIC_FORM_ENDPOINT is unset by default, so this stays
      // front-end only until a real backend endpoint is wired up.
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        // Simulated latency so the UI feels real during local development.
        await new Promise((resolve) => setTimeout(resolve, 900));
        console.info("[Operation Oasis contact form — no endpoint set]", data);
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong sending that. Please call or email us directly for now."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-sage-400/30 bg-sage-50 px-8 py-14 text-center">
        <CheckCircle2 className="size-10 text-sage-600" strokeWidth={1.5} />
        <div>
          <p className="font-serif-display text-xl text-ink-900">
            Message received.
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-700">
            Someone from our team will reach out within one business day —
            usually much sooner. If it&apos;s urgent, call us at{" "}
            <a href={siteConfig.phoneHref} className="font-medium text-clay-600">
              {siteConfig.phone}
            </a>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm font-medium text-clay-600 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={inputClasses}
            placeholder="Jordan Lee"
          />
        </div>
        <div>
          <label htmlFor="relationship" className={labelClasses}>
            You&apos;re reaching out as a...
          </label>
          <SelectField id="relationship" name="relationship" defaultValue="self">
            <option value="self">Prospective resident</option>
            <option value="family">Family member / loved one</option>
            <option value="referring-provider">Referring provider</option>
            <option value="other">Other</option>
          </SelectField>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClasses}
            placeholder="you@email.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={inputClasses}
            placeholder="(410) 555-0100"
          />
        </div>
      </div>

      <div>
        <label htmlFor="referral" className={labelClasses}>
          How did you hear about us?
        </label>
        <SelectField id="referral" name="referral" defaultValue="glass-house">
          <option value="glass-house">Glass House Recovery</option>
          <option value="another-provider">Another treatment provider</option>
          <option value="search">Online search</option>
          <option value="friend-family">Friend or family referral</option>
          <option value="other">Other</option>
        </SelectField>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          What&apos;s going on?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={clsx(inputClasses, "resize-none")}
          placeholder="A few sentences is plenty — timeline, current level of care, or anything else that's helpful to know."
        />
      </div>

      {status === "error" && (
        <p className="text-sm font-medium text-clay-700">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-clay-500 px-6 py-3.5 text-sm font-medium text-sand-50 transition-colors hover:bg-clay-600 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" && (
          <Loader2 className="size-4 animate-spin" />
        )}
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>

      {process.env.NODE_ENV !== "production" && !siteConfig.formEndpoint && (
        <p className="text-xs leading-relaxed text-ink-500">
          Dev note: this form is currently front-end only. Set{" "}
          <code className="rounded bg-sand-200 px-1 py-0.5">
            NEXT_PUBLIC_FORM_ENDPOINT
          </code>{" "}
          in your environment to connect it to a live backend. This message
          is hidden in production builds.
        </p>
      )}
    </form>
  );
}
