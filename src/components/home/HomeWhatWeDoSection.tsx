import Image from "next/image";
import Link from "next/link";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";
import { services } from "@/data/content";

/** Home — What We Do: chaaron services ke cards, tafseel Services page par */
export default function HomeWhatWeDoSection() {
  return (
    <section className="relative overflow-hidden bg-ink-soft py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[-20%] h-[30rem] w-[30rem] rounded-full bg-white/[0.07] blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            dark
            eyebrow="What We Do"
            title={
              <>
                K-Com works across four{" "}
                <span className="text-outline">complementary areas</span>
              </>
            }
          />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 130}>
              <Link
                href="/services"
                className="group block h-full overflow-hidden rounded-[1.6rem] border border-white/12 bg-white/[0.04] backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-white/35 hover:bg-white/[0.07]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 300px"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-5 font-mono text-sm tracking-[0.3em] text-white/85">
                    {service.number}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/60">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                    Explore
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
