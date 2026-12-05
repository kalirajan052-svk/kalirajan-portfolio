"use client";
import { motion } from "framer-motion";
import TiltCard from "../ui/TiltCard";
import CartoonHead from "./CartoonHead";
import SuitTorso from "./SuitTorso";
import { profile } from "@/lib/data";

/** Holographic developer ID card featuring the cartoon bust. */
export default function IdCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -60, rotate: -6 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 10, delay: 0.4 }}
      className="relative mx-auto w-full max-w-[340px]"
    >
      {/* lanyard */}
      <div className="absolute -top-24 left-1/2 h-24 w-6 -translate-x-1/2 bg-gradient-to-b from-transparent via-amber-600 to-amber-500" />
      <div className="absolute -top-2 left-1/2 z-10 h-5 w-14 -translate-x-1/2 rounded-md bg-stone-300" />
      <TiltCard intensity={14} className="border-glow rounded-[1.75rem] bg-[#16120a]">
        <div className="relative overflow-hidden rounded-[1.75rem] p-6">
          <div
            className="absolute inset-0 opacity-40 mix-blend-color-dodge"
            style={{ background: "linear-gradient(115deg, transparent 20%, #f59e0b 35%, #facc15 50%, #f97316 65%, transparent 80%)", backgroundSize: "250% 250%", animation: "shine 6s linear infinite" }}
          />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-yellow-300">Dev ID · 2014</span>
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-amber-600 to-yellow-500 text-[11px] font-bold text-white">SK</span>
          </div>
          <div className="relative mx-auto mt-5 h-56 w-56 overflow-hidden rounded-full bg-gradient-to-br from-amber-600/40 via-amber-700/30 to-yellow-500/40 ring-4 ring-white/10">
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <SuitTorso transform="translate(30 124.5) scale(0.583)" idPrefix="idc-suit" />
              <CartoonHead transform="translate(48 32) scale(0.87)" idPrefix="idc" />
            </svg>
          </div>
          <div className="relative mt-5 text-center">
            <p className="font-display text-2xl font-bold text-white">{profile.name}</p>
            <p className="mt-1 text-sm text-stone-400">Full Stack Developer · Tech Lead</p>
          </div>
          <div className="relative mt-5 grid grid-cols-3 gap-2 text-center">
            {[["12+", "Years"], ["11", "Team"], ["5", "Products"]].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-white/5 py-2">
                <p className="font-display text-lg font-bold text-white">{v}</p>
                <p className="text-[10px] uppercase tracking-wider text-stone-500">{l}</p>
              </div>
            ))}
          </div>
          {/* barcode */}
          <div className="relative mt-5 flex h-10 items-end justify-center gap-[2px] opacity-70">
            {Array.from({ length: 42 }).map((_, i) => (
              <span key={i} className="bg-stone-200" style={{ width: (i * 7) % 3 === 0 ? 3 : 1, height: `${60 + ((i * 37) % 40)}%` }} />
            ))}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
