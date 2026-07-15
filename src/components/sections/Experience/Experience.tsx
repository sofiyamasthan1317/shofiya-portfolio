import { EXPERIENCE_DATA } from '@/data/experience'
import { ExperienceHeader } from './ExperienceHeader'
import { ExperienceTimeline } from './ExperienceTimeline'

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Work experience"
      className="section-spacing container-section"
    >
      <ExperienceHeader
        badge={EXPERIENCE_DATA.badge}
        heading={EXPERIENCE_DATA.heading}
        description={EXPERIENCE_DATA.description}
      />

      <ExperienceTimeline items={EXPERIENCE_DATA.items} />
    </section>
  )
}
