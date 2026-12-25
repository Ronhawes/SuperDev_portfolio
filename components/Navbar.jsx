"use client";
import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { Popover, Transition } from "@headlessui/react";
import { usePathname } from "next/navigation";
import { HiArrowRight, HiMenu, HiX } from "react-icons/hi";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/resources" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Popover
      className={`fixed top-0 z-50 w-full text-white transition-colors duration-300 ${
        scrolled ? "bg-[#0d0d0d]/90 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Ronnie Maganga
        </Link>

        <Popover.Button className="rounded-md p-2 md:hidden">
          <span className="sr-only">Open menu</span>
          <HiMenu aria-hidden="true" className="h-6 w-6" />
        </Popover.Button>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(({ name, href }) => (
            <Link
              key={name}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`underline-offset-8 hover:underline ${
                pathname === href ? "font-bold" : "font-medium"
              }`}
            >
              {name}
            </Link>
          ))}
          <Link
            href="/Contact"
            className="group flex items-center gap-4 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-black"
          >
            Get in touch
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff5c00] text-white transition-transform group-hover:translate-x-0.5">
              <HiArrowRight aria-hidden="true" />
            </span>
          </Link>
        </nav>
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
          className="absolute inset-x-0 top-0 origin-top-right p-2 transition md:hidden"
        >
          {({ close }) => (
            <div className="rounded-3xl bg-[#161616] p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold">Ronnie Maganga</span>
                <Popover.Button className="rounded-md p-2">
                  <span className="sr-only">Close menu</span>
                  <HiX aria-hidden="true" className="h-6 w-6" />
                </Popover.Button>
              </div>
              <div className="mt-4 space-y-4">
                {[...links, { name: "Get in touch", href: "/Contact" }].map(
                  ({ name, href }) => (
                    <Link
                      key={name}
                      href={href}
                      onClick={() => close()}
                      className={`block text-lg ${
                        pathname === href
                          ? "font-bold text-[#ff5c00]"
                          : "font-medium"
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
