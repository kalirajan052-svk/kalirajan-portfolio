"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { TbArrowRight, TbDownload, TbSparkles, TbMapPin } from "react-icons/tb";
import { profile } from "@/lib/data";
import { getTech } from "@/lib/tech";
import DevAvatar from "../illustrations/DevAvatar";
import Typewriter from "../ui/Typewriter";
import Magnetic from "../ui/Magnetic";

const bubbles = [
  { id: "angular", x: "2%", y: "12%", d: 0 },
  { id: "python", x: "84%", y: "6%", d: 0.6 },
  { id: "fastapi", x: "-4%", y: "56%", d: 1.2 },
  { id: "dotnet", x: "88%", y: "48%", d: 0.3 },
  { id: "docker", x: "12%", y: "86%", d: 0.9 },
  { id: "mysql", x: "80%", y: "84%", d: 1.5 },
];

const nameLetters = "Kalirajan".split("");

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 15 });
  const sy = useSpring(my, { stiffness: 60, damping: 15 });
  const avatarX = useTransform(sx, (v) => v * 18);
  const avatarY = useTransform(sy, (v) => v * 18);
  const bubbleX = useTransform(sx, (v) => v * -36);
  const bubbleY = useTransform(sy, (v) => v * -36);

  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        {/* copy */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            {profile.available && (
              <span className="chip border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to opportunities
              </span>
            )}
            <span className="chip">
              <TbMapPin className="text-amber-400" /> Tamil Nadu, India
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-3 font-mono text-sm text-yellow-300 md:text-base"
          >
            {"<hello world />"} I&apos;m
          </motion.p>

          <h1 className="font-display text-6xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl xl:text-[6.5rem]">
            <span className="sr-only">S Kalirajan</span>
            <span aria-hidden className="inline-flex overflow-hidden">
              {nameLetters.map((l, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%", rotate: 12 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.5 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-gradient inline-block"
                >
                  {l}
                </motion.span>
              ))}
            </span>
            <motion.span
              aria-hidden
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.1, type: "spring" }}
              className="inline-block text-yellow-400"
            >
              .
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-5 h-10 font-display text-2xl font-semibold text-stone-200 md:text-3xl"
          >
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-stone-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link href="/projects" className="btn-primary group">
                Explore my work
                <TbArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Magnetic>
              <button onClick={() => window.dispatchEvent(new Event("open-ai"))} className="btn-ghost">
                <TbSparkles className="text-yellow-300" /> Ask my AI twin
              </button>
            </Magnetic>
            <a href={profile.resume} download className="group inline-flex items-center gap-2 px-2 text-sm font-medium text-stone-400 transition hover:text-white">
              <TbDownload className="transition-transform group-hover:translate-y-0.5" /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-12 flex items-center gap-6"
          >
            <div className="flex -space-x-3">
              {["angular", "python", "dotnet", "docker"].map((id) => {
                const { Icon, color } = getTech(id);
                return (
                  <span key={id} className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#0a0806] bg-[#11142e]">
                    <Icon style={{ color }} className="h-5 w-5" />
                  </span>
                );
              })}
            </div>
            <p className="text-sm text-stone-400">
              <span className="font-semibold text-white">12+ years</span> shipping <br className="sm:hidden" />
              enterprise SaaS in production
            </p>
          </motion.div>
        </div>

        {/* visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[640px]"
        >
          <motion.div style={{ x: avatarX, y: avatarY }} className="absolute inset-0">
            <DevAvatar className="h-full w-full drop-shadow-[0_30px_60px_rgba(217,119,6,0.35)]" />
          </motion.div>

          {/* floating tech bubbles */}
          <motion.div style={{ x: bubbleX, y: bubbleY }} className="absolute inset-0">
            {bubbles.map((b) => {
              const { Icon, color, label } = getTech(b.id);
              return (
                <motion.div
                  key={b.id}
                  className="absolute"
                  style={{ left: b.x, top: b.y }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                  transition={{
                    opacity: { delay: 1 + b.d * 0.4 },
                    scale: { delay: 1 + b.d * 0.4, type: "spring" },
                    y: { duration: 4 + b.d, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <div
                    title={label}
                    className="glass grid h-14 w-14 place-items-center rounded-2xl shadow-xl transition-transform hover:scale-110 md:h-16 md:w-16"
                    style={{ boxShadow: `0 10px 35px -10px ${color}` }}
                  >
                    <Icon className="h-7 w-7 md:h-8 md:w-8" style={{ color }} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* code card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6 }}
            className="glass absolute -right-2 top-[30%] hidden w-56 rounded-xl p-3 font-mono text-[11px] leading-relaxed shadow-2xl sm:block md:-right-8"
          >
            <div className="mb-2 flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            </div>
            <p><span className="text-orange-400">@app</span><span className="text-stone-300">.get(</span><span className="text-emerald-300">&quot;/payroll&quot;</span><span className="text-stone-300">)</span></p>
            <p><span className="text-amber-400">async def</span> <span className="text-yellow-300">compute</span><span className="text-stone-300">(t: Tenant):</span></p>
            <p className="pl-4"><span className="text-amber-400">return await</span> <span className="text-amber-300">engine</span><span className="text-stone-300">.run(t)</span></p>
          </motion.div>

          {/* experience badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ delay: 1.8, type: "spring" }}
            className="absolute bottom-[14%] -left-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-4 py-3 text-center shadow-2xl shadow-orange-500/30 md:-left-6"
          >
            <p className="font-display text-3xl font-black leading-none text-white">12+</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/90">Years Exp.</p>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-stone-500 md:flex"
      >
        scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-stone-600 pt-1.5">
          <motion.span animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }} transition={{ duration: 1.8, repeat: Infinity }} className="h-1.5 w-1 rounded-full bg-yellow-300" />
        </span>
      </motion.div>
    </section>
  );
}
