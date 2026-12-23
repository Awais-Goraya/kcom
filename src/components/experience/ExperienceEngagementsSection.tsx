import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

const engagements = [
  "Invited sustainability panelist at DRC Travel Meet 2026.",
  "Creative and screen economy tourism panelist at the Magical Kenya Travel Expo (MKTE) 2026.",
  "Prime-time interview on Tanzanian national television discussing the importance and potential of intra-African travel.",
];

/** African Tourism Engagements & Industry Platforms. */
export default function ExperienceEngagementsSection() {
  return (
    <section className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Industry Platforms"
            title={
              <>
                African Tourism Engagements &amp;{" "}
                <span className="text-outline-black">Industry Platforms</span>
              </>
            }
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
            <p>
              Keutlwang has been invited to participate in African tourism
              industry platforms as a speaker and hosted buyer, engaging with
              tourism authorities, destination representatives, travel trade
              professionals and businesses.
            </p>
            <p>
              Her contributions and industry engagements have included
              discussions on sustainable destination management, tourism
              marketing, intra-African travel and the role of media and
              creative industries in tourism development.
            </p>
          </div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
            Recent engagements include:
          </p>
          <ul className="mt-4 space-y-3.5">
            {engagements.map((item, index) => (
              <Reveal key={item} delay={index * 90}>
                <li className="flex items-start gap-3.5 rounded-2xl border border-black/10 bg-white px-5 py-4 transition-all duration-300 hover:translate-x-1.5 hover:border-black/35">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white"
                  >
                    ✓
                  </span>
                  <span className="leading-relaxed text-neutral-800">
                    {item}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150}>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/tourism/partnership.jpeg"
              alt="Keutlwang Reid speaking into a microphone at a tourism conference in the DRC"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-sm font-semibold uppercase tracking-[0.22em] text-white">
              Speaking in the DRC — music &amp; tourism festival
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
