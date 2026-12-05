"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { TbBuilding, TbCalendar, TbMapPin, TbChevronDown } from "react-icons/tb";
import { experience } from "@/lib/data";
import TechBadge from "../ui/TechBadge";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <div ref={ref} className="relative">
      {/* rail */}
      <div className="absolute left-5 top-0 h-full w-px bg-white/10 md:left-1/2" />
      <motion.div style={{ scaleY }} className="absolute left-5 top-0 h-full w-[2px] origin-top bg-gradient-to-b from-amber-500 via-yellow-400 to-orange-500 shadow-[0_0_14px_#facc15] md:left-1/2 md:-translate-x-[0.5px]" />

      <div className="space-y-16">
        {experience.map((e, i) => {
          const left = i % 2 === 0;
          const isOpen = expanded === i;
          const visible = isOpen ? e.highlights : e.highlights.slice(0, 3);
          return (
            <div key={e.company} className="relative grid md:grid-cols-2 md:gap-16">
              {/* node */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 260 }}
                className="absolute left-5 top-8 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-2 border-yellow-300 bg-[#0a0806] md:left-1/2"
              >
                {e.current && <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-yellow-300" />}
                <TbBuilding className="h-5 w-5 text-yellow-300" />
              </motion.div>

              {/* date side */}
              <motion.div
                initial={{ opacity: 0, x: left ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`hidden pt-9 md:block ${left ? "text-right" : "order-2"}`}
              >
                <p className="font-display text-4xl font-bold text-white/90">{e.period.split("—")[0].trim()}</p>
                <p className="mt-1 font-mono text-sm text-yellow-300">{e.duration}</p>
                <p className="mt-3 text-stone-500">{e.summary}</p>
              </motion.div>

              {/* card */}
              <motion.div
                initial={{ opacity: 0, x: left ? 40 : -40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`pl-14 md:pl-0 ${left ? "" : "md:order-1"}`}
              >
                <div className={`glass spotlight rounded-3xl p-6 md:p-8 ${e.current ? "border-glow" : ""}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    {e.current && <span className="chip border-emerald-400/30 bg-emerald-400/10 text-emerald-300">● Current</span>}
                    <span className="chip"><TbCalendar /> {e.period}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{e.role}</h3>
                  <p className="mt-1 font-medium text-gradient-static">{e.company}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500"><TbMapPin /> {e.location}</p>

                  <ul className="mt-6 space-y-3">
                    <AnimatePresence initial={false}>
                      {visible.map((h, k) => (
                        <motion.li
                          key={k}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex gap-3 text-sm leading-relaxed text-stone-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-300" />
                          <span>
                            {h.title && <span className="font-semibold text-white">{h.title}: </span>}
                            {h.text}
                          </span>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                  {e.highlights.length > 3 && (
                    <button
                      onClick={() => setExpanded(isOpen ? null : i)}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-amber-300 hover:text-yellow-300"
                      aria-expanded={isOpen}
                    >
                      {isOpen ? "Show less" : `Show ${e.highlights.length - 3} more`}
                      <TbChevronDown className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  )}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                    {e.stack.map((s) => <TechBadge key={s} id={s} size="sm" />)}
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
