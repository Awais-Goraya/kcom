"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";

/**
 * Home hero — content Awais ne 2026-12-18 ko confirm kiya:
 * heading "Connecting Africa to the World..." + teen paragraphs + belief line.
 * Right: founder photo arch frame, parallax, rotating badge.
 * Picture mobile par choti hai, desktop par size waisa hi hai.
 */

function AnimatedLine({
  text,
  baseDelay,
  className = "",
}: {
  text: string;
  baseDelay: number;
  className?: string;
}) {
  return (
    <span className={`block ${className}`} aria-label={text}>
      {text.split("").map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.08em] align-bottom"
        >
          <span
            className="inline-block animate-letter-rise"
            style={{ animationDelay: `${baseDelay + index * 45}ms` }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function HomeHeroSection() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setOffset({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="relative overflow-hidden bg-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[-20%] h-[36rem] w-[36rem] rounded-full bg-white/[0.08] blur-3xl transition-transform duration-700 ease-out"
        style={{
          transform: `translate(${offset.x * -30}px, ${offset.y * -30}px)`,
        }}
      />
      <p
        aria-hidden="true"
        className="text-outline-faint pointer-events-none absolute -bottom-6 left-0 select-none whitespace-nowrap text-[19vw] font-bold uppercase leading-none tracking-tight animate-drift"
      >
        K.COM
      </p>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 pb-24 pt-36 lg:items-stretch sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:pt-40">
        <div>
          <p
            className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.45em] text-white/55"
            style={{ animationDelay: "150ms" }}
          >
            K-Com — We Tell Your Story.
          </p>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
            <AnimatedLine text="Connecting Africa" baseDelay={300} />
            <AnimatedLine text="to the World" baseDelay={600} className="text-outline" />
            <span
              className="mt-3 block animate-fade-up text-2xl font-medium leading-snug tracking-normal text-white sm:text-3xl"
              style={{ animationDelay: "950ms" }}
            >
              Through Stories, Strategy and Sustainable Partnerships.
            </span>
          </h1>

          <div
            className="mt-7 max-w-xl animate-fade-up space-y-4 text-base leading-relaxed text-white/75 sm:text-lg"
            style={{ animationDelay: "1100ms" }}
          >
            <p>
              K-Com is a South African-owned strategic communications, media
              production and destination marketing agency working across
              Africa and international markets.
            </p>
            <p>
              We bring together storytelling, strategic communications,
              television production and tourism expertise to help destinations
              and organisations build visibility, strengthen their positioning
              and connect with the audiences that matter.
            </p>
            <p>
              From destination marketing and international media campaigns to
              documentary production and sustainable tourism advisory, we turn
              stories, ideas and opportunities into meaningful connections.
            </p>
          </div>

          <p
            className="mt-7 max-w-xl animate-fade-up border-l-4 border-white pl-5 text-base font-semibold leading-relaxed text-white sm:text-lg"
            style={{ animationDelay: "1250ms" }}
          >
            Our work is driven by one belief: communication should do more
            than create visibility. It should build reputation, open
            opportunities and create lasting impact.
          </p>

          <div
            className="mt-10 flex animate-fade-up flex-wrap gap-4"
            style={{ animationDelay: "1400ms" }}
          >
            <Link
              href="/services"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-shadow duration-300 hover:shadow-[0_0_36px_rgba(186,59,46,0.55)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-black transition-transform duration-400 ease-out group-hover:scale-y-100"
              />
              <span className="relative transition-colors duration-300 group-hover:text-white">
                What We Do
              </span>
              <span
                aria-hidden="true"
                className="relative transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
              >
                ↗
              </span>
            </Link>
            <Link
              href={siteConfig.cta.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-white hover:text-black"
            >
              {siteConfig.cta.label}
            </Link>
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-[300px] transition-transform duration-500 ease-out sm:max-w-[400px] lg:h-full lg:max-w-[430px]"
          style={{
            transform: `translate(${offset.x * 14}px, ${offset.y * 14}px)`,
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-5 translate-y-5 rounded-b-[2rem] rounded-t-[999px] border border-white/25"
          />
          <div className="group relative aspect-[3/4] animate-image-reveal lg:aspect-auto lg:h-full lg:min-h-[680px] overflow-hidden rounded-b-[2rem] rounded-t-[999px] border border-white/15 shadow-[0_40px_90px_rgba(0,0,0,0.6)] [animation-delay:450ms]">
            <Image
              src="/images/home/keutlwang-reid.png"
              alt="Keutlwang Reid — Founder & Executive Director, K-Com"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 85vw, 430px"
              className="object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute -left-6 top-10 flex h-28 w-28 animate-fade-up items-center justify-center rounded-full border border-white/15 bg-black/80 backdrop-blur sm:-left-12"
            style={{ animationDelay: "1100ms" }}
          >
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full animate-spin-slow"
            >
              <defs>
                <path
                  id="hero-badge-circle"
                  d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-white/80 text-[9.5px] uppercase tracking-[2.6px]">
                <textPath href="#hero-badge-circle">
                  We Tell Your Story • K.COM •
                </textPath>
              </text>
            </svg>
            <span className="text-lg font-semibold text-white">K</span>
          </div>

          <div
            className="absolute -bottom-6 -left-4 animate-fade-up sm:-left-14"
            style={{ animationDelay: "1250ms" }}
          >
            <div className="animate-float rounded-2xl border border-white/15 bg-black/70 px-6 py-4 shadow-[0_24px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <p className="text-base font-semibold tracking-wide text-white">
                Keutlwang Reid
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.28em] text-white/55">
                Founder &amp; Executive Director
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}