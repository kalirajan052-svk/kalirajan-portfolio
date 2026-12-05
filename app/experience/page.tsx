import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import Timeline from "@/components/experience/Timeline";
import TeamIllustration from "@/components/illustrations/TeamIllustration";

export const metadata: Metadata = {
  title: "Experience",
  description: "12+ years — Tech Lead at Aparajitha Corporate Services and Senior Programmer at The Chennai Silks.",
};

const impact = [
  { to: 30, suffix: "%", label: "Faster delivery cycle", sub: "via sprint planning, reviews & UAT" },
  { to: 80, suffix: "%", label: "Less manual compliance", sub: "automated statutory documents" },
  { to: 5, suffix: "", label: "Micro-frontend modules", sub: "independently deployable" },
  { to: 11, suffix: "", label: "Engineers led", sub: "Angular + Python cross-functional" },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Career"
        title="12+ years of"
        highlight="shipping"
        desc="From programmer to Tech Lead — building HRMS, payroll, attendance, statutory compliance and risk management software since 2014."
      >
        <TeamIllustration className="w-full drop-shadow-[0_20px_50px_rgba(217,119,6,0.35)]" />
      </PageHeader>

      <section className="container-x py-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {impact.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} dir="scale">
              <div className="glass h-full rounded-3xl p-6">
                <p className="font-display text-5xl font-bold text-gradient-static">
                  <Counter to={m.to} suffix={m.suffix} />
                </p>
                <p className="mt-2 font-medium text-white">{m.label}</p>
                <p className="text-xs text-stone-500">{m.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x py-20">
        <div className="mb-16">
          <SectionHeading eyebrow="Timeline" title="Where I've" highlight="worked" />
        </div>
        <Timeline />
      </section>
    </>
  );
}
