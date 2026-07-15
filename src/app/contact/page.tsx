import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/constants'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${SITE_CONFIG.name}.`,
}

export default function ContactPage() {
  return (
    <section className="container-section section-spacing">
      <h1 className="page-heading">Contact</h1>
      <p className="mt-4 text-text-secondary">
        Reach me at{' '}
        <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary underline-offset-4 hover:underline">
          {SITE_CONFIG.email}
        </a>
      </p>
    </section>
  )
}
