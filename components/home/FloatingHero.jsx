"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { HiArrowRight, HiPause, HiPlay } from "react-icons/hi";
import { screens } from "@/lib/projects";
import { useFrame } from "@/hooks/useFrame";
import Rise from "./Rise";
import Wordmark from "./Wordmark";

const cards = [
  ...screens.slice(0, 5),
  { src: "/hero.jpg", label: "About Ronnie", href: "/about" },
  ...screens.slice(5),
];

// Where each card heads as it approaches, as fractions of the stage. They fan
// out in turn so two consecutive cards never leave along the same line.
const headings = [
  [-0.85, -0.5],
  [0.95, -0.4],
  [-0.35, 0.95],
  [0.35, -0.95],
  [-1, 0.1],
  [1, 0.05],
  [-0.5, -0.9],
  [0.1, 1],
  [0.7, -0.75],
  [-0.9, 0.35],
  [0, -1],
];

const focusAreas = [
  "Fullstack Development",
  "Backend Architecture",
  "Database Management",
  "Interface Design",
];

const NEAR = 1.5;
const FAR = 0.1;

export default function FloatingHero({ paused, onTogglePause }) {
  const stage = useRef(null);
  const nodes = useRef([]);
  const state = useRef({
    time: 0.62,
    speed: 0,
    boost: 0,
    hovering: false,
    pointer: { x: 0, y: 0 },
    eased: { x: 0, y: 0 },
  });

  useEffect(() => {
    const s = state.current;
    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      s.pointer.x = event.clientX / window.innerWidth - 0.5;
      s.pointer.y = event.clientY / window.innerHeight - 0.5;
      const travel = Math.hypot(event.movementX, event.movementY);
      s.boost = Math.min(s.boost + travel / 500, 1.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(stage, (delta) => {
    const s = state.current;
    const width = stage.current.clientWidth;
    const height = stage.current.clientHeight;

    const target = paused || s.hovering ? 0 : 1 + s.boost;
    s.speed += (target - s.speed) * Math.min(delta * 5, 1);
    if (target === 0 && s.speed < 0.02) s.speed = 0;
    s.boost *= Math.exp(-delta * 2);
    s.time += delta * s.speed * 0.055;

    const drift = paused ? 0 : 1;
    const ease = Math.min(delta * 4, 1);
    s.eased.x += (s.pointer.x * drift - s.eased.x) * ease;
    s.eased.y += (s.pointer.y * drift - s.eased.y) * ease;

    nodes.current.forEach((node, i) => {
      if (!node) return;
      const progress = (s.time + i / cards.length) % 1;
      // Exponential growth reads as constant speed towards the viewer.
      const scale = FAR * Math.pow(NEAR / FAR, progress);
      const [dx, dy] = headings[i];
      const reach = scale - FAR;
      const x = dx * reach * width * 0.72 - s.eased.x * scale * 160;
      const y = dy * reach * height * 0.85 - s.eased.y * scale * 160;
      const opacity = Math.min(progress / 0.15, (1 - progress) / 0.06, 1);
      node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      node.style.opacity = opacity;
      node.style.zIndex = Math.round(scale * 100);
      node.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
    });
  });

  const hover = (value) => (event) => {
    if (event.pointerType !== "touch") state.current.hovering = value;
  };

  return (
    <section
      ref={stage}
      className="relative isolate flex min-h-[620px] flex-col overflow-hidden px-6 pb-8 pt-28 h-[100svh]"
    >
      <h1 className="sr-only">Ronnie Maganga, Software Engineer</h1>

      <div className="grid grid-cols-2 gap-6 text-sm leading-tight md:grid-cols-4">
        <p className="pointer-events-none relative z-20">
          <Rise delay={0.5}>Software Engineer</Rise>
          <Rise delay={0.58}>Fullstack Developer</Rise>
          <Rise delay={0.66}>Backend Developer</Rise>
        </p>
        <div className="relative z-20 md:col-start-4">
          <Rise delay={0.7}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 font-medium text-black transition-colors hover:bg-[#ff5c00]"
            >
              See my work
              <HiArrowRight
                aria-hidden="true"
                className="-rotate-45 transition-transform group-hover:rotate-0"
              />
            </Link>
          </Rise>
        </div>
      </div>

      <div className="my-auto py-8">
        <Wordmark />
      </div>

      {/* The same work is listed, in a fixed order, on the projects page, so
          these moving duplicates stay out of the tab order. */}
      <div aria-hidden="true" className="absolute inset-0 z-10 motion-safe:animate-[appear_1s_1s_both]">
        {cards.map(({ src, label, href }, i) => (
          <a
            key={src}
            ref={(node) => (nodes.current[i] = node)}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            tabIndex={-1}
            draggable={false}
            onPointerEnter={hover(true)}
            onPointerLeave={hover(false)}
            className="float-card group"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 768px) 640px, 420px"
              priority={i < 4}
              draggable={false}
              className="object-cover"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/60 text-4xl font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {label}
            </span>
          </a>
        ))}
      </div>

      <div className="pointer-events-none relative z-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <ul className="order-last flex max-w-sm flex-wrap gap-1.5 text-xs md:order-first">
          {focusAreas.map((area, i) => (
            <li key={area}>
              <Rise delay={0.9 + i * 0.06}>
                <span className="block rounded-full border border-white/40 bg-black/70 px-3 py-1.5">
                  {area}
                </span>
              </Rise>
            </li>
          ))}
        </ul>
        <div className="flex items-end justify-between gap-10">
          <p className="hero-copy text-xl font-medium leading-tight tracking-tight md:text-2xl">
            <Rise delay={0.75}>Good software</Rise>
            <Rise delay={0.83}>should feel effortless.</Rise>
          </p>
          <button
            type="button"
            onClick={onTogglePause}
            className="pointer-events-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/40 bg-black/70 transition-colors hover:bg-white hover:text-black"
          >
            <span className="sr-only">
              {paused ? "Play background motion" : "Pause background motion"}
            </span>
            {paused ? <HiPlay aria-hidden="true" /> : <HiPause aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
}
