import { addPropertyControls, ControlType } from '@/framer/controls'

export interface ServicesProps{
  service1Title?: string
  service1Text?: string
  service2Title?: string
  service2Text?: string
  service3Title?: string
  service3Text?: string
}

export function ServicesGrid({
  service1Title = 'Website building',
  service1Text = 'Modern, responsive sites tailored to your business goals.',
  service2Title = 'Social media engagement',
  service2Text = 'Setup and light content support to boost visibility.',
  service3Title = 'Website maintenance',
  service3Text = 'Updates, backups and performance so things stay smooth.',
}: ServicesProps){
  const items = [
    { id:'build', title:service1Title, text:service1Text, href:'/services#build' },
    { id:'social', title:service2Title, text:service2Text, href:'/services#social' },
    { id:'maintenance', title:service3Title, text:service3Text, href:'/services#maintenance' },
  ]
  return (
    <section className="border-t">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="font-serif text-3xl">Services</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map(it=> (
            <a key={it.id} href={it.href} className="block border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
              <h3 className="font-serif text-xl">{it.title}</h3>
              <p className="mt-2 text-slate-700">{it.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

addPropertyControls(ServicesGrid, {
  service1Title: { type: ControlType.String, title: 'Service 1 Title' },
  service1Text: { type: ControlType.String, title: 'Service 1 Text' },
  service2Title: { type: ControlType.String, title: 'Service 2 Title' },
  service2Text: { type: ControlType.String, title: 'Service 2 Text' },
  service3Title: { type: ControlType.String, title: 'Service 3 Title' },
  service3Text: { type: ControlType.String, title: 'Service 3 Text' },
})