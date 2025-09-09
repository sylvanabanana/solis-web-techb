import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Solis Web Tech – Websites that work for small business',
  description: 'Professional, fast and mobile‑friendly websites for small businesses. Let’s get your website up and running.',
  metadataBase: new URL('https://www.soliswebtech.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <Header />
        {children}
        <Footer />
        <script dangerouslySetInnerHTML={{__html:`
          const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.15});
          document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
        `}} />
      </body>
    </html>
  )
}