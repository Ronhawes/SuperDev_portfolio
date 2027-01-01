"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import {
  SiFigma,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import FloatingHero from "@/components/home/FloatingHero";
import IdeaWall from "@/components/home/IdeaWall";
import TrailScene from "@/components/home/TrailScene";

const tools = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Prisma", Icon: SiPrisma },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Figma", Icon: SiFigma },
];

export default function Home() {
  const [paused, setPaused] = useState(false);

  // Visitors who ask their system for less motion start with it paused.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="text-white">
        <FloatingHero paused={paused} onTogglePause={() => setPaused((p) => !p)} />
        <TrailScene />

        <section className="px-6 py-24 md:py-36">
          <div className="md:ml-[33vw] md:max-w-3xl">
            <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl">
              I am a Software Engineer passionate about building scalable,
              high-performance applications and optimizing backend
              architectures. I&#39;m seeking to leverage expertise in fullstack
              development to create efficient, user-friendly applications that
              enhance system reliability and user experience.
            </p>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-white/50 px-5 py-2.5 font-medium transition-colors hover:bg-white hover:text-black"
            >
              More about me
              <HiArrowRight
                aria-hidden="true"
                className="-rotate-45 transition-transform group-hover:rotate-0"
              />
            </Link>
          </div>

          <h2 className="mt-24 text-sm text-white/70">Tools I work with</h2>
          <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-6 lg:justify-between">
            {tools.map(({ name, Icon }) => (
              <li key={name} className="flex items-center gap-3 text-lg font-medium">
                <Icon aria-hidden="true" className="text-2xl" />
                {name}
              </li>
            ))}
          </ul>
        </section>

        <IdeaWall paused={paused} />
      </main>
    </MotionConfig>
  );
}
