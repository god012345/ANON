import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LUXURY_COLLECTION, MAIN_COLLECTION, type Fragrance } from '../data/fragrances';
import { SectionGlowAura } from './ScrollPrimitives';

interface ScentDiscoverySectionProps {
  onSelectFragrance: (fragrance: Fragrance) => void;
}

export function ScentDiscoverySection({ onSelectFragrance }: ScentDiscoverySectionProps) {
  const [selectedMainId, setSelectedMainId] = useState<string>(MAIN_COLLECTION[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeMain =
    MAIN_COLLECTION.find((item) => item.id === selectedMainId) ?? MAIN_COLLECTION[0];

  const noteTiers = [
    {
      label: 'Top Notes',
      sub: 'Opening impression',
      list: activeMain.scentNotes?.top ?? [],
      cardClass: 'border-[#16110E]/15 bg-[#FAF6F0] text-[#16110E]',
      pillClass: 'border-[#16110E]/15 bg-[#F4ECE2] text-[#16110E]',
      subColor: 'text-[#544A42]',
      accentBar: 'bg-[#D4A86A]',
    },
    {
      label: 'Middle Notes',
      sub: 'Heart on skin',
      list: activeMain.scentNotes?.middle ?? [],
      cardClass: 'border-[#16110E]/18 bg-[#E7DAC9] text-[#16110E]',
      pillClass: 'border-[#16110E]/15 bg-[#F4ECE2] text-[#16110E]',
      subColor: 'text-[#544A42]',
      accentBar: 'bg-[#6E2632]',
    },
    {
      label: 'Base Notes',
      sub: 'Lingering trail',
      list: activeMain.scentNotes?.base ?? [],
      cardClass: 'border-[#16110E] bg-[#15110F] text-[#F4ECE2]',
      pillClass: 'border-[#F4ECE2]/15 bg-[#1A1412] text-[#F4ECE2]',
      subColor: 'text-[#D4A86A]',
      accentBar: 'bg-[#D4A86A]',
    },
  ];

  return (
    <section
      id="scent-discovery"
      className="relative overflow-hidden bg-[#F4ECE2] py-20 text-[#16110E] sm:py-28 lg:py-32"
    >
      <SectionGlowAura variant="light" position="right" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-[#16110E]/15 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#544A42] uppercase">
              Scent Architecture
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.98] font-semibold tracking-[0.01em] uppercase sm:text-5xl lg:text-[3.4rem]">
              Notes &{' '}
              <span className="font-serif font-normal lowercase italic text-[#6E2632]">
                Atmosphere.
              </span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Select main fragrance scent notes"
          >
            {MAIN_COLLECTION.map((item) => {
              const active = item.id === activeMain.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedMainId(item.id)}
                  className={`anon-btn relative border px-4 py-2 font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${
                    active
                      ? 'border-[#16110E] text-[#F4ECE2]'
                      : 'border-[#16110E]/20 bg-transparent text-[#16110E] hover:border-[#16110E]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'notes-active-tab'}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-[#16110E]"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Visually Distinct 3-Layer Note Pyramid (Opening -> Heart -> Dry-Down) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMain.id}
            role="tabpanel"
            aria-label={`${activeMain.name} scent pyramid`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {noteTiers.map((tier, idx) => (
              <motion.div
                key={`${activeMain.id}-${tier.label}`}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }
                }
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative flex flex-col justify-between border p-6 transition-shadow duration-300 hover:shadow-[0_14px_38px_-16px_rgba(212,168,106,0.4)] sm:p-8 ${tier.cardClass}`}
              >
                <div>
                  <motion.div
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ transformOrigin: '0% 50%' }}
                    className={`mb-5 h-[2px] w-10 ${tier.accentBar}`}
                  />
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase">
                      {tier.label}
                    </span>
                    <span className={`font-serif text-base italic ${tier.subColor}`}>
                      {tier.sub}
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {tier.list.map((note, noteIdx) => (
                      <motion.li
                        key={note}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.16 + idx * 0.08 + noteIdx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`border px-3.5 py-1.5 font-serif text-[1.35rem] leading-snug ${tier.pillClass}`}
                      >
                        {note}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Luxury Range Emotional Atmosphere Guide (Strict PDF Data Only) */}
        <div className="mt-16 border-t border-[#16110E]/15 pt-10">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#544A42] uppercase">
              Luxury Range · Emotional Spaces
            </p>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#544A42] uppercase tabular-nums">
              Eau de Parfum · ₹2,499 · 100 ML
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LUXURY_COLLECTION.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectFragrance(item)}
                className="group flex h-full flex-col justify-between border border-[#16110E]/15 bg-[#E7DAC9]/60 p-6 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#16110E] hover:bg-[#E7DAC9]"
              >
                <div>
                  <span
                    className={`font-mono text-[9px] font-medium tracking-[0.14em] uppercase ${
                      item.dayOrEvening === 'EVENING FRAGRANCES'
                        ? 'text-[#6E2632]'
                        : 'text-[#8C5A26]'
                    }`}
                  >
                    {item.dayOrEvening === 'EVENING FRAGRANCES' ? 'Evening' : 'Day'}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-[0.015em] text-[#16110E] uppercase">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#463D36]">{item.mood}</p>
                  {item.storyNotesSummary && (
                    <p className="mt-2 font-mono text-[10px] tracking-[0.03em] text-[#544A42]">
                      {item.storyNotesSummary}
                    </p>
                  )}
                </div>
                <p className="mt-5 border-t border-[#16110E]/10 pt-3 font-serif text-lg italic text-[#463D36]">
                  {item.feelsLike}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
