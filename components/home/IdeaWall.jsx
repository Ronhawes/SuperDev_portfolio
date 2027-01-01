"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { screens } from "@/lib/projects";
import { socials } from "@/lib/socials";
import { useFrame } from "@/hooks/useFrame";
import Rise from "./Rise";

const ROWS = 5;
const PER_ROW = 14;
const STEP = 360 / PER_ROW;

const examples = [
  "A booking platform for my sports club",
  "A dashboard that keeps up with my data",
  "An API my mobile app can rely on",
];
const starters = ["Booking platform", "Dashboard", "Backend API", "Website"];

/** Types the example prompts out one after another. */
function useTypedPlaceholder(still) {
  const [text, setText] = useState(examples[0]);

  useEffect(() => {
    if (still) {
      setText(examples[0]);
      return;
    }
    let example = 0;
    let length = 0;
    let timer;
    const type = () => {
      const full = examples[example];
      length += 1;
      setText(full.slice(0, length));
      if (length < full.length) {
        timer = setTimeout(type, 45);
      } else {
        example = (example + 1) % examples.length;
        length = 0;
        timer = setTimeout(type, 2400);
      }
    };
    timer = setTimeout(type, 400);
    return () => clearTimeout(timer);
  }, [still]);

  return text;
}

export default function IdeaWall({ paused }) {
  const router = useRouter();
  const wall = useRef(null);
  const input = useRef(null);
  const rings = useRef([]);
  const spin = useRef({ angle: 0, velocity: 0, dragging: false, lastX: 0, moved: 0 });
  const [idea, setIdea] = useState("");
  const reduced = useReducedMotion();
  const placeholder = useTypedPlaceholder(paused || reduced);

  useFrame(wall, (delta) => {
    const s = spin.current;
    if (!s.dragging) {
      const cruise = paused || reduced ? 0 : 2.2;
      s.velocity += (cruise - s.velocity) * Math.min(delta * 2, 1);
      s.angle += s.velocity * delta;
    }
    rings.current.forEach((ring, row) => {
      if (!ring) return;
      const offset = row % 2 ? STEP / 2 : 0;
      const rate = 1 + (row % 3) * 0.18;
      ring.style.transform = `rotateY(${offset + s.angle * rate}deg)`;
    });
  });

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    Object.assign(spin.current, {
      dragging: true,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
      moved: 0,
    });
  };

  useEffect(() => {
    const s = spin.current;
    const onMove = (event) => {
      if (!s.dragging) return;
      const dx = event.clientX - s.lastX;
      const seconds = Math.max((event.timeStamp - s.lastTime) / 1000, 0.008);
      const degrees = dx * 0.07;
      s.angle += degrees;
      s.velocity = Math.max(-120, Math.min(120, degrees / seconds));
      s.moved += Math.abs(dx);
      s.lastX = event.clientX;
      s.lastTime = event.timeStamp;
    };
    const onUp = () => {
      s.dragging = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const onSubmit = (event) => {
    event.preventDefault();
    const text = idea.trim();
    router.push(text ? `/Contact?idea=${encodeURIComponent(text)}` : "/Contact");
  };

  return (
    <section className="relative isolate min-h-[640px] overflow-hidden h-[100svh]">
      <div
        ref={wall}
        aria-hidden="true"
        onPointerDown={onPointerDown}
        className="wall absolute inset-0 -z-10"
      >
        <div className="wall-scene">
          {Array.from({ length: ROWS }, (_, row) => (
            <div
              key={row}
              ref={(node) => (rings.current[row] = node)}
              className="wall-ring"
              style={{ "--row": row }}
            >
              {Array.from({ length: PER_ROW }, (_, column) => {
                const { src, href } = screens[(column + row * 3) % screens.length];
                return (
                  <a
                    key={column}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={-1}
                    draggable={false}
                    onClick={(event) => {
                      if (spin.current.moved > 6) event.preventDefault();
                    }}
                    className="wall-tile"
                    style={{ "--angle": `${column * STEP}deg` }}
                  >
                    <Image src={src} alt="" fill sizes="(min-width: 768px) 30vw, 70vw" draggable={false} className="object-cover" />
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="wall-shade pointer-events-none absolute inset-0 -z-10" />

      <ul className="absolute left-6 top-1/2 hidden -translate-y-1/2 space-y-3 lg:block">
        {socials.map(({ name, href, Icon }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-sm">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-xl text-black transition-colors group-hover:bg-[#ff5c00]">
                <Icon aria-hidden="true" />
              </span>
              {name}
            </a>
          </li>
        ))}
      </ul>

      <div className="pointer-events-none flex h-full flex-col items-center justify-center px-6 text-center">
        <h2 className="text-4xl font-medium leading-[1.05] tracking-tight md:text-5xl">
          <Rise>Have an idea?</Rise>
          <Rise delay={0.08}>Let&#39;s build it.</Rise>
        </h2>

        <form
          onSubmit={onSubmit}
          className="pointer-events-auto mt-8 flex w-full max-w-xl items-center gap-2 rounded-full border border-white/50 bg-black/80 p-1.5 pl-6 focus-within:border-[#ff5c00]"
        >
          <label htmlFor="idea" className="sr-only">
            What do you want to build?
          </label>
          <input
            ref={input}
            id="idea"
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            placeholder={placeholder}
            maxLength={500}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-white/70 focus:outline-none"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 font-medium text-black transition-colors hover:bg-[#ff5c00]"
          >
            Start
            <HiArrowRight aria-hidden="true" className="-rotate-45" />
          </button>
        </form>

        <ul className="pointer-events-auto mt-4 flex flex-wrap justify-center gap-1.5 text-sm">
          {starters.map((starter) => (
            <li key={starter}>
              <button
                type="button"
                onClick={() => {
                  setIdea(`${starter} for `);
                  input.current?.focus();
                }}
                className="rounded-full border border-white/40 bg-black/70 px-4 py-2 transition-colors hover:bg-white hover:text-black"
              >
                {starter}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
