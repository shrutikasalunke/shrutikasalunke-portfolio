'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skills = ['React', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Spline', 'UI/UX', 'AI-assisted Design']

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  }
  const item = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }
  }

  return (
    <section id="about" className="py-32 bg-[#F8F5F0] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#E6D7C3]/30 blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Background shapes */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#E6D7C3] to-[#F4EDE4]" />
              <div className="absolute inset-4 rounded-2xl bg-[#1B1B1B] overflow-hidden">
                {/* Code-like visual */}
                <div className="p-6 font-mono text-xs space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-[#FF5F57]" />
                    <div className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
                    <div className="w-2 h-2 rounded-full bg-[#28C840]" />
                  </div>
                  {[
                    { indent: 0, text: <><span className="text-[#C8A97E]">const</span> <span className="text-white">designer</span> = {'{'}</> },
                    { indent: 1, text: <><span className="text-[#E6D7C3]">name</span>: <span className="text-[#C8A97E]/80">"Shrutika Salunke"</span>,</> },
                    { indent: 1, text: <><span className="text-[#E6D7C3]">role</span>: <span className="text-[#C8A97E]/80">"Web Designer"</span>,</> },
                    { indent: 1, text: <><span className="text-[#E6D7C3]">passion</span>: <span className="text-[#C8A97E]/80">"Premium UI/UX"</span>,</> },
                    { indent: 1, text: <><span className="text-[#E6D7C3]">skills</span>: [</> },
                    { indent: 2, text: <><span className="text-[#C8A97E]/80">"React"</span>, <span className="text-[#C8A97E]/80">"Framer"</span>,</> },
                    { indent: 2, text: <><span className="text-[#C8A97E]/80">"GSAP"</span>, <span className="text-[#C8A97E]/80">"AI Design"</span>,</> },
                    { indent: 1, text: <>],</> },
                    { indent: 1, text: <><span className="text-[#E6D7C3]">available</span>: <span className="text-emerald-400">true</span>,</> },
                    { indent: 0, text: <>{'}'}</> },
                  ].map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className="text-[#666] leading-relaxed"
                      style={{ paddingLeft: line.indent * 16 }}
                    >
                      {line.text}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 glass rounded-2xl px-5 py-3"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="text-center">
                  <div className="font-serif text-2xl gold-text">∞</div>
                  <div className="text-[10px] font-mono text-[#2F2F2F] tracking-wider mt-0.5">CREATIVITY</div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-3"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#C8A97E]/20 flex items-center justify-center">
                    <span className="text-sm">✦</span>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#C8A97E] tracking-wider">AI + Design</div>
                    <div className="text-[11px] text-[#1B1B1B] font-medium">Fusion</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <div ref={ref}>
            <motion.div
              variants={container}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <motion.div variants={item} className="mb-3">
                <span className="text-xs font-mono text-[#C8A97E] tracking-widest uppercase">About Me</span>
              </motion.div>

              <motion.h2 variants={item} className="font-serif text-4xl md:text-5xl text-[#1B1B1B] leading-tight mb-8">
                Hi, I'm <span className="gold-text italic">Shrutika.</span>
              </motion.h2>

              <motion.div variants={item} className="space-y-4 mb-10">
                <p className="text-[#2F2F2F] text-lg font-light leading-relaxed">
                  I'm an AI Engineering student and freelance web designer passionate about crafting premium digital experiences.
                </p>
                <p className="text-[#2F2F2F] leading-relaxed">
                  I specialize in immersive websites for hospitality and lifestyle brands through elegant design, modern storytelling, and smooth interactions.
                </p>
              </motion.div>

              {/* Skills */}
              <motion.div variants={item}>
                <p className="text-sm font-mono text-[#C8A97E] tracking-wider uppercase mb-4">Tech Stack</p>
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 rounded-full border border-[#C8A97E]/40 text-sm text-[#2F2F2F] bg-[#F4EDE4] hover:bg-[#C8A97E] hover:text-white hover:border-[#C8A97E] transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div variants={item} className="mt-10">
                <a
                  href="mailto:shrutikasalunke806@gmail.com"
                  className="inline-flex items-center gap-3 text-sm font-medium text-[#1B1B1B] hover:text-[#C8A97E] transition-colors group"
                >
                  <span>Get in touch</span>
                  <span className="w-8 h-px bg-current group-hover:w-16 transition-all duration-300" />
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="group-hover:translate-x-1 transition-transform">
                    <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
