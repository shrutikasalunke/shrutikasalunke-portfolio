'use client'
import { motion } from 'framer-motion'

const services = [
  {
    icon: '◈',
    title: 'Premium Website Design',
    description: 'Bespoke designs that capture your brand\'s essence and leave lasting impressions.',
  },
  {
    icon: '◉',
    title: 'Hospitality Websites',
    description: 'Immersive digital experiences for cafes, restaurants, and luxury hospitality brands.',
  },
  {
    icon: '⬡',
    title: 'Immersive Experiences',
    description: 'WebGL, 3D elements, and cinematic scroll sequences that transport visitors.',
  },
  {
    icon: '◐',
    title: 'Landing Pages',
    description: 'High-converting landing pages with premium aesthetics and smooth interactions.',
  },
  {
    icon: '◫',
    title: 'Website Redesign',
    description: 'Transform outdated websites into modern, premium digital experiences.',
  },
  {
    icon: '◬',
    title: 'E-commerce Experiences',
    description: 'Luxury shopping experiences that elevate your brand and drive conversions.',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-32 bg-[#F8F5F0] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#E6D7C3]/30 blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-xs font-mono text-[#C8A97E] tracking-widest uppercase">What I Offer</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1B1B1B] mt-3 leading-tight">
            Services Tailored<br />
            to <span className="gold-text italic">Your Vision</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative p-7 rounded-3xl bg-[#F4EDE4] border border-[#E6D7C3] hover:border-[#C8A97E]/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              {/* Background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1B1B1B] to-[#2F2F2F] opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-3xl" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#C8A97E]/15 group-hover:bg-[#C8A97E]/20 flex items-center justify-center mb-5 transition-colors">
                  <span className="text-[#C8A97E] text-xl">{service.icon}</span>
                </div>
                <h3 className="font-serif text-xl text-[#1B1B1B] group-hover:text-white mb-3 transition-colors">{service.title}</h3>
                <p className="text-[#2F2F2F] group-hover:text-[#E6D7C3]/80 text-sm font-light leading-relaxed transition-colors">{service.description}</p>

                <div className="mt-6 flex items-center gap-2 text-[#C8A97E] text-xs font-mono tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>INQUIRE</span>
                  <span className="w-6 h-px bg-[#C8A97E]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
