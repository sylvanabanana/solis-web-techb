export const metadata = { title: 'Services – Solis Web Tech' }
export default function Page(){
  return (
    <main>
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="font-serif text-4xl reveal">Services</h1>
        <p className="mt-4 text-lg text-slate-700 reveal">Solis Web Tech is your straightforward partner for a professional online presence. We keep the process simple so you can focus on your business.</p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div id="build" className="border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
            <h2 className="font-serif text-2xl">Website building</h2>
            <p className="mt-2 text-slate-700">Modern, responsive websites that look sharp on every device. Built for clarity and conversion.</p>
          </div>
          <div id="social" className="border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
            <h2 className="font-serif text-2xl">Social media engagement</h2>
            <p className="mt-2 text-slate-700">Profiles, basic content plans and simple integrations to help customers find and trust you.</p>
          </div>
          <div id="maintenance" className="border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition reveal">
            <h2 className="font-serif text-2xl">Website maintenance</h2>
            <p className="mt-2 text-slate-700">Security, updates and performance tuning so your site stays reliable after launch.</p>
          </div>
        </div>
      </section>
    </main>
  )
}