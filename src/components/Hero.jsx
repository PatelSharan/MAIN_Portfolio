import { profile } from "../data/portfolio"
import { useTypewriter } from "../hooks"
import { gmailLink } from "../utils"
import { ArrowRightIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "./Icons"

const roles = ["MERN Stack Developer", "Full Stack Developer", "React Developer", "Node.js Developer"]

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      {/* background */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-emerald-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          {profile.availableForWork && (
            <div className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Full Stack Developer @ Greensepal
            </div>
          )}

          <h1 className="reveal text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
            <br />
            <span className="mt-2 block min-h-[1.2em] text-2xl font-bold text-slate-300 sm:text-4xl">
              {typed}
              <span className="caret ml-0.5 text-emerald-400">|</span>
            </span>
          </h1>

          <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-7 py-3.5 text-sm font-bold text-ink-950 shadow-lg shadow-emerald-500/20 transition hover:shadow-emerald-500/40"
            >
              View my work
              <ArrowRightIcon className="transition-transform group-hover:translate-x-1" width={18} height={18} />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
            >
              <DownloadIcon width={18} height={18} />
              Download CV
            </a>
          </div>

          <div className="reveal mt-10 flex items-center gap-3">
            {[
              { href: profile.socials.github, Icon: GithubIcon, label: "GitHub" },
              { href: profile.socials.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
              { href: gmailLink(profile.email), Icon: MailIcon, label: "Email" },
            ]
              .filter((s) => s.href)
              .map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  <Icon />
                </a>
              ))}
          </div>
        </div>

        {/* code card */}
        <div className="reveal animate-float relative hidden lg:block">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-emerald-400/40 via-cyan-400/20 to-indigo-500/40 blur-lg" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-slate-500">developer.js</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7">
              <code>
                <span className="text-purple-400">const</span> <span className="text-sky-300">developer</span> = {"{"}
                {"\n"}  <span className="text-slate-300">name</span>: <span className="text-emerald-300">"{profile.name}"</span>,
                {"\n"}  <span className="text-slate-300">role</span>: <span className="text-emerald-300">"Full Stack Dev"</span>,
                {"\n"}  <span className="text-slate-300">company</span>: <span className="text-emerald-300">"Greensepal"</span>,
                {"\n"}  <span className="text-slate-300">stack</span>: [
                {"\n"}    <span className="text-emerald-300">"MongoDB"</span>, <span className="text-emerald-300">"Express"</span>,
                {"\n"}    <span className="text-emerald-300">"React"</span>, <span className="text-emerald-300">"Node.js"</span>
                {"\n"}  ],
                {"\n"}  <span className="text-slate-300">loves</span>: <span className="text-emerald-300">"clean code"</span>,
                {"\n"}  <span className="text-slate-300">hireable</span>: <span className="text-orange-300">true</span>
                {"\n"}{"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-white/20 pt-2">
          <span className="h-2 w-1 animate-bounce rounded-full bg-emerald-400" />
        </span>
      </a>
    </section>
  )
}
