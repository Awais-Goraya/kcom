"use client";

import { useState, type FormEvent } from "react";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

const interests = [
  "Destination Marketing & Tourism Development",
  "Sustainable Destination Management",
  "Strategic Communications & International Media — Consultancy and Advisory Services",
  "Television, Film & Creative Media Production",
  "Speaking & Industry Platforms",
  "Partnerships & Collaboration",
];

const inputClass =
  "w-full rounded-2xl border border-black/15 bg-white px-5 py-3.5 text-black placeholder:text-black/35 outline-none transition-all duration-300 focus:border-black focus:shadow-[0_0_0_4px_rgba(0,0,0,0.08)]";

/**
 * Contact — Let's Work Together + message form (short content 2026-12-18).
 * Form /api/contact par submit hota hai, enquiries info@kcomgroup.africa
 * par jati hain (client ka choose kiya hua mailbox, 2026-12-26).
 */
export default function ContactMainSection() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          organisation: form.get("organisation"),
          interest: form.get("interest"),
          message: form.get("message"),
          website: form.get("website"),
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (!response.ok) {
        throw new Error(data?.error ?? "Your message could not be sent.");
      }
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Your message could not be sent. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-paper py-24 text-black lg:py-32">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-0 select-none whitespace-nowrap text-[14vw] font-bold uppercase leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(0,0,0,0.07)]"
      >
        Contact
      </p>
      <div className="relative mx-auto grid w-full max-w-7xl items-start gap-16 px-6 sm:px-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading
            eyebrow="Let's Work Together"
            title={
              <>
                A story worth{" "}
                <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(0,0,0,0.9)]">
                  telling.
                </span>
              </>
            }
          />
          <Reveal delay={150}>
            <p className="mt-8 text-lg leading-relaxed text-black/75">
              Every destination, organisation and community has a story worth
              telling.
            </p>
            <p className="mt-5 leading-relaxed text-black/65">
              Whether you are looking to strengthen your destination&apos;s
              international profile, develop a communications strategy,
              produce compelling content or explore new partnerships, K-Com
              brings the experience, creativity and strategic thinking to
              help make it happen.
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.35em]">
              K-Com — We Tell Your Story.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-black/50">
              Strategic Communications | Media Production | Destination
              Marketing
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Reveal delay={220}>
              <div className="h-full rounded-[1.5rem] bg-ink p-7 text-white transition-all duration-500 hover:-translate-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
                  Founder &amp; Executive Director
                </p>
                <p className="mt-3 text-xl font-semibold">Keutlwang Reid</p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Communications Strategist | Media Producer | Destination
                  Marketing Specialist | International Speaker
                </p>
              </div>
            </Reveal>
            <Reveal delay={340}>
              <div className="h-full rounded-[1.5rem] border border-black/12 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-black/35">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-black/45">
                  Recognition
                </p>
                <p className="mt-3 text-xl font-semibold">UNFPA Master Trainer</p>
                <p className="mt-2 text-sm leading-relaxed text-black/60">
                  Global TFGBV Training Programme, Cohort 2 (2026).
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={200}>
          <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-[0_36px_90px_rgba(0,0,0,0.12)] sm:p-10">
            {sent ? (
              <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 animate-fade-up items-center justify-center rounded-full bg-black text-2xl text-white">
                  ✓
                </span>
                <h2 className="mt-7 animate-fade-up text-3xl font-semibold uppercase tracking-tight [animation-delay:120ms]">
                  Thank You
                </h2>
                <p className="mt-4 max-w-sm animate-fade-up leading-relaxed text-black/65 [animation-delay:240ms]">
                  K-Com — We Tell Your Story. Connecting Africa to the World
                  Through Stories, Strategy and Sustainable Partnerships.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 rounded-full border border-black/25 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 hover:bg-black hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-3xl font-semibold uppercase tracking-tight">
                    Send a Message
                  </h2>
                  <p className="mt-3 leading-relaxed text-black/60">
                    Strategic Communications | Media Production | Destination
                    Marketing
                  </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    required
                    name="name"
                    placeholder="Your Name"
                    className={inputClass}
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className={inputClass}
                  />
                </div>
                <input
                  name="organisation"
                  placeholder="Organisation / Destination"
                  className={inputClass}
                />
                <select
                  required
                  name="interest"
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    I am interested in…
                  </option>
                  {interests.map((interest) => (
                    <option key={interest} value={interest}>
                      {interest}
                    </option>
                  ))}
                </select>
                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Your Message"
                  className={`${inputClass} resize-none`}
                />
                {/* Honeypot — insaanon ko nazar nahi aata, bots bhar dete hain */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                {error ? (
                  <p
                    role="alert"
                    className="rounded-2xl border border-red-300 bg-red-50 px-5 py-3.5 text-sm text-red-700"
                  >
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={sending}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-black px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send Message"}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
