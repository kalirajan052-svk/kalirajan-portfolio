"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { TbCommand, TbMenu2, TbX, TbDownload, TbSparkles } from "react-icons/tb";
import { navLinks, profile } from "@/lib/data";

export const openPalette = () => window.dispatchEvent(new Event("open-palette"));
export const openAI = () => window.dispatchEvent(new Event("open-ai"));

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300 && !open);
    setScrolled(y > 20);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={`flex w-full max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500 md:px-5 ${
            scrolled ? "glass shadow-[0_10px_50px_-15px_rgba(217,119,6,0.5)]" : "border border-transparent"
          }`}
        >
          <Link href="/" className="group flex items-center gap-3" aria-label="Home">
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-amber-600 via-amber-600 to-yellow-500 font-display text-sm font-bold text-white shadow-lg shadow-amber-600/40">
              <span className="relative z-10">{profile.initials}</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-sm font-semibold text-white">{profile.firstName}</span>
              <span className="block font-mono text-[10px] text-yellow-300/80">tech_lead.exe</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.02] p-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href} className="relative">
                <Link
                  href={l.href}
                  className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(l.href) ? "text-white" : "text-stone-400 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
                {isActive(l.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-600/80 to-yellow-500/60 shadow-[0_0_25px_-5px_rgba(245,158,11,0.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={openPalette}
              className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-stone-400 transition hover:border-amber-400/50 hover:text-white md:flex"
              aria-label="Open command palette"
            >
              <TbCommand className="h-4 w-4" />
              <span className="kbd">Ctrl K</span>
            </button>
            <button
              onClick={openAI}
              className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-500 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-amber-600/30 transition hover:brightness-110 sm:flex"
            >
              <TbSparkles className="h-4 w-4" /> Ask AI
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <TbX className="h-5 w-5" /> : <TbMenu2 className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#070818]/95 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <Link
                    href={l.href}
                    className={`flex items-baseline gap-4 font-display text-4xl font-bold ${
                      isActive(l.href) ? "text-gradient-static" : "text-stone-300"
                    }`}
                  >
                    <span className="font-mono text-sm text-yellow-400">0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={profile.resume} download className="btn-primary">
                <TbDownload /> Resume
              </a>
              <button onClick={() => { setOpen(false); openAI(); }} className="btn-ghost">
                <TbSparkles /> Ask AI
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
