import { ArrowUpRight, Plus } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { MAIN_COLLECTION, type Fragrance } from '../data/fragrances';

interface MainCollectionSectionProps {
  onSelectFragrance: (fragrance: Fragrance) => void;
  onAddToBag: (fragrance: Fragrance) => void;
}

export function MainCollectionSection({
  onSelectFragrance,
  onAddToBag,
}: MainCollectionSectionProps) {
  return (
    <section
      id="main-collection"
      className="relative overflow-hidden bg-[#E7DAC9] py-20 text-[#16110E] sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#16110E]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#6E2632] uppercase">
              The Main Collection
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.98] font-semibold tracking-[0.01em] text-[#16110E] uppercase sm:text-5xl lg:text-[3.4rem]">
              Things You{' '}
              <span className="font-serif font-normal lowercase italic text-[#6E2632]">
                Feel Later.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#463D36] uppercase tabular-nums">
            <span>Eau de Parfum</span>
            <span className="h-1 w-1 rounded-full bg-[#6E2632]/70" aria-hidden="true" />
            <span className="font-semibold text-[#16110E]">₹1,199 · 100 ML</span>
          </div>
        </div>

        {/* 4 Individual Fragrance Campaigns */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {MAIN_COLLECTION.map((item) => (
            <article key={item.id} className="group flex h-full flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => onSelectFragrance(item)}
                  className="relative block aspect-[3/4] w-full overflow-hidden bg-[#D8C8B6] text-left transition-shadow duration-700 group-hover:shadow-[0_24px_55px_-18px_rgba(22,17,14,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16110E]"
                  aria-label={`Inspect ${item.name}`}
                >
                  <img
                    src={item.image}
                    alt={`ANON ${item.name} 100ml fragrance bottle`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Soft editorial bottom vignette on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0A09]/72 via-[#0D0A09]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex translate-y-2 items-center justify-between text-[#F4ECE2] opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
                      Quick View · Notes
                    </span>
                    <ArrowUpRight className="h-4 w-4 stroke-[1.5] text-[#D4A86A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>

                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.75rem] leading-tight font-semibold tracking-[0.015em] text-[#16110E]">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[#16110E]">
                    {item.priceFormatted}
                  </span>
                </div>

                <p className="mt-1.5 font-serif text-xl leading-snug italic text-[#3F3630]">
                  “{item.tagline}”
                </p>

                <p className="mt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#544A42] uppercase">
                  {item.mood}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2.5 border-t border-[#16110E]/12 pt-4">
                <ActionButton
                  variant="urban"
                  tone="light"
                  onClick={() => onAddToBag(item)}
                  className="flex-1 px-4 py-3"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[2]" />
                  <span>Add to Bag</span>
                </ActionButton>
                <ActionButton
                  variant="outline"
                  tone="light"
                  onClick={() => onSelectFragrance(item)}
                  className="px-3.5 py-3"
                >
                  Quick View
                </ActionButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
