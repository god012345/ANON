import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Moon, Plus, Sun } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { LUXURY_COLLECTION, type Fragrance, type TimeOfDay } from '../data/fragrances';

interface LuxuryCollectionSectionProps {
  onSelectFragrance: (fragrance: Fragrance) => void;
  onAddToBag: (fragrance: Fragrance) => void;
}

type FilterOption = 'ALL' | TimeOfDay;

function formatSentenceQuote(text: string): string {
  const lower = text.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function LuxuryCollectionSection({
  onSelectFragrance,
  onAddToBag,
}: LuxuryCollectionSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('ALL');
  const prefersReducedMotion = useReducedMotion();

  const items =
    filter === 'ALL'
      ? LUXURY_COLLECTION
      : LUXURY_COLLECTION.filter((item) => item.dayOrEvening === filter);

  return (
    <section
      id="luxury-collection"
      className="relative overflow-hidden bg-[#080606] py-20 text-[#F4ECE2] sm:py-28 lg:py-36"
    >
      <div className="film-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Exclusive Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#D4A86A]/25 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#D4A86A] uppercase tabular-nums">
              Eau de Parfum Range · ₹2,499 · 100 ML
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.98] font-semibold tracking-[0.01em] text-[#F4ECE2] uppercase sm:text-5xl lg:text-[3.4rem]">
              The Luxury{' '}
              <span className="font-serif font-normal lowercase italic text-[#E8DDD0]">
                Collection.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-xs leading-relaxed text-[#A0958B] sm:text-sm">
              Built around quiet moments and emotional residue—fragrances that feel less like
              perfume and more like atmosphere.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter luxury fragrances by day or evening"
            className="inline-flex flex-wrap gap-2"
          >
            {(
              [
                { id: 'ALL', label: 'All Four' },
                { id: 'DAY FRAGRANCES', label: 'Day' },
                { id: 'EVENING FRAGRANCES', label: 'Evening' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`anon-btn border px-4 py-2 font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-all duration-300 ${
                    active
                      ? 'border-[#D4A86A] bg-[#D4A86A]/15 text-[#F4ECE2]'
                      : 'border-[#F4ECE2]/15 text-[#A0958B] hover:border-[#F4ECE2]/40 hover:text-[#F4ECE2]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Split Editorial Luxury Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 xl:grid-cols-2 xl:gap-10">
          {items.map((item) => {
            const isEvening = item.dayOrEvening === 'EVENING FRAGRANCES';
            return (
              <motion.article
                key={item.id}
                layout={!prefersReducedMotion}
                className={`group flex h-full flex-col overflow-hidden border bg-[#130F0D] transition-all duration-500 sm:grid sm:grid-cols-12 ${
                  isEvening
                    ? 'border-[#6E2632]/55 hover:border-[#D98A96]/60 hover:shadow-[0_0_55px_-18px_rgba(110,38,50,0.48)]'
                    : 'border-[#D4A86A]/22 hover:border-[#D4A86A]/60 hover:shadow-[0_0_55px_-18px_rgba(212,168,106,0.34)]'
                }`}
              >
                {/* Fixed-Proportion Bottle Image Column */}
                <button
                  type="button"
                  onClick={() => onSelectFragrance(item)}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1412] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A86A] sm:col-span-5 sm:aspect-auto sm:h-full sm:min-h-[410px]"
                  aria-label={`Inspect ${item.name}`}
                >
                  <img
                    src={item.image}
                    alt={`ANON ${item.name} Luxury Eau de Parfum 100ml`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080606]/65 via-transparent to-transparent"
                  />
                </button>

                {/* Refined Editorial Content Column */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:col-span-7 sm:p-9">
                  <div>
                    {/* Top Eyebrow & Price */}
                    <div className="flex items-center justify-between gap-3">
                      {isEvening ? (
                        <span className="inline-flex items-center gap-1.5 border border-[#6E2632]/75 bg-[#6E2632]/25 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#D98A96] uppercase">
                          <Moon className="h-3 w-3 stroke-[1.75]" />
                          Evening Fragrance
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-[#D4A86A] uppercase">
                          <Sun className="h-3 w-3 stroke-[1.75]" />
                          Day Fragrance
                        </span>
                      )}
                      <span className="font-mono text-xs tracking-[0.08em] text-[#E8DDD0] tabular-nums">
                        <strong className="font-medium text-[#F4ECE2]">{item.priceFormatted}</strong>
                        <span className="text-[#A0958B]"> / {item.volume}</span>
                      </span>
                    </div>

                    {/* Title & Sentence-Case Poetic Quote */}
                    <div className="mt-6">
                      <h3 className="font-display text-[2rem] leading-[1.0] font-semibold tracking-[0.015em] text-[#F4ECE2] uppercase sm:text-[2.15rem]">
                        {item.name}
                      </h3>

                      <p
                        className={`mt-3 border-l pl-3.5 font-serif text-xl leading-snug italic text-[#E8DDD0]/95 sm:text-[1.35rem] ${
                          isEvening ? 'border-[#6E2632]' : 'border-[#D4A86A]/75'
                        }`}
                      >
                        “{formatSentenceQuote(item.tagline)}”
                      </p>
                    </div>

                    {/* Clean Uncluttered Attribute Details */}
                    <div className="mt-7 space-y-4">
                      <div>
                        <span className="block font-mono text-[9px] tracking-[0.14em] text-[#A0958B] uppercase">
                          Emotional Space
                        </span>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#F4ECE2]/90">
                          {item.mood}
                        </p>
                      </div>

                      {item.feelsLike && (
                        <div>
                          <span className="block font-mono text-[9px] tracking-[0.14em] text-[#A0958B] uppercase">
                            Feels Like
                          </span>
                          <p className="mt-1 text-[13px] leading-relaxed text-[#A0958B]">
                            {item.feelsLike}
                          </p>
                        </div>
                      )}

                      {item.storyNotesSummary && (
                        <div>
                          <span className="block font-mono text-[9px] tracking-[0.14em] text-[#A0958B] uppercase">
                            Accord
                          </span>
                          <p className="mt-1 text-[13px] text-[#D4A86A]">
                            {item.storyNotesSummary}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Action Row */}
                  <div className="mt-8 flex items-center gap-3 pt-2">
                    <ActionButton
                      variant="otherworld"
                      tone="dark"
                      onClick={() => onAddToBag(item)}
                      className="flex-1 px-4 py-3.5"
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[2] transition-transform duration-300 group-hover:rotate-90" />
                      <span>Add to Bag</span>
                    </ActionButton>
                    <ActionButton
                      variant="sweep"
                      tone="dark"
                      onClick={() => onSelectFragrance(item)}
                      className="px-5 py-3.5"
                    >
                      <span>Story</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </ActionButton>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
