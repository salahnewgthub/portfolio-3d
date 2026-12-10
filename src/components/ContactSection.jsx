import {
  socialLinks,
  primaryContact,
  secondaryContact,
  tertiaryContact,
  cvLinks,
  profile,
} from '../data/site';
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
            Email is the fastest way to reach me and the best channel for
            detailed briefs. WhatsApp works well for a quick conversation.
          </p>

          <div className="cta-row contact-cta-row">
            <a className="primary-button" href={primaryContact.href}>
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

          <div className="contact-details">
            <a className="contact-detail" href={`mailto:${profile.email}`}>
              <span className="contact-detail-label">Email</span>
              <span>{profile.email}</span>
            </a>
            <a
              className="contact-detail"
              href={secondaryContact.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="contact-detail-label">WhatsApp</span>
              <span>{profile.phone}</span>
            </a>
            <span className="contact-detail">
              <span className="contact-detail-label">Based in</span>
              <span>{profile.location}</span>
            </span>
          </div>

          <div className="cv-block">
            <p className="cv-block-title">Prefer a document?</p>
            <div className="cv-links">
              {cvLinks.map((cv) => (
                <a
                  key={cv.type}
                  className="cv-link"
                  href={cv.href}
                  download
                  aria-label={`Download Salahuddin Muhammad CV as ${cv.type}`}
                >
                  {cv.label}
                </a>
              ))}
            </div>
          </div>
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
          <a
            className="social-link"
            href={cvLinks[0].href}
            download
            aria-label="Download Salahuddin Muhammad CV as PDF"
          >
            <span className="social-link-mark" aria-hidden="true">CV</span>
            <span>Download CV</span>
          </a>
          <a
            className="social-link"
            href={tertiaryContact.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Connect with Salahuddin Muhammad on LinkedIn"
          >
            <span className="social-link-mark" aria-hidden="true">IN</span>
            <span>LinkedIn</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;