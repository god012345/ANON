import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { AnonWordmark } from './AnonWordmark';
import { BRAND_CONSTANTS, LUXURY_COLLECTION, MAIN_COLLECTION, type Fragrance } from '../data/fragrances';

interface FooterProps {
  onSelectFragrance: (fragrance: Fragrance) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer({ onSelectFragrance }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#F4ECE2]/12 bg-[#0D0A09] pt-20 pb-12 text-[#F4ECE2] sm:pt-24">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-12 border-b border-[#F4ECE2]/12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AnonWordmark className="h-9 w-auto text-[#F4ECE2]" />
            <p className="mt-5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#D4A86A] uppercase">
              {BRAND_CONSTANTS.tagline}
            </p>
            <p className="mt-4 max-w-sm font-serif text-xl italic text-[#E8DDD0]/80">
              {BRAND_CONSTANTS.personaQuote}
            </p>

            <div className="mt-8 max-w-md">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#E8DDD0] uppercase">
                Private Dispatch
              </p>

              {subscribed ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 inline-flex items-center gap-2 border border-[#D4A86A]/50 bg-[#15110F] px-4 py-3 text-xs text-[#E8DDD0]"
                >
                  <Check className="h-4 w-4 text-[#D4A86A]" />
                  <span>Thank you. Noted for this client preview.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-3">
                  <div className="flex">
                    <label htmlFor="anon-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="anon-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      aria-invalid={error ? 'true' : 'false'}
                      aria-describedby={error ? 'anon-newsletter-error' : undefined}
                      placeholder="Enter your email"
                      className={`w-full border bg-[#15110F] px-4 py-3 text-xs text-[#F4ECE2] placeholder:text-[#A0958B] focus:outline-none ${
                        error
                          ? 'border-[#D9776C] focus:border-[#D9776C]'
                          : 'border-[#F4ECE2]/20 focus:border-[#D4A86A]'
                      }`}
                    />
                    <ActionButton
                      type="submit"
                      variant="urban"
                      tone="dark"
                      ariaLabel="Join dispatch"
                      className="shrink-0 border-l-0 px-5"
                    >
                      <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                    </ActionButton>
                  </div>
                  {error && (
                    <p
                      id="anon-newsletter-error"
                      role="alert"
                      className="mt-2 font-mono text-[10px] tracking-[0.08em] text-[#E5988E]"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#A0958B] uppercase">
                Explore
              </p>
              <ul className="mt-5 space-y-3 text-xs text-[#E8DDD0]/80">
                <li>
                  <a href="#philosophy" className="transition-colors hover:text-[#D4A86A]">
                    Philosophy
                  </a>
                </li>
                <li>
                  <a href="#main-collection" className="transition-colors hover:text-[#D4A86A]">
                    Main Collection
                  </a>
                </li>
                <li>
                  <a href="#luxury-collection" className="transition-colors hover:text-[#D4A86A]">
                    Luxury Collection
                  </a>
                </li>
                <li>
                  <a href="#storytelling" className="transition-colors hover:text-[#D4A86A]">
                    Stories
                  </a>
                </li>
                <li>
                  <a href="#scent-discovery" className="transition-colors hover:text-[#D4A86A]">
                    Notes
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#A0958B] uppercase tabular-nums">
                Main · ₹1,199
              </p>
              <ul className="mt-5 space-y-3 text-xs text-[#E8DDD0]/80">
                {MAIN_COLLECTION.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectFragrance(item)}
                      className="text-left transition-colors hover:text-[#D4A86A]"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#A0958B] uppercase tabular-nums">
                Luxury · ₹2,499
              </p>
              <ul className="mt-5 space-y-3 text-xs text-[#E8DDD0]/80">
                {LUXURY_COLLECTION.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectFragrance(item)}
                      className="text-left transition-colors hover:text-[#D4A86A]"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[10px] tracking-[0.12em] text-[#A0958B] uppercase sm:flex-row sm:items-center">
          <p>ANON™ — Wear Nothing. Say Everything.</p>
          <p>Homepage Design Preview · 100 ml Eau de Parfum</p>
        </div>
      </motion.div>
    </footer>
  );
}
