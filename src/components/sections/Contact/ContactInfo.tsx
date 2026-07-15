'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Calendar, Copy, Check } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'
import type { ContactInfo as ContactInfoType, SocialLink } from '@/types'

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

interface ContactInfoProps {
  info: ContactInfoType
  socials: SocialLink[]
}

export function ContactInfo({ info, socials }: ContactInfoProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(info.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const contactItems = [
    {
      label: 'Email',
      value: info.email,
      icon: Mail,
      href: `mailto:${info.email}`,
      isEmail: true,
    },
    {
      label: 'Phone',
      value: info.phone,
      icon: Phone,
      href: `tel:${info.phone}`,
      isEmail: false,
    },
    {
      label: 'Location',
      value: info.location,
      icon: MapPin,
      href: null,
      isEmail: false,
    },
    {
      label: 'Availability',
      value: info.availability,
      icon: Calendar,
      href: null,
      isEmail: false,
    }
  ]

  const getSocialIcon = (icon: string) => {
    switch (icon) {
      case 'github':
        return GithubIcon
      case 'linkedin':
        return LinkedinIcon
      case 'mail':
        return Mail
      default:
        return Mail
    }
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="space-y-8"
    >
      {/* Contact Information */}
      <div>
        <h3 className="mb-6 font-heading text-lg font-bold text-foreground">Contact Information</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {contactItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                variants={fadeUp}
                custom={index}
                className={cn(
                  'rounded-2xl border border-border bg-card/40 p-5 shadow-design-sm hover:border-primary/20 hover:-translate-y-0.5 hover:shadow-design-md transition-all duration-300'
                )}
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{item.label}</p>
                    <div className="mt-1 flex items-center gap-1.5 overflow-hidden">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-semibold text-foreground hover:text-primary transition-colors truncate"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-foreground truncate">{item.value}</p>
                      )}
                      {item.isEmail && (
                        <button
                          onClick={handleCopyEmail}
                          className="shrink-0 flex items-center justify-center size-7 rounded-md border border-border bg-background hover:bg-muted text-muted-foreground hover:text-foreground transition-colors ml-1"
                          title="Copy Email to Clipboard"
                          aria-label="Copy email address"
                        >
                          {copied ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h3 className="mb-4 font-heading text-lg font-bold text-foreground">Connect With Me</h3>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-3"
        >
          {socials.map((social, index) => {
            const Icon = getSocialIcon(social.icon)
            return (
              <motion.a
                key={social.label}
                variants={fadeUp}
                custom={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border border-border bg-card/45 px-4.5 py-3',
                  'text-sm font-bold text-foreground hover:text-primary hover:border-primary/30 transition-all duration-300',
                  'shadow-design-sm hover:shadow-design-md'
                )}
                aria-label={`Visit my ${social.label}`}
              >
                <Icon size={16} />
                {social.label}
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </motion.div>
  )
}
