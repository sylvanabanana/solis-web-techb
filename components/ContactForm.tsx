'use client'
import { useState } from 'react'

export function ContactForm(){
  const [err,setErr] = useState('')
  async function onSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    setErr('')
    const fd = new FormData(e.currentTarget)
    const res = await fetch('/api/contact', { method: 'POST', body: fd })
    if(res.ok){
      window.location.href = '/thank-you'
    }else{
      setErr('Something went wrong. Please email sylvana@soliswebtech.com.')
    }
  }
  return (
    <form className="mt-8 space-y-4 reveal" onSubmit={onSubmit}>
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <div>
        <label className="block text-sm mb-1" htmlFor="name">Name</label>
        <input className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-600" type="text" id="name" name="name" required />
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="email">Email</label>
        <input className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-600" type="email" id="email" name="email" required />
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="message">Message</label>
        <textarea className="w-full border rounded-xl px-4 py-3 h-36 focus:outline-none focus:ring-2 focus:ring-yellow-600" id="message" name="message" required></textarea>
      </div>
      <button type="submit" className="bg-yellow-600 text-white px-5 py-3 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition">Send Message</button>
      {err && <p className="text-sm text-red-600">{err}</p>}
    </form>
  )
}