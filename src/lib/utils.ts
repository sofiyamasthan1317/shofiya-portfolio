import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format a date string to "Month Day, Year" */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** Returns base container + optional extra classes */
export function containerClass(...extra: ClassValue[]) {
  return cn('container-section', ...extra)
}

/** Returns section spacing + optional extra classes */
export function sectionClass(...extra: ClassValue[]) {
  return cn('section-spacing', ...extra)
}

/** Combine section + container into one wrapper class string */
export function sectionContainerClass(...extra: ClassValue[]) {
  return cn('section-spacing container-section', ...extra)
}
