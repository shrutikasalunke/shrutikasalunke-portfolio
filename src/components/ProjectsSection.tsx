'use client'
import { useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'

interface Project {
  id: string
  title: string
  category: string
  description: string
  features: string[]
  tags: string[]
  video?: string
  comingSoon?: boolean
  color: string
  overview: string
  problem: string
  solution: string
  stack: string[]
}

const projects: Project[] = [
  {
    id: 'bourbon',
    title: 'Bourbon & Breeze',
    category: 'Premium Hospitality Website',
    description: 'A premium immersive website concept for a rooftop cafe featuring luxury aesthetics, smooth animations, and modern storytelling.',
    features: ['Premium UI', 'Smooth Animations', 'Responsive Design', 'Immersive Experience'],
    tags: ['React', 'Framer Motion', 'GSAP', 'Tailwind'],
    video: '/bb-video.mp4',
    color: '#C8A97E',
    overview: 'Bourbon & Breeze is a rooftop cafe concept that demanded a website as sophisticated as its atmosphere. The project called for a digital experience that mirrors the warmth of golden-hour cocktails and city skylines.',
    problem: 'Hospitality brands often settle for generic templates that fail to capture their unique ambiance and story.',
    solution: 'A bespoke design system with cinematic scroll sequences, parallax imagery, and luxury micro-interactions that transport visitors before they even walk through the door.',
    stack: ['React', 'Framer Motion', 'GSAP', 'Tailwind CSS', 'Spline 3D'],
  },
  {
    id: 'waffle',
    title: 'The Waffle Bistro',
    category: 'Cafe Website Concept',
    description: 'A minimal luxury website concept showcasing premium hospitality experiences with warmth and elegance.',
    features: ['Minimal Luxury', 'Brand Storytelling', 'Menu Experience', 'Warm Aesthetics'],
    tags: ['React', 'GSAP', 'CSS Animations', 'Tailwind'],
    video: '/waffle-video.mp4',
    color: '#D4A96A',
    overview: 'The Waffle Bistro needed a digital home that felt as warm and inviting as the smell of fresh waffles on a Sunday morning — cozy yet refined.',
    problem: 'Cafe websites often feel either too casual or too sterile, missing the sweet spot of welcoming luxury.',
    solution: 'An editorial layout with rich typography, warm color palettes, and delightful scroll interactions that make every visit feel like a preview of the real experience.',
    stack: ['React', 'GSAP ScrollTrigger', 'Lenis Smooth Scroll', 'Tailwind CSS'],
  },
  {
    id: 'sanive',
    title: 'Sanive',
    category: 'Lifestyle Brand Concept',
    description: 'An elegant lifestyle brand experience focused on storytelling and premium aesthetics.',
    features: ['Brand Identity', 'Elegant Design', 'Storytelling', 'Premium Aesthetics'],
    tags: ['React', 'Framer Motion', 'Spline', 'Tailwind'],
    comingSoon: true,
    color: '#A89070',
    overview: 'Sanive is an upcoming lifestyle brand concept exploring the intersection of minimalist design and intentional living.',
    problem: 'Lifestyle brands need websites that embody their philosophy, not just showcase products.',
    solution: 'A meditative digital experience with slow, intentional animations and editorial photography that tells the brand\'s story through design alone.',
    stack: ['React', 'Framer Motion', 'Spline 3D', 'Tailwind CSS'],
  },
  {
    id: 'experimental',
    title: 'Experimental Landing',
    category: 'Interactive Experience',
    description: 'An immersive digital experience exploring modern web interactions, WebGL effects, and avant-garde design patterns.',
    features: ['WebGL Effects', 'Custom Cursor', '3D Interactions', 'Experimental Design'],
    tags: ['Three.js', 'WebGL', 'GSAP', 'Canvas API'],
    comingSoon: true,
    color: '#8B7355',
    overview: 'A playground for cutting-edge web technologies — pushing the boundaries of what\'s possible in a browser.',
    problem: 'Most portfolio pieces demonstrate capability within expected constraints. True creative range requires a space for experimentation.',
    solution: 'An unrestrained canvas exploring WebGL shaders, custom physics simulations, and generative art — a showcase of technical ambition.',
    stack: ['Three.js', 'WebGL / GLSL', 'GSAP', 'Canvas API', 'React'],
  },
]

function TiltCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useTransform(mouseY, [-150, 150], [8, -8])
  const rotateY = useTransform(mouseX, [-200, 200], [-8, 8])

  const onMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }
  const onLeave = () => { mouseX.set(0); mouseY.set(0) }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.02 }}
      className="group relative rounded-3xl overflow-hidden cursor-pointer bg-[#F4EDE4]"
      style={{ boxShadow: '0 20px 60px rgba(27,27,27,0.08), 0 0 0 1px rgba(200,169,126,0.1)' }}
      onClick={() => onOpen(project)}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-[#1B1B1B] overflow-hidden">
        {project.video ? (
          <video
            src={project.video}
            muted
            loop
            playsInline
            autoPlay
            className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
          />
        ) : project.comingSoon ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1B1B1B] to-[#2F2F2F]">
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 border border-[#C8A97E]/30 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <div className="w-2 h-2 rounded-full bg-[#C8A97E]" />
              </motion.div>
              <p className="text-[#C8A97E] font-mono text-xs tracking-widest uppercase">Coming Soon</p>
            </div>
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#2F2F2F] to-[#1B1B1B]" />
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1.5 rounded-full bg-[#1B1B1B]/80 text-[#C8A97E] text-[10px] font-mono tracking-widest uppercase backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        {/* Action button on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 rounded-full bg-[#C8A97E] flex items-center justify-center"
          >
            {project.comingSoon ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5"/>
                <path d="M12 6v6l4 2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <polygon points="5,3 19,12 5,21" fill="white"/>
              </svg>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6" style={{ transform: 'translateZ(20px)' }}>
        <h3 className="font-serif text-xl text-[#1B1B1B] mb-2 group-hover:gold-text transition-all duration-300">{project.title}</h3>
        <p className="text-[#2F2F2F] text-sm font-light leading-relaxed mb-4 line-clamp-2">{project.description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.features.map(f => (
            <span key={f} className="text-[10px] px-2.5 py-1 rounded-full bg-[#E6D7C3] text-[#2F2F2F] font-mono">{f}</span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {project.tags.slice(0, 3).map(t => (
              <span key={t} className="text-[10px] text-[#C8A97E] font-mono">{t}</span>
            ))}
          </div>
          <button
            className="flex items-center gap-1.5 text-xs font-medium text-[#1B1B1B] group-hover:text-[#C8A97E] transition-colors"
            onClick={(e) => { e.stopPropagation(); onOpen(project) }}
          >
            {project.comingSoon ? 'Coming Soon' : 'View Case Study'}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#1B1B1B]/80 backdrop-blur-md" />
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative bg-[#F8F5F0] rounded-t-3xl md:rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#F8F5F0]/90 backdrop-blur-sm px-8 py-5 flex items-center justify-between border-b border-[#E6D7C3]">
          <div>
            <span className="text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase">{project.category}</span>
            <h2 className="font-serif text-2xl text-[#1B1B1B] mt-0.5">{project.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#1B1B1B] text-white flex items-center justify-center hover:bg-[#C8A97E] transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-8 space-y-10">
          {/* Video / Hero */}
          {project.video ? (
            <div className="rounded-2xl overflow-hidden bg-[#1B1B1B] aspect-video">
              <video src={project.video} controls autoPlay muted loop className="w-full h-full object-cover" />
            </div>
          ) : project.comingSoon ? (
            <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#1B1B1B] to-[#2F2F2F] aspect-video flex items-center justify-center">
              <div className="text-center">
                <p className="text-[#C8A97E] font-serif text-3xl italic mb-2">Coming Soon</p>
                <p className="text-[#E6D7C3]/60 text-sm font-mono">This project is currently in development</p>
              </div>
            </div>
          ) : null}

          {/* Overview */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h3 className="font-serif text-xl text-[#1B1B1B] mb-3">Project Overview</h3>
              <p className="text-[#2F2F2F] leading-relaxed">{project.overview}</p>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase mb-2">Stack</p>
                <div className="space-y-1">
                  {project.stack.map(s => (
                    <div key={s} className="text-sm text-[#2F2F2F] flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#C8A97E]" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#F4EDE4] border border-[#E6D7C3]">
              <p className="text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase mb-3">The Challenge</p>
              <p className="text-[#2F2F2F] text-sm leading-relaxed">{project.problem}</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#1B1B1B]">
              <p className="text-[10px] font-mono text-[#C8A97E] tracking-widest uppercase mb-3">The Solution</p>
              <p className="text-[#E6D7C3] text-sm leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-serif text-xl text-[#1B1B1B] mb-4">Key Features</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {project.features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="p-4 rounded-xl bg-[#F4EDE4] border border-[#E6D7C3] text-center"
                >
                  <div className="w-8 h-8 rounded-full bg-[#C8A97E]/20 flex items-center justify-center mx-auto mb-2">
                    <span className="text-[#C8A97E] text-xs">✦</span>
                  </div>
                  <span className="text-sm text-[#1B1B1B] font-medium">{f}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section id="projects" className="py-32 bg-[#F4EDE4] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8A97E]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-[#C8A97E] tracking-widest uppercase">Mockup Projects</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1B1B1B] mt-3 leading-tight">
            Featured <span className="gold-text italic">Work</span>
          </h2>
          <p className="text-[#2F2F2F] font-light mt-4 max-w-lg">
            Each project is a bespoke digital experience crafted to tell a brand's story with elegance and precision.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(p => (
            <TiltCard key={p.id} project={p} onOpen={setActiveProject} />
          ))}
        </div>
      </div>

      {/* Case study modal */}
      <AnimatePresence>
        {activeProject && (
          <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
