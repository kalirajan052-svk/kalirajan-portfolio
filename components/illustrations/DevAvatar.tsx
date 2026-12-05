"use client";
import { motion } from "framer-motion";
import CartoonHead from "./CartoonHead";
import SuitTorso from "./SuitTorso";

/** Hero cartoon: the developer in a suit, typing on a glowing laptop. */
export default function DevAvatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 430" className={className} role="img" aria-label="Cartoon illustration of Kalirajan in a suit and tie coding on a laptop">
      <defs>
        <radialGradient id="dv-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#d97706" stopOpacity=".55" />
          <stop offset="60%" stopColor="#ea580c" stopOpacity=".18" />
          <stop offset="100%" stopColor="#0a0806" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dv-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id="dv-desk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#facc15" stopOpacity="0" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </linearGradient>
        <filter id="dv-blur"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>

      <circle cx="210" cy="215" r="200" fill="url(#dv-glow)" />

      {/* orbit rings */}
      <g className="origin-center animate-spin-slow" style={{ transformOrigin: "210px 200px" }}>
        <ellipse cx="210" cy="200" rx="185" ry="185" fill="none" stroke="#f59e0b" strokeOpacity=".25" strokeDasharray="4 10" />
        <circle cx="395" cy="200" r="5" fill="#facc15" />
        <circle cx="25" cy="200" r="4" fill="#f97316" />
      </g>

      {/* suit body */}
      <SuitTorso transform="translate(100 246) scale(0.917)" idPrefix="dv-suit" />

      {/* head with idle bob */}
      <motion.g
        animate={{ y: [0, -4, 0], rotate: [0, -1.5, 0, 1.5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "210px 240px" }}
      >
        <CartoonHead transform="translate(142.8 92) scale(1.12)" idPrefix="dv" />
      </motion.g>

      {/* desk glow line */}
      <rect x="40" y="380" width="340" height="3" fill="url(#dv-desk)" />
      <rect x="60" y="370" width="300" height="12" rx="6" fill="#141838" />

      {/* laptop (back side facing us) */}
      <path d="M128 372 L144 290 L276 290 L292 372 Z" fill="url(#dv-lid)" />
      <path d="M128 372 L144 290 L276 290 L292 372 Z" fill="none" stroke="#fff" strokeOpacity=".5" />
      <ellipse cx="210" cy="330" rx="30" ry="24" fill="#facc15" opacity=".35" filter="url(#dv-blur)" />
      <text x="210" y="338" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="22" fill="#4c1d95">
        &lt;/&gt;
      </text>
      <rect x="108" y="368" width="204" height="10" rx="5" fill="#cbd5e1" />

      {/* typing hands */}
      <motion.ellipse
        cx="136" cy="364" rx="18" ry="12" fill="#a86f48"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 0.35, repeat: Infinity, repeatDelay: 0.1 }}
      />
      <motion.ellipse
        cx="284" cy="364" rx="18" ry="12" fill="#a86f48"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 0.35, repeat: Infinity, repeatDelay: 0.1, delay: 0.22 }}
      />

      {/* coffee mug */}
      <g transform="translate(326 330)">
        <rect x="0" y="6" width="30" height="34" rx="6" fill="#f97316" />
        <path d="M30 14 C42 14 42 32 30 32" stroke="#f97316" strokeWidth="5" fill="none" />
        <text x="15" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="monospace">{"{}"}</text>
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${7 + i * 8} 0 q -5 -8 0 -16 q 5 -8 0 -16`}
            stroke="#e2e8f0"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            animate={{ opacity: [0, 0.8, 0], y: [4, -6, -14] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}
          />
        ))}
      </g>

      {/* plant */}
      <g transform="translate(58 318)">
        <path d="M6 22 L30 22 L26 52 L10 52 Z" fill="#f59e0b" />
        <motion.g animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 4, repeat: Infinity }} style={{ transformOrigin: "18px 22px" }}>
          <path d="M18 22 C4 10 4 -4 14 -10 C18 2 20 12 18 22 Z" fill="#10b981" />
          <path d="M18 22 C30 8 38 6 40 -2 C28 -2 20 8 18 22 Z" fill="#34d399" />
          <path d="M18 22 C10 12 -4 12 -6 6 C6 2 14 10 18 22 Z" fill="#059669" />
        </motion.g>
      </g>
    </svg>
  );
}
