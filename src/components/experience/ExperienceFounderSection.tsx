import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

/** Founder & Executive Director — short bio, stage + red carpet images. */
export default function ExperienceFounderSection() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <Reveal className="relative">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/services/media&communication.jpeg"
              alt="Keutlwang Reid speaking at a podium on stage"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xl font-bold">Keutlwang Reid</p>
              <p className="mt-1 text-sm text-white/75">
                Founder &amp; Executive Director
              </p>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-2 hidden w-36 rotate-3 overflow-hidden rounded-3xl border-4 border-black shadow-2xl sm:block lg:-right-8">
            <div className="relative aspect-[9/16]">
              <Image
                src="/images/gallery/red-carpet.jpg"
                alt="Keutlwang Reid on the red carpet"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <SectionHeading
            dark
            eyebrow="Founder & Executive Director"
            title={
              <>
                Keutlwang <span className="text-outline">Reid</span>
              </>
            }
          />
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
            Communications Strategist | Media Producer | Destination Marketing
            Specialist | International Speaker
          </p>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
            <p>
              Keutlwang Reid brings more than 20 years of experience in media,
              television production, communications and destination marketing.
            </p>
            <p>
              Her career began in television and broadcast production. For
              more than a decade, she produced a teacher- and school-focused
              television programme for the SABC, serving audiences across
              South Africa. Her work involved managing production teams and
              overseeing the technical and editorial dimensions of television
              production.
            </p>
            <p>
              Her broadcast experience also includes working as Content
              Director on the international reality programme{" "}
              <em>Big Brother Africa</em>, alongside documentary, current
              affairs, commercial and entertainment productions.
            </p>
            <p>
              This media foundation shaped the development of K-Com into a
              strategic communications and destination marketing agency.
            </p>
            <p>
              Today, her professional work focuses on the relationship between
              media, tourism, culture and economic development — particularly
              the power of African storytelling to influence international
              perceptions and create new opportunities.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
