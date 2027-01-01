"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { HiArrowDown } from "react-icons/hi";
import { screens } from "@/lib/projects";
import { useFrame } from "@/hooks/useFrame";
import Rise from "./Rise";

const trail = [...screens, ...screens.slice(0, 4)];

// Cubic Bézier the cards ride along, in fractions of the stage: in from the
// lower left, a dip under the headline, then up and out to the right.
const path = [
  [0.1, 0.52],
  [0.38, 0.98],
  [0.62, 0.22],
  [1.3, 0.2],
];
const GAP = 0.055;
const LENGTH = 1 + GAP * (trail.length - 1);

const bezier = (t, axis) => {
  const u = 1 - t;
  return (
    u * u * u * path[0][axis] +
    3 * u * u * t * path[1][axis] +
    3 * u * t * t * path[2][axis] +
    t * t * t * path[3][axis]
  );
};
const clamp = (value) => Math.min(Math.max(value, 0), 1);

export default function TrailScene() {
  const section = useRef(null);
  const stage = useRef(null);
  const headline = useRef(null);
  const nodes = useRef([]);
  const state = useRef({ progress: 0, x: 0, y: 0, px: 0, py: 0 });

  useEffect(() => {
    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      state.current.px = event.clientX / window.innerWidth - 0.5;
      state.current.py = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(section, (delta) => {
    const s = state.current;
    const { top, height } = section.current.getBoundingClientRect();
    const view = stage.current.clientHeight;
    const width = stage.current.clientWidth;
    // Start slightly before the stage pins so the scene never opens empty.
    const target = clamp((view * 0.35 - top) / (height - view * 0.75));
    const ease = Math.min(delta * 7, 1);
    s.progress += (target - s.progress) * ease;
    s.x += (s.px - s.x) * ease * 0.5;
    s.y += (s.py - s.y) * ease * 0.5;

    headline.current.style.setProperty("--lit", `${s.progress * 150}%`);

    nodes.current.forEach((node, i) => {
      if (!node) return;
      const t = s.progress * LENGTH - i * GAP;
      if (t <= 0 || t >= 1) {
        node.style.visibility = "hidden";
        return;
      }
      const enter = clamp(t / 0.05);
      // The pointer bends the ribbon, tugging the newest cards the most.
      const pull = (1 - t) * 140;
      const x = bezier(t, 0) * width + s.x * pull;
      const y = bezier(t, 1) * view + s.y * pull;
      node.style.visibility = "visible";
      node.style.opacity = enter;
      node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${0.7 + enter * 0.3})`;
    });
  });

  return (
    <section ref={section} className="relative motion-safe:h-[340vh]">
      <div
        ref={stage}
        className="top-0 flex min-h-[600px] flex-col overflow-hidden px-6 pb-10 pt-28 h-[100svh] motion-safe:sticky"
      >
        <p className="flex items-center gap-4 text-sm leading-tight md:ml-[14vw]">
          <Rise>Behind the Code</Rise>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/50">
            <HiArrowDown aria-hidden="true" />
          </span>
        </p>

        <h2 ref={headline} className="trail-headline my-auto md:ml-[5vw]">
          <span className="trail-line">Building Systems</span>{" "}
          <em className="trail-line">That Stay Fast</em>{" "}
          <span className="trail-line">and Reliable</span>
        </h2>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
          {trail.map(({ src }, i) => (
            <div key={i} ref={(node) => (nodes.current[i] = node)} className="trail-card">
              <Image src={src} alt="" fill sizes="(min-width: 768px) 24vw, 46vw" className="object-cover" />
            </div>
          ))}
        </div>

        <div className="relative flex justify-between gap-8 text-sm leading-snug">
          <p>
            <Rise>I build scalable,</Rise>
            <Rise delay={0.08}>high-performance applications,</Rise>
            <Rise delay={0.16}>from backend to interface.</Rise>
          </p>
          <p className="self-end md:mr-[14vw]">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#ff5c00] decoration-2 underline-offset-8 hover:text-[#ff7424]"
            >
              Read my CV
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
