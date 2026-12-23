import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

const stats = [
  {
    value: "8",
    label: "Educational television series",
    note: "More than 200 episodes produced for the public broadcaster.",
  },
  {
    value: "20",
    label: "Documentary episodes",
    note: "With a collective production value exceeding R20 million.",
  },
  {
    value: "20+",
    label: "Years of experience",
    note: "Media, television production, communications and destination marketing.",
  },
];

/** Production experience + stats — newspaper image ke saath. */
export default function ExperienceFoundationSection() {
  return (
    <section className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Our Experience"
              title={
                <>
                  Television Production{" "}
                  <span className="text-outline-black">and Broadcasting.</span>
                </>
              }
            />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
              <p>
                K-Com&apos;s foundation is rooted in professional television
                and media production, with experience extending into strategic
                communications and destination marketing.
              </p>
              <p>
                The company has delivered substantial educational and
                broadcast content for South African audiences, including
                productions supporting the country&apos;s education sector and
                teachers.
              </p>
              <p>
                This experience spans programme development, executive
                production, directing, editorial management, production
                planning and multi-camera television production.
              </p>
              <p>
                It gives K-Com a distinctive combination of capabilities: the
                ability to create compelling content and understand how to use
                it strategically to communicate, educate and promote.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-neutral-100 sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/gallery/newspaper-wildest-dreams.jpg"
                alt="Sunday Sun newspaper feature: She pursued her wildest dreams"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 text-sm text-neutral-500">
              Sunday Sun, 30 September 2012 — “She pursued her wildest
              dreams!”
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 120}>
              <div className="h-full rounded-3xl bg-black p-8 text-white transition-transform duration-500 hover:-translate-y-1.5">
                <p className="text-5xl font-extrabold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-3 font-semibold">{stat.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {stat.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
