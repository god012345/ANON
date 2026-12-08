import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { MainCollectionSection } from './components/MainCollectionSection';
import { LuxuryCollectionSection } from './components/LuxuryCollectionSection';
import { StorytellingSection } from './components/StorytellingSection';
import { ScentDiscoverySection } from './components/ScentDiscoverySection';
import { CampaignSection } from './components/CampaignSection';
import { Footer } from './components/Footer';
import { FragranceModal } from './components/FragranceModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { GlowingSectionDots, KineticMarquee } from './components/ScrollPrimitives';
import type { Fragrance } from './data/fragrances';

export function App() {
  const [selectedFragrance, setSelectedFragrance] = useState<Fragrance | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.85,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: hash === '#top' ? 0 : -72 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedFragrance || cartOpen || mobileMenuOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedFragrance, cartOpen, mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleAddToBag = (fragrance: Fragrance, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.fragrance.id === fragrance.id);
      if (existing) {
        return prev.map((item) =>
          item.fragrance.id === fragrance.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { fragrance, quantity: qty }];
    });

    const msg =
      qty > 1
        ? `Added ${qty} × ${fragrance.name} to bag`
        : `Added ${fragrance.name} (${fragrance.priceFormatted}) to bag`;
    setToastMessage(msg);

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.fragrance.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.fragrance.id !== id));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0D0A09] text-[#F4ECE2]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-[#F4ECE2] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:tracking-[0.14em] focus:text-[#16110E] focus:uppercase"
        >
          Skip to main content
        </a>

        <GlowingSectionDots />
        <Header
          cartCount={totalCount}
          onOpenCart={() => setCartOpen(true)}
          onMobileMenuChange={setMobileMenuOpen}
        />

        <main id="main-content">
          <HeroSection />
          <KineticMarquee
            variant="dark"
            items={[
              'WEAR NOTHING. SAY EVERYTHING.',
              'Things You Feel Later.',
              'NOT A STATUS SIGNAL. A FEELING.',
              'Gender-Fluid Eau de Parfum',
            ]}
          />
          <PhilosophySection />
          <MainCollectionSection
            onSelectFragrance={setSelectedFragrance}
            onAddToBag={handleAddToBag}
          />
          <LuxuryCollectionSection
            onSelectFragrance={setSelectedFragrance}
            onAddToBag={handleAddToBag}
          />
          <StorytellingSection
            onAddToBag={handleAddToBag}
            onSelectFragrance={setSelectedFragrance}
          />
          <ScentDiscoverySection onSelectFragrance={setSelectedFragrance} />
          <CampaignSection />
        </main>

        <Footer onSelectFragrance={setSelectedFragrance} />

        <FragranceModal
          fragrance={selectedFragrance}
          onClose={() => setSelectedFragrance(null)}
          onAddToBag={handleAddToBag}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemove={handleRemoveItem}
        />

        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed right-5 bottom-5 z-50 flex items-center gap-3 border border-[#D4A86A]/40 bg-[#0D0A09]/95 px-5 py-3.5 font-mono text-[10px] tracking-[0.12em] text-[#F4ECE2] uppercase shadow-2xl backdrop-blur-md"
            >
              <Check className="h-4 w-4 shrink-0 text-[#D4A86A]" />
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="ml-2 shrink-0 border-b border-[#D4A86A] font-medium text-[#D4A86A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A86A]"
              >
                View Bag
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
