'use client'
import { motion } from 'framer-motion'

const reasons = [
  {
    icon: '✦',
    title: 'Custom Designs',
    description: 'Every project is built from scratch — no templates, no shortcuts. Your vision, uniquely realized.',
  },
  {
    icon: '◈',
    title: 'Premium UI/UX',
    description: 'Obsessive attention to detail in every interaction, transition, and typographic choice.',
  },
  {
    icon: '⚡',
    title: 'Fast Delivery',
    description: 'Streamlined processes and AI-assisted workflows ensure quick turnaround without compromising quality.',
  },
  {
    icon: '◉',
    title: 'Responsive Websites',
    description: 'Pixel-perfect experiences across all devices — desktop, tablet, and mobile.',
  },
  {
    icon: '◬',
    title: 'Modern Technologies',
    description: 'Built with React, Framer Motion, GSAP and the latest web standards for performance.',
  },
  {
    icon: '⬡',
    title: 'Immersive Experiences',
    description: 'Cinematic scroll, 3D visuals, and premium micro-interactions that make visitors stay.',
  },
]

export function WhySection() {
  return (
    <section className="py-32 bg-[#1B1B1B] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#F8F5F0 1px, transparent 1px), linear-gradient(90deg, #F8F5F0 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#C8A97E]/20 to-transparent -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16 text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-mono text-[#C8A97E] tracking-widest uppercase">Why Choose Me</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-3 leading-tight">
            The <span className="gold-text italic">Difference</span> You'll Feel
          </h2>
          <p className="text-[#E6D7C3]/60 font-light mt-4">
            Premium design isn't just about aesthetics — it's about the experience, the process, and the results.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2F2F2F]">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group bg-[#1B1B1B] p-8 hover:bg-[#2F2F2F] transition-colors duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#C8A97E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              <div className="relative">
                <div className="text-2xl text-[#C8A97E] mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{r.icon}</div>
                <h3 className="font-serif text-lg text-white mb-3">{r.title}</h3>
                <p className="text-[#E6D7C3]/50 text-sm font-light leading-relaxed group-hover:text-[#E6D7C3]/70 transition-colors">{r.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-[#E6D7C3]/60 mb-6 font-light">Ready to elevate your brand?</p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group relative overflow-hidden px-10 py-4 rounded-full border border-[#C8A97E] text-[#C8A97E] text-sm font-medium tracking-wide hover:text-[#1B1B1B] transition-colors duration-300"
          >
            <span className="relative z-10">Start a Project</span>
            <div className="absolute inset-0 bg-[#C8A97E] translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
