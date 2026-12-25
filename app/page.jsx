"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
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
import hero from "../public/hero.jpg";

const roles = ["Software Engineer", "Fullstack Developer", "Backend Developer"];

const focusAreas = [
  "Fullstack Development",
  "Backend Architecture",
  "Database Management",
  "Interface Design",
];

const tools = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Prisma", Icon: SiPrisma },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Figma", Icon: SiFigma },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="text-white">
      <div className="rounded-b-[3rem] bg-[#161616] md:rounded-b-[5rem]">
        {/* Hero */}
        <section className="hero relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-b-[3rem] lg:h-screen lg:max-h-[960px] md:rounded-b-[5rem]">
          <div className="hero-photo absolute -z-20">
            <Image
              src={hero}
              alt="Portrait of Ronnie Maganga"
              fill
              priority
              sizes="(min-width: 1024px) 1100px, 544px"
              className="object-cover object-top"
            />
          </div>
          <div className="hero-shade absolute inset-0 -z-10" />

          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.2 }}
            className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-10 pt-[22rem] md:px-10 md:pb-14 lg:pt-28"
          >
            <div className="flex flex-col gap-8 lg:my-auto lg:flex-row lg:items-end lg:justify-between">
              <motion.div variants={fadeUp}>
                <p className="text-xl font-semibold md:text-2xl">
                  Hey, I&#39;m Maganga Ronnie
                </p>
                <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="block"
                  >
                    {roles[roleIndex].split(" ").map((word) => (
                      <span key={word} className="block">
                        {word}
                      </span>
                    ))}
                  </motion.span>
                </h1>
              </motion.div>

              <motion.div variants={fadeUp} className="max-w-[17rem]">
                <p className="text-xl font-semibold leading-snug md:text-2xl">
                  Good software should feel effortless.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  I build scalable, high-performance applications, from backend
                  architecture to the interface.
                </p>
              </motion.div>
            </div>

            <motion.ul
              variants={fadeUp}
              className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4"
            >
              {focusAreas.map((area, i) => (
                <li key={area}>
                  <p className="font-bold">
                    <span className="text-[#ff5c00]">#</span>0{i + 1}
                  </p>
                  <p className="mt-1 text-sm md:text-base">{area}</p>
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </section>

        {/* Tools */}
        <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 md:px-10 lg:flex-row lg:items-center lg:gap-12 lg:py-16">
          <h2 className="shrink-0 text-sm font-semibold">
            Tools I work with
          </h2>
          <ul className="flex flex-1 flex-wrap items-center gap-x-8 gap-y-4 lg:justify-between">
            {tools.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2 font-semibold text-white/90"
              >
                <Icon aria-hidden="true" className="text-xl" />
                {name}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Intro */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-2 md:px-10 md:py-32">
        <div>
          <p className="text-xl font-semibold text-[#ff5c00] md:text-2xl">
            Behind the Code
          </p>
          <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
            Building Systems That Stay Fast and Reliable
          </h2>
        </div>
        <div>
          <p className="text-lg font-medium leading-relaxed md:text-xl">
            I am a Software Engineer passionate about building scalable,
            high-performance applications and optimizing backend architectures.
            I&#39;m seeking to leverage expertise in fullstack development to
            create efficient, user-friendly applications that enhance system
            reliability and user experience.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/Contact"
              className="group flex items-center gap-4 rounded-full bg-[#ff5c00] py-1.5 pl-6 pr-1.5 font-semibold text-black transition hover:bg-[#ff7424]"
            >
              Get in touch
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#ff5c00] transition-transform group-hover:translate-x-0.5">
                <HiArrowRight aria-hidden="true" />
              </span>
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline decoration-[#ff5c00] decoration-2 underline-offset-8 hover:text-[#ff7424]"
            >
              My CV
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
