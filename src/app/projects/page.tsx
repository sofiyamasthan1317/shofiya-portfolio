import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/constants'

export const metadata: Metadata = {
  title: 'Projects',
  description: `A collection of projects built by ${SITE_CONFIG.name}.`,
}

export default function ProjectsPage() {
  return (
    <section className="container-section section-spacing">
      <h1 className="page-heading">Projects</h1>
      <p className="mt-4 text-text-secondary">Project cards coming soon.</p>
    </section>
  )
}
