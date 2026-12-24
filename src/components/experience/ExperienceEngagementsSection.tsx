import Reveal, { SectionHeading } from "@/components/shared/Reveal";

const engagements = [
  "Invited sustainability panelist at DRC Travel Meet 2026.",
  "Creative and screen economy tourism panelist at the Magical Kenya Travel Expo (MKTE) 2026.",
  "Prime-time interview on Tanzanian national television discussing the importance and potential of intra-African travel, 2023.",
  "Invited to the Zambia International Tourism Expo (ZATEX) 2025."
];

/**
 * African Tourism Engagements & Industry Platforms.
 * Client ki hidayat par picture remove — section ab sirf text hai,
 * heading left par, paragraphs do columns me aur engagements 2×2 cards me.
 */
export default function ExperienceEngagementsSection() {
  return (
    <section className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Industry Platforms"
              title={
                <>
                  African Tourism Engagements &amp;{" "}
                  <span className="text-outline-black">Industry Platforms</span>
                </>
              }
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 text-base leading-relaxed text-neutral-700 sm:text-lg lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <p>
              Keutlwang has been invited to participate in African tourism
              industry platforms as a speaker and hosted buyer, engaging with
              tourism authorities, destination representatives, travel trade
              professionals and businesses.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p>
              Her contributions and industry engagements have included
              discussions on sustainable destination management, tourism
              marketing, intra-African travel and the role of media and
              creative industries in tourism development.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <p className="mt-16 text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
            Recent engagements include:
          </p>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {engagements.map((item, index) => (
            <Reveal key={item} delay={index * 90}>
              <li className="flex h-full items-start gap-3.5 rounded-2xl border border-black/10 bg-white px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/35 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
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
      </div>
    </section>
  );
}