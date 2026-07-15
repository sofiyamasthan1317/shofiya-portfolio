import type { AboutData } from '@/types'
import { HERO_DATA } from './hero'

export const ABOUT_DATA: AboutData = {
  badge: 'About Me',

  heading: 'Full Stack Developer Building Scalable Web Applications',

  subheading:
    'Passionate about developing modern, responsive, and user-centric web applications.',

  paragraphs: [
    "I'm a Full Stack Developer with 1+ year of professional experience building modern web applications using React, Next.js, TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL. I enjoy transforming business requirements into responsive, scalable, and production-ready applications with clean, maintainable code.",

    "In my professional experience, I've worked on business applications involving dashboards, analytics, authentication, CRUD operations, REST API integrations, reusable component architecture, and database-driven features. I enjoy solving real-world challenges while focusing on performance, usability, and code quality.",

    "Although my academic background is in Electronics and Communication Engineering, my passion for software development led me to pursue a career in Full Stack Development. I continuously expand my knowledge by exploring AI integration, modern development tools, and emerging technologies to build impactful digital products.",
  ],

  imageSrc: HERO_DATA.imageSrc,
  imageAlt: 'Shofiya Masthan - Full Stack Developer',

  name: 'Shofiya Masthan',

  role: 'Full Stack Developer',

  experience: '1+ Year Experience',

  location: 'Chennai, Tamil Nadu, India',

  availability: 'Open to Full Stack Developer Opportunities',

  highlights: [
    {
      icon: 'Briefcase',
      value: '1+',
      label: 'Years Experience',
      description: 'Frontend & Full Stack Development',
    },
    {
      icon: 'FolderOpen',
      value: '4+',
      label: 'Projects',
      description: 'Personal & Professional Projects',
    },
    {
      icon: 'Smartphone',
      value: '100%',
      label: 'Responsive',
      description: 'Mobile-First UI Development',
    },
    {
      icon: 'Code2',
      value: '10+',
      label: 'Technologies',
      description: 'Frontend & Backend Stack',
    },
  ],

  info: [
    {
      label: 'Experience',
      value: '1+ Year',
      icon: 'Briefcase',
    },
    {
      label: 'Location',
      value: 'Chennai, Tamil Nadu, India',
      icon: 'MapPin',
    },
    {
      label: 'Education',
      value: 'B.E. Electronics & Communication Engineering',
      icon: 'GraduationCap',
    },
    {
      label: 'Languages',
      value: 'Tamil (Native), English (Professional Working)',
      icon: 'Languages',
    },
    {
      label: 'Email',
      value: 'sofiyamasthan1317@gmail.com',
      icon: 'Mail',
    },
    {
      label: 'Availability',
      value: 'Open to Opportunities',
      icon: 'CalendarCheck',
    },
  ],

  strengths: [
    {
      icon: 'Monitor',
      title: 'Frontend Development',
      description:
        'Building responsive, reusable, and high-performance interfaces using React, Next.js, TypeScript, Tailwind CSS, and Bootstrap.',
    },
    {
      icon: 'Server',
      title: 'Backend Development',
      description:
        'Developing scalable REST APIs with Node.js, Express.js, authentication, and business logic implementation.',
    },
    {
      icon: 'Database',
      title: 'Database Management',
      description:
        'Designing and managing efficient databases using MongoDB and PostgreSQL for scalable applications.',
    },
    {
      icon: 'FileCode2',
      title: 'Clean & Maintainable Code',
      description:
        'Following best practices to build reusable components, organized project structures, and maintainable codebases.',
    },
    {
      icon: 'Lightbulb',
      title: 'Problem Solving',
      description:
        'Enjoy analyzing complex requirements and delivering practical, user-focused software solutions.',
    },
    {
      icon: 'BookOpen',
      title: 'Continuous Learning',
      description:
        'Actively learning AI integration, cloud technologies, and modern software development practices to stay current.',
    },
  ],

  projectsHref: '/#projects',

  contactHref: '/#contact',
}