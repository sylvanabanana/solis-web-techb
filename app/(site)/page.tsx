import { Hero } from '@/components/Hero'
import { ServicesGrid } from '@/components/ServicesGrid'
import { PackagesGrid } from '@/components/PackagesGrid'
import { PortfolioMock } from '@/components/PortfolioMock'
import { CTA } from '@/components/CTA'

export default function Page(){
  return (
    <main>
      <Hero />
      <section className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-3 gap-8">
          <div className="reveal">
            <h3 className="font-serif text-xl">Clear outcomes</h3>
            <p className="mt-2 text-slate-700">Sites that load fast, look professional and guide visitors to contact you. Built with SEO fundamentals from day one.</p>
          </div>
          <div className="reveal">
            <h3 className="font-serif text-xl">Simple process</h3>
            <p className="mt-2 text-slate-700">We handle the tech. You review drafts, request tweaks and approve. Launch without stress.</p>
          </div>
          <div className="reveal">
            <h3 className="font-serif text-xl">Right‑sized pricing</h3>
            <p className="mt-2 text-slate-700">Transparent packages for small businesses. Start small and grow when you’re ready.</p>
          </div>
        </div>
      </section>
      <ServicesGrid />
      <PackagesGrid />
      <PortfolioMock />
      <CTA />
    </main>
  )
}