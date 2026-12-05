import { getTech } from "@/lib/tech";

export default function TechMarquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div
        className={`flex w-max gap-4 py-3 group-hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-rev" : "animate-marquee"
        }`}
      >
        {list.map((id, i) => {
          const { Icon, label, color } = getTech(id);
          return (
            <div
              key={i}
              aria-hidden={i >= items.length}
              className="glass flex items-center gap-3 rounded-2xl px-5 py-3 transition-transform duration-300 hover:-translate-y-1"
            >
              <Icon className="h-7 w-7" style={{ color, filter: `drop-shadow(0 0 10px ${color}66)` }} />
              <span className="whitespace-nowrap text-sm font-medium text-stone-200">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
