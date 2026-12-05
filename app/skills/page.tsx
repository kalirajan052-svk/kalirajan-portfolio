import type { Metadata } from "next";
import { TbFingerprint, TbFaceId, TbBarcode, TbId, TbFileSpreadsheet, TbReportAnalytics, TbMailForward, TbFileText } from "react-icons/tb";
import type { IconType } from "react-icons";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TechMarquee from "@/components/ui/TechMarquee";
import SkillOrbit from "@/components/skills/SkillOrbit";
import SkillsExplorer from "@/components/skills/SkillsExplorer";
import ProficiencyRings from "@/components/skills/ProficiencyRings";
import { marqueeTech } from "@/lib/data";

export const metadata: Metadata = {
  title: "Skills",
  description: "Angular, TypeScript, Python FastAPI, Django REST, ASP.NET, C#, MySQL, Oracle, GitLab CI/CD, Docker, Nginx and more.",
};

const integrations: { icon: IconType; title: string; desc: string }[] = [
  { icon: TbFingerprint, title: "Fingerprint", desc: "Suprema SDK capture" },
  { icon: TbFaceId, title: "Face detection", desc: "Real-time attendance" },
  { icon: TbBarcode, title: "Barcode", desc: "Badge scanning" },
  { icon: TbId, title: "Proximity card", desc: "RFID access" },
];

const reporting: { icon: IconType; title: string; desc: string }[] = [
  { icon: TbReportAnalytics, title: "SAP Crystal Reports", desc: "Pixel-perfect statutory output" },
  { icon: TbFileText, title: "RDLC", desc: "Embedded .NET reporting" },
  { icon: TbFileSpreadsheet, title: "Excel MIS", desc: "Automated management reports" },
  { icon: TbMailForward, title: "Mail gateways", desc: "Notification workflows" },
];

const architecture = ["Microservices", "Micro-Frontend", "RESTful API Design", "3-Tier", "MVC", "SaaS Multi-Tenant", "RBAC", "Async I/O", "ORM", "Stored Procedures", "Triggers", "OpenAPI"];

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tech stack"
        title="Tools of the"
        highlight="trade"
        desc="Three mastered stacks — Angular/TypeScript, Python FastAPI/Django and ASP.NET/C# — plus the databases, DevOps and integrations that hold enterprise SaaS together."
      >
        <SkillOrbit />
      </PageHeader>

      <section className="py-6">
        <TechMarquee items={marqueeTech} />
      </section>

      <section className="container-x py-20">
        <div className="mb-12">
          <SectionHeading eyebrow="Explore" title="Skill" highlight="matrix" />
        </div>
        <SkillsExplorer />
      </section>

      <section className="container-x py-20">
        <div className="mb-12">
          <SectionHeading eyebrow="Self-rated" title="Proficiency" highlight="levels" desc="As rated on my resume — five dots means I can architect it, ship it and teach it." />
        </div>
        <ProficiencyRings />
      </section>

      <section className="container-x py-20">
        <div className="mb-12">
          <SectionHeading eyebrow="Patterns" title="Architecture" highlight="vocabulary" />
        </div>
        <Reveal>
          <div className="flex flex-wrap gap-3">
            {architecture.map((a) => (
              <span key={a} className="rounded-2xl border border-amber-400/20 bg-amber-500/5 px-5 py-3 font-mono text-sm text-amber-200 transition hover:-translate-y-1 hover:border-yellow-400/50 hover:text-yellow-200">
                {a}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container-x grid gap-10 py-20 lg:grid-cols-2">
        {[
          { title: "Biometric integrations", eyebrow: "Hardware", items: integrations },
          { title: "Reporting & output", eyebrow: "Compliance", items: reporting },
        ].map((block) => (
          <div key={block.title}>
            <Reveal>
              <p className="eyebrow mb-3">{block.eyebrow}</p>
              <h2 className="mb-8 font-display text-3xl font-bold text-white">{block.title}</h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {block.items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.06} dir="scale">
                  <div className="glass group h-full rounded-2xl p-5">
                    <it.icon className="mb-3 h-8 w-8 text-yellow-300 transition-transform group-hover:scale-110" />
                    <p className="font-semibold text-white">{it.title}</p>
                    <p className="text-sm text-stone-500">{it.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
