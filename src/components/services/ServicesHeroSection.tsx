import PageHero from "@/components/shared/PageHero";

export default function ServicesHeroSection() {
  return (
    <PageHero
      eyebrow="Our Services"
      title={
        <>
          Strategy, Storytelling and{" "}
          <span className="text-outline">Destination Development</span>
        </>
      }
      description=""
      image="/images/services/destination-marketing-1.jpg"
      imageAlt="Giraffe in an African savanna at golden hour"
    />
  );
}
