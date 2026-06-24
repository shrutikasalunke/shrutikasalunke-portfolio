'use client'
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const contacts = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5"/>
        <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Email',
    value: 'shrutikasalunke806@gmail.com',
    href: 'mailto:shrutikasalunke806@gmail.com',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="1.5"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Instagram',
    value: '@shrutikaa.__6',
    href: 'https://instagram.com/shrutikaa.__6',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="currentColor"/>
        <path d="M13.507 1.995C7.37 1.995 2.377 6.988 2.377 13.126c0 1.956.504 3.789 1.39 5.389L2 22l3.577-1.753A11.054 11.054 0 0 0 13.507 22c6.14 0 11.133-4.993 11.133-11.132s-4.993-11.873-11.133-11.873z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    label: 'WhatsApp',
    value: '+91 9175116067',
    href: 'https://wa.me/919175116067',
  },
]

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', business: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate sending
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
    setForm({ name: '', email: '', business: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="py-32 bg-[#F8F5F0] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8A97E]/40 to-transparent" />
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-[#E6D7C3]/40 blur-3xl -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-[#C8A97E] tracking-widest uppercase">Get In Touch</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1B1B1B] mt-3 leading-tight max-w-lg">
            Let's Create Something <span className="gold-text italic">Extraordinary</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-2 space-y-8"
          >
            <p className="text-[#2F2F2F] font-light leading-relaxed text-lg">
              Have a project in mind? I'd love to hear about your vision and help bring it to life.
            </p>

            <div className="space-y-5">
              {contacts.map(c => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F4EDE4] border border-[#E6D7C3] flex items-center justify-center text-[#C8A97E] group-hover:bg-[#C8A97E] group-hover:text-white group-hover:border-[#C8A97E] transition-all duration-300">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase">{c.label}</p>
                    <p className="text-sm text-[#2F2F2F] group-hover:text-[#1B1B1B] transition-colors">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="p-6 rounded-2xl bg-[#F4EDE4] border border-[#E6D7C3]">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
                <span className="text-sm font-medium text-[#1B1B1B]">Currently Available</span>
              </div>
              <p className="text-xs text-[#2F2F2F] font-light">Taking on new projects for Q3 2025 onwards.</p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-5 py-4 rounded-2xl bg-[#F4EDE4] border border-[#E6D7C3] text-[#1B1B1B] placeholder-[#2F2F2F]/40 text-sm focus:outline-none focus:border-[#C8A97E] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full px-5 py-4 rounded-2xl bg-[#F4EDE4] border border-[#E6D7C3] text-[#1B1B1B] placeholder-[#2F2F2F]/40 text-sm focus:outline-none focus:border-[#C8A97E] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase mb-2">Business Name</label>
                <input
                  type="text"
                  value={form.business}
                  onChange={e => setForm(f => ({ ...f, business: e.target.value }))}
                  placeholder="Your brand or business"
                  className="w-full px-5 py-4 rounded-2xl bg-[#F4EDE4] border border-[#E6D7C3] text-[#1B1B1B] placeholder-[#2F2F2F]/40 text-sm focus:outline-none focus:border-[#C8A97E] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project, goals, and timeline..."
                  className="w-full px-5 py-4 rounded-2xl bg-[#F4EDE4] border border-[#E6D7C3] text-[#1B1B1B] placeholder-[#2F2F2F]/40 text-sm focus:outline-none focus:border-[#C8A97E] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="group relative overflow-hidden w-full py-4 rounded-2xl bg-[#1B1B1B] text-white text-sm font-medium tracking-wide hover:shadow-xl transition-shadow duration-300 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {status === 'idle' && 'Send Message'}
                  {status === 'sending' && (
                    <>
                      <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                      Sending...
                    </>
                  )}
                  {status === 'sent' && '✓ Message Sent!'}
                  {status === 'error' && 'Try Again'}
                </span>
                <div className="absolute inset-0 bg-[#C8A97E] translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
