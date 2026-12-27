"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

/**
 * Recognition gallery — sirf pehli 4 images, neeche koi text nahi,
 * sab ek hi size me (empty space nahi), click par lightbox khulta hai.
 * UNFPA Master Trainer caption grid me sab se pehle card ki surat me hai
 * (client ki hidayat: caption awards/certificates pictures ke sath lagao).
 * Videos: MKTE + Zambia short ki hui (music ke sath), Tanzania news clip add.
 */
const gallery = [
  {
    src: "/images/gallery/unfpa-master-trainer-banner.jpeg",
    alt: "UNFPA Global TFGBV Training Programme Master Trainer badge, Cohort 2",
  },
  {
    src: "/images/gallery/iwdc-special-recognition-award.jpg",
    alt: "IWDC 2025 Special Recognition Award trophy for Keutlwang Reid",
  },
  {
    src: "/images/gallery/iwdc-keynote-certificate.jpg",
    alt: "IWDC-25 certificate of participation as keynote speaker",
  },
  {
    src: "/images/gallery/16-days-activism-keynote.jpg",
    alt: "16 Days of Activism Against Gender Based Violence 2025 keynote poster",
  },
  {
    src: "/images/gallery/newspaper-successful-path.jpg",
    alt: "Sowetan newspaper feature: Reid carves successful path in TV",
  },
];

export default function ExperienceGallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (direction: 1 | -1) =>
      setOpenIndex((current) =>
        current === null
          ? current
          : (current + direction + gallery.length) % gallery.length,
      ),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  return (
    <section className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Recognition"
            title={
              <>
                Awards, platforms &amp;{" "}
                <span className="text-outline-black">press.</span>
              </>
            }
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <div className="flex h-full items-center rounded-3xl border border-black/10 bg-black p-7 shadow-sm">
              <p className="text-[15px] leading-relaxed text-neutral-300">
                Her professional development includes Sustainable Destination
                Management through the UN Tourism Online Academy and Lucerne
                University of Applied Sciences and Arts. In 2026, she was
                recognised as a{" "}
                <span className="font-semibold text-[#F6DEC6]">
                  Master Trainer in the UNFPA Global Technology-Facilitated
                  Gender-Based Violence (TFGBV) Training Programme, Cohort 2.
                </span>
              </p>
            </div>
          </Reveal>
          {gallery.map((item, index) => (
            <Reveal key={item.src} delay={(index % 2) * 120}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Open image: ${item.alt}`}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-3xl border border-black/10 bg-neutral-100 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,0,0,0.16)]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-lg text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  +
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-black shadow-sm">
              <video
                controls
                preload="metadata"
                poster="/images/gallery/mkte-video-poster.jpg"
                className="aspect-video w-full"
              >
                <source src="/videos/mkte-2026-panel-1.mp4" type="video/mp4" />
              </video>
              <p className="px-5 py-4 text-sm font-medium text-white">
                MKTE 2026 — Panel Session, Nairobi
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-black shadow-sm">
              <video
                controls
                preload="metadata"
                poster="/images/gallery/zatex-video-poster.jpg"
                className="aspect-video w-full"
              >
                <source
                  src="/videos/zambia-travel-expo-interview-3.mp4"
                  type="video/mp4"
                />
              </video>
              <p className="px-5 py-4 text-sm font-medium text-white">
                Zambia Travel Expo — Interview
              </p>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-black shadow-sm">
              <video
                controls
                preload="metadata"
                poster="/images/gallery/tanzania-video-poster.jpg"
                className="aspect-video w-full object-contain"
              >
                <source
                  src="/videos/tanzania-news-interview.mp4"
                  type="video/mp4"
                />
              </video>
              <p className="px-5 py-4 text-sm font-medium text-white">
                Tanzania News — Interview
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://www.instagram.com/p/CdijDY4oll4/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              Watch on Instagram →
            </a>
            <a
              href="https://www.instagram.com/reel/DfctnVXsB19/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              Watch the Reel on Instagram →
            </a>
          </div>
        </Reveal>
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery[openIndex].alt}
          onClick={close}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-10"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl text-white transition hover:bg-white hover:text-black"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl text-white transition hover:bg-white hover:text-black sm:left-8"
          >
            ←
          </button>
          <div
            className="relative h-full max-h-[86vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={gallery[openIndex].src}
              alt={gallery[openIndex].alt}
              fill
              sizes="100vw"
              className="rounded-2xl object-contain"
            />
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl text-white transition hover:bg-white hover:text-black sm:right-8"
          >
            →
          </button>
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-sm tracking-[0.3em] text-white/80">
            {openIndex + 1} / {gallery.length}
          </span>
        </div>
      )}
    </section>
  );
}