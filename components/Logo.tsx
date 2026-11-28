export default function Logo({ light = true, size = 44 }: { light?: boolean; size?: number }) {
  return (
    <div className="flex items-center gap-3">
      {/* WNB star emblem */}
      <div
        className="relative grid place-items-center shrink-0"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_8px_rgba(212,169,78,0.45)]">
          <g fill="none" stroke={light ? "#e8c872" : "#8f6a22"} strokeWidth="2.2">
            {/* 8-point star */}
            <path d="M50 4 L60 30 L86 24 L72 46 L92 58 L68 66 L70 92 L50 74 L30 92 L32 66 L8 58 L28 46 L14 24 L40 30 Z" fill={light ? "rgba(232,200,114,0.12)" : "rgba(143,106,34,0.08)"} />
            <path d="M50 18 L56 34 L72 30 L62 44 L74 52 L60 56 L60 72 L50 62 L40 72 L40 56 L26 52 L38 44 L28 30 L44 34 Z" strokeWidth="1.6" />
            <circle cx="50" cy="50" r="3" fill={light ? "#e8c872" : "#8f6a22"} stroke="none" />
          </g>
          <text
            x="50"
            y="58"
            textAnchor="middle"
            fontFamily="Cinzel, serif"
            fontWeight={900}
            fontSize="19"
            fill={light ? "#fff8e6" : "#4a0a0a"}
            letterSpacing="0.5"
          >
            WNB
          </text>
        </svg>
      </div>
      <div className="leading-none">
        <div className={`font-royal font-bold tracking-wide ${light ? "text-[#fff6df]" : "text-[#4a0a0a]"}`} style={{ fontSize: size * 0.42 }}>
          WANEEZA NOOR
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#d4a94e]" />
          <span className="font-royal text-[#d4a94e] tracking-[0.45em] text-[11px]">BRIDAL</span>
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#d4a94e]" />
        </div>
      </div>
    </div>
  );
}
