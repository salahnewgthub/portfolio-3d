import { socialLinks, primaryContact, secondaryContact, profile } from '../data/site';
import Reveal from './ui/Reveal';
import SectionHeader from './ui/SectionHeader';

const ContactSection = () => {
  return (
    <section id="contact" className="section contact-section">
      <SectionHeader
        kicker="CONTACT"
        title="Have an idea? Let's build something intelligent."
        lead={profile.availability}
      />

      <div className="contact-wrapper">
        <div className="contact-copy">
          <p>
            The fastest way to reach me is WhatsApp. For a longer conversation,
            LinkedIn works well. Both are checked regularly.
          </p>

          <div className="cta-row contact-cta-row">
            <a
              className="primary-button"
              href={primaryContact.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {primaryContact.label}
            </a>
            <a
              className="secondary-button"
              href={secondaryContact.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {secondaryContact.label}
            </a>
          </div>

          <p className="contact-note">
            An email address is not listed yet. WhatsApp and LinkedIn are the
            confirmed channels.
          </p>
        </div>

        <Reveal as="div" className="contact-links" aria-label="Social media links" data-reveal>
          {socialLinks.map(({ label, href, short }) => (
            <a
              key={label}
              className="social-link"
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Salahuddin Muhammad on ${label}`}
            >
              <span className="social-link-mark" aria-hidden="true">{short}</span>
              <span>{label}</span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;