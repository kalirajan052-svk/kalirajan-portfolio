"use client";
import { motion } from "framer-motion";

/** Cute AI assistant mascot ("Kali.AI"). */
export default function RobotMascot({ className, talking = false }: { className?: string; talking?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <linearGradient id="rb-head" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id="rb-visor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      {/* antenna */}
      <line x1="60" y1="22" x2="60" y2="8" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
      <motion.circle
        cx="60" cy="7" r="6" fill="#facc15"
        animate={{ opacity: [1, 0.4, 1], scale: [1, 1.25, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        style={{ transformOrigin: "60px 7px" }}
      />
      {/* ears */}
      <rect x="6" y="48" width="12" height="26" rx="6" fill="#f59e0b" />
      <rect x="102" y="48" width="12" height="26" rx="6" fill="#f59e0b" />
      {/* head */}
      <rect x="14" y="20" width="92" height="82" rx="30" fill="url(#rb-head)" />
      {/* visor */}
      <rect x="24" y="38" width="72" height="44" rx="20" fill="url(#rb-visor)" />
      {/* eyes */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
        style={{ transformOrigin: "60px 56px" }}
      >
        <rect x="38" y="48" width="12" height="16" rx="6" fill="#facc15" />
        <rect x="70" y="48" width="12" height="16" rx="6" fill="#facc15" />
      </motion.g>
      {/* mouth */}
      <motion.path
        d="M50 72 Q60 78 70 72"
        stroke="#fdba74"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        animate={talking ? { d: ["M50 72 Q60 78 70 72", "M50 72 Q60 84 70 72", "M50 72 Q60 78 70 72"] } : undefined}
        transition={{ duration: 0.4, repeat: Infinity }}
      />
      {/* cheeks */}
      <circle cx="32" cy="74" r="4" fill="#fb923c" opacity=".7" />
      <circle cx="88" cy="74" r="4" fill="#fb923c" opacity=".7" />
      {/* shine */}
      <path d="M26 34 Q34 26 46 26" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".8" />
    </svg>
  );
}
