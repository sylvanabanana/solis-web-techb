import { addPropertyControls, ControlType } from '@/framer/controls'

export interface CTAProps {
  text?: string
  buttonLabel?: string
  buttonHref?: string
}

export function CTA({
  text = "Your business deserves a website that works. Let’s build it together.",
  buttonLabel = "Book a Free Consultation",
  buttonHref = "/contact",
}: CTAProps){
  return (
    <section className="border-t bg-yellow-600 text-white">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-lg">{text}</div>
        <a href={buttonHref} className="bg-white text-slate-900 px-5 py-3 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition">{buttonLabel}</a>
      </div>
    </section>
  )
}

addPropertyControls(CTA, {
  text: { type: ControlType.String, title: "Text" },
  buttonLabel: { type: ControlType.String, title: "Button" },
  buttonHref: { type: ControlType.String, title: "Link" },
})