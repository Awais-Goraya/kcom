import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

/** Growing Intra-African Travel — poori ek image top par, second us ke neeche. */
export default function AfricaIntraTravelSection() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <Reveal className="relative order-2 lg:order-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-6 h-full w-[calc(100%-3rem)] rounded-[2rem] border border-dashed border-white/15"
          />
          <div className="relative flex flex-col gap-5">
            <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
              <Image
                src="/images/tourism/partnership.jpeg"
                alt="White sand and turquoise water on a Zanzibar beach"
                fill
                sizes="(max-width: 1024px) 92vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
                Zanzibar
              </span>
            </div>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
              <Image
                src="/images/tourism/conferrence.jpeg"
                alt="Keutlwang Reid in South African flag colours at a harbour"
                fill
                sizes="(max-width: 1024px) 92vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
                MKTE 2026
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100} className="order-1 lg:order-2">
          <SectionHeading
            dark
            eyebrow="Intra-African Travel"
            title={
              <>
                Growing <span className="text-outline">Intra-African Travel</span>
              </>
            }
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
            <p>
              Africa&apos;s tourism economy has significant potential within
              its own borders.
            </p>
            <p>
              Encouraging Africans to explore neighbouring countries,
              experience different cultures and participate in a shared tourism
              economy can strengthen businesses, create new markets and deepen
              regional integration.
            </p>
            <p>
              Through destination campaigns, media storytelling and tourism
              partnerships, K-Com promotes greater awareness of African
              destinations and the opportunities for travel within the
              continent.
            </p>
            <p>
              We also recognise the role of major sporting and cultural events
              in generating destination visibility, attracting visitors and
              stimulating local economic participation.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
