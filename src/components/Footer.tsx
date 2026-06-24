'use client'
import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer className="py-10 bg-[#1B1B1B] border-t border-[#2F2F2F]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-serif text-xl text-white">S<span className="gold-text">.</span></span>
          <span className="w-px h-4 bg-[#2F2F2F]" />
          <span className="text-sm text-[#E6D7C3]/40 font-light">Shrutika Salunke</span>
        </div>

        <p className="text-xs text-[#E6D7C3]/30 font-mono">
          Designed & Developed by <span className="text-[#C8A97E]">Shrutika Salunke</span> © 2025
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com/shrutikaa.__6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E6D7C3]/30 hover:text-[#C8A97E] transition-colors text-xs font-mono tracking-wide"
          >
            Instagram
          </a>
          <a
            href="mailto:shrutikasalunke806@gmail.com"
            className="text-[#E6D7C3]/30 hover:text-[#C8A97E] transition-colors text-xs font-mono tracking-wide"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
