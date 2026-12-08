import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnonWordmark } from './AnonWordmark';
import { AnnouncementBar } from './AnnouncementBar';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onMobileMenuChange?: (open: boolean) => void;
}

const NAV_LINKS = [
  { id: 'philosophy', label: 'Philosophy', href: '#philosophy' },
  { id: 'main-collection', label: 'Main', href: '#main-collection' },
  { id: 'luxury-collection', label: 'Luxury', href: '#luxury-collection' },
  { id: 'storytelling', label: 'Stories', href: '#storytelling' },
  { id: 'scent-discovery', label: 'Notes', href: '#scent-discovery' },
];

export function Header({ cartCount, onOpenCart, onMobileMenuChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = NAV_LINKS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNavId(entry.target.id);
          }
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));

    const handleTopCheck = () => {
      if (window.scrollY < 260) {
        setActiveNavId('');
      }
    };
    window.addEventListener('scroll', handleTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopCheck);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    onMobileMenuChange?.(mobileOpen);
    if (!mobileOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [mobileOpen, onMobileMenuChange]);

  const linkClass = (isActive: boolean) =>
    `group relative py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors duration-300 ${
      scrolled ? '' : '[text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_1px_3px_rgba(0,0,0,0.9)]'
    } ${isActive ? 'text-[#D4A86A]' : 'text-[#F4ECE2]/90 hover:text-[#F4ECE2]'}`;

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D0A09]/92 shadow-[0_14px_40px_rgba(0,0,0,0.58)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <AnnouncementBar scrolled={scrolled} />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:h-[72px] sm:px-8 lg:px-12">
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center justify-center p-1 text-[#F4ECE2] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] transition-opacity hover:opacity-75 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A86A]"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.slice(0, 3).map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <a key={item.href} href={item.href} className={linkClass(isActive)}>
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-[#D4A86A] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <a
            href="#top"
            className={`text-[#F4ECE2] transition-opacity duration-300 hover:opacity-85 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A86A] ${
              scrolled ? '' : 'drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]'
            }`}
            aria-label="ANON Home"
          >
            <AnonWordmark className="h-5 w-auto sm:h-[22px]" />
          </a>

          <div className="flex items-center gap-8">
            <nav aria-label="Secondary" className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.slice(3).map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <a key={item.href} href={item.href} className={linkClass(isActive)}>
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-[#D4A86A] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onOpenCart}
              className={`group inline-flex items-center gap-2 py-1 font-mono text-[10px] tracking-[0.16em] text-[#F4ECE2] uppercase transition-colors duration-300 hover:text-[#D4A86A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A86A] ${
                scrolled
                  ? ''
                  : '[text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_1px_3px_rgba(0,0,0,0.9)]'
              }`}
              aria-label={`Open shopping bag with ${cartCount} items`}
            >
              <span className="relative inline-flex">
                <ShoppingBag className="h-4 w-4 stroke-[1.5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:-translate-y-0.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 inline-flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#D4A86A] px-1 font-mono text-[8px] leading-none font-semibold tabular-nums text-[#16110E] shadow-[0_0_8px_rgba(212,168,106,0.75)]">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className="hidden sm:inline">Bag</span>
            </button>
          </div>
        </div>

      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0D0A09] text-[#F4ECE2] lg:hidden"
          >
            <div className="flex h-16 items-center justify-between border-b border-[#F4ECE2]/10 px-5">
              <AnonWordmark className="h-5 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-[#F4ECE2] transition-opacity hover:opacity-70"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between px-6 py-10">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                    className="flex items-baseline justify-between border-b border-[#F4ECE2]/10 pb-4 font-display text-3xl font-medium tracking-[0.02em] text-[#F4ECE2] uppercase"
                  >
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3 border-t border-[#F4ECE2]/10 pt-6">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#D4A86A] uppercase">
                  WEAR NOTHING. SAY EVERYTHING.
                </p>
                <p className="font-serif text-xl italic text-[#E8DDD0]/80">
                  “I don’t wear a brand. I wear a feeling.”
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
