import { SKILLS_DATA } from '@/data/skills'
import { SkillsHeader } from './SkillsHeader'
import { SkillsGrid } from './SkillsGrid'
import { LearningSection } from './LearningSection'

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills and technologies"
      className="section-spacing container-section"
    >
      <SkillsHeader
        badge={SKILLS_DATA.badge}
        heading={SKILLS_DATA.heading}
        description={SKILLS_DATA.description}
      />

      <SkillsGrid categories={SKILLS_DATA.categories} />

      <LearningSection items={SKILLS_DATA.learning} />
    </section>
  )
}
