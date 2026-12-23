import Link from "next/link";
import Reveal from "@/components/shared/Reveal";

/** Let's Work Together — har page ke aakhir me CTA (client file 2026-12-18). */
export default function WorkTogetherSection() {
  return (
    <section className="relative overflow-hidden bg-ink-soft text-white">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center lg:py-28">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-white/60">
            Let&apos;s Work Together
          </p>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Every destination, organisation and community has a story worth
            telling.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
            Whether you are looking to strengthen your destination&apos;s
            international profile, develop a communications strategy, produce
            compelling content or explore new partnerships, K-Com brings the
            experience, creativity and strategic thinking to help make it
            happen.
          </p>
          <Link
            href="/contact"
            className="group relative mt-10 inline-flex overflow-hidden rounded-full bg-white px-9 py-4 text-sm font-bold uppercase tracking-[0.18em] text-black"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-neutral-300 transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative">Contact Us</span>
          </Link>
          <p className="mt-12 text-sm font-bold uppercase tracking-[0.3em] text-white">
            K-Com — We Tell Your Story.
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.25em] text-white/50">
            Strategic Communications | Media Production | Destination Marketing
          </p>
        </Reveal>
      </div>
    </section>
  );
}
