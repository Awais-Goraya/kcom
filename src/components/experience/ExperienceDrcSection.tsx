import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

/**
 * International Cultural Representation — DRC (2025).
 * Client ka bheja hua text verbatim, Kinshasa festival ki 2 pictures,
 * performance video aur boat wali picture (SA flag) ke sath.
 * Pictures par koi caption nahi (client ki hidayat).
 * Heading me "Democratic Republic of Congo (2025)" chotay font me
 * hai (client ki hidayat 2026-12-24).
 */
export default function ExperienceDrcSection() {
    return (
        <section className="relative overflow-hidden bg-black text-white">
            <div
                aria-hidden
                className="pointer-events-none absolute left-[-12%] top-[-15%] h-[28rem] w-[28rem] rounded-full bg-white/[0.06] blur-3xl"
            />
            <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
                <SectionHeading
                    dark
                    eyebrow="International Engagements"
                    title={
                        <>
                            International Cultural Representation
                            <span className="text-outline mt-2 block text-[0.62em] leading-tight">
                                – Democratic Republic of Congo (2025)
                            </span>
                        </>
                    }
                />
                <div className="mt-10 grid gap-6 text-base leading-relaxed text-neutral-300 sm:text-lg lg:grid-cols-2 lg:gap-14">
                    <Reveal>
                        <p>
                            K-Com was invited by the DRC Ministry of Tourism to participate
                            in the inaugural First World Music and Tourism Festival in
                            Kinshasa in July 2025, representing South Africa through a
                            cultural delegation.
                        </p>
                    </Reveal>
                    <Reveal delay={120}>
                        <p>
                            K-Com travelled with a South African Zulu cultural group,
                            showcasing the country&apos;s rich cultural heritage while
                            contributing to cultural exchange, African tourism promotion and
                            cross-border collaboration.
                        </p>
                    </Reveal>
                </div>
                <div className="mt-14 grid gap-6 sm:grid-cols-2">
                    <Reveal>
                        <div className="group relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-white/15">
                            <Image
                                src="/images/experience/drc-kinshasa-festival-stage.jpeg"
                                alt="South African cultural delegation at the First World Music and Tourism Festival stage in Kinshasa, DRC"
                                fill
                                sizes="(max-width: 640px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </Reveal>
                    <Reveal delay={120}>
                        <div className="group relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-white/15">
                            <Image
                                src="/images/experience/drc-zulu-cultural-group.jpeg"
                                alt="Keutlwang Reid with the South African Zulu cultural group at the Kinshasa festival, DRC"
                                fill
                                sizes="(max-width: 640px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </Reveal>
                </div>
                <div className="mx-auto mt-6 grid max-w-3xl gap-6 sm:grid-cols-2">
                    <Reveal>
                        <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-black">
                            <video
                                controls
                                preload="metadata"
                                poster="/images/experience/drc-festival-performance-poster.jpg"
                                className="aspect-[4/5] w-full object-cover"
                            >
                                <source
                                    src="/videos/drc-kinshasa-festival-performance-1.mp4"
                                    type="video/mp4"
                                />
                            </video>
                        </div>
                    </Reveal>
                    <Reveal delay={120}>
                        <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15">
                            <Image
                                src="/images/experience/drc-boat-sa-flag.jpeg"
                                alt="Keutlwang Reid wearing the South African flag at the Kinshasa marina, with the DRC flag behind her"
                                fill
                                sizes="(max-width: 640px) 100vw, 50vw"
                                className="object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}