import { addPropertyControls, ControlType } from '@/framer/controls'

export interface HeroProps{
  title?: string
  subtext?: string
  primaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
}

export function Hero({
  title = "Let’s get your website up and running.",
  subtext = "Professional, fast and mobile‑friendly websites for small businesses.",
  primaryCtaLabel = "Get Started Today",
  primaryCtaHref = "/contact",
  secondaryCtaLabel = "See Packages",
  secondaryCtaHref = "/packages",
}: HeroProps){
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl reveal">
          <h1 className="font-serif text-4xl md:text-5xl leading-tight">{title}</h1>
          <p className="mt-5 text-lg text-slate-700">{subtext}</p>
          <div className="mt-8 flex gap-3">
            <a href={primaryCtaHref} className="bg-yellow-600 text-white px-5 py-3 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition">{primaryCtaLabel}</a>
            <a href={secondaryCtaHref} className="px-5 py-3 rounded-xl border hover:-translate-y-0.5 transition">{secondaryCtaLabel}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

addPropertyControls(Hero, {
  title: { type: ControlType.String, title: "Title" },
  subtext: { type: ControlType.String, title: "Subtext" },
  primaryCtaLabel: { type: ControlType.String, title: "Primary Button" },
  primaryCtaHref: { type: ControlType.String, title: "Primary Link" },
  secondaryCtaLabel: { type: ControlType.String, title: "Secondary Button" },
  secondaryCtaHref: { type: ControlType.String, title: "Secondary Link" },
})