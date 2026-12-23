import type { Metadata } from "next";
import ContactHeroSection from "@/components/contact/ContactHeroSection";
import ContactMainSection from "@/components/contact/ContactMainSection";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactMainSection />
    </>
  );
}
