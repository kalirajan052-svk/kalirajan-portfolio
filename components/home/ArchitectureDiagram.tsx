"use client";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { SiAngular, SiNginx, SiFastapi, SiDjango, SiMysql, SiGitlab } from "react-icons/si";
import { TbFingerprint, TbUsers } from "react-icons/tb";

type Node = { id: string; label: string; sub: string; x: number; y: number; Icon: IconType; color: string };

const nodes: Node[] = [
  { id: "users", label: "Tenants", sub: "RBAC users", x: 50, y: 7, Icon: TbUsers, color: "#fdba74" },
  { id: "shell", label: "Angular Shell", sub: "Module Federation", x: 50, y: 27, Icon: SiAngular, color: "#dd0031" },
  { id: "nginx", label: "Nginx", sub: "API Gateway", x: 50, y: 48, Icon: SiNginx, color: "#22b14c" },
  { id: "fast", label: "FastAPI", sub: "Payroll · T&A", x: 17, y: 70, Icon: SiFastapi, color: "#009688" },
  { id: "django", label: "Django REST", sub: "Statutory · Masters", x: 50, y: 70, Icon: SiDjango, color: "#44b78b" },
  { id: "bio", label: "Biometric", sub: "Suprema SDK", x: 83, y: 70, Icon: TbFingerprint, color: "#facc15" },
  { id: "db", label: "MySQL", sub: "Multi-tenant", x: 50, y: 92, Icon: SiMysql, color: "#4479a1" },
  { id: "ci", label: "GitLab CI/CD", sub: "Docker deploys", x: 85, y: 27, Icon: SiGitlab, color: "#fc6d26" },
];

const edges: [string, string][] = [
  ["users", "shell"], ["shell", "nginx"], ["nginx", "fast"], ["nginx", "django"], ["nginx", "bio"],
  ["fast", "db"], ["django", "db"], ["bio", "db"], ["ci", "shell"], ["ci", "nginx"],
];

const mfes = ["Payroll", "Time Office", "Statutory", "Reports", "Admin"];

export default function ArchitectureDiagram() {
  const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div className="glass relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] p-4 sm:aspect-square">
      <div className="grid-bg absolute inset-0 opacity-70" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="edge" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
        </defs>
        {edges.map(([a, b], i) => (
          <g key={i}>
            <line x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke="url(#edge)" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <line x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke="url(#edge)" strokeWidth="2" vectorEffect="non-scaling-stroke" className="flow-line" />
          </g>
        ))}
      </svg>

      {nodes.map((n, i) => (
        <motion.div
          key={n.id}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 * i, type: "spring", stiffness: 200 }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <div className="group flex items-center gap-2 rounded-xl border border-white/10 bg-[#16120a]/95 px-2.5 py-1.5 shadow-lg transition hover:scale-110 hover:border-white/30 sm:px-3 sm:py-2" style={{ boxShadow: `0 8px 30px -12px ${n.color}` }}>
            <n.Icon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" style={{ color: n.color }} />
            <div className="leading-tight">
              <p className="whitespace-nowrap text-[10px] font-semibold text-white sm:text-xs">{n.label}</p>
              <p className="hidden whitespace-nowrap text-[9px] text-stone-500 sm:block">{n.sub}</p>
            </div>
          </div>
        </motion.div>
      ))}

      {/* micro-frontend chips */}
      <div className="absolute left-3 top-[36%] hidden flex-col gap-1 sm:flex">
        {mfes.map((m, i) => (
          <motion.span
            key={m}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 + i * 0.1 }}
            className="rounded-md border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[9px] text-amber-200"
          >
            mfe/{m.toLowerCase().replace(" ", "-")}
          </motion.span>
        ))}
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-[10px] text-stone-500">live · request flow</span>
    </div>
  );
}
