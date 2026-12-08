import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';

const CHAPTERS = [
  { id: 'top', label: 'Intro', theme: 'dark' },
  { id: 'philosophy', label: 'Philosophy', theme: 'light' },
  { id: 'main-collection', label: 'Main', theme: 'light' },
  { id: 'luxury-collection', label: 'Luxury', theme: 'dark' },
  { id: 'storytelling', label: 'Stories', theme: 'dark' },
  { id: 'scent-discovery', label: 'Notes', theme: 'light' },
  { id: 'campaign', label: 'Campaign', theme: 'dark' },
] as const;

const LIGHT_SECTION_IDS = ['philosophy', 'main-collection', 'scent-discovery'] as const;

const SILK_EASE = [0.16, 1, 0.3, 1] as const;

const SCROLL_SPRING = {
  stiffness: 110,
  damping: 26,
  mass: 0.45,
} as const;

/**
 * Wraps a Framer Motion scroll progress value in physical spring damping for
 * silky, jitter-free parallax across wheel, trackpad, and touch scrolling.
 */
export function useSmoothScrollProgress(progress: MotionValue<number>) {
  return useSpring(progress, SCROLL_SPRING);
}

/**
 * Floating minimalist vector section indicator (desktop only).
 * Computes active chapter and per-dot light/dark surface contrast directly from
 * live bounding rects so dots never render dark-on-dark across section transitions.
 */
export function GlowingSectionDots() {
  const prefersReducedMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>('top');
  const [dotThemes, setDotThemes] = useState<boolean[]>(() => CHAPTERS.map(() => false));
  const [trackIsLight, setTrackIsLight] = useState<boolean>(false);

  useEffect(() => {
    let rafPending = false;

    const measure = () => {
      rafPending = false;
      const vh = window.innerHeight;
      const centerY = vh * 0.5;

      // 1. Determine active chapter cleanly
      let nextActive: string = CHAPTERS[0].id;
      if (window.scrollY < 40) {
        nextActive = 'top';
      } else if (vh + window.scrollY >= document.documentElement.scrollHeight - 24) {
        nextActive = 'campaign';
      } else {
        for (const ch of CHAPTERS) {
          const el = document.getElementById(ch.id);
          if (el && el.getBoundingClientRect().top <= centerY) {
            nextActive = ch.id;
          }
        }
      }
      setActiveId(nextActive);

      // 2. Measure exact surface behind each dot & track center
      const lightRects = LIGHT_SECTION_IDS.map((id) =>
        document.getElementById(id)?.getBoundingClientRect()
      ).filter((r): r is DOMRect => r !== undefined);

      const isYOnLight = (y: number) =>
        lightRects.some((r) => y >= r.top && y <= r.bottom);

      setTrackIsLight(isYOnLight(centerY));

      if (navRef.current) {
        const anchors = navRef.current.querySelectorAll('a');
        const nextDotThemes = Array.from(anchors).map((a) => {
          const rect = a.getBoundingClientRect();
          return isYOnLight(rect.top + rect.height * 0.5);
        });
        if (nextDotThemes.length === CHAPTERS.length) {
          setDotThemes(nextDotThemes);
        }
      }
    };

    const onScrollOrResize = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((ch) => ch.id === activeId)
  );
  const progressRatio = CHAPTERS.length > 1 ? activeIndex / (CHAPTERS.length - 1) : 0;
  const duration = prefersReducedMotion ? 0 : 0.45;

  return (
    <nav
      ref={navRef}
      aria-label="Section navigation"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center lg:flex xl:right-7"
    >
      <div className="relative flex flex-col items-center gap-3.5">
        {/* Section-locked connecting thread spanning first to last indicator center */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-[10px] bottom-[10px] left-1/2 w-px -translate-x-1/2 transition-colors duration-300 ${
            trackIsLight ? 'bg-[#16110E]/18' : 'bg-[#F4ECE2]/18'
          }`}
        >
          <motion.div
            animate={{ scaleY: progressRatio }}
            transition={{ duration, ease: SILK_EASE }}
            style={{ transformOrigin: '50% 0%' }}
            className={`h-full w-full will-change-transform transition-colors duration-300 ${
              trackIsLight
                ? 'bg-gradient-to-b from-[#16110E]/35 via-[#6E2632] to-[#16110E]'
                : 'bg-gradient-to-b from-[#D4A86A]/45 via-[#D4A86A] to-[#F4ECE2]'
            }`}
          />
        </div>

        {CHAPTERS.map((chapter, idx) => {
          const isActive = chapter.id === activeId;
          const isLightDot = dotThemes[idx] ?? false;
          const activeColor = isLightDot ? '#16110E' : '#D4A86A';
          const ringColor = isLightDot ? '#6E2632' : '#F4ECE2';
          const dotColor = isLightDot ? '#16110E' : '#F4ECE2';
          const haloColor = isLightDot
            ? 'rgba(110, 38, 50, 0.28)'
            : 'rgba(212, 168, 106, 0.5)';

          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group relative z-10 flex h-5 w-5 items-center justify-center focus:outline-none"
            >
              {/* GPU-composited soft ambient halo */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  scale: isActive ? 1.25 : 0.4,
                  opacity: isActive ? 1 : 0,
                }}
                transition={{ duration, ease: SILK_EASE }}
                style={{ backgroundColor: haloColor }}
                className="pointer-events-none absolute h-3.5 w-3.5 rotate-45 rounded-[2px] blur-[4px] will-change-transform"
              />

              <svg
                viewBox="0 0 18 18"
                className="relative h-[18px] w-[18px] overflow-visible"
                aria-hidden="true"
              >
                {/* Inactive subtle dot */}
                <motion.circle
                  cx="9"
                  cy="9"
                  r="1.75"
                  fill={dotColor}
                  initial={false}
                  animate={{
                    scale: isActive ? 0.3 : 1,
                    opacity: isActive ? 0 : 0.42,
                  }}
                  transition={{ duration, ease: SILK_EASE }}
                  style={{ transformOrigin: '9px 9px' }}
                  className="transition-opacity duration-300 group-hover:opacity-95"
                />

                {/* Active outer hairline diamond */}
                <motion.polygon
                  points="9,1.8 16.2,9 9,16.2 1.8,9"
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="1"
                  initial={false}
                  animate={{
                    scale: isActive ? 1 : 0.45,
                    opacity: isActive ? 0.9 : 0,
                  }}
                  transition={{ duration, ease: SILK_EASE }}
                  style={{ transformOrigin: '9px 9px' }}
                />

                {/* Active inner geometric diamond core */}
                <motion.polygon
                  points="9,4.6 13.4,9 9,13.4 4.6,9"
                  fill={activeColor}
                  initial={false}
                  animate={{
                    scale: isActive ? 1.15 : 0.3,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration, ease: SILK_EASE }}
                  style={{ transformOrigin: '9px 9px' }}
                />
              </svg>

              {/* Minimal hover label */}
              <span
                className={`pointer-events-none absolute right-7 translate-x-1.5 whitespace-nowrap px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${
                  isLightDot
                    ? 'bg-[#16110E] text-[#F4ECE2]'
                    : 'bg-[#F4ECE2] text-[#16110E]'
                }`}
              >
                {chapter.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

interface SectionGlowAuraProps {
  variant?: 'dark' | 'light';
  position?: 'center' | 'left' | 'right';
}

/**
 * Scroll-reactive radial luminescence optimized for smooth GPU compositing on desktop and mobile.
 */
export function SectionGlowAura({
  variant = 'dark',
  position = 'center',
}: SectionGlowAuraProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSmoothScrollProgress(scrollYProgress);
  const opacity = useTransform(smooth, [0, 0.35, 0.65, 1], [0.18, 0.92, 0.92, 0.18]);
  const scale = useTransform(smooth, [0, 0.5, 1], [0.88, 1.06, 0.88]);

  const positionClass =
    position === 'left'
      ? 'left-[-12%] top-1/2 -translate-y-1/2'
      : position === 'right'
        ? 'right-[-12%] top-1/2 -translate-y-1/2'
        : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2';

  const radialGradient =
    variant === 'dark'
      ? 'radial-gradient(circle, rgba(212,168,106,0.22) 0%, rgba(110,38,50,0.08) 45%, transparent 72%)'
      : 'radial-gradient(circle, rgba(212,168,106,0.24) 0%, rgba(244,236,226,0.45) 42%, transparent 72%)';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={prefersReducedMotion ? { opacity: 0.55 } : { opacity, scale }}
        className={`absolute h-[420px] w-[420px] rounded-full will-change-transform sm:h-[720px] sm:w-[720px] ${positionClass}`}
      >
        <div className="h-full w-full rounded-full" style={{ background: radialGradient }} />
      </motion.div>
    </div>
  );
}

interface ScrollCurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  imgClassName?: string;
}

/**
 * Editorial image container with silky scroll-driven clip-path reveal and subtle internal parallax.
 */
export function ScrollCurtainImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[3/4]',
  imgClassName = 'object-cover',
}: ScrollCurtainImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSmoothScrollProgress(scrollYProgress);
  const y = useTransform(smooth, [0, 1], ['-5%', '5%']);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.08, 1.03, 1.0]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${aspectClassName} ${className}`}>
      <motion.div
        initial={prefersReducedMotion ? false : { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.75 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.95, ease: SILK_EASE }}
        className="h-full w-full will-change-transform"
      >
        <motion.img
          src={src}
          alt={alt}
          style={prefersReducedMotion ? undefined : { y, scale }}
          className={`h-full w-full will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imgClassName}`}
          loading="lazy"
        />
      </motion.div>
    </div>
  );
}

interface ScrollWordRevealProps {
  text: string;
  accentWords?: string[];
  className?: string;
}

function ScrollWord({
  word,
  isAccent,
  progress,
  range,
}: {
  word: string;
  isAccent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [8, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`mr-[0.26em] inline-block will-change-transform ${
        isAccent ? 'italic text-[#6E2632]' : ''
      }`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Illuminates words in a spring-smoothed overlapping wave that finishes cleanly
 * by the time the manifesto centers in the viewport.
 */
export function ScrollWordReveal({
  text,
  accentWords = [],
  className = '',
}: ScrollWordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'center 0.54'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
  });

  const words = text.split(' ');
  const normalizedAccents = accentWords.map((w) => w.toLowerCase());

  if (prefersReducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const start = (idx / Math.max(1, words.length)) * 0.55;
        const end = Math.min(1, start + 0.45);
        const cleanWord = word.replace(/[.,—–]/g, '').toLowerCase();
        const isAccent = normalizedAccents.includes(cleanWord);

        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            isAccent={isAccent}
            progress={smoothProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

interface KineticMarqueeProps {
  items: string[];
  variant?: 'dark' | 'light';
}

export function KineticMarquee({ items, variant = 'dark' }: KineticMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDark = variant === 'dark';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSmoothScrollProgress(scrollYProgress);
  const parallaxTop = useTransform(smooth, [0, 1], ['2%', '-4%']);
  const repeated = [...items, ...items];

  return (
    <div
      ref={containerRef}
      className={`marquee-group relative overflow-hidden py-5 sm:py-6 ${
        isDark ? 'bg-[#090706] text-[#F4ECE2]' : 'bg-[#F4ECE2] text-[#16110E]'
      }`}
    >
      {/* Ambient warm bronze luminescence behind the ribbon */}
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 65% 110% at 50% 50%, rgba(212,168,106,0.17) 0%, rgba(110,38,50,0.06) 55%, transparent 80%)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Single Sculptural Continuous Track */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: parallaxTop }}
        className="marquee-edge-fade relative z-10 overflow-hidden"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap sm:gap-14">
          {repeated.map((phrase, idx) => {
            const styleMod = idx % 3;
            return (
              <span key={idx} className="inline-flex items-center gap-10 sm:gap-14">
                {styleMod === 0 && (
                  <span className="font-display text-2xl font-semibold tracking-[0.04em] text-[#F4ECE2] uppercase sm:text-3xl">
                    {phrase}
                  </span>
                )}
                {styleMod === 1 && (
                  <span className="font-serif text-2xl font-normal italic tracking-[0.01em] text-[#D4A86A] sm:text-[2.1rem]">
                    {phrase}
                  </span>
                )}
                {styleMod === 2 && (
                  <span className="font-display text-editorial-outline text-2xl font-semibold tracking-[0.05em] uppercase sm:text-3xl">
                    {phrase}
                  </span>
                )}

                {/* Rotating 4-point glowing star emblem */}
                <svg
                  viewBox="0 0 16 16"
                  className="animate-diamond-spin h-3.5 w-3.5 shrink-0 text-[#D4A86A] drop-shadow-[0_0_8px_rgba(212,168,106,0.85)]"
                  aria-hidden="true"
                >
                  <path
                    d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
