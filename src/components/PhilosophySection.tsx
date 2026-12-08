import { motion, useReducedMotion } from 'framer-motion';
import { ScrollCurtainImage, ScrollWordReveal, SectionGlowAura } from './ScrollPrimitives';

export function PhilosophySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="philosophy"
      className="relative overflow-hidden bg-[#F4ECE2] py-14 text-[#16110E] sm:py-16 lg:py-20"
    >
      <SectionGlowAura variant="light" position="left" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Image Column */}
          <div className="flex flex-col lg:col-span-5">
            <ScrollCurtainImage
              src="/images/philosophy-editorial.jpg"
              alt="Sunlit linen curtains and clear glass perfume bottle on travertine"
              aspectClassName="aspect-[5/4] lg:aspect-[1/1] lg:max-h-[440px]"
              imgClassName="object-cover object-[50%_65%]"
              className="bg-[#E7DAC9] shadow-[0_24px_60px_-24px_rgba(22,17,14,0.22)]"
            />
            <div className="mt-4 flex items-center justify-between border-t border-[#16110E]/15 pt-3 font-mono text-[10px] tracking-[0.14em] text-[#544A42] uppercase">
              <span>Emotionally Premium</span>
              <span>Without Trying Too Hard</span>
            </div>
          </div>

          {/* Right Scroll-Illuminated Manifesto */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:pl-6">
            <div>
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65 }}
                className="mb-5 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#6E2632]/75" />
                <h2 className="font-mono text-[10px] tracking-[0.18em] text-[#544A42] uppercase">
                  Philosophy
                </h2>
              </motion.div>

              <ScrollWordReveal
                text="Fragrances that feel less like perfume and more like atmosphere. Fragments, memories, late-night thoughts — self-expression, never a status signal."
                accentWords={['atmosphere', 'self-expression']}
                className="font-serif text-[1.7rem] leading-[1.18] font-normal tracking-[-0.005em] text-[#16110E] sm:text-[2.45rem] lg:text-[2.85rem]"
              />

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#463D36]">
                Luxury can feel too stuffy; mass fragrance feels too generic. ANON creates
                emotional stickiness—stories built around the things someone felt but never said.
              </p>
            </div>

            <div className="mt-8">
              <div className="editorial-rule-dark mb-6" />

              <div className="grid grid-cols-1 gap-5 min-[380px]:grid-cols-3 sm:gap-8">
                {[
                  { label: 'Positioning', value: 'Gender-Fluid' },
                  { label: 'Main · 100 ML', value: '₹1,199' },
                  { label: 'Luxury · 100 ML', value: '₹2,499' },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`border-l pl-3.5 ${
                      idx === 0 ? 'border-[#6E2632]/70' : 'border-[#D4A86A]'
                    }`}
                  >
                    <p className="font-mono text-[9px] tracking-[0.14em] text-[#544A42] uppercase">
                      {stat.label}
                    </p>
                    <p className="font-display mt-1.5 text-lg font-semibold tracking-[0.01em] text-[#16110E] tabular-nums sm:text-xl">
                      {stat.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
