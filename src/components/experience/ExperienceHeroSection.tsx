import PageHero from "@/components/shared/PageHero";

export default function ExperienceHeroSection() {
  return (
    <PageHero
      eyebrow="Our Experience & Leadership"
      title={
        <>
          A Foundation in Media.{" "}
          <span className="text-outline">A Vision for Africa.</span>
        </>
      }
      description=""
      image="/images/tourism/conferrence.jpeg"
      imageAlt="Keutlwang Reid on the red carpet at a DRC tourism event"
    />
  );
}
