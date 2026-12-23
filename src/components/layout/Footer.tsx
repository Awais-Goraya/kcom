import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const pillars = [
  "Strategic Communications",
  "Media Production",
  "Destination Marketing",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-0 select-none whitespace-nowrap text-[15vw] font-bold uppercase leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(246,222,198,0.10)]"
      >
        K.COM
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[1.3fr_0.7fr_1fr]">
        <div>
          <Image
            src={siteConfig.logo.white}
            alt={`${siteConfig.name} — ${siteConfig.tagline}`}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            className="h-16 w-auto"
          />
          <p className="mt-6 max-w-sm leading-relaxed text-white/65">
            Connecting Africa to the World Through Stories, Strategy and
            Sustainable Partnerships.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/45">
            Pages
          </p>
          <ul className="mt-6 space-y-3">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-white/75 transition-colors duration-300 hover:text-white"
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-0 bg-white transition-all duration-300 group-hover:w-5"
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/45">
            What We Do
          </p>
          <ul className="mt-6 space-y-3 text-white/75">
            {pillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
          <Link
            href={siteConfig.cta.href}
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 hover:bg-white hover:text-black"
          >
            {siteConfig.cta.label}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-[12px] uppercase tracking-[0.22em] text-white/45 sm:flex-row sm:px-10">
          <p>
            © K-Com. All rights reserved.
          </p>
          <p>K-Com — We Tell Your Story.</p>
        </div>
      </div>
    </footer>
  );
}
