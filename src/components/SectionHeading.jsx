export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="reveal mb-14 max-w-2xl">
      <p className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
        <span className="h-px w-8 bg-emerald-400" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-slate-400">{subtitle}</p>}
    </div>
  )
}
