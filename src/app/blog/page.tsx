import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on software development, design, and the web.',
}

export default function BlogPage() {
  return (
    <section className="container-section section-spacing">
      <h1 className="page-heading">Blog</h1>
      <p className="mt-4 text-text-secondary">Articles coming soon.</p>
    </section>
  )
}
