import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

/**
 * Sustainable Destination Management — client ka naya content
 * (2026-12-19, purana 'Sustainable Growth' wala slide replace).
 */
const pillars = [
  {
    title: "Environmental Sustainability",
    text: "Protecting natural resources, biodiversity and ecosystems.",
  },
  {
    title: "Economic Sustainability",
    text: "Promoting responsible tourism growth, local enterprise and long-term economic benefits.",
  },
  {
    title: "Cultural Sustainability",
    text: "Preserving heritage, celebrating cultural identity and empowering local communities.",
  },
];

export default function AfricaSustainableSection() {
  return (
    <section className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Sustainable Destination Management"
            title={
              <>
                Protecting nature. Strengthening economies.{" "}
                <span className="text-outline-black">Preserving cultures.</span>
              </>
            }
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
            <p className="font-medium text-black">
              At K-Com, we believe tourism must benefit both people and the
              planet.
            </p>
            <p>
              We provide strategic advisory and consultancy services to tourism
              destinations, helping them advance the three pillars of
              sustainable destination management:
            </p>
          </div>
          <ul className="mt-6 space-y-3.5">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 100}>
                <li className="rounded-2xl border border-black/10 bg-neutral-50 px-5 py-4 transition-all duration-300 hover:translate-x-1.5 hover:border-black/35">
                  <p className="font-semibold text-black">{pillar.title}</p>
                  <p className="mt-1 leading-relaxed text-neutral-700">
                    {pillar.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 border-l-4 border-black pl-5 font-medium leading-relaxed text-black">
            Aligned with the UN Sustainable Development Goals (SDGs) and the
            2030 Agenda, we help destinations develop more responsible,
            resilient and sustainable tourism strategies.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/services/sustainable-destination.jpg"
              alt="Women planting a tree seedling together in their community"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-sm font-semibold uppercase tracking-[0.22em] text-white">
              Communities at the centre
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
