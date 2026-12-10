interface CircularBadgeProps {
  idSuffix: string;
  label?: string;
  className?: string;
}

export function CircularBadge({
  idSuffix,
  label = "PORTFÓLIO • PORTFÓLIO • PORTFÓLIO • ",
  className = "",
}: CircularBadgeProps) {
  const pathId = `portfolio-circle-path-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={`w-20 h-20 sm:w-24 sm:h-24 animate-spin-slow text-[#00FF00] select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <path
          id={pathId}
          d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
        />
      </defs>
      <text
        textLength="258"
        lengthAdjust="spacing"
        className="fill-current font-mono-code text-[10px] font-bold uppercase"
      >
        <textPath href={`#${pathId}`} startOffset="0%" textLength="258">
          {label}
        </textPath>
      </text>
    </svg>
  );
}
