import { projects } from "../data/portfolio"
import { ExternalIcon, GithubIcon } from "./Icons"
import SectionHeading from "./SectionHeading"

const accents = [
  "from-emerald-400/30 to-cyan-500/10",
  "from-indigo-400/30 to-purple-500/10",
  "from-cyan-400/30 to-sky-500/10",
  "from-amber-400/25 to-rose-500/10",
]

export default function Projects() {
  return (
    <section id="projects" className="bg-ink-900/60 py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of full-stack applications that show how I approach real-world problems."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-ink-800/50 transition duration-300 hover:-translate-y-1 hover:border-white/15"
              style={{ transitionDelay: `${(i % 2) * 100}ms` }}
            >
              <div className={`relative h-44 bg-gradient-to-br ${accents[i % accents.length]}`}>
                <div className="grid-bg absolute inset-0" />
                <span className="absolute bottom-4 left-6 font-mono text-6xl font-black text-white/10">
                  0{i + 1}
                </span>
                <div className="absolute right-5 top-5 flex gap-2">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.title} source code`}
                      className="grid h-10 w-10 place-items-center rounded-full bg-ink-950/60 text-slate-200 backdrop-blur transition hover:bg-white hover:text-ink-950"
                    >
                      <GithubIcon width={18} height={18} />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.title} live demo`}
                      className="grid h-10 w-10 place-items-center rounded-full bg-ink-950/60 text-slate-200 backdrop-blur transition hover:bg-white hover:text-ink-950"
                    >
                      <ExternalIcon width={18} height={18} />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold text-white transition group-hover:text-emerald-300">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate-400">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
