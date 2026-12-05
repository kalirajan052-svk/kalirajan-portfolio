"use client";
import { motion } from "framer-motion";
import CartoonHead from "./CartoonHead";
import SuitTorso from "./SuitTorso";

const buddies = [
  { x: 40, y: 70, skin: "#e0a370", hair: "#3b2416", shirt: "#f97316", label: "FE" },
  { x: 300, y: 60, skin: "#8d5524", hair: "#111", shirt: "#facc15", label: "BE" },
  { x: 30, y: 250, skin: "#c68642", hair: "#2d1b0e", shirt: "#f59e0b", label: "QA" },
  { x: 310, y: 250, skin: "#a86b3c", hair: "#1f1f1f", shirt: "#10b981", label: "Ops" },
];

function Buddy({ x, y, skin, hair, shirt, label, i }: (typeof buddies)[number] & { i: number }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
      transition={{ opacity: { delay: 0.3 + i * 0.15 }, scale: { delay: 0.3 + i * 0.15 }, y: { duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" } }}
      style={{ transformOrigin: `${x + 35}px ${y + 40}px` }}
    >
      <path d={`M${x} ${y + 92} C${x} ${y + 62} ${x + 70} ${y + 62} ${x + 70} ${y + 92} Z`} fill={shirt} />
      <circle cx={x + 35} cy={y + 40} r="28" fill={skin} />
      <path d={`M${x + 8} ${y + 34} C${x + 8} ${y + 4} ${x + 62} ${y + 4} ${x + 62} ${y + 34} C${x + 50} ${y + 22} ${x + 22} ${y + 22} ${x + 8} ${y + 34} Z`} fill={hair} />
      <circle cx={x + 26} cy={y + 42} r="3.2" fill="#111" />
      <circle cx={x + 44} cy={y + 42} r="3.2" fill="#111" />
      <path d={`M${x + 26} ${y + 52} Q${x + 35} ${y + 60} ${x + 44} ${y + 52}`} stroke="#4a1a1a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <rect x={x + 18} y={y + 98} width="34" height="18" rx="9" fill="#17130b" stroke={shirt} />
      <text x={x + 35} y={y + 111} textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#e2e8f0">{label}</text>
    </motion.g>
  );
}

/** The Tech Lead surrounded by the team, connected by live data lines. */
export default function TeamIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 410 400" className={className} role="img" aria-label="Cartoon of a tech lead connected to an engineering team">
      <defs>
        <radialGradient id="tm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity=".45" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="205" cy="200" r="190" fill="url(#tm-glow)" />
      {/* links */}
      {buddies.map((b, i) => (
        <path
          key={i}
          d={`M205 200 Q${(205 + b.x + 35) / 2} ${b.y + 40 + (i % 2 ? -30 : 30)} ${b.x + 35} ${b.y + 40}`}
          stroke={b.shirt}
          strokeWidth="2.5"
          fill="none"
          className="flow-line"
          opacity=".8"
        />
      ))}
      {buddies.map((b, i) => <Buddy key={i} {...b} i={i} />)}

      {/* lead */}
      <g>
        <circle cx="205" cy="205" r="80" fill="#17130b" stroke="#f59e0b" strokeWidth="2" />
        <circle cx="205" cy="205" r="80" fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="10 14" className="flow-line" />
        <SuitTorso transform="translate(141 224) scale(0.54)" idPrefix="tm-suit" />
        <CartoonHead transform="translate(163.8 125) scale(0.7)" idPrefix="tm" />
        {/* crown/star badge */}
        <motion.g
          animate={{ rotate: [0, 12, -12, 0], y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ transformOrigin: "255px 130px" }}
        >
          <circle cx="255" cy="130" r="18" fill="#fbbf24" />
          <path d="M255 119 L258.5 126.5 L266.5 127.3 L260.5 132.6 L262.3 140.5 L255 136.3 L247.7 140.5 L249.5 132.6 L243.5 127.3 L251.5 126.5 Z" fill="#fff7ed" />
        </motion.g>
        <rect x="160" y="292" width="90" height="24" rx="12" fill="#facc15" />
        <text x="205" y="308" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#0a0806">TECH LEAD</text>
      </g>
    </svg>
  );
}
