import type { ExperienceData } from "@/types";

export const EXPERIENCE_DATA: ExperienceData = {
  badge: "Experience",

  heading: "My Professional Journey",

  description:
    "Professional experience building enterprise-grade web applications, business dashboards, and full stack solutions using modern frontend and backend technologies.",

  items: [
    {
      id: "exp-1",

      company: "Impactree Data Technologies Private Limited",

      companyUrl: "https://rubicr.ai/",

      role: "Junior Full Stack Developer",

      type: "Full-time",

      startDate: "Jul 2025",

      endDate: "Present",

      location: "Chennai, Tamil Nadu",

      current: true,

      summary:
        "Working as a Junior Full Stack Developer, contributing to enterprise SaaS applications by building scalable frontend interfaces, integrating REST APIs, implementing business workflows, and delivering production-ready features. Primarily responsible for frontend development while collaborating closely with backend developers and UI/UX designers.",

      responsibilities: [
        "Develop and maintain scalable web applications using Next.js, React.js, TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL.",
        "Build reusable and maintainable React components following modern development practices.",
        "Integrate REST APIs and efficiently manage asynchronous server state using React Query (TanStack Query).",
        "Develop complex business forms with Formik and Yup validation.",
        "Create interactive analytics dashboards using ApexCharts.",
        "Implement CRUD operations, authentication, and business-specific workflows.",
        "Optimize application performance and improve user experience.",
        "Collaborate with cross-functional teams to deliver production-ready features.",
        "Debug production issues and provide timely fixes.",
        "Use Git and GitHub for version control and collaborative development.",
      ],

      achievements: [
        "Successfully delivered multiple enterprise-ready modules across two SaaS products.",
        "Built reusable UI components that improved development consistency and maintainability.",
        "Integrated multiple REST APIs supporting business-critical workflows.",
        "Developed analytics dashboards with dynamic data visualizations.",
        "Contributed to scalable frontend architecture for enterprise applications.",
      ],

      tech: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "React Query",
        "Formik",
        "Yup",
        "ApexCharts",
        "Bootstrap",
        "Tailwind CSS",
        "REST APIs",
        "Git",
        "GitHub",
      ],

      projects: [
        {
          id: "project-spm",

          name: "Rubicr SPM",

          fullName: "Rubicr – Sustainability Performance Management",

          role: "Frontend Developer",

          description:
            "Enterprise Sustainability Performance Management (SPM) platform that helps organizations monitor, analyze, and report Environmental, Social, and Governance (ESG) metrics through automated reporting and interactive dashboards.",

          contribution:
            "Contributed to specific frontend modules and dashboard features by implementing responsive UI components, integrating APIs, and building data visualization interfaces.",

          responsibilities: [
            "Developed frontend features using Next.js and TypeScript.",
            "Integrated REST APIs for ESG reporting modules.",
            "Built responsive dashboard interfaces for sustainability metrics.",
            "Implemented data visualization components using ApexCharts.",
            "Collaborated with the development team to deliver production-ready features.",
          ],

          technologies: [
            "Next.js",
            "React.js",
            "TypeScript",
            "React Query",
            "ApexCharts",
            "Formik",
            "Yup",
            "Bootstrap",
            "REST APIs",
          ],

          screenshots: [
            "/images/rubicr_spm/image1.png",
            "/images/rubicr_spm/image2.png",
            "/images/rubicr_spm/image3.png",
            "/images/rubicr_spm/image4.png",
            "/images/rubicr_spm/image5.png",
            "/images/rubicr_spm/image6.png",
            "/images/rubicr_spm/image7.png",
            "/images/rubicr_spm/image8.png",
          ],
        },

        {
          id: "project-valence",

          name: "Rubicr Valence",

          fullName: "Rubicr Valence – Vendor Management Platform",

          role: "Frontend Developer (Primary Owner)",

          description:
            "Enterprise Vendor Management System (VMS) designed to streamline vendor onboarding, procurement workflows, contract management, compliance tracking, and vendor performance management.",

          contribution:
            "Owned the frontend development of the application, taking responsibility for designing, implementing, maintaining, and enhancing major user-facing features while working closely with backend developers.",

          responsibilities: [
            "Led frontend development using Next.js and TypeScript.",
            "Developed reusable UI components for business workflows.",
            "Built dynamic forms with Formik and Yup validation.",
            "Integrated multiple REST APIs for vendor management operations.",
            "Implemented vendor onboarding and profile management modules.",
            "Developed dashboards and reporting interfaces.",
            "Optimized application performance and responsiveness.",
            "Resolved production bugs and continuously improved user experience.",
          ],

          technologies: [
            "Next.js",
            "React.js",
            "TypeScript",
            "React Query",
            "Formik",
            "Yup",
            "Tailwind CSS",
            "Bootstrap",
            "REST APIs",
            "Git",
          ],

          screenshots: [
            "/images/rubicr_valence/image1.png",
            "/images/rubicr_valence/image2.png",
            "/images/rubicr_valence/image3.png",
            "/images/rubicr_valence/image4.png",
            "/images/rubicr_valence/image5.png",
            "/images/rubicr_valence/image6.png",
            "/images/rubicr_valence/image7.png",
            "/images/rubicr_valence/image8.png",
          ],
        },
      ],
    },
  ],
};