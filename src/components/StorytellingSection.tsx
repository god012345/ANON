import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { ALL_FRAGRANCES, type Fragrance } from '../data/fragrances';
import { SectionGlowAura, useSmoothScrollProgress } from './ScrollPrimitives';

interface StorytellingSectionProps {
  onAddToBag: (fragrance: Fragrance) => void;
  onSelectFragrance?: (fragrance: Fragrance) => void;
}

const STORY_EASE = [0.16, 1, 0.3, 1] as const;

function formatSentenceQuote(text: string): string {
  const lower = text.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function StorytellingSection({
  onAddToBag,
  onSelectFragrance,
}: StorytellingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [activeId, setActiveId] = useState<string>(ALL_FRAGRANCES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSmoothScrollProgress(scrollYProgress);
  const showcaseY = useTransform(smooth, [0, 1], [16, -16]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const handleHoverSelect = (id: string) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveId(id);
    }, 55);
  };

  const handleImmediateSelect = (id: string) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setActiveId(id);
  };

  const active = ALL_FRAGRANCES.find((f) => f.id === activeId) ?? ALL_FRAGRANCES[0];

  return (
    <section
      id="storytelling"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1A1412] py-20 text-[#F4ECE2] sm:py-28 lg:py-36"
    >
      <SectionGlowAura variant="dark" position="left" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: STORY_EASE }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#F4ECE2]/12 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#D4A86A] uppercase">
              Individual Stories
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.98] font-semibold tracking-[0.01em] uppercase sm:text-5xl lg:text-[3.4rem]">
              Emotional{' '}
              <span className="font-serif font-normal lowercase italic text-[#E8DDD0]">
                Residue.
              </span>
            </h2>
          </div>

          <p className="font-mono text-[10px] tracking-[0.14em] text-[#A0958B] uppercase">
            Hover or Click a Chapter
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Smooth Gliding Chapter Selector */}
          <div className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="Select a fragrance story"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
            >
              {ALL_FRAGRANCES.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onMouseEnter={() => handleHoverSelect(item.id)}
                    onFocus={() => handleImmediateSelect(item.id)}
                    onClick={() => handleImmediateSelect(item.id)}
                    className={`group relative flex shrink-0 cursor-pointer items-center justify-between gap-4 border px-4 py-3 text-left transition-colors duration-300 lg:border-x-0 lg:border-t-0 lg:border-b lg:border-[#F4ECE2]/10 lg:px-4 lg:py-4 ${
                      isSelected
                        ? 'border-[#D4A86A] text-[#F4ECE2]'
                        : 'border-[#F4ECE2]/12 text-[#A0958B] hover:text-[#E8DDD0]'
                    }`}
                  >
                    {/* Gliding background highlight */}
                    {isSelected && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'story-active-bg'}
                        transition={{ duration: 0.35, ease: STORY_EASE }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#130F0D]"
                      />
                    )}

                    {/* Gliding bronze left indicator bar */}
                    {isSelected && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'story-active-indicator'}
                        transition={{ duration: 0.35, ease: STORY_EASE }}
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 left-0 hidden w-[2px] bg-[#D4A86A] lg:block"
                      />
                    )}

                    <div className="relative z-10">
                      <span className="block font-mono text-[9px] tracking-[0.14em] text-[#D4A86A]/85 uppercase">
                        {item.collection === 'luxury' ? 'Luxury EDP' : 'Main'}
                      </span>
                      <span className="font-display mt-0.5 block text-lg font-medium tracking-[0.02em] uppercase sm:text-xl">
                        {item.name}
                      </span>
                    </div>

                    <ArrowRight
                      className={`relative z-10 hidden h-4 w-4 stroke-[1.5] transition-all duration-300 lg:block ${
                        isSelected
                          ? 'translate-x-0 text-[#D4A86A]'
                          : '-translate-x-1.5 opacity-0 group-hover:translate-x-0 group-hover:opacity-70'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Story Editorial Feature (Stacked GPU Image Dissolve + Fixed Min-Height) */}
          <motion.div
            role="tabpanel"
            aria-label={active.name}
            style={prefersReducedMotion ? undefined : { y: showcaseY }}
            className="will-change-transform lg:col-span-8"
          >
            <div className="grid min-h-[540px] grid-cols-1 gap-8 border border-[#F4ECE2]/12 bg-[#0D0A09] p-6 shadow-[0_0_55px_-22px_rgba(212,168,106,0.28)] sm:grid-cols-12 sm:p-10">
              {/* Pre-stacked Bottle Crossfade Frame (never flashes or pops) */}
              <div className="sm:col-span-5">
                <button
                  type="button"
                  onClick={() => onSelectFragrance?.(active)}
                  className="group relative block aspect-[3/4] w-full overflow-hidden bg-[#130F0D] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A86A]"
                  aria-label={`Open full details for ${active.name}`}
                >
                  {ALL_FRAGRANCES.map((item) => {
                    const isCurrent = item.id === active.id;
                    return (
                      <motion.img
                        key={item.id}
                        src={item.image}
                        alt={`ANON ${item.name}`}
                        decoding="async"
                        initial={false}
                        animate={
                          prefersReducedMotion
                            ? { opacity: isCurrent ? 1 : 0 }
                            : {
                                opacity: isCurrent ? 1 : 0,
                                scale: isCurrent ? 1 : 1.04,
                              }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.45,
                          ease: STORY_EASE,
                        }}
                        className={`absolute inset-0 h-full w-full object-cover object-center will-change-transform transition-transform duration-700 ease-out ${
                          isCurrent ? 'z-10 group-hover:scale-[1.03]' : 'z-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}
                </button>
              </div>

              {/* Smooth Overlapping Editorial Copy */}
              <div className="flex flex-col justify-between sm:col-span-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: STORY_EASE }}
                    className="flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase tabular-nums">
                        <span className="text-[#D4A86A]">
                          {active.collectionLabel}
                          {active.dayOrEvening
                            ? ` · ${active.dayOrEvening === 'EVENING FRAGRANCES' ? 'Evening' : 'Day'}`
                            : ''}
                        </span>
                        <span className="text-[#E8DDD0]">
                          {active.priceFormatted} · {active.volume}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-4xl leading-[1.0] font-semibold tracking-[0.015em] text-[#F4ECE2] uppercase sm:text-[2.75rem]">
                        {active.name}
                      </h3>
                      <p className="mt-2.5 border-l border-[#D4A86A]/75 pl-3.5 font-serif text-xl italic text-[#E8DDD0] sm:text-[1.4rem]">
                        “{formatSentenceQuote(active.tagline)}”
                      </p>

                      <div className="editorial-rule my-6" />

                      <div className="max-w-[52ch] space-y-3.5 text-sm leading-[1.75] text-[#E8DDD0]/85">
                        {active.story.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 space-y-5 border-t border-[#F4ECE2]/10 pt-5">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.14em] text-[#A0958B] uppercase">
                            {active.collection === 'luxury' ? 'Emotional Space' : 'Mood'}
                          </p>
                          <p className="mt-1 text-xs text-[#F4ECE2]">{active.mood}</p>
                        </div>
                        {active.feelsLike && (
                          <div>
                            <p className="font-mono text-[9px] tracking-[0.14em] text-[#A0958B] uppercase">
                              Feels Like
                            </p>
                            <p className="mt-1 font-serif text-lg italic text-[#E8DDD0]">
                              {active.feelsLike}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <ActionButton
                          variant="urban"
                          tone="dark"
                          onClick={() => onAddToBag(active)}
                          className="w-full px-6 py-3.5 sm:w-auto"
                        >
                          <Plus className="h-3.5 w-3.5 stroke-[2]" />
                          <span>
                            Add {active.name} — {active.priceFormatted}
                          </span>
                        </ActionButton>

                        {onSelectFragrance && (
                          <ActionButton
                            variant="outline-hover"
                            tone="dark"
                            onClick={() => onSelectFragrance(active)}
                            className="w-full px-5 py-3.5 sm:w-auto"
                          >
                            <span>Quick View</span>
                            <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </ActionButton>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
