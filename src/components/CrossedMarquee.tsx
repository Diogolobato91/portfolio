interface CrossedMarqueeProps {
  topText?: string;
  bottomText?: string;
  variant?: "hero" | "divider";
}

export function CrossedMarquee({
  topText = "DIOGO LOBATO • DESENVOLVEDOR FULLSTACK • REACT • TYPESCRIPT • DESIGN • ",
  bottomText = "FULLSTACK DEV • BELÉM PA • SUPORTE TI • INTERFACES & APIS • ",
  variant = "divider",
}: CrossedMarqueeProps) {
  const repeatedTop = Array.from({ length: 6 }, () => topText).join("");
  const repeatedBottom = Array.from({ length: 6 }, () => bottomText).join("");

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden select-none ${
        variant === "hero" ? "h-24 sm:h-28 -mt-2" : "h-24 sm:h-28 -my-4 z-20"
      }`}
    >
      {/* Faixa traseira (Preta / Branca) */}
      <div
        className={`absolute left-[-8%] right-[-8%] top-1/2 -translate-y-1/2 rotate-[2.2deg] py-2 shadow-lg border-y ${
          variant === "hero"
            ? "bg-[#F4F4F2] text-[#141414] border-[#141414]/15"
            : "bg-[#141414] text-[#F4F4F2] border-white/15"
        }`}
      >
        <div className="flex whitespace-nowrap animate-marquee-right font-display text-xs sm:text-sm font-extrabold tracking-widest uppercase">
          <span className="pr-4">{repeatedBottom}</span>
          <span className="pr-4">{repeatedBottom}</span>
        </div>
      </div>

      {/* Faixa frontal (Verde Neon) */}
      <div className="absolute left-[-8%] right-[-8%] top-1/2 -translate-y-1/2 -rotate-[2.2deg] bg-[#00FF00] text-[#141414] py-2.5 shadow-[0_8px_30px_rgba(0,255,0,0.35)] border-y border-[#141414]/20">
        <div className="flex whitespace-nowrap animate-marquee-left font-display text-xs sm:text-sm font-extrabold tracking-widest uppercase">
          <span className="pr-4">{repeatedTop}</span>
          <span className="pr-4">{repeatedTop}</span>
        </div>
      </div>
    </div>
  );
}
