import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ActionButton } from './ActionButton';
import type { Fragrance } from '../data/fragrances';

export interface CartItem {
  fragrance: Fragrance;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemove,
}: CartDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.fragrance.price * item.quantity,
    0
  );

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0A09]/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#F4ECE2]/15 bg-[#15110F] text-[#F4ECE2]"
          >
            <div className="flex items-center justify-between border-b border-[#F4ECE2]/12 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 stroke-[1.5] text-[#D4A86A]" />
                <h2 className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase tabular-nums">
                  Your Bag ({totalUnits})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-[#A0958B] transition-colors hover:text-[#F4ECE2]"
                aria-label="Close bag"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-[2rem] italic text-[#E8DDD0]">Your bag is empty.</p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#A0958B]">
                    Explore the Main Collection (₹1,199) or The Luxury Collection (₹2,499).
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <ActionButton
                      href="#main-collection"
                      variant="outline"
                      tone="dark"
                      onClick={onClose}
                      className="px-4 py-2.5"
                    >
                      Main Range
                    </ActionButton>
                    <ActionButton
                      href="#luxury-collection"
                      variant="sweep"
                      tone="dark"
                      onClick={onClose}
                      className="px-4 py-2.5"
                    >
                      Luxury Range
                    </ActionButton>
                  </div>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map(({ fragrance, quantity }) => (
                    <li
                      key={fragrance.id}
                      className="flex gap-4 border-b border-[#F4ECE2]/10 pb-6"
                    >
                      <img
                        src={fragrance.image}
                        alt={fragrance.name}
                        className="h-24 w-20 shrink-0 bg-[#1A1412] object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-mono text-[9px] tracking-[0.14em] text-[#D4A86A] uppercase">
                                {fragrance.collection === 'luxury' ? 'Luxury EDP' : 'Main Range'}
                              </p>
                              <h3 className="font-display text-2xl leading-tight font-semibold tracking-[0.015em] text-[#F4ECE2] uppercase">
                                {fragrance.name}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(fragrance.id)}
                              className="text-[#A0958B] transition-colors hover:text-[#F4ECE2]"
                              aria-label={`Remove ${fragrance.name}`}
                            >
                              <Trash2 className="h-4 w-4 stroke-[1.5]" />
                            </button>
                          </div>
                          <p className="mt-0.5 font-mono text-[10px] tabular-nums text-[#A0958B]">
                            {fragrance.volume} · {fragrance.priceFormatted} each
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#F4ECE2]/20">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(fragrance.id, -1)}
                              className="px-2.5 py-1 text-[#E8DDD0] transition-colors hover:bg-[#F4ECE2]/10"
                              aria-label={`Decrease ${fragrance.name} quantity`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 font-mono text-xs tabular-nums">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(fragrance.id, 1)}
                              className="px-2.5 py-1 text-[#E8DDD0] transition-colors hover:bg-[#F4ECE2]/10"
                              aria-label={`Increase ${fragrance.name} quantity`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-medium tabular-nums text-[#F4ECE2]">
                            ₹{(fragrance.price * quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-[#F4ECE2]/12 bg-[#0D0A09] px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#A0958B] uppercase">
                  Subtotal
                </span>
                <span className="font-mono text-xl font-medium tabular-nums text-[#F4ECE2]">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              <p className="mt-3 border border-[#F4ECE2]/12 bg-[#15110F] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#A0958B]">
                Homepage Design Preview: Checkout and payment processing are disabled in this
                client review build.
              </p>

              <ActionButton
                variant="urban"
                tone="dark"
                onClick={onClose}
                className="mt-4 w-full py-3.5"
              >
                Continue Exploring
              </ActionButton>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
