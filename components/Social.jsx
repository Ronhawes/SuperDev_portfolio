"use client"
import { usePathname } from "next/navigation"
import { socials } from "@/lib/socials"

const Social = () => {
  const pathname = usePathname()
  // The home page carries these links inside its closing scene.
  if (pathname === "/") return null

  return (
    <div className="hidden xl:fixed xl:bottom-0 xl:z-10 xl:block xl:w-24">
      <ul className="flex flex-col items-center space-y-6 after:block after:h-28 after:w-px after:bg-white/60">
        {socials.map(({ name, href, Icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="block text-white transition-colors hover:text-[#ff5c00]"
            >
              <span className="sr-only">{name}</span>
              <Icon aria-hidden="true" size={25} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Social
