import type { EducationItem } from '@/types'

export const EDUCATION_DATA = {
  badge: 'Education',

  heading: 'Academic Background',

  description:
    'My academic journey provided a strong analytical foundation, while my passion for software development led me to build practical skills in full stack web technologies.',

  items: [
    {
      id: 'edu-1',

      degree: 'Bachelor of Engineering in Electronics and Communication Engineering',

      institution: 'Jeppiaar Institute of Technology',

      duration: '2021 - 2025',

      description:
        'Graduated with a strong academic foundation in Electronics and Communication Engineering. Alongside my coursework, I independently learned modern full stack web development and built real-world applications using React, Next.js, Node.js, Express.js, MongoDB, and PostgreSQL.',

      icon: 'GraduationCap',

      gpa: '8.2 CGPA',

      location: 'Tamil Nadu, India',

      highlights: [
        'Affiliated with Anna University',
        'Graduated with 8.2 CGPA',
        'Built multiple full stack web applications during my academic journey',
        'Focused on React, Next.js, TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL',
        'Continuously learning AI integration and modern software development practices',
      ],
    },
  ],
}

export type { EducationItem }