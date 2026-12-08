import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { AnonWordmark } from './AnonWordmark';
import { useSmoothScrollProgress } from './ScrollPrimitives';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSmoothScrollProgress(scrollYProgress);
  const imageY = useTransform(smooth, [0, 1], ['0%', '16%']);
  const imageScale = useTransform(smooth, [0, 1], [1.03, 1.14]);
  const lineLeftX = useTransform(smooth, [0, 1], ['0%', '-4%']);
  const lineRightX = useTransform(smooth, [0, 1], ['0%', '4%']);
  const signatureY = useTransform(smooth, [0, 1], ['0%', '-28%']);
  const signatureX = useTransform(smooth, [0, 1], ['0%', '6%']);
  const foregroundOpacity = useTransform(smooth, [0, 0.72], [1, 0.15]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0D0A09]"
    >
      {/* Background Campaign Image with Bottle Highlight & Scroll Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/hero-campaign.jpg"
          alt="ANON architectural glass fragrance bottle lit by warm amber rays on dark obsidian stone"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[66%_center] sm:object-[58%_center]"
        />
        {/* Focused left reading scrim + clear illuminated bottle focal zone */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(13,10,9,0.92) 0%, rgba(13,10,9,0.68) 38%, rgba(13,10,9,0.12) 66%, rgba(13,10,9,0.35) 100%), linear-gradient(180deg, rgba(13,10,9,0.72) 0%, rgba(13,10,9,0.28) 14%, rgba(13,10,9,0) 32%, rgba(13,10,9,0.9) 100%)',
          }}
        />
        {/* Subtle warm gold rim spotlight behind the hero bottle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 64% 48%, rgba(212,168,106,0.17) 0%, transparent 45%)',
          }}
        />
      </motion.div>

      {/* Editorial Foreground */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: foregroundOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-28 pb-9 sm:px-8 sm:pt-32 sm:pb-12 lg:px-12 lg:pb-14"
      >
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 flex items-center gap-3.5"
            >
              <span className="inline-block h-px w-8 bg-[#D4A86A]" />
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#D4A86A] uppercase sm:text-[11px]">
                Gender-Fluid Eau de Parfum · 100 ML
              </span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 text-[#F4ECE2]"
            >
              <AnonWordmark className="h-9 w-auto sm:h-11 md:h-12" />
            </motion.div>

            <h1 className="pb-1 text-[#F4ECE2]">
              <motion.span
                style={prefersReducedMotion ? undefined : { x: lineLeftX }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-display block text-[clamp(2.35rem,9vw,4.75rem)] leading-[0.94] font-semibold tracking-[0.02em] uppercase"
              >
                WEAR NOTHING.
              </motion.span>
              <motion.span
                style={prefersReducedMotion ? undefined : { x: lineRightX }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-0.5 block font-serif text-[clamp(2.45rem,9.2vw,4.95rem)] leading-[1.06] font-normal italic text-[#E8DDD0]"
              >
                Say Everything.
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-md text-xs leading-relaxed text-[#E8DDD0]/80 sm:text-sm"
            >
              Modern, gender-fluid fragrances designed around emotion, memory, and quiet presence.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <ActionButton href="#main-collection" variant="urban" tone="dark" className="px-7 py-3.5">
                <span>Discover the Collection</span>
                <ArrowDownRight className="h-4 w-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </ActionButton>

              <ActionButton
                href="#luxury-collection"
                variant="outline-hover"
                tone="dark"
                className="bg-[#0D0A09]/40 px-6 py-3.5 backdrop-blur-sm"
              >
                The Luxury Range
              </ActionButton>
            </motion.div>
          </div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: signatureY, x: signatureX }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="hidden text-right will-change-transform lg:col-span-4 lg:col-start-9 lg:block"
          >
            <div className="mb-3 inline-flex items-center justify-end gap-2.5">
              <span className="font-mono text-[9px] tracking-[0.16em] text-[#D4A86A] uppercase [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                Self-Expression
              </span>
              <span className="h-px w-8 bg-[#D4A86A]/85" />
            </div>

            <p className="font-serif text-[1.75rem] italic leading-snug text-[#F4ECE2] [text-shadow:0_2px_20px_rgba(0,0,0,0.95)]">
              “I don’t wear a brand.
              <span className="block text-[#E8DDD0]/90">I wear a feeling.”</span>
            </p>

            <div className="mt-5 inline-flex items-center justify-end gap-4 font-mono text-[10px] tracking-[0.14em] uppercase [text-shadow:0_2px_14px_rgba(0,0,0,0.95)]">
              <a
                href="#main-collection"
                className="text-[#E8DDD0]/85 transition-colors duration-300 hover:text-[#F4ECE2]"
              >
                Main <span className="tabular-nums text-[#F4ECE2]">₹1,199</span>
              </a>
              <span
                className="h-1 w-1 rotate-45 bg-[#D4A86A] shadow-[0_0_8px_rgba(212,168,106,0.9)]"
                aria-hidden="true"
              />
              <a
                href="#luxury-collection"
                className="text-[#E8DDD0]/85 transition-colors duration-300 hover:text-[#D4A86A]"
              >
                Luxury <span className="tabular-nums text-[#D4A86A]">₹2,499</span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
