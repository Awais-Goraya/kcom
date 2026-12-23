"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MobileMenu from "@/components/layout/MobileMenu";
import { siteConfig } from "@/config/site";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll par header glass-black ho jata hai, height shrink hoti hai,
  // aur top par thin scroll-progress line chalti hai.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(y / max, 1) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Page change par mobile menu band.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // Mobile menu open ho to background scroll lock + Escape se band.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] animate-header-drop">
        {/* Scroll progress line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-[70] h-[2px] origin-left bg-primary"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <div
          className={`relative z-[60] transition-all duration-500 ${scrolled || menuOpen
              ? "border-b border-white/10 bg-black/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              : "border-b border-transparent bg-gradient-to-b from-black/70 via-black/30 to-transparent"
            }`}
        >
          <div
            className={`mx-auto flex w-full max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-10 ${scrolled ? "py-3" : "py-5"
              }`}
          >
            {/* Logo */}
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="group shrink-0 animate-logo-in"
              onClick={() => setMenuOpen(false)}
            >
              <Image
                src={siteConfig.logo.white}
                alt={`${siteConfig.name} — ${siteConfig.tagline}`}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                preload
                fetchPriority="high"
                className={`w-auto transition-all duration-500 group-hover:scale-[1.03] ${scrolled ? "h-11 md:h-12" : "h-14 md:h-16"
                  }`}
              />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Primary" className="hidden items-center xl:flex">
              <ul className="flex items-center gap-9">
                {siteConfig.navLinks.map((link, index) => (
                  <li
                    key={link.href}
                    className="animate-fade-up"
                    style={{ animationDelay: `${200 + index * 80}ms` }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`group relative block py-2 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${isActive(link.href)
                          ? "text-white"
                          : "text-white/65 hover:text-white"
                        }`}
                    >
                      <span className="block transition-transform duration-300 group-hover:-translate-y-px">
                        {link.label}
                      </span>
                      {/* Animated underline — center se expand hoti hai */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-center bg-primary transition-transform duration-500 ease-out ${isActive(link.href)
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                          }`}
                      />
                      {/* Active dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-[9px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary transition-all duration-500 ${isActive(link.href)
                            ? "scale-100 opacity-100"
                            : "scale-0 opacity-0"
                          }`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* CTA — hover par fill slide + arrow move */}
              <Link
                href={siteConfig.cta.href}
                className="group relative ml-10 inline-flex animate-fade-up items-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-all duration-300 hover:shadow-[0_0_28px_rgba(186,59,46,0.55)]"
                style={{ animationDelay: "620ms" }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-black transition-transform duration-400 ease-out group-hover:scale-y-100"
                />
                <span className="relative transition-colors duration-300 group-hover:text-white">
                  {siteConfig.cta.label}
                </span>
                <span
                  aria-hidden="true"
                  className="relative transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                >
                  ↗
                </span>
              </Link>
            </nav>

            {/* Mobile hamburger — X me animate hota hai */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] backdrop-blur transition-colors duration-300 hover:border-white/50 hover:bg-white/10 xl:hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute h-px w-5 bg-white transition-all duration-400 ${menuOpen ? "rotate-45" : "-translate-y-[5px]"
                  }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-px bg-white transition-all duration-400 ${menuOpen ? "w-5 -rotate-45" : "w-3.5 translate-x-[3px] translate-y-[5px]"
                  }`}
              />
            </button>
          </div>
        </div>

      </header>

      {/* MobileMenu header ke bahar hai: header par animate-header-drop
        ka transform hai, jo fixed overlay ko header ki height tak
        mehdood kar deta tha — menu poori screen cover nahi karta tha
        aur page ka content peeche se nazar aata tha. */}
      <MobileMenu
        open={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
