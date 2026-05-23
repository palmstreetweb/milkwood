type LogoProps = { className?: string; mono?: boolean };

/**
 * Milkwood logo — tier 3 lockup with a soft bespoke leaf-and-drop mark.
 * Two organic shapes nested: a leaf and a milk drop catching the leaf.
 * Both render via currentColor so the mark themes with the surrounding text.
 */
export default function Logo({ className = "", mono = false }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 leading-none ${className}`}
      aria-label="Milkwood"
    >
      <svg
        viewBox="0 0 28 28"
        aria-hidden
        className="w-[1.2em] h-[1.2em] shrink-0"
        style={{ color: mono ? "currentColor" : "var(--color-accent)" }}
      >
        {/* The leaf */}
        <path
          d="M14 2 C 22 4, 26 11, 22 20 C 18 26, 11 26, 7 22 C 3 18, 4 9, 14 2 Z"
          fill="currentColor"
          opacity="0.85"
        />
        {/* Center vein */}
        <path
          d="M13 6 Q 11 14, 14 22"
          stroke="var(--color-bg)"
          strokeWidth="1.1"
          fill="none"
          strokeLinecap="round"
        />
        {/* Milk drop */}
        <circle
          cx="20"
          cy="9"
          r="3"
          fill="var(--color-bg)"
        />
      </svg>
      <span
        className="display font-normal lowercase tracking-[-0.012em]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        milkwood
      </span>
    </span>
  );
}
