import { experience } from "../data/portfolio"
import SectionHeading from "./SectionHeading"

export default function Experience() {
  return (
    <section id="experience" className="py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <ol className="relative ml-3 border-l border-white/10">
          {experience.map((job) => (
            <li key={job.company + job.period} className="reveal relative pb-12 pl-8 sm:pl-12 last:pb-0">
              <span className="absolute -left-[9px] top-1.5 flex h-4 w-4 items-center justify-center">
                {job.current && (
                  <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400/50" />
                )}
                <span className="relative h-4 w-4 rounded-full border-4 border-ink-950 bg-emerald-400" />
              </span>

              <div className="rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.04] to-transparent p-7 transition hover:border-emerald-400/20 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{job.role}</h3>
                    <p className="mt-1 text-lg font-semibold text-emerald-400">{job.company}</p>
                  </div>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-slate-400">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
