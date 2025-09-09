export const metadata = { title: 'Packages – Solis Web Tech' }
export default function Page(){
  return (
    <main>
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="font-serif text-4xl reveal">Packages</h1>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div id="starter" className="border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
            <div className="text-xs uppercase tracking-wide text-slate-500">Entry‑Level</div>
            <h2 className="font-serif text-2xl mt-1">Starter Package</h2>
            <p className="mt-2 text-sm text-slate-700">Best for: small restaurants, trades, local shops.</p>
            <ul className="mt-3 list-disc pl-6 text-slate-700 space-y-1">
              <li>1–3 pages (Home, About, Contact)</li>
              <li>AI‑generated design + content tailored to business</li>
              <li>Mobile‑friendly + fast load speed</li>
              <li>Basic SEO setup (Google indexing, title tags)</li>
              <li>1 round of revisions</li>
              <li>Launch + handover</li>
            </ul>
            <div className="mt-4 font-semibold">$500–$1,200</div>
          </div>
          <div id="growth" className="border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
            <div className="text-xs uppercase tracking-wide text-slate-500">Most Popular</div>
            <h2 className="font-serif text-2xl mt-1">Growth Package</h2>
            <p className="mt-2 text-sm text-slate-700">Best for: event venues, retail, mid‑size businesses.</p>
            <ul className="mt-3 list-disc pl-6 text-slate-700 space-y-1">
              <li>5–7 pages (e.g. Home, About, Services, Gallery, Contact, Blog)</li>
              <li>AI + custom design (brand colours/fonts)</li>
              <li>Copywriting refinement (you edit AI drafts)</li>
              <li>Advanced SEO setup (keywords, on‑page optimisation)</li>
              <li>Social media integration</li>
              <li>2 rounds of revisions</li>
              <li>Training video on updating the site</li>
            </ul>
            <div className="mt-4 font-semibold">$1,500–$4,000</div>
          </div>
          <div id="premium" className="border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
            <div className="text-xs uppercase tracking-wide text-slate-500">High‑Ticket</div>
            <h2 className="font-serif text-2xl mt-1">Premium Package</h2>
            <p className="mt-2 text-sm text-slate-700">Best for: law firms, finance, real estate, luxury hospitality.</p>
            <ul className="mt-3 list-disc pl-6 text-slate-700 space-y-1">
              <li>8–12 pages + blog or listings/e‑commerce</li>
              <li>Custom features (booking system, IDX, forms, payments)</li>
              <li>Fully branded design (logos, colour palette, typography)</li>
              <li>SEO strategy + Google Maps listing</li>
              <li>Copywriting + image sourcing</li>
              <li>3 rounds of revisions</li>
              <li>30 days post‑launch support</li>
            </ul>
            <div className="mt-4 font-semibold">$5,000–$15,000+</div>
          </div>
        </div>
      </section>
    </main>
  )
}