import type { NavItem, SocialLink } from '@/types'

export const SITE_CONFIG = {
  name: 'Shofiya Masthan',
  title: 'Full-Stack Developer',
  description:
    'Personal portfolio of a full-stack developer building modern web experiences.',
  url: 'https://shofiya-portfolio.vercel.app/',
  email: 'hello@shofiya-portfolio.vercel.app/',
  keywords: [
    'full-stack developer',
    'web development',
    'React',
    'Next.js',
    'TypeScript',
    'portfolio',
  ],
} as const

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home',       href: '/#home',       sectionId: 'home' },
  { label: 'About',      href: '/#about',      sectionId: 'about' },
  { label: 'Skills',     href: '/#skills',     sectionId: 'skills' },
  { label: 'Experience', href: '/#experience', sectionId: 'experience' },
  { label: 'Projects',   href: '/#projects',   sectionId: 'projects' },
  { label: 'Contact',    href: '/#contact',    sectionId: 'contact' },
]

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub',   href: 'https://github.com/sofiyamasthan1317',          icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shofiyamasthan/',     icon: 'linkedin' },
  { label: 'Email',    href: 'mailto:sofiyamasthan1317@gmail.com',           icon: 'mail' },
]

/** Navbar height in px — must match --navbar-height CSS var (64px) */
export const NAVBAR_HEIGHT = 64

/** How many px to scroll before showing BackToTop */
export const BACK_TO_TOP_THRESHOLD = 400
