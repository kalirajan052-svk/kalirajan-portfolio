import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TbArrowLeft, TbArrowRight, TbCheck, TbUser, TbBox, TbStack2 } from "react-icons/tb";
import { projects } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import TechBadge from "@/components/ui/TechBadge";
import ProjectCover from "@/components/illustrations/ProjectCover";
import FlowPipeline from "@/components/projects/FlowPipeline";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} — ${p.subtitle}`, description: p.summary };
}

export default async function ProjectDetail({ params }: Params) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const [a, b] = p.accent;

  return (
    <article className="pt-32 md:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] opacity-40" style={{ background: `radial-gradient(60% 50% at 50% 0%, ${a}, transparent)` }} />
      <div className="container-x">
        <Reveal>
          <Link href="/projects" className="group mb-8 inline-flex items-center gap-2 text-sm text-stone-400 hover:text-white">
            <TbArrowLeft className="transition-transform group-hover:-translate-x-1" /> All projects
          </Link>
        </Reveal>

        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal>
              <div className="flex flex-wrap gap-2">
                <span className="chip font-mono">Project {p.index}</span>
                {p.current && <span className="chip border-emerald-400/30 bg-emerald-400/10 text-emerald-300">● Current</span>}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white md:text-7xl">
                {p.title}
                <span className="mt-2 block text-3xl md:text-4xl" style={{ background: `linear-gradient(90deg, ${a}, ${b})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  {p.subtitle}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-400">{p.summary}</p>
            </Reveal>
          </div>
          <Reveal delay={0.2} dir="right">
            <dl className="glass grid grid-cols-1 gap-4 rounded-3xl p-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <TbUser className="mt-1 text-yellow-300" />
                <div><dt className="text-xs uppercase tracking-wider text-stone-500">Role</dt><dd className="font-medium text-white">{p.role}</dd></div>
              </div>
              <div className="flex items-start gap-3">
                <TbBox className="mt-1 text-yellow-300" />
                <div><dt className="text-xs uppercase tracking-wider text-stone-500">Type</dt><dd className="font-medium text-white">{p.type}</dd></div>
              </div>
              <div className="flex items-start gap-3 sm:col-span-2">
                <TbStack2 className="mt-1 text-yellow-300" />
                <div>
                  <dt className="mb-2 text-xs uppercase tracking-wider text-stone-500">Stack</dt>
                  <dd className="flex flex-wrap gap-2">{p.stack.map((s) => <TechBadge key={s} id={s} size="sm" />)}</dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal dir="blur" className="mt-14">
          <div className="group glass rounded-[2rem] p-3">
            <ProjectCover project={p} className="aspect-[16/8]" />
          </div>
        </Reveal>

        <section className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {p.metrics.map((m, k) => (
            <Reveal key={m.label} delay={k * 0.08} dir="scale">
              <div className="glass rounded-3xl p-6 text-center">
                <p className="font-display text-4xl font-bold" style={{ background: `linear-gradient(90deg, ${a}, ${b})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  {m.value}
                </p>
                <p className="mt-1 text-sm text-stone-400">{m.label}</p>
              </div>
            </Reveal>
          ))}
        </section>

        <section className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow mb-3">Contribution</p>
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">What I delivered</h2>
            <p className="mt-4 text-stone-400">Key responsibilities and outcomes as {p.role}.</p>
          </Reveal>
          <ul className="space-y-4">
            {p.highlights.map((h, k) => (
              <Reveal key={k} delay={k * 0.06} dir="right">
                <li className="glass flex gap-4 rounded-2xl p-5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
                    <TbCheck className="h-4 w-4 text-white" />
                  </span>
                  <span className="leading-relaxed text-stone-300">{h}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="mt-24">
          <Reveal>
            <p className="eyebrow mb-3">Architecture</p>
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">Request flow</h2>
          </Reveal>
          <FlowPipeline steps={p.architecture} accent={p.accent} />
        </section>

        <nav className="mt-28 grid gap-4 border-t border-white/5 pt-10 sm:grid-cols-2" aria-label="More projects">
          <Link href={`/projects/${prev.slug}`} className="glass group rounded-3xl p-6 transition hover:border-amber-400/40">
            <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500"><TbArrowLeft className="transition-transform group-hover:-translate-x-1" /> Previous</p>
            <p className="mt-2 font-display text-xl font-semibold text-white">{prev.title}</p>
          </Link>
          <Link href={`/projects/${next.slug}`} className="glass group rounded-3xl p-6 text-right transition hover:border-amber-400/40">
            <p className="flex items-center justify-end gap-2 text-xs uppercase tracking-wider text-stone-500">Next <TbArrowRight className="transition-transform group-hover:translate-x-1" /></p>
            <p className="mt-2 font-display text-xl font-semibold text-white">{next.title}</p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
