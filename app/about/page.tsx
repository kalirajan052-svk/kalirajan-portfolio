import type { Metadata } from "next";
import Link from "next/link";
import {
  TbMapPin, TbBriefcase, TbLanguage, TbSchool, TbCertificate, TbNetwork, TbChalkboard,
  TbTrophy, TbKarate, TbArrowRight, TbTargetArrow, TbRocket, TbUsersGroup, TbShieldCheck, TbBrain,
} from "react-icons/tb";
import type { IconType } from "react-icons";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import IdCard from "@/components/illustrations/IdCard";
import { certifications, education, profile, softSkills } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name} — ${profile.role} with 12+ years building GRC, Payroll and HRMS SaaS platforms.`,
};

const facts: { icon: IconType; label: string; value: string }[] = [
  { icon: TbBriefcase, label: "Experience", value: "12+ years" },
  { icon: TbMapPin, label: "Based in", value: "Sivakasi, Tamil Nadu" },
  { icon: TbSchool, label: "Education", value: "MCA (79%)" },
  { icon: TbLanguage, label: "Languages", value: "English · Tamil" },
];

const values: { icon: IconType; title: string; text: string; color: string }[] = [
  { icon: TbTargetArrow, title: "Clean architecture", text: "Clear boundaries — micro-frontends, microservices and 3-tier designs that teams can evolve safely.", color: "#f59e0b" },
  { icon: TbRocket, title: "DevOps automation", text: "If it ships more than twice, it gets a pipeline. GitLab CI/CD, Docker and Nginx for zero-downtime releases.", color: "#facc15" },
  { icon: TbUsersGroup, title: "Engineering leadership", text: "Sprint planning, code review and mentoring that turn an 11-person team into a delivery engine.", color: "#f97316" },
  { icon: TbShieldCheck, title: "Compliance-first", text: "Indian statutory & labour law baked into the product, so clients stay compliant by default.", color: "#a3e635" },
];

const certIcons: Record<string, IconType> = {
  ai: TbBrain, cert: TbCertificate, network: TbNetwork, teach: TbChalkboard, trophy: TbTrophy, karate: TbKarate,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About me"
        title="The engineer behind the"
        highlight="compliance cloud"
      >
        <IdCard />
      </PageHeader>

      <section className="container-x grid gap-12 py-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-stone-300">
            <p>
              I&apos;m <span className="font-semibold text-white">{profile.name}</span> — a results-driven Full Stack Developer and Tech Lead with
              <span className="text-gradient-static font-semibold"> 12+ years</span> of enterprise software experience.
            </p>
            <p className="text-stone-400">
              I specialise in SaaS-based <span className="text-white">GRC (Governance, Risk &amp; Compliance)</span>, Payroll and HRMS platforms. My
              toolkit spans Angular Micro-Frontend architecture, Python FastAPI &amp; Django REST microservices, .NET solutions and AI / LLM workflows with LangChain &amp; LangGraph.
            </p>
            <p className="text-stone-400">
              Today I lead an 11-member cross-functional team at Aparajitha Corporate Services, delivering scalable, multi-tenant compliance platforms
              aligned with Indian statutory and labour law. My journey began building HRMS, payroll and
              inventory systems at The Chennai Silks, and has now spent 10+ years architecting cloud compliance and risk products.
            </p>
            <p className="text-stone-400">
              I&apos;m passionate about clean architecture, DevOps automation and high-impact engineering leadership. Outside of code, I&apos;m a
              certified martial arts trainer — discipline translates surprisingly well to debugging.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 self-start">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08} dir="scale">
              <div className="glass h-full rounded-2xl p-5">
                <f.icon className="mb-3 h-6 w-6 text-yellow-300" />
                <p className="text-xs uppercase tracking-wider text-stone-500">{f.label}</p>
                <p className="mt-1 font-semibold text-white">{f.value}</p>
              </div>
            </Reveal>
          ))}
          <Reveal className="col-span-2" delay={0.3}>
            <Link href="/contact" className="btn-primary w-full justify-center">
              Let&apos;s work together <TbArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHeading eyebrow="Principles" title="What" highlight="drives me" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <TiltCard className="glass h-full rounded-3xl p-7">
                <div className="relative z-10">
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl" style={{ background: `${v.color}22`, boxShadow: `0 0 30px -8px ${v.color}` }}>
                    <v.icon className="h-6 w-6" style={{ color: v.color }} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-400">{v.text}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-16 py-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Education" title="Academic" highlight="roots" />
          <div className="relative mt-10 space-y-6 border-l border-amber-500/30 pl-8">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.1} dir="left">
                <div className="relative">
                  <span className="absolute -left-[41px] top-2 grid h-5 w-5 place-items-center rounded-full bg-[#0a0806] ring-2 ring-amber-500">
                    <span className="h-2 w-2 rounded-full bg-yellow-300" />
                  </span>
                  <div className="glass rounded-2xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs text-yellow-300">{e.period}</p>
                      <span className="chip border-emerald-400/30 text-emerald-300">{e.score}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">{e.degree}</h3>
                    <p className="text-sm text-stone-400">{e.school}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Recognition" title="Certifications &" highlight="wins" />
          <div className="mt-10 space-y-3">
            {certifications.map((c, i) => {
              const Icon = certIcons[c.icon];
              return (
                <Reveal key={c.title} delay={i * 0.06} dir="right">
                  <div className="glass group flex items-center gap-4 rounded-2xl p-4 transition hover:border-amber-400/40">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 transition-transform group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-6 w-6 text-amber-300" />
                    </span>
                    <div className="flex-1">
                      <p className="font-medium text-white">{c.title}</p>
                      <p className="text-sm text-stone-500">{c.org}</p>
                    </div>
                    {c.year && <span className="font-mono text-xs text-stone-500">{c.year}</span>}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <Reveal>
          <div className="glass rounded-3xl p-8 text-center md:p-12">
            <p className="eyebrow mb-6">Soft skills</p>
            <div className="flex flex-wrap justify-center gap-3">
              {softSkills.map((s) => (
                <span key={s} className="rounded-full border border-white/10 bg-gradient-to-r from-amber-600/15 to-yellow-500/10 px-5 py-2.5 text-sm text-stone-200 transition hover:-translate-y-1 hover:border-yellow-400/40">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
