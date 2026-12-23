import type { Metadata } from "next";
import AfricaHeroSection from "@/components/africa/AfricaHeroSection";
import AfricaStorySection from "@/components/africa/AfricaStorySection";
import AfricaIntraTravelSection from "@/components/africa/AfricaIntraTravelSection";
import WorkTogetherSection from "@/components/shared/WorkTogetherSection";

export const metadata: Metadata = { title: "Our Africa" };

/** Our Africa — short content (client file 2026-12-18). */
export default function OurAfricaPage() {
  return (
    <main>
      <AfricaHeroSection />
      <AfricaStorySection />
      <AfricaIntraTravelSection />
      <WorkTogetherSection />
    </main>
  );
}
