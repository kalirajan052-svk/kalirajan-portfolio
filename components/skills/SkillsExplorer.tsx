"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skills, type SkillCategory } from "@/lib/data";
import { getTech } from "@/lib/tech";

const cats: ("All" | SkillCategory)[] = ["All", "Frontend", "Backend", "Languages", "Databases", "DevOps", "AI / ML", "Tools"];

export default function SkillsExplorer() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = skills.filter((s) => cat === "All" || s.category === cat);
  // de-duplicate by name for the "All" view
  const unique = cat === "All" ? list.filter((s, i) => list.findIndex((x) => x.name === s.name) === i) : list;

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${cat === c ? "text-white" : "text-stone-400 hover:text-white"}`}
          >
            {cat === c && (
              <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-600 to-yellow-500" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {unique.map((s, i) => {
            const { Icon, color } = getTech(s.icon);
            return (
              <motion.div
                key={s.name + s.category}
                layout
                initial={{ opacity: 0, scale: 0.8, rotateX: -30 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.45, delay: i * 0.025 }}
                className="glass group relative overflow-hidden rounded-2xl p-5"
              >
                <div
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
                  style={{ background: color }}
                />
                <div className="relative flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                    <Icon className="h-7 w-7" style={{ color, filter: `drop-shadow(0 0 8px ${color}88)` }} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">{s.name}</p>
                    <p className="text-xs text-stone-500">{s.category}</p>
                  </div>
                </div>
                <div className="relative mt-5">
                  <div className="mb-1.5 flex justify-between font-mono text-[10px] text-stone-500">
                    <span>proficiency</span>
                    <span>{s.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${color}, #facc15)` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.level}%` }}
                      transition={{ duration: 1.2, delay: 0.2 + i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
