"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll reveal wrapper — element screen par aate hi fade + slide up.
 * Har card/panel par alag lagta hai, bare container par nahi,
 * taake content kabhi hidden na rahe.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        } ${className}`}
    >
      {children}
    </div>
  );
}

/** Section heading — eyebrow + title, dark ya light section ke liye */
export function SectionHeading({
  eyebrow,
  title,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <p
        className={`flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.45em] ${center ? "justify-center" : ""
          } ${dark ? "text-brand-green" : "text-brand-red"}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-12 ${dark ? "bg-brand-green" : "bg-brand-red"}`}
        />
        {eyebrow}
        {center && (
          <span
            aria-hidden="true"
            className={`h-px w-12 ${dark ? "bg-brand-green" : "bg-brand-red"}`}
          />
        )}
      </p>
      <h2
        className={`mt-5 text-4xl font-semibold uppercase leading-[1.05] tracking-tight sm:text-5xl ${dark ? "text-white" : "text-black"
          }`}
      >
        {title}
      </h2>
    </Reveal>
  );
}
