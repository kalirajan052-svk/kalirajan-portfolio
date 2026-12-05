"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TbArrowUpRight } from "react-icons/tb";
import { projects } from "@/lib/data";
import ProjectCover from "../illustrations/ProjectCover";
import TechBadge from "../ui/TechBadge";
import TiltCard from "../ui/TiltCard";

const filters = ["All", "SaaS", "Web", "Desktop"] as const;

export default function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${filter === f ? "text-white" : "text-stone-400 hover:text-white"}`}
            >
              {filter === f && (
                <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-600 to-yellow-500" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <span className="relative">
                {f} <span className="ml-1 text-xs opacity-60">{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard intensity={5} className="glass h-full rounded-[2rem] p-3">
                <Link href={`/projects/${p.slug}`} className="relative z-10 block">
                  <ProjectCover project={p} />
                  <div className="p-4 pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-yellow-300">{p.role} · {p.type}</p>
                        <h2 className="mt-2 font-display text-2xl font-bold text-white">{p.title}</h2>
                        <p className="text-stone-400">{p.subtitle}</p>
                      </div>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-yellow-300 group-hover:bg-yellow-400 group-hover:text-black">
                        <TbArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-2 text-sm text-stone-400">{p.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((s) => <TechBadge key={s} id={s} size="sm" />)}
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
