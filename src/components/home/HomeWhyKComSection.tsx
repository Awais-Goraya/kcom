import Image from "next/image";
import Reveal from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/Reveal";

/** Why K-Com? — short content (client file 2026-12-18), tourism images ke saath. */
export default function HomeWhyKComSection() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 select-none text-[16rem] font-black leading-none tracking-tighter text-outline opacity-[0.12]"
      >
        K
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <Reveal className="relative order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="group relative overflow-hidden rounded-3xl">
              <Image
                src="/images/home/home-img.jpeg"
                alt="White sand and turquoise water on a Zanzibar beach"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="group relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src="/images/services/media&communication.jpeg"
                alt="Dancers in colourful traditional attire at an African cultural festival"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="order-1 lg:order-2">
          <SectionHeading
            dark
            eyebrow=""
            title={
              <>
                Why K-Com?
              </>
            }
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
            <p>
              We combine the strategic understanding of communications with
              the creative power of television and the growing opportunities
              within Africa&apos;s tourism and cultural industries.
            </p>
            <p>
              Our experience allows us to work beyond conventional promotion —
              helping clients shape how they are understood, strengthen
              relationships and reach new audiences.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
