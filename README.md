# Modern Developer Portfolio

A premium, fully-featured developer portfolio built with Next.js 15, TypeScript, Tailwind CSS, and modern web technologies.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter & Fira Code
- **Smooth Scroll**: Lenis
- **Theming**: next-themes
- **Deployment**: Vercel

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── layout.tsx         # Root layout with metadata
│   │   ├── page.tsx           # Home page with all sections
│   │   ├── sitemap.ts         # SEO sitemap generator
│   │   └── (other pages)
│   │
│   ├── components/            # React components
│   │   ├── common/           # Shared components
│   │   ├── layout/           # Layout components
│   │   ├── sections/         # Page sections
│   │   │   ├── Hero/        # Hero section
│   │   │   ├── About/       # About section
│   │   │   ├── Skills/      # Skills section
│   │   │   ├── Experience/  # Experience timeline
│   │   │   ├── Projects/    # Featured projects
│   │   │   ├── Education/   # Education timeline
│   │   │   ├── AdditionalSections/ # Smaller sections
│   │   │   └── Contact/     # Contact form & info
│   │   └── ui/              # shadcn/ui components
│   │
│   ├── data/                 # Static data
│   │   ├── about.ts         # About section data
│   │   ├── skills.ts        # Skills data
│   │   ├── experience.ts    # Experience data
│   │   ├── projects.ts      # Projects data
│   │   ├── education.ts     # Education data
│   │   ├── additional.ts    # Additional sections data
│   │   └── index.ts         # Data exports
│   │
│   ├── lib/                 # Utilities & helpers
│   │   ├── animations.ts    # Framer Motion animations
│   │   ├── utils.ts         # Utility functions
│   │   └── breakpoints.ts   # Responsive breakpoints
│   │
│   ├── types/               # TypeScript types
│   │   └── index.ts        # All type definitions
│   │
│   ├── hooks/              # Custom React hooks
│   │   ├── useActiveSection.ts
│   │   ├── useBodyScrollLock.ts
│   │   ├── useScrolled.ts
│   │   └── useScrollProgress.ts
│   │
│   └── styles/             # Global styles
│       └── globals.css     # Tailwind imports & custom CSS
│
├── public/                 # Static assets
│   ├── robots.txt         # SEO robots file
│   └── favicon.ico        # Favicon
│
├── components.json        # shadcn/ui configuration
├── tailwind.config.ts     # Tailwind configuration
├── next.config.ts         # Next.js configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## 🎨 Design Features

### Premium Design Language
- Modern, minimal aesthetic
- Consistent spacing & typography
- Subtle animations & micro-interactions
- Dark/light theme support
- Glassmorphism effects
- Responsive design

### Section Architecture
1. **Hero** - Introduction with profile & social links
2. **About** - Personal introduction & highlights
3. **Skills** - Interactive skill cards with categories
4. **Experience** - Timeline-based work history
5. **Projects** - Featured case studies with alternating layout
6. **Education** - Academic timeline
7. **Additional Sections** - Certifications, achievements, languages, interests
8. **Contact** - Contact form & information

### Interactive Elements
- Smooth scroll navigation
- Scroll progress indicator
- Back-to-top button
- Expandable project details
- Hover animations on cards
- Form validation
- Loading skeletons
- Error states

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn or pnpm or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build & Deployment

### Build for Production
```bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun build
```

### Start Production Server
```bash
npm start
# or
yarn start
# or
pnpm start
# or
bun start
```

### Deploy to Vercel
1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Deploy with one click

## 🔧 Customization Guide

### 1. Update Personal Information
- **About Section**: Edit `src/data/about.ts`
- **Skills**: Edit `src/data/skills.ts`
- **Experience**: Edit `src/data/experience.ts`
- **Projects**: Edit `src/data/projects.ts`
- **Education**: Edit `src/data/education.ts`
- **Contact**: Edit `src/data/additional.ts`

### 2. Add New Projects
Add to `src/data/projects.ts`:
```typescript
{
  id: 'project-id',
  title: 'Project Title',
  tagline: 'Short tagline',
  description: 'Project description',
  role: 'Your Role',
  duration: 'Project Duration',
  status: 'Live/In Development',
  category: 'Project Category',
  technologies: ['React', 'TypeScript', 'Next.js'],
  features: ['Feature 1', 'Feature 2'],
  challenges: ['Challenge 1', 'Challenge 2'],
  solutions: ['Solution 1', 'Solution 2'],
  gallery: [
    { type: 'desktop', alt: 'Desktop screenshot' },
    { type: 'mobile', alt: 'Mobile screenshot' },
    { type: 'dashboard', alt: 'Dashboard screenshot' }
  ],
  github: 'https://github.com/yourusername/project',
  liveDemo: 'https://project-demo.vercel.app',
  caseStudy: '/projects/project-name',
  featured: true
}
```

### 3. Update Site Configuration
Edit `src/constants/index.ts`:
```typescript
export const SITE_CONFIG = {
  name: 'Your Name',
  title: 'Your Title',
  description: 'Your description',
  url: 'https://yourportfolio.vercel.app',
  keywords: ['your', 'keywords', 'here']
}
```

### 4. Customize Styling
- **Colors**: Edit `tailwind.config.ts`
- **Typography**: Update `src/styles/globals.css`
- **Animations**: Modify `src/lib/animations.ts`

## 🎯 Performance Optimizations

- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic by Next.js
- **Lazy Loading**: Components load on viewport entry
- **Font Optimization**: Next/font with swap display
- **Bundle Analysis**: Built-in Next.js analyzer
- **SEO**: Metadata API, sitemap, robots.txt

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels & roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- Color contrast compliance
- Reduced motion preferences

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions
- Adaptive layouts for all sections
- Responsive typography

## 🔄 Reusable Components

### Created Components
- `LoadingSkeleton` - Loading state placeholders
- `SectionHeader` - Reusable section headers
- `TechStack` - Technology badge display
- `FeatureList` - Feature cards with icons
- `ChallengeSolution` - Challenges & solutions comparison
- `ProjectGallery` - Image gallery with placeholders
- `ProjectActions` - Action buttons for projects
- `ContactForm` - Form with validation

### Custom Hooks
- `useActiveSection` - Track active section in viewport
- `useBodyScrollLock` - Lock body scroll for modals
- `useScrolled` - Detect page scroll position
- `useScrollProgress` - Calculate scroll progress

## 🚀 Deployment Preparation

### Environment Variables
Create `.env.local`:
```env
# Optional: Add any required environment variables
NEXT_PUBLIC_SITE_URL=https://yourportfolio.vercel.app
```

### Production Build Checks
1. Run TypeScript check: `npx tsc --noEmit`
2. Run ESLint: `npm run lint`
3. Build the project: `npm run build`
4. Test locally: `npm start`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue on the GitHub repository.

---

**Built with ❤️ using modern web technologies**
