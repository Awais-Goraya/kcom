import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

/**
 * Qualifications & Professional Recognition — naya design (2026-12-18):
 * heading upar full width, neeche left par dono UNFPA images bari
 * (ek top par, ek us ke neeche), right par content cards me —
 * taake images chhoti aur content lamba na lage.
 */
export default function ExperienceQualificationsSection() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[-15%] h-[28rem] w-[28rem] rounded-full bg-white/[0.06] blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Qualifications & Professional Recognition"
            title={
              <>
                From broadcast journalism to{" "}
                <span className="text-outline">African tourism development.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="flex flex-col gap-5">
            <Reveal delay={120}>
              <div className="group relative aspect-[3/4] overflow-hidden lg:aspect-auto lg:min-h-[760px] rounded-[2rem] border border-white/15 bg-white shadow-[0_30px_70px_rgba(0,0,0,0.55)] sm:aspect-[3/4]">
                <Image
                  src="/images/gallery/unfpa-cohort-countries.jpg"
                  alt="UNFPA Making All Spaces Safe — second cohort participating countries"
                  fill
                  sizes="(max-width: 1024px) 92vw, 540px"
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-5">
            <Reveal>
              <div className="rounded-[1.6rem] border border-white/12 bg-white/[0.04] p-7 backdrop-blur transition-all duration-500 hover:border-white/35 hover:bg-white/[0.07] sm:p-8">
                <p className="text-lg leading-relaxed text-white/80">
                  Keutlwang Reid holds a degree in{" "}
                  <strong className="text-white">
                    Video Technology from Natal Technikon
                  </strong>{" "}
                  and a{" "}
                  <strong className="text-white">
                    French language certificate
                  </strong>
                  .
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-[1.6rem] border border-white/12 bg-white/[0.04] p-7 backdrop-blur transition-all duration-500 hover:border-white/35 hover:bg-white/[0.07] sm:p-8">
                <p className="leading-relaxed text-white/75 sm:text-lg">
                  Her career began in the newsroom, working on e.tv&apos;s
                  prime-time news bulletin, before establishing her own
                  television production company. What started as a media
                  production business evolved into a multidisciplinary
                  communications agency, delivering television programmes,
                  corporate productions and major events across South Africa,
                  including at the Cape Town ICC, Durban ICC and Sandton
                  Convention Centre in Johannesburg.
                </p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="rounded-[1.6rem] border border-white/12 bg-white/[0.04] p-7 backdrop-blur transition-all duration-500 hover:border-white/35 hover:bg-white/[0.07] sm:p-8">
                <p className="leading-relaxed text-white/75 sm:text-lg">
                  Today, she brings this experience into strategic
                  communications, tourism advisory and sustainable destination
                  development, helping African destinations tell their stories
                  and connect with international markets.
                </p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="rounded-[1.6rem] border border-white/25 bg-white/[0.08] p-7 backdrop-blur transition-all duration-500 hover:border-white/45 sm:p-8">
                <p className="leading-relaxed text-white/80 sm:text-lg">
                  Her professional development includes Sustainable Destination
                  Management through the UN Tourism Online Academy and Lucerne
                  University of Applied Sciences and Arts. In 2026, she was
                  recognised as a{" "}
                  <strong className="text-white">
                    Master Trainer in the UNFPA Global
                    Technology-Facilitated Gender-Based Violence (TFGBV)
                    Training Programme, Cohort 2.
                  </strong>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
