import type { ReactNode } from "react";
import SectionHeading from "./SectionHeading";

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  desc,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  desc?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-36 pb-12 md:pt-44 md:pb-16">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} highlight={highlight} desc={desc} />
        {children && <div className="relative mx-auto w-full max-w-lg">{children}</div>}
      </div>
    </section>
  );
}
