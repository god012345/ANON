import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { BRAND_CONSTANTS } from '../data/fragrances';
import { SectionGlowAura, useSmoothScrollProgress } from './ScrollPrimitives';

export function CampaignSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSmoothScrollProgress(scrollYProgress);
  const imageScale = useTransform(smooth, [0, 0.5, 1], [1.04, 1.01, 1.0]);
  const leftY = useTransform(smooth, [0, 1], [16, -16]);
  const rightY = useTransform(smooth, [0, 1], [-12, 16]);

  return (
    <section
      id="campaign"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080606] text-[#F4ECE2]"
    >
      <div className="relative min-h-[82vh] w-full overflow-hidden sm:min-h-[90vh]">
        <SectionGlowAura variant="dark" position="center" />

        {/* Full-bleed background anchored at top so subject's head is never cropped */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: imageScale, transformOrigin: '50% 8%' }
          }
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/campaign-editorial.jpg"
            alt="ANON nocturnal urban campaign on rain-lit streets"
            className="h-full w-full object-cover object-[58%_top] sm:object-[50%_6%]"
            loading="lazy"
            decoding="async"
          />
          {/* Dual left & right edge reading scrims leaving the central figure crisp and bright */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,6,6,0.92) 0%, rgba(8,6,6,0.45) 28%, rgba(8,6,6,0.06) 44%, rgba(8,6,6,0.06) 56%, rgba(8,6,6,0.45) 72%, rgba(8,6,6,0.92) 100%), linear-gradient(180deg, rgba(8,6,6,0.45) 0%, rgba(8,6,6,0) 24%, rgba(8,6,6,0) 68%, rgba(8,6,6,0.92) 100%)',
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-[1440px] flex-col justify-between px-5 py-14 sm:min-h-[90vh] sm:px-8 sm:py-20 lg:px-12">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase">
            <span className="text-[#D4A86A] [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
              Campaign
            </span>
            <span className="hidden text-[#E8DDD0]/75 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)] sm:inline">
              Urban · Online-First · Gender-Fluid
            </span>
          </div>

          {/* Balanced Left & Right Editorial Split Framing the Centered Subject */}
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Split */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: leftY }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="will-change-transform lg:col-span-4"
            >
              <h2 className="font-display text-[clamp(1.95rem,7.8vw,3.15rem)] leading-[1.0] font-semibold tracking-[0.015em] text-[#F4ECE2] uppercase [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]">
                YOU DON’T NEED A PERSONALITY,
              </h2>

              <p className="mt-4 border-l border-[#D4A86A]/80 pl-3.5 font-serif text-xl italic text-[#E8DDD0]/95 [text-shadow:0_2px_16px_rgba(0,0,0,0.9)] sm:text-[1.35rem]">
                {BRAND_CONSTANTS.tagline}
              </p>

              <div className="mt-7">
                <ActionButton
                  href="#luxury-collection"
                  variant="otherworld"
                  tone="dark"
                  className="px-7 py-3.5"
                >
                  <span>Shop The Luxury Range</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </ActionButton>
              </div>
            </motion.div>

            {/* Open Center Lane for Centered Subject */}
            <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />

            {/* Right Split */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: rightY }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="will-change-transform lg:col-span-4 lg:text-right"
            >
              <p className="font-display text-[clamp(1.95rem,7.8vw,3.15rem)] leading-[1.0] font-semibold tracking-[0.015em] text-[#F4ECE2] uppercase [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]">
                YOUR SCENT IS{' '}
                <span className="font-serif font-normal lowercase italic text-[#D4A86A]">
                  your personality.
                </span>
              </p>

              <p className="mt-4 font-serif text-xl italic text-[#E8DDD0]/90 [text-shadow:0_2px_16px_rgba(0,0,0,0.9)] sm:text-[1.35rem] lg:border-r lg:border-[#D4A86A]/80 lg:pr-3.5">
                Not a status signal. A feeling.
              </p>

              <div className="mt-7 flex lg:justify-end">
                <ActionButton
                  href="#main-collection"
                  variant="outline-hover"
                  tone="dark"
                  className="bg-[#0D0A09]/40 px-7 py-3.5 backdrop-blur-sm"
                >
                  Shop Main Collection
                </ActionButton>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
