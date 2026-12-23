import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/Reveal";

/**
 * Home intro — short content (client file 2026-12-18).
 * Tourism image: Cape Town / Table Mountain.
 */
export default function HomeIntroSection() {
  return (
    <section className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="K-Com"
            title={
              <>
                Connecting Africa to the World Through Stories, Strategy and{" "}
                <span className="text-outline-black">Sustainable Partnerships.</span>
              </>
            }
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
            <p>
              K-Com is a South African-owned strategic communications, media
              production and destination marketing agency working across Africa
              and international markets.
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
          <p className="mt-8 border-l-4 border-black pl-5 text-lg font-semibold leading-relaxed text-black">
            Our work is driven by one belief: communication should do more
            than create visibility. It should build reputation, open
            opportunities and create lasting impact.
          </p>
          <Link
            href="/our-africa"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-black"
          >
            Our Africa
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            >
              →
            </span>
          </Link>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/tourism/cape-town.jpg"
              alt="Cape Town with Table Mountain and the Atlantic Ocean"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-sm font-semibold uppercase tracking-[0.22em] text-white">
              South Africa — where our story begins
            </p>
          </div>
          <div
            aria-hidden
            className="absolute -right-4 -top-4 -z-0 h-28 w-28 rounded-full border-2 border-dashed border-black/20"
          />
        </Reveal>
      </div>
    </section>
  );
}
