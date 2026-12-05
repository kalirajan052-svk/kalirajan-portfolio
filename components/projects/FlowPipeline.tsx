"use client";
import { motion } from "framer-motion";

/** Animated horizontal (vertical on mobile) pipeline with a travelling data packet. */
export default function FlowPipeline({ steps, accent }: { steps: string[]; accent: [string, string] }) {
  const [a, b] = accent;
  return (
    <div className="glass relative mt-10 overflow-hidden rounded-[2rem] p-6 md:p-10">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <ol className="relative flex flex-col gap-4 md:flex-row md:items-center md:gap-0">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-col items-center md:flex-1 md:flex-row">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative z-10 w-full rounded-2xl border border-white/10 bg-[#16120a] px-4 py-4 text-center md:w-auto md:min-w-[120px]"
              style={{ boxShadow: `0 10px 40px -15px ${i % 2 ? b : a}` }}
            >
              <span className="block font-mono text-[10px] text-stone-500">0{i + 1}</span>
              <span className="text-sm font-semibold text-white">{s}</span>
            </motion.div>
            {i < steps.length - 1 && (
              <div className="relative h-8 w-[2px] md:h-[2px] md:w-auto md:flex-1">
                <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${a}66, ${b}66)` }} />
                <span
                  className="packet absolute h-2.5 w-2.5 rounded-full"
                  style={{ background: b, boxShadow: `0 0 12px ${b}`, animationDelay: `${i * 0.3}s` }}
                />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
