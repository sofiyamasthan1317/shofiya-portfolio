'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ABOUT_DATA } from '@/data/about'
import { AboutContent } from './AboutContent'
import { AboutHighlights } from './AboutHighlights'
import { AboutInfo } from './AboutInfo'
import { AboutStrengths } from './AboutStrengths'

export function About() {
  return (
    <section
      id="about"
      aria-label="About me"
      className="section-spacing container-section"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px] lg:gap-12 items-start">
        {/* Left Column: Content introduction */}
        <div className="flex flex-col gap-6 md:gap-8">
          <AboutContent
            badge={ABOUT_DATA.badge}
            heading={ABOUT_DATA.heading}
            subheading={ABOUT_DATA.subheading}
            paragraphs={ABOUT_DATA.paragraphs}
          />

          {/* CTA buttons */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-wrap items-center gap-3 mt-2"
          >
            <motion.a
              variants={fadeUp}
              href={ABOUT_DATA.projectsHref}
              className={cn(buttonVariants({ size: 'lg' }), 'group gap-2 px-6 w-full sm:w-auto justify-center')}
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </motion.a>

            <motion.a
              variants={fadeUp}
              href={ABOUT_DATA.contactHref}
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'gap-2 px-6 w-full sm:w-auto justify-center')}
            >
              <Mail size={16} />
              Contact Me
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: Highlights counters and Quick Info card */}
        <div className="flex flex-col gap-6">
          <AboutHighlights highlights={ABOUT_DATA.highlights} />
          <AboutInfo info={ABOUT_DATA.info} />
        </div>
      </div>

      {/* ── Bottom: strengths full-width ──────────────────────────────── */}
      <div className="mt-10 md:mt-14 lg:mt-16">
        <AboutStrengths strengths={ABOUT_DATA.strengths} />
      </div>
    </section>
  )
}
