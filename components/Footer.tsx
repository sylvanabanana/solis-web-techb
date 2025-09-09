export function Footer(){
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <div>© {new Date().getFullYear()} Solis Web Tech</div>
        <div className="text-slate-600">Call <a href="tel:+61434061433" className="hover:underline">0434 061 433</a> · <a href="mailto:sylvana@soliswebtech.com" className="hover:underline">sylvana@soliswebtech.com</a></div>
      </div>
    </footer>
  )
}