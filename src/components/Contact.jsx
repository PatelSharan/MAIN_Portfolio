import { useState } from "react"
import { profile } from "../data/portfolio"
import { gmailLink } from "../utils"
import { GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from "./Icons"
import SectionHeading from "./SectionHeading"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Opens Gmail in a new tab with the message pre-filled.
  // Swap this for a POST to your Express API when the backend is ready.
  const submit = (e) => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.open(gmailLink(profile.email, subject, body), "_blank", "noopener,noreferrer")
  }

  const input =
    "w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"

  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          subtitle="Have a project in mind or an opportunity to discuss? My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal space-y-4">
            {[
              { Icon: MailIcon, label: "Email", value: profile.email, href: gmailLink(profile.email) },
              { Icon: MapPinIcon, label: "Location", value: profile.location },
              { Icon: LinkedinIcon, label: "LinkedIn", value: "Connect with me", href: profile.socials.linkedin },
              { Icon: GithubIcon, label: "GitHub", value: "See my code", href: profile.socials.github },
            ].map(({ Icon, label, value, href }) => {
              const Tag = href ? "a" : "div"
              return (
                <Tag
                  key={label}
                  {...(href && { href, target: "_blank", rel: "noreferrer" })}
                  className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition hover:border-emerald-400/30"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
                    <span className="block truncate font-medium text-slate-200">{value}</span>
                  </span>
                </Tag>
              )
            })}
          </div>

          <form
            onSubmit={submit}
            className="reveal space-y-5 rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.04] to-transparent p-7 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Your name</span>
                <input required name="name" value={form.name} onChange={update} className={input} placeholder="John Doe" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Your email</span>
                <input required type="email" name="email" value={form.email} onChange={update} className={input} placeholder="john@example.com" />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Message</span>
              <textarea required rows={6} name="message" value={form.message} onChange={update} className={`${input} resize-none`} placeholder="Tell me about your project..." />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-7 py-3.5 text-sm font-bold text-ink-950 shadow-lg shadow-emerald-500/20 transition hover:shadow-emerald-500/40 sm:w-auto"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
