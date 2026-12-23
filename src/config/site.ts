/**
 * Central site configuration.
 *
 * Menu, logo aur CTA yahin se change honge — header / mobile menu
 * dono isi file ko use karte hain, taake client ke final menu par
 * sirf ek jagah edit karna pare.
 */
export const siteConfig = {
  name: "K.COM",
  tagline: "We Tell Your Story",
  logo: {
    white: "/images/logo/kcom-logo-white.png",
    black: "/images/logo/kcom-logo-black.png",
    original: "/images/logo/kcom-logo-original.jpeg",
    width: 1142,
    height: 402,
  },
  // Short content (client file 2026-12-18) ke pages:
  // Home, Our Services, Our Africa, Our Experience & Leadership, Contact.
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Our Africa", href: "/our-africa" },
    { label: "Experience", href: "/experience" },
  ],
  cta: {
    label: "Contact Us",
    href: "/contact",
  },
} as const;

export type NavLink = (typeof siteConfig.navLinks)[number];
