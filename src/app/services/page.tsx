import type { Metadata } from "next";
import ServicesHeroSection from "@/components/services/ServicesHeroSection";
import ServicesListSection from "@/components/services/ServicesListSection";
import WorkTogetherSection from "@/components/shared/WorkTogetherSection";

export const metadata: Metadata = { title: "Our Services" };

/** Our Services — short content (client file 2026-12-18). */
export default function ServicesPage() {
  return (
    <main>
      <ServicesHeroSection />
      <ServicesListSection />
      <WorkTogetherSection />
    </main>
  );
}
