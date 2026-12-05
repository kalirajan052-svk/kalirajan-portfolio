"use client";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TbSend, TbCheck, TbRefresh } from "react-icons/tb";
import { profile } from "@/lib/data";

const topics = ["Full-time role", "Tech Lead position", "Consulting / Architecture", "Freelance project", "Just saying hi"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function Field({
  id, label, error, textarea, ...rest
}: { id: string; label: string; error?: string; textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const cls = `peer w-full rounded-2xl border bg-white/[0.03] px-4 pb-3 pt-6 text-white placeholder-transparent transition focus:bg-white/[0.06] focus:outline-none ${
    error ? "border-orange-500/70" : "border-white/10 focus:border-amber-400/70"
  }`;
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={id} placeholder={label} rows={5} className={cls + " resize-none"} aria-invalid={!!error} {...rest} />
      ) : (
        <input id={id} name={id} placeholder={label} className={cls} aria-invalid={!!error} {...rest} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-xs text-stone-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-500 peer-focus:top-2 peer-focus:text-xs peer-focus:text-yellow-300"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 pl-1 text-xs text-orange-400">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const company = String(fd.get("company") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const errs: Errors = {};
    if (name.length < 2) errs.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "That email doesn't look right.";
    if (message.length < 10) errs.message = "A little more detail, please (10+ characters).";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const subject = `[Portfolio] ${topic} — ${name}${company ? " (" + company + ")" : ""}`;
    const body = `${message}\n\n— ${name}\n${email}${company ? "\n" + company : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="border-glow relative overflow-hidden rounded-[2rem] bg-[#120f09]/80 p-6 backdrop-blur-xl md:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[460px] flex-col items-center justify-center text-center"
          >
            <div className="relative">
              {Array.from({ length: 14 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
                  style={{ background: ["#f59e0b", "#facc15", "#f97316", "#fbbf24"][i % 4] }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x: Math.cos((i / 14) * Math.PI * 2) * 90, y: Math.sin((i / 14) * Math.PI * 2) * 90, opacity: 0 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                />
              ))}
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-yellow-500 shadow-[0_0_50px_-5px_#facc15]"
              >
                <TbCheck className="h-10 w-10 text-white" />
              </motion.div>
            </div>
            <h3 className="mt-8 font-display text-3xl font-bold text-white">Your email app is ready!</h3>
            <p className="mt-3 max-w-sm text-stone-400">
              I&apos;ve pre-filled a message for you — just hit send. If nothing opened, write to{" "}
              <a href={`mailto:${profile.email}`} className="text-yellow-300 underline-offset-4 hover:underline">{profile.email}</a>.
            </p>
            <button onClick={() => setSent(false)} className="btn-ghost mt-8">
              <TbRefresh /> Write another
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
            <div>
              <p className="mb-3 text-sm text-stone-400">I&apos;m interested in…</p>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTopic(t)}
                    aria-pressed={topic === t}
                    className={`relative rounded-full border px-4 py-2 text-sm transition ${
                      topic === t ? "border-transparent text-white" : "border-white/10 text-stone-400 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {topic === t && <motion.span layoutId="topic" className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-600 to-yellow-500" />}
                    <span className="relative">{t}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Your name" error={errors.name} autoComplete="name" />
              <Field id="email" label="Email address" type="email" error={errors.email} autoComplete="email" />
            </div>
            <Field id="company" label="Company (optional)" autoComplete="organization" />
            <Field id="message" label="Tell me about your project or role" textarea error={errors.message} />
            <button type="submit" className="btn-primary group w-full justify-center py-4 text-base">
              Send message
              <TbSend className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" />
            </button>
            <p className="text-center text-xs text-stone-500">Opens your email client with everything pre-filled. No data is stored on this site.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
