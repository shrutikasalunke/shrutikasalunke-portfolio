'use client'
import { motion, useAnimationControls } from 'framer-motion'
import { useEffect } from 'react'

const items = [
  'Cafes & Restaurants', '✦', 'Fashion Brands', '✦', 'Lifestyle Brands',
  '✦', 'Bakeries', '✦', 'Creative Agencies', '✦', 'Luxury Hospitality',
  '✦', 'Premium Brands', '✦', 'Digital Experiences',
]

export function MarqueeBanner() {
  return (
    <div className="py-5 bg-[#1B1B1B] overflow-hidden border-y border-[#2F2F2F]">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-8 whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`text-sm font-mono tracking-widest ${
              item === '✦' ? 'text-[#C8A97E] text-xs' : 'text-[#E6D7C3]/50 uppercase'
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
