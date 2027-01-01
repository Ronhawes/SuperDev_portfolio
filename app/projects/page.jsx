"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HiArrowRight } from "react-icons/hi";
import { projects } from "@/lib/projects";
import { useFrame } from "@/hooks/useFrame";

export default function ProjectsPage() {
  const list = useRef(null);
  const preview = useRef(null);
  const position = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [active, setActive] = useState(null);

  // The preview trails the cursor and leans into the direction of travel.
  useFrame(list, (delta) => {
    const p = position.current;
    const ease = Math.min(delta * 9, 1);
    const lag = p.targetX - p.x;
    p.x += lag * ease;
    p.y += (p.targetY - p.y) * ease;
    const tilt = Math.max(-10, Math.min(10, lag * 0.05));
    preview.current.style.transform = `translate(-50%, -50%) translate3d(${p.x}px, ${p.y}px, 0) rotate(${tilt}deg)`;
  });

  const moveTo = (x, y, jump) => {
    const p = position.current;
    p.targetX = x;
    p.targetY = y;
    if (jump) {
      p.x = x;
      p.y = y;
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32 text-white xl:px-12">
      <h1 className="text-5xl font-medium tracking-tight md:text-7xl">Projects</h1>
      <p className="mt-6 max-w-xl text-lg text-white/80">
        Here are a few side projects I have been working on to improve my coding
        skills.
      </p>

      <ul
        ref={list}
        className="mt-16 border-b border-white/20"
        onPointerLeave={() => setActive(null)}
      >
        {projects.map(({ title, href, description, images }, index) => (
          <li key={title} className="border-t border-white/20">
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={(event) => {
                if (event.pointerType === "touch") return;
                moveTo(event.clientX, event.clientY, active === null);
                setActive(index);
              }}
              onPointerMove={(event) => moveTo(event.clientX, event.clientY)}
              className={`group grid gap-x-10 gap-y-4 py-8 transition-opacity duration-300 lg:grid-cols-[1.3fr_1fr_auto] lg:items-center lg:py-10 ${
                active !== null && active !== index ? "lg:opacity-40" : ""
              }`}
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl bg-[#161616] lg:hidden">
                <Image src={images[0]} alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
              </span>
              <h2 className="break-words text-3xl font-medium tracking-tight transition-transform duration-300 md:text-5xl lg:group-hover:translate-x-3">
                {title}
              </h2>
              <p className="text-white/80">{description}</p>
              <span className="hidden h-12 w-12 place-items-center rounded-full border border-white/50 transition-colors group-hover:bg-white group-hover:text-black lg:grid">
                <HiArrowRight aria-hidden="true" className="-rotate-45" />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-20 hidden lg:block"
      >
        <div
          className={`relative aspect-[4/3] w-[24rem] overflow-hidden rounded-3xl bg-[#161616] transition duration-300 ${
            active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {projects.map(({ title, images }, index) => (
            <Image
              key={title}
              src={images[0]}
              alt=""
              fill
              sizes="384px"
              className={`object-cover transition-opacity duration-300 ${
                active === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
