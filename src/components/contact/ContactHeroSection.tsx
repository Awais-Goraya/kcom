import PageHero from "@/components/shared/PageHero";

export default function ContactHeroSection() {
  return (
    <PageHero
      eyebrow="Let's Work Together"
      title={
        <>
          Every story is{" "}
          <span className="text-outline">worth telling.</span>
        </>
      }
      description="Every destination, organisation and community has a story worth telling."
      image="/images/tourism/cape-town.jpg"
      imageAlt="Cape Town with Table Mountain and the Atlantic Ocean"
    />
  );
}
