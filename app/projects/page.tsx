import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ProjectGrid from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "GRC Platform, Compfie-2, Biometric Time Office, Dinero Payroll and CLCS — enterprise SaaS, web and desktop products.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Products I've"
        highlight="architected"
        desc="Multi-tenant SaaS, biometric systems and payroll engines — built for enterprises that can't afford to be non-compliant."
      />
      <section className="container-x pb-10">
        <ProjectGrid />
      </section>
    </>
  );
}
