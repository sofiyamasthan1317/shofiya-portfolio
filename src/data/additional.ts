import type {
  CertificationItem,
  CertificationData,
  AchievementItem,
  AchievementData,
  LanguageItem,
  LanguageData,
  InterestItem,
  InterestData,
  GitHubStatsData,
  ContactData,
  FooterData
} from '@/types'


export const CERTIFICATIONS_DATA: CertificationData = {
  badge: 'Certifications & Workshops',

  heading: 'Learning Journey',

  description:
    'Certificates and workshops that demonstrate my continuous learning and commitment to improving my frontend, full-stack, and emerging AI skills.',

  items: [
    {
      id: 'cert-1',
      name: 'Build Your Own Responsive Website',
      organization: 'NxtWave',
      date: '2025',
      credentialUrl: '/images/responsive_website.jpg',
      icon: 'Monitor'
    },
    {
      id: 'cert-2',
      name: 'Build Your Own Static Website',
      organization: 'NxtWave',
      date: '2025',
      credentialUrl: '/images/static_website.jpg',
      icon: 'Globe'
    },
    {
      id: 'cert-3',
      name: 'Build Your Own Dynamic Website',
      organization: 'NxtWave',
      date: '2025',
      credentialUrl: '/images/dynamic_web.jpg',
      icon: 'Code2'
    },
    {
      id: 'cert-4',
      name: 'Programming Foundation with Python',
      organization: 'NxtWave',
      date: '2025',
      credentialUrl: '/images/python.jpg',
      icon: 'FileCode'
    },
    {
      id: 'cert-5',
      name: 'Introduction to Databases',
      organization: 'NxtWave',
      date: '2025',
      credentialUrl: '/images/database.jpg',
      icon: 'Database'
    },
    {
      id: 'cert-6',
      name: 'Data Analytics Workshop',
      organization: 'Workshop',
      date: '2025',
      credentialUrl: '/images/data_analytics_workshop.jpg',
      icon: 'BarChart3'
    },
    {
      id: 'cert-7',
      name: 'Generative AI Workshop',
      organization: 'Workshop',
      date: '2025',
      credentialUrl: '/images/gen_ai.jpg',
      icon: 'Sparkles'
    }
  ]
}

export const ACHIEVEMENTS_DATA: AchievementData = {
  badge: 'Achievements',

  heading: 'Key Milestones',

  description:
    'Professional milestones and accomplishments throughout my software development journey.',

  items: [
    {
      id: 'ach-1',
      title: 'Professional Experience',
      value: '1+ Year',
      description: 'Working as a Full Stack Developer',
      icon: 'Calendar',
    },
    {
      id: 'ach-2',
      title: 'Personal Projects',
      value: '2+',
      description: 'Built and deployed full stack applications',
      icon: 'CheckCircle',
    },
    {
      id: 'ach-3',
      title: 'GitHub Repositories',
      value: '14',
      description: 'Projects and learning repositories',
      icon: 'GitBranch',
    },
    {
      id: 'ach-4',
      title: 'Production Features',
      value: 'Multiple',
      description: 'Delivered features for real-world business applications',
      icon: 'Briefcase',
    },
    {
      id: 'ach-5',
      title: 'Tech Stack',
      value: '10+',
      description: 'Technologies used across frontend and backend development',
      icon: 'Code2',
    },
    {
      id: 'ach-6',
      title: 'Continuous Learning',
      value: 'AI',
      description: 'Expanding skills in AI integration and modern web technologies',
      icon: 'BookOpen',
    },
  ],
}

export const LANGUAGES_DATA: LanguageData = {
  badge: 'Languages',

  heading: 'Language Proficiency',

  description:
    'Languages I use for communication and professional collaboration.',

  items: [
    {
      id: 'lang-1',
      name: 'Tamil',
      level: 'Native',
      description:
        'Native proficiency in speaking, reading, and writing.',
      icon: 'Globe',
    },
    {
      id: 'lang-2',
      name: 'English',
      level: 'Professional Working',
      description:
        'Comfortable communicating in professional environments, reading technical documentation, and collaborating with teams.',
      icon: 'Globe',
    },
  ],
}

export const INTERESTS_DATA: InterestData = {
  badge: 'Interests',

  heading: 'Beyond Development',

  description:
    'I\'m passionate about continuously learning, building real-world applications, and exploring technologies that solve meaningful problems.',

  items: [
    {
      id: 'int-1',
      title: 'Full Stack Development',
      description:
        'Building scalable and responsive web applications from frontend to backend.',
      icon: 'Code',
    },
    {
      id: 'int-2',
      title: 'Artificial Intelligence',
      description:
        'Exploring AI integration, LLMs, and intelligent features in modern web applications.',
      icon: 'Bot',
    },
    {
      id: 'int-3',
      title: 'Learning New Technologies',
      description:
        'Continuously expanding my knowledge of modern frameworks, tools, and best practices.',
      icon: 'BookOpen',
    },
    {
      id: 'int-4',
      title: 'Problem Solving',
      description:
        'Enjoy analyzing complex requirements and delivering practical software solutions.',
      icon: 'Puzzle',
    },
    {
      id: 'int-5',
      title: 'Building Side Projects',
      description:
        'Creating personal projects to improve my skills and explore new ideas.',
      icon: 'Rocket',
    },
    {
      id: 'int-6',
      title: 'User Interface Development',
      description:
        'Developing clean, responsive, and intuitive user interfaces that provide a great user experience.',
      icon: 'Monitor',
    },
  ],
}

export const GITHUB_STATS_DATA: GitHubStatsData = {
  badge: 'GitHub',
  heading: 'Development Activity',
  description: 'Overview of my coding activity and contributions (placeholder data).',

  stats: {
    repositories: 42,
    contributions: 1568,
    stars: 89
  }
}

export const CONTACT_DATA: ContactData = {
  badge: 'Contact',
  heading: 'Get In Touch',
  description: 'Feel free to reach out for collaborations, opportunities, or just to say hello!',

  info: {
    email: 'sofiyamasthan1317@gmail.com',
    phone: '+91 9962926648',
    location: 'Chennai, Tamil Nadu, India',
    availability: 'Available for new opportunities'
  },

  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/sofiyamasthan1317',
      icon: 'github'
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shofiyamasthan/',
      icon: 'linkedin'
    },
    {
      label: 'Email',
      href: 'mailto:sofiyamasthan1317@gmail.com',
      icon: 'mail'
    }
  ]
}

export const FOOTER_DATA: FooterData = {
  logoText: 'Shofiya Masthan',
  tagline: 'Building scalable, responsive full stack web applications.',
  copyright: `© 2026 Shofiya Masthan. All rights reserved.`,
  builtWith: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel']
}

export const RESUME_DATA = {
  badge: 'Resume',
  heading: 'Professional Resume',
  description: 'Download my complete resume for a detailed overview of my experience, skills, and qualifications.',
  downloadUrl: '/documents/Shofiya_M_Resume.pdf',
  viewUrl: '/documents/Shofiya_M_Resume.pdf',
  previewImage: '/images/Shofiya_M_Resume.webp'
}
