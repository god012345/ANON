import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { ActionButton } from './ActionButton';
import type { Fragrance } from '../data/fragrances';

interface FragranceModalProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onAddToBag: (fragrance: Fragrance, quantity: number) => void;
}

const MODAL_EASE = [0.16, 1, 0.3, 1] as const;

export function FragranceModal({ fragrance, onClose, onAddToBag }: FragranceModalProps) {
  const [quantity, setQuantity] = useState(1);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setQuantity(1);
  }, [fragrance?.id]);

  useEffect(() => {
    if (!fragrance) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [fragrance, onClose]);

  const fadeSlide = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: MODAL_EASE },
        };

  return (
    <AnimatePresence>
      {fragrance && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: MODAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A09]/88 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="fragrance-modal-title"
        >
          <motion.div
            key={fragrance.id}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 24, clipPath: 'inset(6% 0% 6% 0%)' }
            }
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, clipPath: 'inset(4% 0% 4% 0%)' }
            }
            transition={{ duration: 0.48, ease: MODAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#D4A86A]/25 bg-[#15110F] text-[#F4ECE2] shadow-[0_32px_90px_rgba(0,0,0,0.85)] md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              className="sticky top-4 right-4 z-20 ml-auto inline-flex h-9 w-9 items-center justify-center border border-[#F4ECE2]/20 bg-[#0D0A09]/85 text-[#F4ECE2] transition-colors hover:border-[#D4A86A] hover:text-[#D4A86A] md:absolute"
              aria-label="Close fragrance details"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>

            {/* Left Bottle Column with Smooth Scale-In */}
            <div className="-mt-9 overflow-hidden bg-[#1A1412] md:col-span-5 md:mt-0">
              <motion.img
                src={fragrance.image}
                alt={`ANON ${fragrance.name}`}
                initial={prefersReducedMotion ? false : { scale: 1.1, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: MODAL_EASE }}
                className="h-full max-h-[400px] w-full object-cover will-change-transform md:max-h-none"
              />
            </div>

            {/* Right Editorial Details Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <motion.p
                  {...fadeSlide(0.08)}
                  className="font-mono text-[10px] tracking-[0.14em] text-[#D4A86A] uppercase"
                >
                  {fragrance.collectionLabel}
                  {fragrance.dayOrEvening ? ` · ${fragrance.dayOrEvening}` : ''}
                </motion.p>

                <motion.div
                  {...fadeSlide(0.14)}
                  className="mt-2 flex items-baseline justify-between gap-4"
                >
                  <h3
                    id="fragrance-modal-title"
                    className="font-display text-4xl leading-[0.98] font-semibold tracking-[0.015em] text-[#F4ECE2] uppercase"
                  >
                    {fragrance.name}
                  </h3>
                  <span className="font-mono text-base font-medium tabular-nums text-[#E8DDD0]">
                    {fragrance.priceFormatted}
                  </span>
                </motion.div>

                <motion.p
                  {...fadeSlide(0.18)}
                  className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#A0958B] uppercase"
                >
                  {fragrance.volume} · {fragrance.concentration}
                </motion.p>

                <motion.div {...fadeSlide(0.22)} className="relative mt-4 pl-3.5">
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.5, delay: 0.24, ease: MODAL_EASE }}
                    style={{ transformOrigin: '50% 0%' }}
                    className="absolute top-0 bottom-0 left-0 w-[2px] bg-[#D4A86A]"
                  />
                  <p className="font-serif text-[1.35rem] leading-snug italic text-[#E8DDD0]">
                    “{fragrance.tagline}”
                  </p>
                </motion.div>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#E8DDD0]/85">
                  {fragrance.story.map((line, i) => (
                    <motion.p key={i} {...fadeSlide(0.28 + i * 0.06)}>
                      {line}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-[#F4ECE2]/10 pt-5 text-xs">
                  <motion.div {...fadeSlide(0.36)}>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-[#A0958B] uppercase">
                      {fragrance.collection === 'luxury' ? 'Emotional Space' : 'Mood'}
                    </span>
                    <p className="mt-0.5 text-[#F4ECE2]">{fragrance.mood}</p>
                  </motion.div>

                  {fragrance.feelsLike && (
                    <motion.div {...fadeSlide(0.42)}>
                      <span className="font-mono text-[9px] tracking-[0.14em] text-[#A0958B] uppercase">
                        Feels Like
                      </span>
                      <p className="mt-0.5 font-serif text-lg italic text-[#E8DDD0]">
                        {fragrance.feelsLike}
                      </p>
                    </motion.div>
                  )}

                  {fragrance.scentNotes && (
                    <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                      {(
                        [
                          { title: 'Top Notes', list: fragrance.scentNotes.top },
                          { title: 'Middle Notes', list: fragrance.scentNotes.middle },
                          { title: 'Base Notes', list: fragrance.scentNotes.base },
                        ] as const
                      ).map((tier, idx) => (
                        <motion.div
                          key={tier.title}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }
                          }
                          animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                          transition={{
                            duration: 0.55,
                            delay: 0.38 + idx * 0.09,
                            ease: MODAL_EASE,
                          }}
                          className="relative overflow-hidden border border-[#F4ECE2]/12 bg-[#0D0A09] p-3.5"
                        >
                          {/* Subtle fill accent sweep inside each note box */}
                          <motion.span
                            aria-hidden="true"
                            initial={prefersReducedMotion ? false : { scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.6,
                              delay: 0.44 + idx * 0.09,
                              ease: MODAL_EASE,
                            }}
                            style={{ transformOrigin: '0% 50%' }}
                            className="absolute top-0 right-0 left-0 h-[1.5px] bg-gradient-to-r from-[#D4A86A] to-transparent"
                          />
                          <motion.div
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.45,
                              delay: 0.48 + idx * 0.09,
                              ease: MODAL_EASE,
                            }}
                          >
                            <p className="font-mono text-[9px] tracking-[0.14em] text-[#D4A86A] uppercase">
                              {tier.title}
                            </p>
                            <p className="mt-1.5 leading-relaxed text-[#E8DDD0]/90">
                              {tier.list.join(', ')}
                            </p>
                          </motion.div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <motion.div
                {...fadeSlide(0.54)}
                className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#F4ECE2]/10 pt-5"
              >
                <div className="inline-flex items-center border border-[#F4ECE2]/25 bg-[#0D0A09]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-3 text-[#E8DDD0] transition-colors hover:bg-[#F4ECE2]/10"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-4 font-mono text-xs tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3.5 py-3 text-[#E8DDD0] transition-colors hover:bg-[#F4ECE2]/10"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <ActionButton
                  variant="urban"
                  tone="dark"
                  onClick={() => {
                    onAddToBag(fragrance, quantity);
                    onClose();
                  }}
                  className="flex-1 px-6 py-3.5"
                >
                  <Plus className="h-4 w-4 stroke-[2]" />
                  <span>
                    Add to Bag — ₹{(fragrance.price * quantity).toLocaleString('en-IN')}
                  </span>
                </ActionButton>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
