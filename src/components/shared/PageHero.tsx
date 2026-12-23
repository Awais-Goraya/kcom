import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Inner pages ka hero — background image + dark overlay,
 * heading letter animation ke baghair simple fade-up se aata hai.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-44 sm:px-10 lg:pb-32 lg:pt-52">
        <p
          className="flex animate-fade-up items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.45em] text-white/60"
          style={{ animationDelay: "150ms" }}
        >
          <span aria-hidden="true" className="h-px w-12 bg-white/50" />
          {eyebrow}
        </p>
        <h1
          className="mt-6 max-w-3xl animate-fade-up text-5xl font-semibold uppercase leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "300ms" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="mt-7 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/75"
            style={{ animationDelay: "480ms" }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
