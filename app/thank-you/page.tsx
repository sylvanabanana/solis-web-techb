export const metadata = { title: 'Thank You – Solis Web Tech' }
export default function Page(){
  return (
    <main>
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="font-serif text-4xl">Thank you!</h1>
        <p className="mt-3 text-lg text-slate-700">We’ve received your message. I’ll call you within the next 24 hours to get you set up.</p>
        <div className="mt-8 text-left border rounded-2xl p-6 mx-auto">
          <h2 className="font-serif text-2xl">What happens next</h2>
          <ol className="mt-3 list-decimal pl-6 text-slate-700 space-y-1">
            <li>I’ll phone you to clarify your goals and timeline</li>
            <li>You’ll receive a simple proposal with package options</li>
            <li>We’ll confirm the start date and gather any assets</li>
          </ol>
          <p className="mt-4 text-slate-700">Need to add more details now? Email <a className="text-yellow-700 hover:underline" href="mailto:sylvana@soliswebtech.com">sylvana@soliswebtech.com</a>.</p>
          <a href="/" className="inline-block mt-6 bg-yellow-600 text-white px-5 py-3 rounded-xl shadow hover:shadow-lg">Back to Home</a>
        </div>
      </section>
    </main>
  )
}