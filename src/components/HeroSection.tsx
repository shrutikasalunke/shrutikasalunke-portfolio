'use client'
import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { MagneticButton } from './MagneticButton'

const scrollTo = (href: string) => {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function HeroVisual() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 })
  const rotateX = useTransform(springY, [-300, 300], [8, -8])
  const rotateY = useTransform(springX, [-300, 300], [-8, 8])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      mouseX.set(e.clientX - cx)
      mouseY.set(e.clientY - cy)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      className="relative w-full max-w-lg mx-auto"
    >
      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.6 }}
        className="float-animation relative rounded-3xl overflow-hidden"
        style={{ boxShadow: '0 40px 80px rgba(27,27,27,0.12), 0 0 0 1px rgba(200,169,126,0.15)' }}
      >
        {/* Browser chrome */}
        <div className="bg-[#1B1B1B] px-4 py-3 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
          <div className="ml-3 flex-1 bg-[#2F2F2F] rounded-full h-5 flex items-center px-3">
            <span className="text-[10px] text-[#666] font-mono">shrutikasalunke.design</span>
          </div>
        </div>

        {/* Screen content */}
        <div className="bg-gradient-to-br from-[#F8F5F0] via-[#F4EDE4] to-[#E6D7C3] p-8 aspect-[4/3]">
          {/* Hero mini mockup */}
          <div className="h-full flex flex-col">
            <div className="flex-1 flex items-center gap-6">
              <div className="flex-1">
                <div className="w-16 h-1 bg-[#C8A97E] rounded mb-3" />
                <div className="w-24 h-1 bg-[#C8A97E]/40 rounded mb-6" />
                <div className="space-y-2 mb-6">
                  <div className="h-5 bg-[#1B1B1B] rounded w-full" />
                  <div className="h-5 bg-[#1B1B1B] rounded w-4/5" />
                  <div className="h-5 bg-[#1B1B1B] rounded w-3/5" />
                </div>
                <div className="space-y-1.5 mb-6">
                  <div className="h-2 bg-[#2F2F2F]/30 rounded w-full" />
                  <div className="h-2 bg-[#2F2F2F]/30 rounded w-5/6" />
                </div>
                <div className="flex gap-3">
                  <div className="h-8 w-24 bg-[#C8A97E] rounded-full" />
                  <div className="h-8 w-24 border border-[#C8A97E] rounded-full" />
                </div>
              </div>
              {/* Right visual element */}
              <div className="w-28 h-28 relative float-reverse">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C8A97E]/30 to-[#1B1B1B]/10" style={{ transform: 'rotate(12deg)' }} />
                <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-[#C8A97E]/50 to-[#E6D7C3]" style={{ transform: 'rotate(6deg)' }} />
                <div className="absolute inset-4 rounded-lg bg-[#1B1B1B] flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#C8A97E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex items-center justify-between pt-4 border-t border-[#E6D7C3]">
              <div className="flex gap-2">
                {[0,1,2,3].map(i => (
                  <div key={i} className={`h-1.5 rounded-full ${i === 0 ? 'w-6 bg-[#C8A97E]' : 'w-1.5 bg-[#E6D7C3]'}`} />
                ))}
              </div>
              <div className="flex gap-4">
                <div className="h-2 w-12 bg-[#2F2F2F]/20 rounded" />
                <div className="h-2 w-12 bg-[#2F2F2F]/20 rounded" />
                <div className="h-2 w-12 bg-[#2F2F2F]/20 rounded" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="float-slow absolute -top-6 -right-6 w-14 h-14 rounded-2xl bg-[#C8A97E] flex items-center justify-center shadow-lg"
        style={{ transform: 'translateZ(40px)' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="white"/>
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="float-animation absolute -bottom-4 -left-8 glass rounded-2xl px-4 py-3 shadow-lg"
        style={{ animationDelay: '2s' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
          <span className="text-xs font-mono text-[#2F2F2F]">Available for work</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="float-reverse absolute top-1/2 -right-12 hidden lg:flex flex-col items-center gap-1"
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-[#C8A97E] to-transparent" />
        <span className="text-[10px] font-mono text-[#C8A97E] tracking-widest" style={{ writingMode: 'vertical-rl' }}>PORTFOLIO 2025</span>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-[#C8A97E] to-transparent" />
      </motion.div>
    </motion.div>
  )
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  const staggerReveal = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 }
    }
  }

  const wordReveal = {
    hidden: { y: 80, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
  }

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#F8F5F0]"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-[#E6D7C3]/40 blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#C8A97E]/15 blur-3xl translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-[#F4EDE4]/60 blur-2xl -translate-x-1/2 -translate-y-1/2" />

        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#1B1B1B 1px, transparent 1px), linear-gradient(90deg, #1B1B1B 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left: Text */}
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E6D7C3]/60 border border-[#C8A97E]/30 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A97E] pulse-dot" />
            <span className="text-xs font-mono text-[#2F2F2F] tracking-widest uppercase">Available for Projects</span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={staggerReveal} initial="hidden" animate="visible" className="mb-6">
            {['Crafting', 'Premium', 'Digital', 'Experiences'].map((word, i) => (
              <div key={i} className="overflow-hidden">
                <motion.span
                  variants={wordReveal}
                  className={`block font-serif leading-tight tracking-tight ${
                    i === 0 || i === 1 ? 'text-5xl md:text-6xl lg:text-7xl text-[#1B1B1B]' :
                    'text-5xl md:text-6xl lg:text-7xl'
                  } ${i >= 2 ? 'gold-text' : ''}`}
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </motion.div>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-[#2F2F2F] text-lg font-light leading-relaxed mb-3 max-w-md"
          >
            I design immersive websites for cafes, restaurants, bakeries, fashion, and lifestyle brands.
          </motion.p>

          {/* Name + Role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mb-10 flex items-center gap-3"
          >
            <div className="w-8 h-px bg-[#C8A97E]" />
            <div>
              <span className="text-sm font-medium text-[#1B1B1B]">Shrutika Salunke</span>
              <span className="text-sm text-[#2F2F2F] font-light"> — AI Engineering Student & Freelance Web Designer</span>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-wrap gap-4"
          >
            <MagneticButton>
              <button
                onClick={() => scrollTo('#projects')}
                className="group relative overflow-hidden px-8 py-4 rounded-full bg-[#1B1B1B] text-white text-sm font-medium tracking-wide hover:shadow-xl transition-shadow duration-300"
              >
                <span className="relative z-10">View My Work</span>
                <div className="absolute inset-0 bg-[#C8A97E] translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out" />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button
                onClick={() => scrollTo('#contact')}
                className="group relative overflow-hidden px-8 py-4 rounded-full border border-[#C8A97E] text-[#1B1B1B] text-sm font-medium tracking-wide hover:text-white transition-colors duration-300"
              >
                <span className="relative z-10">Let's Work Together</span>
                <div className="absolute inset-0 bg-[#C8A97E] translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out" />
              </button>
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-14 flex items-center gap-8 pt-8 border-t border-[#E6D7C3]"
          >
            {[['5+', 'Projects'], ['2+', 'Years'], ['100%', 'Satisfaction']].map(([num, label]) => (
              <div key={label}>
                <div className="font-serif text-2xl text-[#1B1B1B] gold-text">{num}</div>
                <div className="text-xs text-[#2F2F2F]/60 font-light mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D Visual */}
        <div className="hidden lg:flex justify-center items-center">
          <HeroVisual />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#C8A97E] to-transparent"
        />
      </motion.div>
    </section>
  )
}
