"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

type MobileMenuProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

export default function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-2xl transition-[opacity,visibility] duration-500 xl:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      {/* Soft white glow — black & white theme ke andar hi depth ke liye */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-20%] h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-[-20%] h-80 w-80 rounded-full bg-white/[0.07] blur-3xl"
      />

      <nav
        aria-label="Mobile"
        className="relative flex flex-1 flex-col justify-center px-8 pt-24"
      >
        <ul className="space-y-2">
          {siteConfig.navLinks.map((link, index) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <li
                key={link.href}
                className={open ? "animate-menu-link" : "opacity-0"}
                style={{ animationDelay: `${120 + index * 80}ms` }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  tabIndex={open ? 0 : -1}
                  className={`group flex items-baseline gap-4 py-2 text-4xl font-light tracking-wide transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-xs tracking-[0.3em] text-white/40 transition-colors group-hover:text-white/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px flex-1 origin-left bg-white/30 transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <p
          className={`mt-14 text-[11px] uppercase tracking-[0.45em] text-white/40 ${
            open ? "animate-menu-link" : "opacity-0"
          }`}
          style={{ animationDelay: "560ms" }}
        >
          {siteConfig.tagline}
        </p>
      </nav>
    </div>
  );
}
