import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: '404 — Page Not Found' }

export default function NotFound() {
  return (
    <div className="container-section flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
      <p className="font-mono text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-page-title">Page not found</h1>
      <p className="text-body-lg max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
      >
        Go home
      </Link>
    </div>
  )
}
