"use client";
import { motion } from "framer-motion";
import { proficiency } from "@/lib/data";

const colors = ["#f59e0b", "#facc15", "#f97316", "#a3e635", "#fbbf24", "#60a5fa", "#fb923c"];

export default function ProficiencyRings() {
  const R = 42;
  const C = 2 * Math.PI * R;
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {proficiency.map((p, i) => (
        <motion.div
          key={p.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="glass flex flex-col items-center rounded-3xl p-6 text-center"
        >
          <div className="relative h-28 w-28">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r={R} stroke="rgba(255,255,255,0.06)" strokeWidth="8" fill="none" />
              <motion.circle
                cx="50" cy="50" r={R}
                stroke={colors[i % colors.length]}
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={C}
                initial={{ strokeDashoffset: C }}
                whileInView={{ strokeDashoffset: C * (1 - p.value / 100) }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{ filter: `drop-shadow(0 0 6px ${colors[i % colors.length]})` }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, k) => (
                  <span
                    key={k}
                    className="h-2 w-2 rounded-full"
                    style={{ background: k < Math.round(p.value / 20) ? colors[i % colors.length] : "rgba(255,255,255,0.12)" }}
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-white">{p.name}</p>
          <p className="font-mono text-xs text-stone-500">{Math.round(p.value / 20)}/5</p>
        </motion.div>
      ))}
    </div>
  );
}
