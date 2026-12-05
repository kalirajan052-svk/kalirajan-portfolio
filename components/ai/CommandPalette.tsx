"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  TbSearch, TbHome, TbUser, TbBriefcase, TbCode, TbStack2, TbMessage, TbDownload,
  TbCopy, TbSparkles, TbMail, TbBrandLinkedin, TbFolder,
} from "react-icons/tb";
import { profile, projects } from "@/lib/data";

type Cmd = { id: string; label: string; group: string; icon: IconType; hint?: string; run: () => void };

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Cmd[]>(() => {
    const go = (href: string) => () => router.push(href);
    return [
      { id: "home", label: "Home", group: "Navigate", icon: TbHome, run: go("/") },
      { id: "about", label: "About me", group: "Navigate", icon: TbUser, run: go("/about") },
      { id: "exp", label: "Experience timeline", group: "Navigate", icon: TbBriefcase, run: go("/experience") },
      { id: "proj", label: "All projects", group: "Navigate", icon: TbCode, run: go("/projects") },
      { id: "skills", label: "Skills & tech stack", group: "Navigate", icon: TbStack2, run: go("/skills") },
      { id: "contact", label: "Contact", group: "Navigate", icon: TbMessage, run: go("/contact") },
      ...projects.map((p) => ({
        id: p.slug, label: `${p.title} — ${p.subtitle}`, group: "Projects", icon: TbFolder, run: go(`/projects/${p.slug}`),
      })),
      { id: "ai", label: "Ask Kali.AI assistant", group: "Actions", icon: TbSparkles, run: () => window.dispatchEvent(new Event("open-ai")) },
      { id: "resume", label: "Download resume (PDF)", group: "Actions", icon: TbDownload, run: () => window.open(profile.resume, "_blank") },
      {
        id: "copy", label: "Copy email address", group: "Actions", icon: TbCopy, hint: profile.email,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setToast("Email copied to clipboard ✓");
          setTimeout(() => setToast(""), 2200);
        },
      },
      { id: "mail", label: "Send an email", group: "Actions", icon: TbMail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "li", label: "Open LinkedIn", group: "Actions", icon: TbBrandLinkedin, run: () => window.open(profile.linkedin, "_blank") },
    ];
  }, [router]);

  const filtered = commands.filter((c) => (c.label + c.group).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  function run(c?: Cmd) {
    if (!c) return;
    setOpen(false);
    c.run();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      run(filtered[idx]);
    }
  }

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-label="Command palette"
              initial={{ opacity: 0, y: -20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="border-glow w-full max-w-xl overflow-hidden rounded-2xl bg-[#14100a]/95 shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4">
                <TbSearch className="h-5 w-5 text-amber-400" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Type a command or search…"
                  aria-label="Search commands"
                  className="flex-1 bg-transparent py-4 text-white placeholder:text-stone-500 focus:outline-none"
                />
                <span className="kbd">ESC</span>
              </div>
              <ul className="max-h-[50vh] overflow-y-auto p-2">
                {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-stone-500">No results for “{q}”</li>}
                {filtered.map((c, i) => {
                  const header = c.group !== lastGroup;
                  lastGroup = c.group;
                  return (
                    <li key={c.id}>
                      {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-stone-500">{c.group}</p>}
                      <button
                        onMouseEnter={() => setIdx(i)}
                        onClick={() => run(c)}
                        className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                          i === idx ? "text-white" : "text-stone-400"
                        }`}
                      >
                        {i === idx && (
                          <motion.span layoutId="cmd-active" className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-600/30 to-yellow-500/10" transition={{ type: "spring", stiffness: 500, damping: 35 }} />
                        )}
                        <c.icon className="relative h-5 w-5 text-yellow-300" />
                        <span className="relative flex-1">{c.label}</span>
                        {c.hint && <span className="relative font-mono text-xs text-stone-500">{c.hint}</span>}
                        {i === idx && <span className="kbd relative">↵</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-stone-500">
                <span className="flex items-center gap-2"><span className="kbd">↑</span><span className="kbd">↓</span> navigate</span>
                <span className="flex items-center gap-2"><span className="kbd">↵</span> select</span>
                <span className="flex items-center gap-2"><span className="kbd">Ctrl K</span> toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-full px-5 py-2.5 text-sm text-emerald-300"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
