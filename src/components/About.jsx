import { about, profile } from "../data/portfolio"
import { BriefcaseIcon, MailIcon, MapPinIcon } from "./Icons"
import SectionHeading from "./SectionHeading"

export default function About() {
  return (
    <section id="about" className="py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About me" title="Turning ideas into full-stack products" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="reveal space-y-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="grid gap-3 pt-4 sm:grid-cols-3">
              {[
                { Icon: BriefcaseIcon, label: "Greensepal" },
                { Icon: MapPinIcon, label: profile.location },
                { Icon: MailIcon, label: "Open to offers" },
              ].map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-slate-300"
                >
                  <Icon className="text-emerald-400" width={18} height={18} />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {about.stats.map((s, i) => (
              <div
                key={s.label}
                className="reveal group flex items-center gap-6 rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.04] to-transparent p-6 transition hover:border-emerald-400/30"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="text-gradient text-4xl font-extrabold">{s.value}</span>
                <span className="text-sm font-medium text-slate-400">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
