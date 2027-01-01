"use client";
import { Fragment } from "react";
import Link from "next/link";
import { Popover, Transition } from "@headlessui/react";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import { Glyph } from "@/components/home/Wordmark";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/resources" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <Popover className="pointer-events-none fixed top-0 z-50 w-full text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-black/90 to-transparent"
      />
      <div className="flex items-center justify-between px-6 py-5 md:grid md:grid-cols-3">
        <Link href="/" className="pointer-events-auto justify-self-start">
          <span className="sr-only">Ronnie Maganga, home</span>
          <Glyph letter="R" className="h-7 w-7" />
        </Link>

        <Popover.Button className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-[#1c1c1c] md:hidden">
          <span className="sr-only">Open menu</span>
          <HiMenu aria-hidden="true" className="h-5 w-5" />
        </Popover.Button>

        <nav
          aria-label="Main"
          className="pointer-events-auto hidden justify-self-center rounded-full bg-[#1c1c1c] p-1 text-sm font-medium md:flex"
        >
          {links.map(({ name, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={name}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 transition-colors ${
                  active ? "text-black" : "text-white/80 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 36 }
                    }
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative">{name}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          href="/Contact"
          className="pointer-events-auto hidden justify-self-end text-sm font-medium underline-offset-8 hover:underline md:block"
        >
          Get in touch
        </Link>
      </div>

      {/* Mobile menu */}
      <Transition
        as={Fragment}
        enter="duration-200 ease-out"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="duration-100 ease-in"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <Popover.Panel
          focus
          className="pointer-events-auto absolute inset-x-0 top-0 origin-top-right p-2 transition md:hidden"
        >
          {({ close }) => (
            <div className="rounded-3xl bg-[#1c1c1c] p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xl font-medium">Ronnie Maganga</span>
                <Popover.Button className="grid h-11 w-11 place-items-center rounded-full">
                  <span className="sr-only">Close menu</span>
                  <HiX aria-hidden="true" className="h-6 w-6" />
                </Popover.Button>
              </div>
              <div className="mt-4">
                {[...links, { name: "Get in touch", href: "/Contact" }].map(
                  ({ name, href }) => (
                    <Link
                      key={name}
                      href={href}
                      onClick={() => close()}
                      aria-current={pathname === href ? "page" : undefined}
                      className={`block py-2.5 text-3xl font-medium tracking-tight ${
                        pathname === href ? "text-[#ff5c00]" : ""
                      }`}
                    >
                      {name}
                    </Link>
                  )
                )}
              </div>
            </div>
          )}
        </Popover.Panel>
      </Transition>
    </Popover>
  );
};
