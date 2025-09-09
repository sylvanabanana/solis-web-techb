import Link from 'next/link'

export function Header({ logoUrl = '/assets/logo.png' }: { logoUrl?: string }){
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src={logoUrl} alt="Solis Web Tech" className="h-10 w-auto" />
          <span className="font-serif text-xl tracking-wide">Solis Web Tech</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link className="hover:text-yellow-700" href="/">Home</Link>
          <Link className="hover:text-yellow-700" href="/about">About</Link>
          <Link className="hover:text-yellow-700" href="/services">Services</Link>
          <Link className="hover:text-yellow-700" href="/packages">Packages</Link>
          <Link className="hover:text-yellow-700" href="/contact">Contact</Link>
        </nav>
        <Link href="/contact" className="md:inline-block hidden bg-yellow-600 text-white px-4 py-2 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition">Get Started</Link>
      </div>
    </header>
  )
}