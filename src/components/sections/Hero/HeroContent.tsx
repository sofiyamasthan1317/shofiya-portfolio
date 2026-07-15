'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/animations'

interface HeroContentProps {
  greeting: string
  name: string
  titles: string[]
  description: string
}

export function HeroContent({ greeting, name, titles, description }: HeroContentProps) {
  const [titleIndex, setTitleIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  // Soft cross-fade between titles — no typing animation
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setTitleIndex((i) => (i + 1) % titles.length)
        setVisible(true)
      }, 400)
    }, 3000)
    return () => clearInterval(interval)
  }, [titles.length])

  return (
    <div className="flex flex-col gap-5">
      {/* Greeting */}
      <motion.p
        variants={fadeUp}
        className="font-mono text-sm font-medium tracking-widest text-muted-foreground uppercase"
      >
        {greeting}
      </motion.p>

      {/* Name */}
      <motion.h1 variants={fadeUp} className="text-hero-title text-foreground">
        {name}
      </motion.h1>

      {/* Animated title */}
      <motion.div variants={fadeUp} className="h-9 overflow-hidden">
        <p
          className="text-xl font-semibold text-primary transition-opacity duration-400 sm:text-2xl"
          style={{ opacity: visible ? 1 : 0 }}
          aria-live="polite"
          aria-atomic="true"
        >
          {titles[titleIndex]}
        </p>
      </motion.div>

      {/* Description */}
      <motion.p variants={fadeUp} className="text-body-lg max-w-lg">
        {description}
      </motion.p>
    </div>
  )
}
