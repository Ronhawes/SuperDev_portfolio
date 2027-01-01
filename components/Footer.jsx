import { socials } from "@/lib/socials";

const Footer = () => (
  <footer className="flex flex-col items-center justify-between gap-6 px-6 py-8 text-sm text-white/70 md:flex-row">
    <p>Ronnie Maganga, Software Engineer</p>
    <ul className="flex gap-6">
      {socials.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="block text-white transition-colors hover:text-[#ff5c00]"
          >
            <span className="sr-only">{name}</span>
            <Icon aria-hidden="true" size={28} />
          </a>
        </li>
      ))}
    </ul>
  </footer>
);

export default Footer;
