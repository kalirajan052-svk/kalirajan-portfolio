"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

/** Lenis smooth scrolling (disabled for reduced-motion users). */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500"
    />
  );
}

const bootLines = [
  "> initializing kali.ai kernel ...",
  "> loading 12+ years of experience ...",
  "> mounting micro-frontends [angular] ...",
  "> starting fastapi microservices ...",
  "> compliance engine ready ✓",
];

/** Terminal-style boot screen, shown once per browser session. */
export function Preloader() {
  const [show, setShow] = useState(false);
  const [lines, setLines] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("booted")) return;
    // never block crawlers, audits or headless renderers
    if (navigator.webdriver || /bot|crawl|spider|lighthouse|headless/i.test(navigator.userAgent)) return;
    sessionStorage.setItem("booted", "1");
    setShow(true);
    document.body.style.overflow = "hidden";
    const lineTimer = setInterval(() => setLines((l) => Math.min(l + 1, bootLines.length)), 260);
    const pctTimer = setInterval(() => setPct((p) => Math.min(p + 4, 100)), 50);
    const done = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 1700);
    return () => {
      clearInterval(lineTimer);
      clearInterval(pctTimer);
      clearTimeout(done);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] grid place-items-center bg-[#0a0806]"
        >
          <div className="w-[min(90vw,460px)] font-mono text-sm">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-amber-600 to-yellow-500 font-display text-lg font-bold text-white">
                SK
              </span>
              <div>
                <p className="text-white">kalirajan@portfolio</p>
                <p className="text-xs text-stone-500">v12.0 · tech-lead edition</p>
              </div>
            </div>
            <div className="min-h-[8.5rem] space-y-1.5">
              {bootLines.slice(0, lines).map((l, i) => (
                <motion.p key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={i === bootLines.length - 1 ? "text-emerald-400" : "text-yellow-300/90"}>
                  {l}
                </motion.p>
              ))}
            </div>
            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/5">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500 transition-[width] duration-100" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-right text-xs text-stone-500">{pct}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
