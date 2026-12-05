"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TbSend, TbX, TbSparkles, TbArrowUpRight } from "react-icons/tb";
import RobotMascot from "../illustrations/RobotMascot";
import { answer, suggestions, type Answer } from "./knowledge";

type Msg = { from: "bot" | "user"; text: string; links?: Answer["links"]; done?: boolean };

const greeting: Msg = {
  from: "bot",
  text: "Hi! I'm Kali.AI 🤖 — trained on Kalirajan's resume. Ask me anything about his work, skills or projects.",
  done: true,
};

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [nudge, setNudge] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-ai", onOpen);
    const t = setTimeout(() => setNudge(true), 6000);
    return () => {
      window.removeEventListener("open-ai", onOpen);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setNudge(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  function ask(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    setInput("");
    setBusy(true);
    setMsgs((m) => [...m, { from: "user", text: question, done: true }, { from: "bot", text: "" }]);
    const res = answer(question);

    // simulate "thinking", then stream the answer token by token
    setTimeout(() => {
      let i = 0;
      const id = setInterval(() => {
        i += 3;
        setMsgs((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { from: "bot", text: res.text.slice(0, i), links: res.links, done: i >= res.text.length };
          return copy;
        });
        if (i >= res.text.length) {
          clearInterval(id);
          setBusy(false);
        }
      }, 16);
    }, 650);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  return (
    <>
      {/* launcher */}
      <div className="fixed bottom-5 right-5 z-[70] flex items-end gap-3">
        <AnimatePresence>
          {nudge && !open && (
            <motion.button
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              onClick={() => setOpen(true)}
              className="glass mb-2 hidden rounded-2xl rounded-br-sm px-4 py-2.5 text-left text-sm text-stone-200 shadow-xl sm:block"
            >
              👋 Got questions? <span className="text-yellow-300">Ask my AI</span>
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => setOpen((o) => !o)}
          whileHover={{ scale: 1.08, rotate: -4 }}
          whileTap={{ scale: 0.94 }}
          aria-label={open ? "Close AI assistant" : "Open AI assistant"}
          className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-amber-600 to-yellow-500 shadow-[0_10px_40px_-5px_rgba(217,119,6,0.8)]"
        >
          {!open && <span className="absolute inset-0 animate-pulse-ring rounded-2xl border-2 border-amber-400" />}
          {open ? <TbX className="h-7 w-7 text-white" /> : <RobotMascot className="h-12 w-12" />}
        </motion.button>
      </div>

      {/* panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Kali.AI assistant"
            initial={{ opacity: 0, y: 30, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 30, scale: 0.92, filter: "blur(8px)" }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            style={{ transformOrigin: "bottom right" }}
            data-lenis-prevent
            className="border-glow fixed bottom-24 right-3 z-[70] flex h-[min(620px,calc(100dvh-8rem))] w-[calc(100vw-1.5rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl bg-[#120f09]/95 shadow-2xl backdrop-blur-xl sm:right-5"
          >
            <div className="relative flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-amber-600/20 to-yellow-500/10 px-4 py-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5">
                <RobotMascot className="h-10 w-10" talking={busy} />
              </div>
              <div className="flex-1">
                <p className="flex items-center gap-1.5 font-display font-semibold text-white">
                  Kali.AI <TbSparkles className="text-yellow-300" />
                </p>
                <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  {busy ? "thinking…" : "online · resume-trained"}
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-stone-400 hover:bg-white/10 hover:text-white" aria-label="Close">
                <TbX className="h-5 w-5" />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "rounded-br-sm bg-gradient-to-br from-amber-600 to-amber-600 text-white"
                        : "rounded-bl-sm border border-white/10 bg-white/[0.04] text-stone-200"
                    }`}
                  >
                    {m.text === "" ? (
                      <span className="flex gap-1 py-1">
                        {[0, 1, 2].map((d) => (
                          <motion.span
                            key={d}
                            className="h-2 w-2 rounded-full bg-yellow-300"
                            animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }}
                          />
                        ))}
                      </span>
                    ) : (
                      m.text
                    )}
                    {m.done && m.links && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.links.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            onClick={() => !l.href.startsWith("mailto") && setOpen(false)}
                            className="inline-flex items-center gap-1 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs text-yellow-200 transition hover:bg-yellow-400/20"
                          >
                            {l.label} <TbArrowUpRight />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none]">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => ask(s)}
                  disabled={busy}
                  className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-stone-300 transition hover:border-amber-400/50 hover:text-white disabled:opacity-40"
                >
                  {s}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, contact…"
                aria-label="Your question"
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-amber-400/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-600 to-yellow-500 text-white transition disabled:opacity-40"
                aria-label="Send"
              >
                <TbSend className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
