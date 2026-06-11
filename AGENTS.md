# agents.md — Roadwinn Tires Inc. Website Rebuild

## 1. Project Context & Marketing Objectives

**Business:** Roadwinn Tires Inc. — a wholesale-first tire distributor based in Brampton, Ontario, Canada (2084 Steeles Ave E Unit-2, Brampton, ON L6T 5A6 | (647) 642-1455). The business sells tires ONLY. Do not reference auto repair, mechanical services, oil changes, or brakes anywhere on the site.

**Service area:** Brampton, Mississauga, Toronto, and the Greater Toronto Area (GTA).

**Two distinct audiences, in priority order:**
1. **B2B (primary):** Independent tire shops and dealers in the GTA who buy tires wholesale. Existing dealers order via an external portal (Orderspace).
2. **B2C (secondary):** Retail drivers searching for tires for their car, truck, or SUV.

**Primary conversion goals (in priority order):**
1. "Become a Dealer" application form submission (B2B lead capture).
2. "Request a Quote" form submission (B2B and B2C).
3. Click-to-call on (647) 642-1455 and WhatsApp click-to-chat.
4. Tire finder engagement (vehicle/size search started).

**Brand positioning:** Trusted GTA wholesale tire source carrying both premium brands (Michelin, Goodyear, Hankook, Kumho) and value brands (Centara, Haida, Tourador). Emphasize inventory depth, fast GTA delivery, and dealer-friendly pricing.

## 2. Technical Constraints

- **Framework:** Next.js 14+ (App Router) with React.
- **Styling:** Tailwind CSS only. No CSS-in-JS libraries, no Bootstrap, no jQuery.
- **Language:** TypeScript.
- **Rendering:** Static generation (SSG) or server components for all marketing pages. No client-side rendering for primary content (SEO requirement).
- **Images:** Use `next/image` for every image. All images must have explicit width/height and descriptive `alt` text.
- **Fonts:** Use `next/font` with a self-hosted Google font. No render-blocking font links.
- **Forms:** Frontend only. Wire forms to a stub `onSubmit` handler that console-logs the payload and shows a success state. Do NOT integrate a real backend, database, or email service.
- **Third-party integrations (link/embed only, do not rebuild):**
  - Tire finder: render a clearly marked placeholder component `<TireConnectEmbed />` (a styled container with a comment indicating where the TireConnect widget script will be injected). Do not attempt to call any TireConnect API.
  - Dealer login: an external link to `https://roadwinntiresinc.orderspace.com/` opening in a new tab. Do not build a login form or auth system.
- **Performance targets:** Lighthouse 90+ on Performance, SEO, Accessibility, Best Practices. LCP under 2.0s on simulated mobile.

## 3. Core User Flow & Pages

**Global header (all pages):** Logo (left) · Nav: Home, Shop Tires, Brands, Wholesale/Dealers, Rebates & Deals, About, Contact · Persistent "Dealer Login" button (links to Orderspace) · Click-to-call phone number · Sticky on scroll · Hamburger menu below 768px.

**Global footer (all pages):** NAP block (name, address, phone, email, hours: Mon–Fri 9:30 AM–6:30 PM, Sat 9:30 AM–5:00 PM, Sun Closed) · Quick links · Embedded Google Map placeholder · Social links · Copyright, Privacy, Terms, Accessibility links.

**Pages:**
- `/` **Home** — Split hero with two CTAs: "Tire Shops & Dealers → Join Our Dealer Network" and "Drivers → Find Tires for Your Vehicle." Below: TireConnect placeholder section, brand logo strip (all 7 brands), "Why Roadwinn" trust section (inventory depth, GTA delivery, years in business), current rebates teaser, Google reviews placeholder section, final CTA banner.
- `/shop-tires` **Shop Tires** — TireConnect embed placeholder front and center, plus a "How to read your tire size" educational section with sidewall/door-jamb illustration placeholders. Links to commercial tires section.
- `/brands` **Brands** — Grid of all brands split into "Premium" (Michelin, Goodyear, Hankook, Kumho) and "Value" (Centara, Haida, Tourador). Each card links to `/brands/[slug]`.
- `/brands/[slug]` **Brand detail** — One statically generated page per brand: brand overview copy, tire category list (all-season, winter, performance, light truck), and a "Request a Quote for [Brand]" CTA.
- `/wholesale` **Wholesale / Become a Dealer** — The most important B2B page. Sections: dealer program benefits, GTA delivery coverage, how it works (3 steps), "Become a Dealer" application form (fields: business name, contact name, phone, email, city, business type, message), and a prominent "Existing dealer? Log in" link to Orderspace.
- `/rebates` **Rebates & Deals** — Card grid of current manufacturer rebates (Goodyear $80, Hankook $100, Kumho $60, Michelin $100) with outbound links and expiry placeholders.
- `/about` **About** — Company story, warehouse/team photo placeholders, service-area statement (Brampton, Mississauga, Toronto, GTA), values.
- `/contact` **Contact** — Quote request form (name, phone, email, tire size or vehicle, quantity, message), NAP block, hours, Google Map embed placeholder, WhatsApp CTA.
- `/tire-guides` **Tire Guides (blog index)** — List layout with 3 seeded example articles: "Winter Tires in Ontario: What Drivers Need to Know," "How to Read Your Tire Size," "All-Season vs. All-Weather Tires in Canada." Each at `/tire-guides/[slug]` with proper article layout.
- Custom `404` page with links back to Home and Shop Tires.

**Primary user flows:**
1. Dealer: Home hero → /wholesale → submits application form (success state).
2. Driver: Home hero → /shop-tires → engages tire finder → /contact quote form or click-to-call.
3. Existing dealer: Header "Dealer Login" → Orderspace (external).

## 4. UI/UX & Design Vibe

- **Vibe:** Modern, industrial, trustworthy. Bold and confident, not playful. Think clean distributor/logistics brand, not a generic template tire shop.
- **Color palette:**
  - Primary: deep charcoal `#1A1A1A` (headers, hero backgrounds).
  - Accent: safety yellow `#FFC107` (primary CTAs, highlights) — high contrast against charcoal.
  - Secondary accent: red `#D32F2F` used sparingly (rebate badges, urgency tags only).
  - Neutrals: white `#FFFFFF`, light gray `#F5F5F5` section backgrounds, mid gray `#6B7280` body text on light.
- **Typography:** Headings: a bold condensed/industrial sans (e.g., "Barlow Condensed" or "Oswald"), uppercase for H1/H2. Body: a clean readable sans (e.g., "Inter"), 16px base, 1.6 line height.
- **Spacing:** Generous whitespace. Section vertical padding `py-16` md+ / `py-10` mobile. Max content width `max-w-7xl mx-auto px-4`. Consistent 8px spacing scale (Tailwind defaults).
- **Components:** Large tappable CTA buttons (min 44px height), rounded-md corners (no pill buttons), subtle shadows only, card hover states with slight lift.
- **Mobile responsiveness:** Mobile-first. Breakpoints at `sm/md/lg/xl` Tailwind defaults. Hamburger nav below `md`. Sticky bottom bar on mobile with two buttons: "Call Now" and "Get a Quote." All grids collapse to single column on mobile. Test all forms at 375px width.

## 5. SEO & Marketing Non-Negotiables

- **Semantic HTML:** Exactly one `<h1>` per page. Logical H2/H3 hierarchy. Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` landmarks. Nav links in a `<ul>`.
- **Metadata:** Use the Next.js Metadata API on every page with unique, keyword-targeted `<title>` (under 60 chars) and `<meta description>` (under 155 chars). Targets:
  - Home: "Wholesale Tire Distributor in Brampton, ON | Roadwinn Tires"
  - Wholesale: "Become a Tire Dealer | Wholesale Tires GTA | Roadwinn Tires"
  - Brand pages: "[Brand] Tires Wholesale & Retail | Brampton, ON | Roadwinn Tires"
  - Include Open Graph and Twitter card tags with image placeholders on all pages.
- **Structured data (JSON-LD):** Sitewide `LocalBusiness` (subtype `Store`) schema with name, address, geo (43.71156, -79.68614), phone, openingHoursSpecification, and areaServed (Brampton, Mississauga, Toronto). `FAQPage` schema on /shop-tires and /wholesale. `Article` schema on tire guide pages. `BreadcrumbList` on all non-home pages.
- **Images:** All via `next/image` with lazy loading (except the hero, which uses `priority`). Descriptive alt text on every image — no empty or generic alts.
- **Accessibility (WCAG 2.1 AA):** Color contrast minimum 4.5:1 for body text (verify yellow-on-charcoal CTA contrast; use dark text on yellow buttons). Visible focus states on all interactive elements. All form inputs with associated `<label>` elements. `aria-label` on icon-only buttons. Skip-to-content link. Fully keyboard-navigable nav and mobile menu.
- **URLs:** Lowercase, hyphenated, no trailing query params. Generate `sitemap.xml` and `robots.txt` via Next.js conventions.
- **Local SEO content rule:** Every page must naturally mention at least one service-area city (Brampton, Mississauga, Toronto, or GTA) in body copy.

## 6. Anti-Patterns (Strict Boundaries)

- **Do NOT** connect a real backend, database, authentication system, CMS, or email service. Forms are frontend stubs only.
- **Do NOT** build a login system or attempt to recreate the Orderspace dealer portal — it is an external link only.
- **Do NOT** call any real third-party API (TireConnect, Google Maps, Google Reviews). Use clearly structured placeholder components with code comments marking integration points.
- **Do NOT** mention auto repair, mechanical services, brakes, oil changes, or alignments anywhere. This is a tires-only business.
- **Do NOT** leave lorem ipsum or placeholder text in any headline, CTA, nav item, or hero. Write real, on-brand copy for all primary content. Placeholder text is acceptable ONLY inside clearly marked dynamic-content areas (e.g., review cards, rebate expiry dates) and must be labeled like "[Review placeholder]".
- **Do NOT** render template variables or broken placeholders (e.g., `[GEOPHONE]`-style artifacts) anywhere in output. Every visible string must be intentional.
- **Do NOT** write custom CSS files or complex custom classes when a Tailwind utility exists. A single `globals.css` for Tailwind directives and font setup only.
- **Do NOT** use client components (`"use client"`) for static content sections — only for genuinely interactive components (mobile menu, forms, accordion).
- **Do NOT** use stock UI kits with visible default styling (e.g., unstyled Material UI). The design must follow Section 4.
- **Do NOT** add a cookie banner, chat widget script, or analytics scripts — leave a commented placeholder in the root layout for GA4.
- **Do NOT** create more than one `<h1>` per page or skip heading levels.
- **Do NOT** use `<div>` with onClick as buttons — use semantic `<button>` and `<a>` elements.
