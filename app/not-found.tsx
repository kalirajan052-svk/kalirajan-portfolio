import Link from "next/link";
import { TbArrowLeft } from "react-icons/tb";
import RobotMascot from "@/components/illustrations/RobotMascot";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-32 text-center">
      <div className="relative">
        <p className="font-display text-[10rem] font-black leading-none text-white/5 md:text-[16rem]">404</p>
        <div className="absolute inset-0 grid place-items-center">
          <RobotMascot className="h-40 w-40 animate-float md:h-52 md:w-52" />
        </div>
      </div>
      <h1 className="mt-4 font-display text-4xl font-bold text-white">
        This route isn&apos;t in my <span className="text-gradient">microservices</span>
      </h1>
      <p className="mt-4 max-w-md text-stone-400">
        Kali.AI searched every service, register and abstract — no match. Let&apos;s get you back on track.
      </p>
      <Link href="/" className="btn-primary mt-10">
        <TbArrowLeft /> Back home
      </Link>
    </section>
  );
}
