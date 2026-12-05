import type { Project } from "@/lib/data";
import {
  TbShieldCheck, TbScale, TbAlertTriangle, TbFingerprint, TbCoinRupee, TbUsersGroup,
} from "react-icons/tb";

const coverIcon = {
  grc: TbShieldCheck,
  risk: TbAlertTriangle,
  compliance: TbScale,
  biometric: TbFingerprint,
  payroll: TbCoinRupee,
  portal: TbUsersGroup,
};

/** Cartoon "app window" illustration generated per project. */
export default function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  const [a, b] = project.accent;
  const Icon = coverIcon[project.cover];
  const bars = [38, 62, 48, 80, 56, 92, 70];
  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden rounded-2xl ${className}`}
      style={{ background: `radial-gradient(120% 120% at 0% 0%, ${a}55, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${b}55, transparent 55%), #15110a` }}
    >
      <div className="grid-bg absolute inset-0 opacity-60" />
      {/* window */}
      <div className="absolute inset-x-[8%] top-[12%] bottom-[-6%] rounded-t-xl border border-white/15 bg-[#1a150b]/90 shadow-2xl transition-transform duration-700 group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 h-3 flex-1 rounded-full bg-white/5 font-mono text-[8px] leading-3 text-stone-500">
            &nbsp;app.{project.slug}.io
          </span>
        </div>
        <div className="grid grid-cols-[22%_1fr] gap-3 p-3">
          <div className="space-y-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-2 rounded-full" style={{ background: i === 1 ? a : "rgba(255,255,255,0.08)", width: `${90 - i * 8}%` }} />
            ))}
          </div>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {[a, b, "#fbbf24"].map((c, i) => (
                <div key={i} className="rounded-md border border-white/10 bg-white/[0.03] p-1.5">
                  <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                  <div className="mt-1.5 h-2.5 w-3/4 rounded-full" style={{ background: c }} />
                </div>
              ))}
            </div>
            <div className="flex h-16 items-end gap-1.5 rounded-md border border-white/10 bg-white/[0.03] p-2 sm:h-20">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 origin-bottom rounded-t transition-transform duration-700 group-hover:scale-y-110"
                  style={{ height: `${h}%`, background: `linear-gradient(${a}, ${b})`, transitionDelay: `${i * 40}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* floating icon bubble */}
      <div
        className="absolute right-[6%] top-[6%] grid h-14 w-14 place-items-center rounded-2xl border border-white/20 shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 sm:h-16 sm:w-16"
        style={{ background: `linear-gradient(135deg, ${a}, ${b})`, boxShadow: `0 10px 40px -8px ${a}` }}
      >
        <Icon className="h-8 w-8 text-white" />
      </div>
      <span className="absolute left-4 top-3 font-display text-5xl font-black text-white/10">{project.index}</span>
    </div>
  );
}
