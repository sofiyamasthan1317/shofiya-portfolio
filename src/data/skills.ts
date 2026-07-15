import type { SkillsData } from '@/types'

export const SKILLS_DATA: SkillsData = {
  badge: 'Skills',

  heading: 'Technologies I Work With',

  description:
    'A collection of technologies, frameworks, and tools I use to build scalable full stack web applications and continuously expand my expertise.',

  categories: [
    {
      id: 'frontend',
      icon: 'Monitor',
      title: 'Frontend',

      description:
        'Building responsive, interactive, and user-friendly web interfaces.',

      skills: [
        {
          name: 'HTML5',
          icon: 'FileCode',
          level: 'Advanced',
          description: 'Semantic HTML and accessible web development',
        },
        {
          name: 'CSS3',
          icon: 'Palette',
          level: 'Advanced',
          description: 'Responsive layouts, Flexbox, Grid, animations',
        },
        {
          name: 'JavaScript',
          icon: 'Braces',
          level: 'Advanced',
          description: 'ES6+, asynchronous programming, DOM manipulation',
        },
        {
          name: 'TypeScript',
          icon: 'FileType',
          level: 'Advanced',
          description: 'Building type-safe React applications',
        },
        {
          name: 'React.js',
          icon: 'Atom',
          level: 'Advanced',
          description: 'Hooks, Context API, reusable component architecture',
        },
        {
          name: 'Next.js',
          icon: 'Triangle',
          level: 'Intermediate',
          description: 'App Router, SSR, API routes, optimized applications',
        },
        {
          name: 'Tailwind CSS',
          icon: 'Wind',
          level: 'Intermediate',
          description: 'Utility-first responsive styling',
        },
        {
          name: 'Bootstrap',
          icon: 'Layout',
          level: 'Advanced',
          description: 'Responsive UI development',
        },
      ],
    },

    {
      id: 'backend',

      icon: 'Server',

      title: 'Backend',

      description:
        'Developing REST APIs and server-side business logic.',

      skills: [
        {
          name: 'Node.js',
          icon: 'Cpu',
          level: 'Intermediate',
          description: 'REST API development and backend services',
        },
        {
          name: 'Express.js',
          icon: 'Zap',
          level: 'Intermediate',
          description: 'Routing, middleware and API architecture',
        },
        {
          name: 'REST APIs',
          icon: 'Globe',
          level: 'Advanced',
          description: 'API integration and backend communication',
        },
      ],
    },

    {
      id: 'database',

      icon: 'Database',

      title: 'Database',

      description:
        'Working with relational and NoSQL databases.',

      skills: [
        {
          name: 'MongoDB',
          icon: 'Database',
          level: 'Intermediate',
          description: 'CRUD operations and document database design',
        },
        {
          name: 'PostgreSQL',
          icon: 'Database',
          level: 'Intermediate',
          description: 'Relational database design and SQL queries',
        },
      ],
    },

    {
      id: 'libraries',

      icon: 'Layers',

      title: 'Libraries',

      description:
        'Libraries and utilities used in modern React development.',

      skills: [
        {
          name: 'React Query',
          icon: 'RefreshCw',
          level: 'Advanced',
          description: 'Server state management using TanStack Query',
        },
        {
          name: 'Formik',
          icon: 'ClipboardCheck',
          level: 'Advanced',
          description: 'Complex form handling',
        },
        {
          name: 'Yup',
          icon: 'ShieldCheck',
          level: 'Advanced',
          description: 'Schema-based form validation',
        },
        {
          name: 'ApexCharts',
          icon: 'BarChart3',
          level: 'Intermediate',
          description: 'Interactive analytics dashboards',
        },
      ],
    },

    {
      id: 'tools',

      icon: 'Wrench',

      title: 'Tools',

      description:
        'Development tools used throughout the software lifecycle.',

      skills: [
        {
          name: 'VS Code',
          icon: 'Code2',
          level: 'Advanced',
          description: 'Primary development environment',
        },
        {
          name: 'Git',
          icon: 'GitBranch',
          level: 'Intermediate',
          description: 'Version control and collaboration',
        },
        {
          name: 'GitHub',
          icon: 'Github',
          level: 'Intermediate',
          description: 'Repository management and collaboration',
        },
        {
          name: 'Swagger',
          icon: 'Send',
          level: 'Advanced',
          description: 'API testing and debugging',
        },
        {
          name: 'npm',
          icon: 'Package',
          level: 'Advanced',
          description: 'Package management',
        },
      ],
    },

    {
      id: 'deployment',

      icon: 'Rocket',

      title: 'Deployment',

      description:
        'Deploying frontend and backend applications using modern cloud hosting platforms.',

      skills: [
        {
          name: 'Vercel',
          icon: 'Triangle',
          level: 'Intermediate',
          description: 'Deploying Next.js applications with CI/CD integration.',
        },
        {
          name: 'Netlify',
          icon: 'Globe',
          level: 'Intermediate',
          description: 'Hosting responsive frontend applications with automatic deployments.',
        },
        {
          name: 'Render',
          icon: 'Server',
          level: 'Intermediate',
          description: 'Deploying Node.js and Express.js backend APIs for full-stack applications.',
        },
      ],
    },
  ],

  learning: [
    {
      name: 'AI Integration',
      icon: 'Bot',
      description: 'Integrating LLMs into web applications',
    },
    {
      name: 'Docker',
      icon: 'Container',
      description: 'Containerized application development',
    },
    {
      name: 'AWS',
      icon: 'Cloud',
      description: 'Cloud services and deployment',
    },
    {
      name: 'System Design',
      icon: 'Network',
      description: 'Scalable software architecture',
    },
    {
      name: 'CI/CD',
      icon: 'GitMerge',
      description: 'Automated build and deployment pipelines',
    },
  ],
}