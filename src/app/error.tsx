'use client'

import { useEffect } from 'react'
import type { Metadata } from 'next'

// Note: metadata export is not supported in error.tsx (client component),
// but the title is set via the document title below.

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log to an error reporting service in production
    console.error(error)
  }, [error])

  return (
    <div className="container-section flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
      <p className="font-mono text-sm font-medium text-error">500</p>
      <h1 className="text-page-title">Something went wrong</h1>
      <p className="text-body-lg max-w-md">
        An unexpected error occurred. Please try again.
      </p>
      <button
        onClick={reset}
        className="mt-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
      >
        Try again
      </button>
    </div>
  )
}
