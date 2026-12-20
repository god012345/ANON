# ANON — *Wear Nothing. Say Everything.*

A modern, gender-fluid, emotionally expressive fragrance house showcase built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis**.

Designed around the **Nocturne Atelier** visual language — pairing **Warm Espresso** (`#0D0A09` / `#080606`), **Bone Ivory** (`#F4ECE2`), **Smoked Linen** (`#E7DAC9`), **Burnished Gold** (`#D4A86A`), and **Deep Oxblood** (`#6E2632`) with a high-fashion typographic hierarchy (**Cormorant Garamond**, **Plus Jakarta Sans**, and **IBM Plex Mono**).

---

## Fragrance Catalog

### Main Collection — `₹1,199` · `100 ml` Eau de Parfum
| Fragrance | Tagline | Mood |
| :--- | :--- | :--- |
| **LOUD** | *Loud without saying a word.* | Bold. Addictive. Night-out energy. |
| **SOMEONE** | *Feels familiar. Every time.* | Intimate. Nostalgic. Skin-close. |
| **AFTER** | *Stays after you leave.* | Sensual. Lingering. Emotional. |
| **REMEMBER** | *You won’t remember the name. You’ll remember the room.* | Warm. Cinematic. Romantic. |

### The Luxury Collection — `₹2,499` · `100 ml` Eau de Parfum
| Fragrance | Time of Day | Tagline | Emotional Space |
| :--- | :--- | :--- | :--- |
| **STILL HERE** | Day | *Lingering & comforting long after you leave.* | Comforting. Intimate. Unforgettable in silence. |
| **SECOND DATE** | Day | *You already know the feeling.* | Flirtation. Chemistry. Modern intimacy. |
| **SLOW BURN** | Evening | *Takes its time.* | Addictive. Magnetic. Controlled intensity. |
| **AFTER MIDNIGHT** | Evening | *Some nights stay.* | Mystery. Desire. After-hours energy. |

---

## Implemented Features & Sections

- **Editorial Navigation & Chrome** (`Header`, `AnnouncementBar`, `GlowingSectionDots`): Sticky header with scroll-spy active links, rotating announcement bar, mobile full-screen drawer (`Escape`-key dismissible), and a right-edge diamond section-progress indicator.
- **Hero & Kinetic Marquee** (`HeroSection`, `KineticMarquee`): Asymmetric campaign visual anchored by the geometric `ANON` SVG wordmark (`AnonWordmark`), scroll-coupled horizontal headline parallax, and continuous ribbon marquee.
- **Brand Philosophy** (`PhilosophySection`): Sticky editorial composition paired with `ScrollWordReveal` illuminated manifesto copy and key positioning stats (`Gender-Fluid`, `₹1,199`, `₹2,499`).
- **Collections Showcase** (`MainCollectionSection`, `LuxuryCollectionSection`): Responsive 4-column Main grid and 2-column Luxury editorial split cards with **All Four / Day / Evening** filtering and CSS-mask sprite dissolve hover buttons (`ActionButton`).
- **Interactive Chapter Storytelling** (`StorytellingSection`): All 8 fragrances presented in an interactive tab showcase with cross-fading bottle photography, story copy, mood/feels-like metadata, and instant **Add to Bag** / **Quick View** actions.
- **Scent Architecture & Emotional Spaces** (`ScentDiscoverySection`): Interactive Main Collection tab switcher revealing the 3-tier **Top / Middle / Base Notes** pyramid, followed by the 4-card Luxury Emotional Spaces guide.
- **Nocturnal Campaign Finale** (`CampaignSection`): Split-column editorial frame centering the rain-lit urban campaign photography.
- **Product Quick View & Shopping Bag** (`FragranceModal`, `CartDrawer`): Accessible modal dialogs with scent notes, quantity controls, slide-over shopping bag drawer, live `tabular-nums` INR subtotaling, and toast feedback.
- **Dispatch Form** (`Footer`): Client-side validated email subscription preview with inline accessible error states (`aria-invalid`, `role="alert"`).
- **Motion & Accessibility**: Respects `prefers-reduced-motion` via Framer Motion `<MotionConfig reducedMotion="user">` and disables smooth-wheel hijacking in `Lenis` when reduced motion is requested or overlays are open.

> **Preview Scope Note:** Checkout/payment processing in `CartDrawer` and Private Dispatch submission in `Footer` operate as client-side design previews only; no backend e-commerce API or payment gateway is connected in this repository.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) (`^19.3.1`) + [TypeScript](https://www.typescriptlang.org/) (`~7.0.2`)
- **Build Tool:** [Vite](https://vite.dev/) (`^8.4.0`) + `@vitejs/plugin-react` (`^6.3.1`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`^4.3.5` via `@tailwindcss/vite`)
- **Animation & Smooth Scroll:** [Framer Motion](https://www.framer.com/motion/) (`^15.0.1`), [Lenis](https://lenis.darkroom.engineering/) (`^1.3.30`)
- **Icons:** [Lucide React](https://lucide.dev/) (`^1.89.0`)
- **Typography:** Google Fonts — `Cormorant Garamond`, `Plus Jakarta Sans`, `IBM Plex Mono`

---

## Project Structure

```text
├── index.html                          # Entry HTML, SEO/OG metadata, Google Fonts
├── package.json                        # Scripts & dependencies
├── tsconfig.json                       # Strict TypeScript config
├── vite.config.ts                      # Vite + React + Tailwind v4 plugin setup
├── public/
│   ├── favicon.svg                     # ANON monogram favicon
│   ├── robots.txt                      # Search crawler directives
│   ├── images/                         # Optimized bottle & editorial campaign JPEGs
│   └── masks/                          # Button CSS-mask sprite asset
└── src/
    ├── App.tsx                         # Root layout, Lenis setup, cart & modal state
    ├── main.tsx                        # React 19 entry point
    ├── index.css                       # @theme color/font tokens & animation helpers
    ├── data/
    │   └── fragrances.ts               # Verbatim brand constants & fragrance catalog
    └── components/
        ├── ActionButton.tsx
        ├── AnnouncementBar.tsx
        ├── AnonWordmark.tsx
        ├── CampaignSection.tsx
        ├── CartDrawer.tsx
        ├── Footer.tsx
        ├── FragranceModal.tsx
        ├── Header.tsx
        ├── HeroSection.tsx
        ├── LuxuryCollectionSection.tsx
        ├── MainCollectionSection.tsx
        ├── PhilosophySection.tsx
        ├── ScentDiscoverySection.tsx
        ├── ScrollPrimitives.tsx
        └── StorytellingSection.tsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```
