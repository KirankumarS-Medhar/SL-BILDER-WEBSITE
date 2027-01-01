interface LogoSLProps {
  className?: string;
  compact?: boolean;
}

/**
 * Custom crisp SVG interlocking SL monogram integrated with a minimal architectural roofline.
 * Pure brushed gold on transparent ground — zero boxy background.
 */
export function LogoSL({ className = '', compact = false }: LogoSLProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <svg
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="slGoldGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0D898" />
            <stop offset="50%" stopColor="#D4AE5C" />
            <stop offset="100%" stopColor="#A98233" />
          </linearGradient>
        </defs>

        {/* Minimal architectural pitched roofline & ridge peak */}
        <path
          d="M10 21L32 8L54 21"
          stroke="url(#slGoldGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 18.5L32 10.5L46 18.5"
          stroke="url(#slGoldGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />

        {/* Subtle structural vertical pillar accents */}
        <path
          d="M10 25V48"
          stroke="url(#slGoldGrad)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M54 25V48"
          stroke="url(#slGoldGrad)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Interlocking S & L architectural monogram */}
        <text
          x="16"
          y="46"
          fill="url(#slGoldGrad)"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="29"
          fontWeight="700"
          letterSpacing="-2"
        >
          S
        </text>
        <text
          x="30"
          y="50"
          fill="url(#slGoldGrad)"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="30"
          fontWeight="700"
          letterSpacing="-1"
        >
          L
        </text>

        {/* Ground foundation line */}
        <path
          d="M10 55H54"
          stroke="url(#slGoldGrad)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] text-[#F4EEE3] uppercase">
            S.L. Builders &amp;
          </span>
          <span className="font-display text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] text-[#D4AE5C] uppercase mt-1">
            Developers
          </span>
        </div>
      )}
    </div>
  );
}
