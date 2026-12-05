"use client";
import { motion } from "framer-motion";

/** Cartoon envelope with a paper plane looping around it. */
export default function MailIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 340" className={className} role="img" aria-label="Cartoon envelope and paper plane">
      <defs>
        <linearGradient id="ml-env" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <radialGradient id="ml-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#facc15" stopOpacity=".35" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="180" r="160" fill="url(#ml-glow)" />
      <path d="M40 120 C120 20 300 20 360 120" stroke="#fbbf24" strokeOpacity=".5" strokeWidth="2" fill="none" strokeDasharray="6 8" className="flow-line" />

      <motion.g animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <rect x="100" y="130" width="200" height="140" rx="18" fill="url(#ml-env)" />
        <path d="M100 148 L200 216 L300 148" stroke="#e0e7ff" strokeWidth="6" fill="none" strokeLinejoin="round" />
        <path d="M100 262 L170 200 M300 262 L230 200" stroke="#c7d2fe" strokeOpacity=".6" strokeWidth="4" />
        {/* face on envelope */}
        <circle cx="170" cy="236" r="5" fill="#0f172a" />
        <circle cx="230" cy="236" r="5" fill="#0f172a" />
        <path d="M186 246 Q200 258 214 246" stroke="#0f172a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="156" cy="248" rx="8" ry="5" fill="#fb923c" opacity=".6" />
        <ellipse cx="244" cy="248" rx="8" ry="5" fill="#fb923c" opacity=".6" />
        {/* notification badge */}
        <motion.g animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.4, repeat: Infinity }} style={{ transformOrigin: "296px 134px" }}>
          <circle cx="296" cy="134" r="20" fill="#f97316" />
          <text x="296" y="141" textAnchor="middle" fontWeight="800" fontSize="18" fill="#fff" fontFamily="sans-serif">1</text>
        </motion.g>
      </motion.g>

      {/* paper plane */}
      <motion.g
        animate={{ x: [-40, 120, 260, 120, -40], y: [40, -10, 40, 70, 40], rotate: [10, -10, 20, 190, 190] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "60px 70px" }}
      >
        <path d="M30 70 L90 50 L60 84 Z" fill="#f8fafc" />
        <path d="M60 84 L64 66 L90 50 Z" fill="#cbd5e1" />
      </motion.g>

      {/* sparkles */}
      {[[70, 230], [340, 220], [320, 70], [90, 80]].map(([x, y], i) => (
        <motion.path
          key={i}
          d={`M${x} ${y - 10} L${x + 3} ${y - 3} L${x + 10} ${y} L${x + 3} ${y + 3} L${x} ${y + 10} L${x - 3} ${y + 3} L${x - 10} ${y} L${x - 3} ${y - 3} Z`}
          fill={["#fbbf24", "#facc15", "#fdba74", "#a3e635"][i]}
          animate={{ scale: [0.6, 1.2, 0.6], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
    </svg>
  );
}
