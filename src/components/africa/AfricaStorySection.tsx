import Image from "next/image";
import Reveal, { SectionHeading } from "@/components/shared/Reveal";

/** Africa Must Tell Its Own Story — short content, cultural tourism image. */
export default function AfricaStorySection() {
  return (
    <section className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Our Africa"
            title={
              <>
                Extraordinary Assets,{" "}
                <span className="text-outline-black">Culture and Heritage.</span>
              </>
            }
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
            <p>
              Africa has extraordinary tourism, cultural and creative assets.
              Yet many destinations remain underrepresented or misunderstood in
              international markets.
            </p>
            <p>
              K-Com believes African countries must take an intentional
              approach to how they position themselves, communicate their
              identities and engage the world.
            </p>
            <p>
              We champion destination storytelling that reflects the authentic
              character of each country, showcases its diversity and creates
              opportunities for local communities and businesses.
            </p>
            <p>
              Our work is rooted in stronger connections between African
              countries, regional tourism development and the continent&apos;s
              presence in international markets.
            </p>
          </div>
        </Reveal>
        <div className="flex flex-col gap-5">
          <Reveal delay={150}>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/gallery/culture-maasai-group.jpg"
                alt="Maasai performers in traditional dress at a tourism expo"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal delay={250}>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/gallery/culture-maasai-lodge.jpg"
                alt="Maasai hosts in traditional dress welcoming guests at a lodge"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
