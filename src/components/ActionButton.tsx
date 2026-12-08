import { type MouseEvent, type ReactNode } from 'react';

export type ActionButtonVariant = 'urban' | 'outline' | 'outline-hover' | 'sweep' | 'otherworld';
export type ActionButtonTone = 'dark' | 'light';

interface BaseProps {
  variant?: ActionButtonVariant;
  tone?: ActionButtonTone;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

export type ActionButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Reusable luxury CTA supporting CSS-mask sprite dissolves, GPU sweeps, and hover shimmer,
 * aligned to ANON's Warm Espresso, Bone Ivory, Burnished Gold, and Deep Oxblood palette.
 */
export function ActionButton(props: ActionButtonProps) {
  const {
    variant = 'urban',
    tone = 'dark',
    className = '',
    children,
    ariaLabel,
  } = props;

  const handleInteract = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.setAttribute('data-interacted', 'true');
  };

  const isDark = tone === 'dark';

  const baseSurface = (() => {
    if (variant === 'urban') {
      return isDark
        ? 'border border-[#F4ECE2] bg-[#D4A86A] text-[#16110E] hover:border-[#D4A86A]'
        : 'border border-[#16110E] bg-[#6E2632] text-[#F4ECE2] hover:border-[#6E2632]';
    }
    if (variant === 'outline' || variant === 'outline-hover') {
      return isDark
        ? 'border border-[#F4ECE2]/35 bg-transparent text-[#F4ECE2] hover:border-[#F4ECE2]'
        : 'border border-[#16110E]/30 bg-transparent text-[#16110E] hover:border-[#16110E]';
    }
    if (variant === 'sweep') {
      return isDark
        ? 'border border-[#D4A86A]/45 bg-transparent text-[#E8DDD0] hover:border-[#F4ECE2]'
        : 'border border-[#16110E]/25 bg-transparent text-[#16110E] hover:border-[#16110E]';
    }
    return isDark
      ? 'border border-[#F4ECE2] bg-[#F4ECE2] text-[#16110E] hover:border-[#D4A86A] hover:shadow-[0_10px_32px_-8px_rgba(212,168,106,0.58)]'
      : 'border border-[#16110E] bg-[#16110E] text-[#F4ECE2] hover:border-[#D4A86A] hover:shadow-[0_10px_32px_-8px_rgba(212,168,106,0.45)]';
  })();

  const sharedClass = `anon-btn ${
    variant === 'otherworld' ? 'anon-btn-otherworld' : ''
  } group inline-flex items-center justify-center font-mono text-[10px] font-medium tracking-[0.16em] uppercase select-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${baseSurface} ${className}`;

  const innerContent = (
    <>
      {variant === 'urban' && (
        <>
          <span className="relative z-0 inline-flex items-center justify-center gap-2.5">
            {children}
          </span>
          <span
            aria-hidden="true"
            className={`anon-mask-urban pointer-events-none absolute inset-0 z-10 inline-flex items-center justify-center gap-2.5 ${
              isDark ? 'bg-[#F4ECE2] text-[#16110E]' : 'bg-[#16110E] text-[#F4ECE2]'
            }`}
          >
            {children}
          </span>
        </>
      )}

      {(variant === 'outline' || variant === 'outline-hover') && (
        <>
          <span className="relative z-0 inline-flex items-center justify-center gap-2.5">
            {children}
          </span>
          <span
            aria-hidden="true"
            className={`${
              variant === 'outline-hover' ? 'anon-mask-outline-hover' : 'anon-mask-outline'
            } pointer-events-none absolute inset-0 z-10 inline-flex items-center justify-center gap-2.5 ${
              isDark ? 'bg-[#F4ECE2] text-[#16110E]' : 'bg-[#16110E] text-[#F4ECE2]'
            }`}
          >
            {children}
          </span>
        </>
      )}

      {variant === 'sweep' && (
        <>
          <span className="relative z-0 inline-flex items-center justify-center gap-2.5">
            {children}
          </span>
          <span
            aria-hidden="true"
            className={`anon-mask-sweep pointer-events-none absolute inset-0 z-10 inline-flex items-center justify-center gap-2.5 ${
              isDark ? 'bg-[#F4ECE2] text-[#16110E]' : 'bg-[#16110E] text-[#F4ECE2]'
            }`}
          >
            {children}
          </span>
        </>
      )}

      {variant === 'otherworld' && (
        <>
          <span className="relative z-0 inline-flex items-center justify-center gap-2.5">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="anon-otherworld-fill pointer-events-none absolute inset-0 z-10 inline-flex items-center justify-center gap-2.5 bg-[#D4A86A] text-[#16110E]"
          >
            {children}
          </span>
          <span
            aria-hidden="true"
            className="anon-shimmer-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-[#F4ECE2]/65 to-transparent"
          />
        </>
      )}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        onMouseEnter={handleInteract}
        aria-label={ariaLabel}
        className={sharedClass}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      onMouseEnter={handleInteract}
      aria-label={ariaLabel}
      className={sharedClass}
    >
      {innerContent}
    </button>
  );
}
