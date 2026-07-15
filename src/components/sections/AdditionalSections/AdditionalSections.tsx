import {
  CERTIFICATIONS_DATA,
  ACHIEVEMENTS_DATA,
  LANGUAGES_DATA,
  INTERESTS_DATA,
  GITHUB_STATS_DATA,
  RESUME_DATA
} from '@/data/additional'
import { Certifications } from './Certifications'
import { Achievements } from './Achievements'
import { Languages } from './Languages'
import { Interests } from './Interests'
import { GitHubStats } from './GitHubStats'
import { ResumeSection } from './ResumeSection'

export function AdditionalSections() {
  return (
    <div className="section-spacing container-section space-y-10 md:space-y-14 lg:space-y-16">
      {/* Resume Section */}
      <ResumeSection data={RESUME_DATA} />

      {/* Certifications */}
      <Certifications data={CERTIFICATIONS_DATA} />

      {/* Achievements */}
      <Achievements data={ACHIEVEMENTS_DATA} />

      {/* Languages */}
      <Languages data={LANGUAGES_DATA} />

      {/* Interests */}
      <Interests data={INTERESTS_DATA} />

      {/* GitHub Stats */}
      {/* <GitHubStats data={GITHUB_STATS_DATA} /> */}
    </div>
  )
}
