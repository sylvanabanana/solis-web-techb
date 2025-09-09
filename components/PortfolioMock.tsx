import { addPropertyControls, ControlType } from '@/framer/controls'

export interface PortfolioCardProps {
  header: string
  button: string
  body: string
  label: string
}

export interface PortfolioProps {
  cards?: PortfolioCardProps[]
}

export function PortfolioMock({
  cards = [
    {header:'Bistro Nova', button:'Menu', body:'Seasonal dining – Fresh • Local • Friendly', label:'Demo Website 1 (Restaurant)'},
    {header:'Prime Plumbing', button:'Get a Quote', body:'Reliable service – 24/7 emergency call-outs', label:'Demo Website 2 (Trades)'},
    {header:'Willow Boutique', button:'Shop', body:'Retail demo grid', label:'Demo Website 3 (Retail)'},
    {header:'Harbour Hall', button:'Book', body:'Events & Functions – Dates available this month', label:'Demo Website 4 (Venue)'},
  ]
}: PortfolioProps){
  return (
    <section className="border-t">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="font-serif text-3xl">Recent mock projects</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {cards.map((c,i)=>(
            <div key={i} className="border rounded-2xl overflow-hidden hover:shadow-lg transition reveal">
              <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
                <span className="font-serif">{c.header}</span>
                <button className="text-xs border px-2 py-1 rounded">{c.button}</button>
              </div>
              <div className="h-40 flex items-center justify-center bg-gradient-to-br from-slate-100 to-white p-4 text-center">
                <div className="font-serif text-xl whitespace-pre-line">{c.body}</div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="text-slate-600">{c.label}</span>
                <a href="#" className="text-yellow-700 hover:underline">View demo</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

addPropertyControls(PortfolioMock, {
  cards: { type: ControlType.Array, title: "Portfolio Cards", propertyControl: { type: ControlType.Object, controls: {
    header: { type: ControlType.String, title: "Header" },
    button: { type: ControlType.String, title: "Button" },
    body: { type: ControlType.String, title: "Body" },
    label: { type: ControlType.String, title: "Label" }
  }}}
})