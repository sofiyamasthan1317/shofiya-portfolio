import { CONTACT_DATA } from '@/data/additional'
import { ContactHeader } from './ContactHeader'
import { ContactInfo } from './ContactInfo'
import { ContactForm } from './ContactForm'

export function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="section-spacing container-section"
    >
      <ContactHeader
        badge={CONTACT_DATA.badge}
        heading={CONTACT_DATA.heading}
        description={CONTACT_DATA.description}
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Contact Information */}
        <ContactInfo
          info={CONTACT_DATA.info}
          socials={CONTACT_DATA.socials}
        />

        {/* Contact Form */}
        <ContactForm />
      </div>
    </section>
  )
}
