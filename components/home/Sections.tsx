"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { IconType } from "react-icons";
import {
  TbShieldCheck, TbReportMoney, TbClock, TbFileCertificate, TbHierarchy3, TbLayoutDashboard,
  TbCloudComputing, TbFingerprint, TbInfinity, TbArrowUpRight, TbArrowRight, TbTerminal2, TbSparkles,
} from "react-icons/tb";
import { coreExpertise, experience, projects, stats, type Project } from "@/lib/data";
import SectionHeading from "../ui/SectionHeading";
import Counter from "../ui/Counter";
import Reveal, { Stagger, staggerItem } from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";
import TechBadge from "../ui/TechBadge";
import ProjectCover from "../illustrations/ProjectCover";
import ArchitectureDiagram from "./ArchitectureDiagram";

export const expertiseIcons: Record<string, IconType> = {
  shield: TbShieldCheck, payroll: TbReportMoney, clock: TbClock, records: TbFileCertificate,
  micro: TbHierarchy3, mfe: TbLayoutDashboard, cloud: TbCloudComputing, finger: TbFingerprint, devops: TbInfinity,
};

/* ------------------------------------------------------------------ Stats */
export function StatsStrip() {
  return (
    <section className="container-x py-16">
      <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <motion.div key={s.label} variants={staggerItem} className="glass group relative overflow-hidden rounded-3xl p-6 md:p-8">
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-500/20 blur-2xl transition-all duration-500 group-hover:bg-yellow-400/30" />
            <p className="font-display text-5xl font-bold text-white md:text-6xl">
              <span className="text-gradient-static">
                <Counter to={s.value} suffix={s.suffix} />
              </span>
            </p>
            <p className="mt-2 text-sm text-stone-400">{s.label}</p>
          </motion.div>
        ))}
      </Stagger>
    </section>
  );
}

/* -------------------------------------------------------------- Expertise */
export function ExpertiseBento() {
  return (
    <section className="container-x py-24">
      <SectionHeading
        eyebrow="What I do"
        title="Core"
        highlight="expertise"
        desc="12+ years of building the systems that keep enterprises compliant, paid and on time — end to end."
      />
      <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
        {coreExpertise.map((c, i) => {
          const Icon = expertiseIcons[c.icon];
          const big = i === 0 || i === 4;
          return (
            <motion.div key={c.title} variants={staggerItem} className={big ? "lg:row-span-1" : ""}>
              <TiltCard className="glass h-full rounded-3xl p-7">
                <div className="relative z-10">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-600/30 to-yellow-500/20 ring-1 ring-white/10 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icon className="h-7 w-7 text-yellow-300" />
                    </span>
                    <span className="font-mono text-xs text-stone-600">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-400">{c.desc}</p>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </Stagger>
    </section>
  );
}

/* ----------------------------------------------------------- Architecture */
export function ArchitectureSection() {
  return (
    <section className="container-x py-24">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading
            eyebrow="How I build"
            title="Architecture that"
            highlight="scales"
            desc="Angular Micro-Frontends compose independently deployable domain modules; an Nginx gateway routes to async FastAPI & Django REST services; GitLab CI/CD ships containers with zero downtime."
          />
          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-3 text-sm text-stone-300">
              {[
                "5 domain modules deploy independently via Module Federation",
                "Async FastAPI + Pydantic services with OpenAPI docs",
                "RBAC multi-tenant isolation per client organisation",
                "Zero-downtime releases through GitLab CI/CD + Docker",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 shadow-[0_0_10px_#facc15]" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal dir="scale">
          <ArchitectureDiagram />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ Featured projects */
function StackCard({ project, i, total, progress }: { project: Project; i: number; total: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - i) * 0.04]);
  return (
    <div className="sticky top-24 md:top-28" style={{ paddingTop: i * 28 }}>
      <motion.div style={{ scale }} className="origin-top">
        <Link
          href={`/projects/${project.slug}`}
          className="group glass grid gap-6 overflow-hidden rounded-[2rem] p-4 md:grid-cols-[1.1fr_1fr] md:p-6"
          style={{ background: `linear-gradient(135deg, ${project.accent[0]}22, #14100a 40%)` }}
        >
          <ProjectCover project={project} />
          <div className="flex flex-col justify-between gap-6 p-2 md:p-4">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="chip">{project.type}</span>
                {project.current && <span className="chip border-emerald-400/30 text-emerald-300">● Live / Current</span>}
              </div>
              <h3 className="font-display text-3xl font-bold text-white md:text-4xl">{project.title}</h3>
              <p className="mt-1 text-lg text-stone-400">{project.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-stone-400">{project.summary}</p>
            </div>
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.stack.slice(0, 5).map((s) => <TechBadge key={s} id={s} size="sm" />)}
              </div>
              <span className="inline-flex items-center gap-2 font-medium text-yellow-300">
                View case study <TbArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export function FeaturedProjects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const featured = projects.slice(0, 3);
  return (
    <section className="container-x py-24">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Selected work" title="Featured" highlight="projects" />
        <Reveal>
          <Link href="/projects" className="btn-ghost">
            All projects <TbArrowRight />
          </Link>
        </Reveal>
      </div>
      <div ref={ref} className="relative space-y-10">
        {featured.map((p, i) => (
          <StackCard key={p.slug} project={p} i={i} total={featured.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------- Experience teaser */
export function JourneyTeaser() {
  const items = [...experience].reverse();
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="The journey" title="From trainee to" highlight="tech lead" center />
      <div className="relative mt-16">
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent md:block" />
        <Stagger className="grid gap-6 md:grid-cols-3" gap={0.15}>
          {items.map((e, i) => (
            <motion.div key={e.company} variants={staggerItem} className="relative text-center">
              <div className="relative mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full border border-amber-400/40 bg-[#14100a] font-display text-lg font-bold text-white shadow-[0_0_30px_-5px_rgba(245,158,11,0.8)]">
                {e.current && <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-yellow-400" />}
                0{i + 1}
              </div>
              <div className="glass rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-2">
                <p className="font-mono text-xs text-yellow-300">{e.period}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">{e.role}</h3>
                <p className="mt-1 text-sm text-stone-400">{e.company}</p>
                <p className="mt-3 text-xs text-stone-500">{e.duration}</p>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
      <Reveal className="mt-12 text-center">
        <Link href="/experience" className="btn-ghost">
          Full experience <TbArrowRight />
        </Link>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------ AI teaser */
export function AITeaser() {
  const lines = [
    { q: "kali.ai --ask \"biggest impact?\"", a: "Automated statutory documents → 80% less manual compliance effort." },
    { q: "kali.ai --ask \"team size?\"", a: "Leads an 11-member Angular + Python engineering team." },
    { q: "kali.ai --ask \"delivery?\"", a: "Sprint planning + code reviews cut delivery cycles by 30%." },
  ];
  return (
    <section className="container-x py-24">
      <Reveal dir="blur">
        <div className="border-glow relative overflow-hidden rounded-[2rem] bg-[#120f09]/80 p-6 md:p-12">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-600/30 blur-[100px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow mb-4 flex items-center gap-2"><TbSparkles /> AI-powered</p>
              <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
                Meet my <span className="text-gradient">AI twin</span>
              </h2>
              <p className="mt-4 text-stone-400">
                Kali.AI has read every line of my resume. Ask it about my stack, projects, leadership or how to reach me — answers stream in real time.
              </p>
              <button onClick={() => window.dispatchEvent(new Event("open-ai"))} className="btn-primary mt-8">
                <TbSparkles /> Start chatting
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 font-mono text-sm">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-stone-500">
                <TbTerminal2 className="text-yellow-300" /> ~/kalirajan — zsh
              </div>
              <div className="space-y-4 p-5">
                {lines.map((l, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.5 }}
                  >
                    <p className="text-stone-300"><span className="text-emerald-400">➜</span> <span className="text-yellow-300">~</span> {l.q}</p>
                    <p className="mt-1 pl-4 text-amber-300">{l.a}</p>
                  </motion.div>
                ))}
                <p className="text-stone-300"><span className="text-emerald-400">➜</span> <span className="text-yellow-300">~</span> <span className="inline-block h-4 w-2 animate-blink bg-yellow-300 align-middle" /></p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
