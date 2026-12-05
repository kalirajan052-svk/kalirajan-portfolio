import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  desc,
  center = false,
  as = "h2",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  desc?: string;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  const H = as;
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal>
        <p className="eyebrow mb-4 inline-flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-yellow-400" />
          <ScrambleText text={eyebrow} />
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <H className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </H>
      </Reveal>
      {desc && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-stone-400 md:text-lg">{desc}</p>
        </Reveal>
      )}
    </div>
  );
}
