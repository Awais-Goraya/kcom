import PageHero from "@/components/shared/PageHero";

export default function AfricaHeroSection() {
  return (
    <PageHero
      eyebrow="Our Africa"
      title={
        <>
          Africa Must Tell <span className="text-outline">Its Own Story.</span>
        </>
      }
      description=""
      image="/images/gallery/south-africa-flag.jpg"
      imageAlt="Keutlwang Reid wearing South African flag colours at a harbour"
    />
  );
}
