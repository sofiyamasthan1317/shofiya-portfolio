'use client'

import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion'
import { useEffect } from 'react'
import { useScrollProgress } from '@/hooks'

export function ScrollProgress() {
  const raw = useScrollProgress()
  const motionVal = useMotionValue(0)
  const smooth = useSpring(motionVal, { stiffness: 200, damping: 30 })
  const scaleX = useTransform(smooth, [0, 100], [0, 1])

  useEffect(() => {
    motionVal.set(raw)
  }, [raw, motionVal])

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: 'left' }}
      className="fixed top-0 left-0 z-[60] h-[2px] w-full bg-gradient-to-r from-primary to-secondary"
    />
  )
}
