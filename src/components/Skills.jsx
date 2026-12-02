import { skillGroups } from "../data/portfolio"
import { CodeIcon, DatabaseIcon, ServerIcon, ToolIcon } from "./Icons"
import SectionHeading from "./SectionHeading"

const icons = [CodeIcon, ServerIcon, DatabaseIcon, ToolIcon]
const mern = [
  { letter: "M", name: "MongoDB", color: "from-green-400 to-emerald-600" },
  { letter: "E", name: "Express", color: "from-slate-300 to-slate-500" },
  { letter: "R", name: "React", color: "from-cyan-300 to-sky-500" },
  { letter: "N", name: "Node.js", color: "from-lime-400 to-green-600" },
]

export default function Skills() {
  return (
    <section id="skills" className="relative bg-ink-900/60 py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="My tech stack"
          subtitle="The tools and technologies I use every day to design, build and ship complete web applications."
        />

        {/* MERN highlight */}
        <div className="reveal mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {mern.map((m) => (
            <div
              key={m.letter}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-ink-800/60 p-6 text-center transition hover:-translate-y-1 hover:border-white/15"
            >
              <span
                className={`bg-gradient-to-br ${m.color} bg-clip-text text-6xl font-black text-transparent transition-transform duration-300 group-hover:scale-110 inline-block`}
              >
                {m.letter}
              </span>
              <p className="mt-2 text-sm font-semibold text-slate-300">{m.name}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((g, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={g.title}
                className="reveal rounded-2xl border border-white/5 bg-ink-800/40 p-7 transition hover:border-emerald-400/20"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-400/10 text-emerald-400">
                    <Icon />
                  </span>
                  <h3 className="text-lg font-bold text-white">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
