interface AnonWordmarkProps {
  className?: string;
}

/**
 * Geometric SVG recreation of the ANON wordmark (ΛNOИ) from the brand identity PDF.
 */
export function AnonWordmark({ className = 'h-6 w-auto' }: AnonWordmarkProps) {
  return (
    <svg
      viewBox="0 0 220 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ANON"
    >
      {/* Λ (stylized A without crossbar) */}
      <path
        d="M10 50L29 6H35L54 50H46.8L32 14.8L17.2 50H10Z"
        fill="currentColor"
      />
      {/* N */}
      <path
        d="M68 50V6H74.5L103.5 39.8V6H110V50H103.5L74.5 16.2V50H68Z"
        fill="currentColor"
      />
      {/* O */}
      <path
        d="M145 51.2C131.5 51.2 122 41.2 122 28C122 14.8 131.5 4.8 145 4.8C158.5 4.8 168 14.8 168 28C168 41.2 158.5 51.2 145 51.2ZM145 45.2C154.6 45.2 161.2 38.1 161.2 28C161.2 17.9 154.6 10.8 145 10.8C135.4 10.8 128.8 17.9 128.8 28C128.8 38.1 135.4 45.2 145 45.2Z"
        fill="currentColor"
      />
      {/* И (mirrored N) */}
      <path
        d="M212 50V6H205.5L176.5 39.8V6H170V50H176.5L205.5 16.2V50H212Z"
        fill="currentColor"
      />
    </svg>
  );
}
