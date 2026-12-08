import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ANNOUNCEMENTS } from '../data/fragrances';

interface AnnouncementBarProps {
  scrolled?: boolean;
}

export function AnnouncementBar({ scrolled = false }: AnnouncementBarProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      className={`overflow-hidden transition-all duration-500 ${
        scrolled
          ? 'h-0 opacity-0'
          : 'h-8 bg-transparent opacity-100'
      }`}
    >
      <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-center px-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-center font-mono text-[9px] tracking-[0.16em] text-[#E8DDD0]/85 uppercase sm:text-[10px]"
          >
            {ANNOUNCEMENTS[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
