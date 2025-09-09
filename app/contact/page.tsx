import { ContactForm } from '@/components/ContactForm'
export const metadata = { title: 'Contact – Solis Web Tech' }
export default function Page(){
  return (
    <main>
      <section className="max-w-2xl mx-auto px-4 py-14">
        <h1 className="font-serif text-4xl reveal">Let’s get your website up and running</h1>
        <p className="mt-2 text-slate-700 reveal">Fill out the form and I’ll call you within 24 hours to get you set up.</p>
        <ContactForm />
        <div className="mt-8 text-slate-700 reveal">
          <div><strong>Phone:</strong> <a href="tel:+61434061433" className="hover:underline">0434 061 433</a></div>
          <div><strong>Email:</strong> <a href="mailto:sylvana@soliswebtech.com" className="hover:underline">sylvana@soliswebtech.com</a></div>
        </div>
      </section>
    </main>
  )
}