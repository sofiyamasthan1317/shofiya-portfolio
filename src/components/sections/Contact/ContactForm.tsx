'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

// Get your free key at https://web3forms.com — takes 2 minutes, no signup required
const WEB3FORMS_ACCESS_KEY = 'ad854a4c-b435-426c-a8dc-69d95b9f2b4d'

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setStatus('submitting')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setErrors({})
      } else {
        setStatus('error')
      }
    } catch (err) {
      setStatus('error')
    } finally {
      // Reset to idle after 3 seconds
      setTimeout(() => {
        setStatus('idle')
      }, 3000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <motion.div
      variants={fadeUp}
      className="glass-card p-6 md:p-8 shadow-design-lg"
    >
      <h3 className="mb-6 font-heading text-lg font-bold text-foreground">Send a Message</h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-foreground">
            Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={cn(
              'w-full rounded-xl border px-4 py-2.5 text-sm transition-all duration-200',
              'bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground',
              'focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25',
              errors.name ? 'border-error/80 focus:ring-error/20' : 'border-border/80'
            )}
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-error flex items-center gap-1">
              <AlertCircle size={12} />
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-foreground">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={cn(
              'w-full rounded-xl border px-4 py-2.5 text-sm transition-all duration-200',
              'bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground',
              'focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25',
              errors.email ? 'border-error/80 focus:ring-error/20' : 'border-border/80'
            )}
            placeholder="your.email@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-error flex items-center gap-1">
              <AlertCircle size={12} />
              {errors.email}
            </p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-foreground">
            Subject *
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={cn(
              'w-full rounded-xl border px-4 py-2.5 text-sm transition-all duration-200',
              'bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground',
              'focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25',
              errors.subject ? 'border-error/80 focus:ring-error/20' : 'border-border/80'
            )}
            placeholder="What is this regarding?"
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
          />
          {errors.subject && (
            <p id="subject-error" className="mt-1.5 text-xs text-error flex items-center gap-1">
              <AlertCircle size={12} />
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-foreground">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className={cn(
              'w-full rounded-xl border px-4 py-2.5 text-sm transition-all duration-200',
              'bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground',
              'focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25',
              errors.message ? 'border-error/80 focus:ring-error/20' : 'border-border/80'
            )}
            placeholder="Your message here..."
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-error flex items-center gap-1">
              <AlertCircle size={12} />
              {errors.message}
            </p>
          )}
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <div className="rounded-xl border border-success/20 bg-success/10 p-4">
            <div className="flex items-center gap-2 text-success">
              <CheckCircle size={16} />
              <p className="text-sm font-semibold">Message sent successfully!</p>
            </div>
            <p className="mt-1 text-xs text-success/80">
              Thank you for your message. I'll get back to you soon.
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="rounded-xl border border-error/20 bg-error/10 p-4">
            <div className="flex items-center gap-2 text-error">
              <AlertCircle size={16} />
              <p className="text-sm font-semibold">Failed to send message</p>
            </div>
            <p className="mt-1 text-xs text-error-foreground">
              Please try again or contact me directly via email.
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={cn(
            'w-full rounded-xl px-6 py-3 text-sm font-bold transition-all duration-300',
            'flex items-center justify-center gap-2 cursor-pointer shadow-design-sm hover:shadow-design-md',
            status === 'submitting'
              ? 'bg-primary/70 cursor-not-allowed text-primary-foreground'
              : 'bg-primary text-primary-foreground hover:bg-primary/95 active:scale-95'
          )}
          aria-label={status === 'submitting' ? 'Sending message...' : 'Send message'}
        >
          {status === 'submitting' ? (
            <>
              <div className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Sending...
            </>
          ) : (
            <>
              <Send size={16} />
              Send Message
            </>
          )}
        </button>

        <p className="text-center text-[10px] text-muted-foreground leading-relaxed mt-2">
          * Required fields. Form submissions are processed securely.
        </p>
      </form>
    </motion.div>
  )
}