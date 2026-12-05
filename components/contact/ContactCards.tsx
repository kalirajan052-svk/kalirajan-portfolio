"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { TbMail, TbPhone, TbMapPin, TbBrandLinkedin, TbCopy, TbCheck, TbArrowUpRight } from "react-icons/tb";
import { profile } from "@/lib/data";

export default function ContactCards() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };

  const cards = [
    { key: "email", icon: TbMail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, copy: profile.email, color: "#f59e0b" },
    { key: "phone", icon: TbPhone, label: "Phone", value: profile.phone, href: profile.phoneHref, copy: profile.phone, color: "#facc15" },
    { key: "li", icon: TbBrandLinkedin, label: "LinkedIn", value: "Connect with me", href: profile.linkedin, external: true, color: "#0a66c2" },
    { key: "loc", icon: TbMapPin, label: "Location", value: profile.location, color: "#f97316" },
  ];

  return (
    <div className="space-y-3">
      {cards.map((c, i) => (
        <motion.div
          key={c.key}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.08 }}
          className="glass group flex items-center gap-4 rounded-2xl p-4 transition hover:border-white/25"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-110" style={{ background: `${c.color}22`, boxShadow: `0 0 25px -8px ${c.color}` }}>
            <c.icon className="h-6 w-6" style={{ color: c.color }} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-wider text-stone-500">{c.label}</p>
            {c.href ? (
              <a href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noreferrer" : undefined} className="block truncate font-medium text-white hover:text-yellow-300">
                {c.value}
              </a>
            ) : (
              <p className="truncate font-medium text-white">{c.value}</p>
            )}
          </div>
          {c.copy && (
            <button onClick={() => copy(c.key, c.copy!)} className="grid h-9 w-9 place-items-center rounded-lg text-stone-400 transition hover:bg-white/10 hover:text-white" aria-label={`Copy ${c.label}`}>
              {copied === c.key ? <TbCheck className="text-emerald-400" /> : <TbCopy />}
            </button>
          )}
          {c.external && <TbArrowUpRight className="text-stone-500" />}
        </motion.div>
      ))}
    </div>
  );
}
