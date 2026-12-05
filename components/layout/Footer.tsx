import Link from "next/link";
import { TbArrowUpRight, TbBrandLinkedin, TbMail, TbPhone, TbMapPin, TbDownload } from "react-icons/tb";
import { SiNextdotjs, SiTailwindcss, SiFramer, SiTypescript } from "react-icons/si";
import { navLinks, profile } from "@/lib/data";
import Magnetic from "../ui/Magnetic";

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
      <div className="container-x py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="eyebrow mb-4">Let&apos;s build something</p>
            <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl">
              Have a SaaS platform <br /> to <span className="text-gradient">scale?</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/contact" className="btn-primary">
                  Start a conversation <TbArrowUpRight />
                </Link>
              </Magnetic>
              <Magnetic>
                <a href={profile.resume} download className="btn-ghost">
                  <TbDownload /> Resume
                </a>
              </Magnetic>
            </div>
          </div>

          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-stone-500">Navigate</p>
            <ul className="grid grid-cols-2 gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-1 text-stone-300 transition hover:text-white">
                    {l.label}
                    <TbArrowUpRight className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-stone-500">Reach me</p>
            <ul className="space-y-3 text-stone-300">
              <li>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 transition hover:text-yellow-300">
                  <TbMail className="text-amber-400" /> {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className="flex items-center gap-3 transition hover:text-yellow-300">
                  <TbPhone className="text-amber-400" /> {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <TbMapPin className="text-amber-400" /> {profile.location}
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-yellow-300">
                  <TbBrandLinkedin className="text-amber-400" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 select-none overflow-hidden">
          <p className="bg-gradient-to-b from-white/15 to-transparent bg-clip-text text-center font-display text-[18vw] font-black leading-none tracking-tighter text-transparent lg:text-[11rem]">
            KALIRAJAN
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-stone-500 md:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Crafted with care in Tamil Nadu.</p>
          <p className="flex items-center gap-3">
            Built with
            <SiNextdotjs title="Next.js" className="h-4 w-4 text-white" />
            <SiTypescript title="TypeScript" className="h-4 w-4 text-[#3178c6]" />
            <SiTailwindcss title="Tailwind CSS" className="h-4 w-4 text-[#38bdf8]" />
            <SiFramer title="Framer Motion" className="h-4 w-4 text-[#e94dff]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
