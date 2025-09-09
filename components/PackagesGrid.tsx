import { addPropertyControls, ControlType } from '@/framer/controls'

export interface PackageItem {
  badge: string
  title: string
  desc: string
  price: string
  href: string
}
export interface PackagesGridProps {
  items?: PackageItem[]
}

export function PackagesGrid({
  items = [
    {badge:'Entry-Level', title:'Starter', desc:'1–3 pages, AI-tailored design, mobile-friendly, basic SEO, 1 revision, launch + handover.', price:'$500–$1,200', href:'/packages#starter'},
    {badge:'Most Popular', title:'Growth', desc:'5–7 pages, AI + custom design, advanced SEO, social integration, 2 revisions, training video.', price:'$1,500–$4,000', href:'/packages#growth'},
    {badge:'High-Ticket', title:'Premium', desc:'8–12 pages + blog/listings/e-com, custom features, SEO strategy, copy + images, 3 revisions, 30-day support.', price:'$5,000–$15,000+', href:'/packages#premium'},
  ]
}: PackagesGridProps){
  return (
    <section className="border-t bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="font-serif text-3xl">Packages</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map((x,i)=> (
            <a key={i} href={x.href} className="block border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
              <div className="text-xs uppercase tracking-wide text-slate-500">{x.badge}</div>
              <h3 className="font-serif text-xl mt-1">{x.title}</h3>
              <p className="mt-3 text-slate-700">{x.desc}</p>
              <div className="mt-4 font-semibold">{x.price}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

addPropertyControls(PackagesGrid, {
  items: { type: ControlType.Array, title: "Packages", propertyControl: { type: ControlType.Object, controls: {
    badge: { type: ControlType.String, title: "Badge" },
    title: { type: ControlType.String, title: "Title" },
    desc: { type: ControlType.String, title: "Description" },
    price: { type: ControlType.String, title: "Price" },
    href: { type: ControlType.String, title: "Link" }
  }}} 
})