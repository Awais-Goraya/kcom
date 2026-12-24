import type { Metadata } from "next";
import ExperienceHeroSection from "@/components/experience/ExperienceHeroSection";
import ExperienceFoundationSection from "@/components/experience/ExperienceFoundationSection";
import ExperienceFounderSection from "@/components/experience/ExperienceFounderSection";
import ExperienceEngagementsSection from "@/components/experience/ExperienceEngagementsSection";
import ExperienceQualificationsSection from "@/components/experience/ExperienceQualificationsSection";
import ExperienceGallerySection from "@/components/experience/ExperienceGallerySection";
import WorkTogetherSection from "@/components/shared/WorkTogetherSection";
import ExperienceDrcSection from "@/components/experience/ExperienceDrcSection";

export const metadata: Metadata = { title: "Our Experience & Leadership" };

/** Our Experience & Leadership — short content (client file 2026-12-18). */
export default function ExperiencePage() {
  return (
    <main>
      <ExperienceHeroSection />
      <ExperienceFoundationSection />
      <ExperienceFounderSection />
      <ExperienceEngagementsSection />
      <ExperienceDrcSection />
      {/* <ExperienceQualificationsSection /> */}
      <ExperienceGallerySection />
      <WorkTogetherSection />
    </main>
  );
}
