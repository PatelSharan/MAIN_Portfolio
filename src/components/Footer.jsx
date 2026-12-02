import { navLinks, profile } from "../data/portfolio"
import { ArrowUpIcon } from "./Icons"

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
        </p>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="text-sm text-slate-500 transition hover:text-emerald-300">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#home"
          aria-label="Back to top"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:border-emerald-400/50 hover:text-emerald-300"
        >
          <ArrowUpIcon width={18} height={18} />
        </a>
      </div>
    </footer>
  )
}
