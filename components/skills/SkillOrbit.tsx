"use client";
import { motion } from "framer-motion";
import { getTech } from "@/lib/tech";
import CartoonHead from "../illustrations/CartoonHead";
import SuitTorso from "../illustrations/SuitTorso";

const rings = [
  { r: 30, dur: 22, items: ["angular", "typescript", "python"] },
  { r: 41, dur: 34, items: ["fastapi", "django", "dotnet", "csharp", "html"] },
  { r: 50, dur: 48, items: ["mysql", "docker", "gitlab", "nginx", "oracle", "postman", "swagger"] },
];

/** Cartoon avatar at the centre of orbiting tech-stack planets. */
export default function SkillOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      <div className="absolute inset-[30%] rounded-full bg-amber-600/30 blur-3xl" />
      {rings.map((ring, ri) => (
        <div key={ri} className="absolute inset-0">
          <div
            className="absolute rounded-full border border-dashed border-amber-400/25"
            style={{ inset: `${50 - ring.r}%` }}
          />
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: ri % 2 ? -360 : 360 }}
            transition={{ duration: ring.dur, repeat: Infinity, ease: "linear" }}
          >
            {ring.items.map((id, i) => {
              const angle = (i / ring.items.length) * Math.PI * 2;
              const x = 50 + ring.r * Math.cos(angle);
              const y = 50 + ring.r * Math.sin(angle);
              const { Icon, color, label } = getTech(id);
              return (
                <motion.div
                  key={id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                  animate={{ rotate: ri % 2 ? 360 : -360 }}
                  transition={{ duration: ring.dur, repeat: Infinity, ease: "linear" }}
                >
                  <div
                    title={label}
                    className="glass grid h-11 w-11 place-items-center rounded-xl transition-transform hover:scale-125 sm:h-12 sm:w-12"
                    style={{ boxShadow: `0 0 24px -6px ${color}` }}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" style={{ color }} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-gradient-to-br from-amber-600 to-yellow-500 p-1 shadow-[0_0_60px_-10px_rgba(245,158,11,0.9)]">
        <div className="h-full w-full overflow-hidden rounded-full bg-[#16120a]">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <SuitTorso transform="translate(30 124.5) scale(0.583)" idPrefix="orb-suit" />
            <CartoonHead transform="translate(48 32) scale(0.87)" idPrefix="orb" />
          </svg>
        </div>
      </div>
    </div>
  );
}
