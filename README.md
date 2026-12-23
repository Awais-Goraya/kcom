# K.COM — We Tell Your Story

Next.js (App Router) + TypeScript + Tailwind CSS v4 website.
Abhi theme **black & white** hai; client ke final color theme par
`src/app/globals.css` ke theme tokens change karne se poori site
re-theme ho jayegi.

## Run

```bash
npm install
npm run dev
```

Phir browser me http://localhost:3000 kholen.

Production check:

```bash
npm run build
npm run lint
```

## Project structure

Har page alag hai, aur har page ka har section apna alag component hai.
Page file (`page.tsx`) sirf sections ko import karke jodti hai — design
hamesha section component ke andar hota hai.

```text
src/
  app/
    layout.tsx            # Root layout — Header yahan lagta hai (Footer baad me)
    globals.css           # Tailwind + theme tokens + animations
    page.tsx              # Home        -> /
    about/page.tsx        # About       -> /about
    services/page.tsx     # Services    -> /services
    contact/page.tsx      # Contact     -> /contact
  components/
    layout/
      Header.tsx          # Fixed animated header (scroll glass + shrink)
      MobileMenu.tsx      # Full-screen mobile menu (staggered links)
      Footer.tsx          # (next step)
    home/
      HomeHeroSection.tsx
      # Home ke baaki sections yahan: AboutSection.tsx, ServicesSection.tsx, ...
    about/
      AboutHeroSection.tsx
    services/
      ServicesHeroSection.tsx
    contact/
      ContactHeroSection.tsx
  config/
    site.ts               # Logo, menu links, CTA — ek hi jagah se change
public/
  images/logo/
    kcom-logo-original.jpeg   # Client ka diya hua original logo
    kcom-logo-white.png       # Transparent white version (dark bg ke liye)
    kcom-logo-black.png       # Transparent black version (light bg ke liye)
```

## Naya section add karna

1. Us page ke folder me component banao, masalan
   `src/components/home/ServicesSection.tsx`
2. Page file me import karke lagao:

```tsx
import HomeHeroSection from "@/components/home/HomeHeroSection";
import ServicesSection from "@/components/home/ServicesSection";

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <ServicesSection />
    </>
  );
}
```

## Menu / theme change karna

- **Menu, logo, CTA:** `src/config/site.ts`
- **Colors:** `src/app/globals.css` ke `@theme` tokens
  (`--color-primary` sab se ahem hai — CTA, underline, progress line
  sab isi se chalte hain)

## Status

- [x] Next.js + Tailwind setup aur folder structure
- [x] Header (desktop + mobile, animations ke saath)
- [x] Final 4 pages: Home, About, Services, Contact (client content 2026-12-15)
- [x] Footer
- [ ] Client ka final color theme confirm karna (abhi black & white)
- [ ] Contact details (email/phone/address) — client file me nahi thay, form abhi front-end hai
- [ ] Hero photo ki high-resolution wali + Speaking Gallery ke liye aur apni photos


## Update 2026-12-18 — Short content

Client ko pehla content zyada laga, design pasand aaya. Nayi short file
(`website.docx`) ke mutabiq site update hai. Pages: Home, Our Services,
Our Africa, Our Experience & Leadership, Contact (Let's Work Together).
Purana About page aur lamba content (Our Vision, Speaking Gallery,
GBV section) hata diya gaya hai.

Client ki bheji hui images `public/images/gallery/` me hain (red carpet,
speaking, UNFPA badge/countries, IWDC award/certificate, newspaper
features, South Africa flag, 16 Days keynote poster) aur tourism images
`public/images/tourism/` me (Cape Town, Zanzibar beach, cultural dancers).

Abhi bhi pending: contact email (form front-end hai), theme confirmation
(black & white chal raha hai), high-resolution hero photo.
