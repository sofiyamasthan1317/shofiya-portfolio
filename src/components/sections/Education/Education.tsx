import { EDUCATION_DATA } from '@/data/education'
import { EducationHeader } from './EducationHeader'
import { EducationTimeline } from './EducationTimeline'

export function Education() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="section-spacing container-section"
    >
      <EducationHeader
        badge={EDUCATION_DATA.badge}
        heading={EDUCATION_DATA.heading}
        description={EDUCATION_DATA.description}
      />

      <EducationTimeline items={EDUCATION_DATA.items} />
    </section>
  )
}
