import { getTech } from "@/lib/tech";

export default function TechBadge({ id, size = "md" }: { id: string; size?: "sm" | "md" }) {
  const { Icon, label, color } = getTech(id);
  return (
    <span
      className={`group/tb inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] font-medium text-stone-200 transition hover:border-white/25 hover:bg-white/[0.08] ${
        size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
      }`}
    >
      <Icon
        style={{ color }}
        className={`${size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} transition-transform group-hover/tb:rotate-12 group-hover/tb:scale-125`}
      />
      {label}
    </span>
  );
}
