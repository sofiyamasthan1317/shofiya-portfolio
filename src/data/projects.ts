import type { Project } from '@/types'

export const PROJECTS_DATA: Project[] = [
  {
    id: 'pickfresh',
    title: 'PickFresh',
    tagline: 'Business Operations & Inventory Management Platform',

    description:
      'A full stack business management application designed to streamline inventory, vendor management, sales tracking, analytics, and business operations through an intuitive dashboard.',

    role: 'Full Stack Developer',

    duration: 'Personal Project',

    status: 'Live',

    category: 'Business Management System',

    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'React Query',
      'Formik',
      'Yup',
      'Bootstrap',
      'ApexCharts',
      'REST API'
    ],

    features: [
      'Authentication & Authorization',
      'Inventory Management',
      'Vendor Management',
      'Sales & Purchase Management',
      'Interactive Analytics Dashboard',
      'Dynamic Forms',
      'Role-based Access',
      'Responsive UI'
    ],

    challenges: [
      'Designing reusable dashboard components',
      'Managing complex business workflows',
      'Handling dynamic forms and validations',
      'Creating responsive analytics dashboards'
    ],

    solutions: [
      'Built reusable React components',
      'Used React Query for efficient server-state management',
      'Implemented Formik & Yup for dynamic validation',
      'Created interactive dashboards using ApexCharts'
    ],

    gallery: [
      {
        type: 'desktop',
        alt: 'PickFresh Dashboard Screenshot',
        src: ''
      },
      {
        type: 'mobile',
        alt: 'PickFresh Mobile Screenshot',
        src: ''
      },
      {
        type: 'dashboard',
        alt: 'PickFresh Analytics Screenshot',
        src: ''
      }
    ],

    github: 'https://github.com/sofiyamasthan1317/PickFresh',

    liveDemo: 'https://pickfresh-store.vercel.app',

    caseStudy: '/projects/pickfresh',

    featured: true,
  },

  {
    id: 'learnflow',

    title: 'LearnFlow',

    tagline: 'Interactive Learning Platform',

    description:
      'A modern frontend learning platform built with Next.js that provides an intuitive interface for exploring courses, lessons, quizzes, and learning progress. Designed with a responsive UI and smooth user experience.',

    role: 'Frontend Developer',

    duration: 'Personal Project',

    status: 'Live',

    category: 'Frontend Web Application',

    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'React Router'
    ],

    features: [
      'Responsive Landing Page',
      'Course Listing Interface',
      'Lesson Viewer UI',
      'Interactive Quiz Screens',
      'Learning Progress Dashboard',
      'Modern Animations',
      'Dark Theme UI',
      'Mobile-Friendly Design'
    ],

    challenges: [
      'Designing a clean and intuitive learning interface',
      'Creating reusable and responsive UI components',
      'Maintaining consistent layouts across different screen sizes'
    ],

    solutions: [
      'Built reusable React components for better maintainability',
      'Implemented responsive layouts using Tailwind CSS',
      'Added smooth animations with Framer Motion',
      'Optimized page structure for improved user experience'
    ],

    gallery: [
      {
        type: 'desktop',
        alt: 'LearnFlow Homepage',
        src: ''
      },
      {
        type: 'desktop',
        alt: 'Course Listing Page',
        src: ''
      },
      {
        type: 'dashboard',
        alt: 'Learning Dashboard',
        src: ''
      }
    ],

    github: 'https://github.com/sofiyamasthan1317/learn-flow',

    liveDemo: 'https://learnflow-portal.netlify.app/',

    caseStudy: '/projects/learnflow',

    featured: true,
  },
]

export const PROJECTS_HEADER = {
  badge: 'Projects',

  heading: 'Featured Projects',

  description:
    'A collection of full stack applications showcasing my expertise in building scalable, responsive, and production-ready web solutions using modern technologies.',
}