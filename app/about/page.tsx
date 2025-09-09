export const metadata = { title: 'About – Solis Web Tech' }
export default function Page(){
  return (
    <main>
      <section className="max-w-3xl mx-auto px-4 py-14 space-y-6">
        <h1 className="font-serif text-4xl reveal">About Solis Web Tech</h1>
        <p className="text-lg text-slate-700 reveal">I’ve been creating websites since 2003, which means you get practical experience shaped by what actually works online. I’m a business marketing graduate from Torrens University, so every site I build is guided by strategy—not just looks.</p>
        <p className="text-lg text-slate-700 reveal">Outside of work I enjoy yoga, growing tropical plants and living a clean and organic life. I bring that same focus on clarity and care to my projects, so your website feels considered, calm and effective.</p>
        <div className="border rounded-2xl p-6 reveal">
          <h2 className="font-serif text-2xl">Why work with me</h2>
          <ul className="mt-3 list-disc pl-6 text-slate-700 space-y-1">
            <li>Experience across two decades of web change—no gimmicks, just what works</li>
            <li>Marketing‑first approach so your site attracts and converts</li>
            <li>Clear communication, simple process and on‑time delivery</li>
          </ul>
        </div>
      </section>
    </main>
  )
}