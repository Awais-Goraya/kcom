import Image from "next/image";
import Reveal from "@/components/shared/Reveal";
import { services } from "@/data/content";

/**
 * Services — chaaron services tafseel se, alternating layout:
 * ek me image left, doosri me image right. Har service ke saare
 * points aur closing paragraph file ke mutabiq hain.
 * Client ki extra pics (2026-12-19) isi design me fit ki hain:
 * 01 ke neeche teeno pics chhoti ek saath, 03 me picture chhoti
 * aur us ke neeche MKTE panel wali pic.
 * Service 04 (slate wali picture) mobile par object-contain hai
 * taake poori picture nazar aaye, cut na ho.
 */
const extraImages: Record<string, { src: string; alt: string }[]> = {
  "01": [
    {
      src: "/images/gallery/hands-up-trees.jpg",
      alt: "Keutlwang Reid with her hands up on a canopy bridge in the trees",
    },
    {
      src: "/images/gallery/elderly-woman-crafts.jpg",
      alt: "Keutlwang Reid with an elderly woman at a crafts stall",
    },
    {
      src: "/images/gallery/national-park-animals.jpg",
      alt: "Wildebeest crossing a road in a national park, seen from a safari vehicle",
    },
  ],
  "02": [
    {
      src: "/images/gallery/lions-under-tree.jpg",
      alt: "Lions resting in the shade of an acacia tree",
    },
    {
      src: "/images/gallery/tourism-police-arusha.jpg",
      alt: "Tourism and Diplomatic Police post in Arusha, Tanzania",
    },
  ],
  "03": [
    {
      src: "/images/gallery/mkte-2026-panel.jpg",
      alt: "Keutlwang Reid with the panel at MKTE 2026 in Nairobi",
    },
  ],
};

export default function ServicesListSection() {
  return (
    <div>
      {services.map((service, index) => {
        const dark = index % 2 === 1;
        const imageFirst = index % 2 === 0;
        const extras = extraImages[service.number];
        return (
          <section
            key={service.number}
            className={`relative overflow-hidden py-24 lg:py-28 ${dark ? "bg-ink text-white" : "bg-paper text-black"
              }`}
          >
            <p
              aria-hidden="true"
              className={`pointer-events-none absolute -top-6 select-none whitespace-nowrap text-[16vw] font-bold leading-none tracking-tight text-transparent ${imageFirst ? "right-0" : "left-0"
                } ${dark
                  ? "[-webkit-text-stroke:1px_rgba(255,255,255,0.08)]"
                  : "[-webkit-text-stroke:1px_rgba(0,0,0,0.07)]"
                }`}
            >
              {service.number}
            </p>

            <div className="relative mx-auto grid w-full max-w-7xl items-stretch gap-14 px-6 sm:px-10 lg:grid-cols-[0.95fr_1.05fr]">
              <Reveal className={imageFirst ? "h-full" : "h-full lg:order-2"}>
                {service.number === "02" && extras ? (
                  <div className="flex h-full flex-col gap-4">
                    {extras.map((image, imageIndex) => (
                      <div
                        key={image.src}
                        className="group relative min-h-[280px] flex-1 overflow-hidden rounded-[2rem] shadow-[0_36px_80px_rgba(0,0,0,0.3)]"
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 1024px) 90vw, 600px"
                          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                        />
                        {imageIndex === 0 && (
                          <>
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                            />
                            <span className="absolute left-7 top-6 hidden rounded-full border border-white/30 bg-black/40 px-4 py-1.5 font-mono text-xs tracking-[0.35em] text-white backdrop-blur">
                              {service.number} / 04
                            </span>
                            <p className="absolute bottom-7 left-7 right-7 text-2xl font-semibold leading-snug text-white">
                              {service.title}
                            </p>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                ) : extras ? (
                  <div className="flex h-full flex-col gap-4">
                    <div className="group relative min-h-[300px] flex-1 overflow-hidden rounded-[2rem] shadow-[0_36px_80px_rgba(0,0,0,0.3)]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 90vw, 600px"
                        className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                      />
                      <span className="absolute left-7 top-6 hidden rounded-full border border-white/30 bg-black/40 px-4 py-1.5 font-mono text-xs tracking-[0.35em] text-white backdrop-blur">
                        {service.number} / 04
                      </span>
                      <p className="absolute bottom-7 left-7 right-7 text-2xl font-semibold leading-snug text-white">
                        {service.title}
                      </p>
                    </div>
                    <div
                      className={`grid gap-4 ${extras.length === 3 ? "grid-cols-3" : extras.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}
                    >
                      {extras.map((image) => (
                        <div
                          key={image.src}
                          className={`group relative overflow-hidden rounded-3xl shadow-[0_24px_50px_rgba(0,0,0,0.25)] ${extras.length === 3 ? "aspect-[3/4]" : extras.length === 2 ? "aspect-[4/3]" : "aspect-[16/10]"}`}
                        >
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="(max-width: 1024px) 90vw, 600px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="group relative h-full min-h-[380px] overflow-hidden rounded-[2rem] bg-black shadow-[0_36px_80px_rgba(0,0,0,0.3)] lg:min-h-[640px]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 600px"
                      className={`transition-transform duration-[1400ms] ease-out group-hover:scale-105 ${service.number === "04"
                        ? "lg:object-cover"
                        : "object-cover"
                        }`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                    />
                    <span className="absolute left-7 top-6 hidden rounded-full border border-white/30 bg-black/40 px-4 py-1.5 font-mono text-xs tracking-[0.35em] text-white backdrop-blur">
                      {service.number} / 04
                    </span>
                    <p className="absolute bottom-7 left-7 right-7 text-2xl font-semibold leading-snug text-white">
                      {service.title}
                    </p>
                  </div>
                )}
              </Reveal>

              <div className={imageFirst ? "" : "lg:order-1"}>
                <Reveal>
                  <p
                    className={`font-mono text-sm tracking-[0.35em] ${dark ? "text-white/45" : "text-black/40"
                      }`}
                  >
                    {service.number}
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold uppercase leading-[1.1] tracking-tight sm:text-4xl">
                    {service.title}
                  </h2>
                  {service.intro.map((paragraph) => (
                    <p
                      key={paragraph}
                      className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/75" : "text-black/75"
                        }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                  <p
                    className={`mt-7 text-xs font-bold uppercase tracking-[0.25em] ${dark ? "text-white/55" : "text-black/50"
                      }`}
                  >
                    {service.pointsLabel}
                  </p>
                </Reveal>

                <ul className="mt-8 space-y-3.5">
                  {service.points.map((point, pointIndex) => (
                    <Reveal key={point} delay={pointIndex * 90}>
                      <li
                        className={`group flex items-start gap-3.5 rounded-2xl border px-5 py-3.5 transition-all duration-300 hover:translate-x-1.5 ${dark
                          ? "border-white/12 bg-white/[0.04] hover:border-white/35"
                          : "border-black/10 bg-white hover:border-black/35"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${dark
                            ? "bg-brand-green text-black"
                            : "bg-brand-red text-white"
                            }`}
                        >
                          ✓
                        </span>
                        <span
                          className={`leading-relaxed ${dark ? "text-white/80" : "text-black/75"
                            }`}
                        >
                          {point}
                        </span>
                      </li>
                    </Reveal>
                  ))}
                </ul>

                {service.closing && (
                  <Reveal delay={200}>
                    <p
                      className={`mt-8 border-l-2 pl-5 font-medium leading-relaxed ${dark
                        ? "border-white text-white/90"
                        : "border-black text-black/85"
                        }`}
                    >
                      {service.closing}
                    </p>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}