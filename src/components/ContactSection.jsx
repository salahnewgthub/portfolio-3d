const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/salahnewgthub',
    short: 'GH',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/salahuddin-muhammad',
    short: 'IN',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@MrSalah3',
    short: 'YT',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/salahuddin.muhammad.391',
    short: 'FB',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/923222820804',
    short: 'WA',
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-intro">
        <p className="section-kicker">CONTACT</p>
        <h2>HAVE AN IDEA? LET&apos;S BUILD SOMETHING INTELLIGENT.</h2>
      </div>

      <div className="contact-wrapper">
        <div className="contact-copy">
          <p>
            I’m open to freelance work, collaborative product builds, and remote opportunities
            involving AI, automation, and immersive web experiences.
          </p>

          <div className="cta-row contact-cta-row">
            <a
              className="primary-button"
              href="https://wa.me/923222820804?text=Hi%20Salahuddin%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer noopener"
            >
              Hire Me
            </a>
            <a
              className="secondary-button"
              href="https://www.linkedin.com/in/salahuddin-muhammad"
              target="_blank"
              rel="noreferrer noopener"
            >
              Let&apos;s Discuss Your Project
            </a>
          </div>
        </div>

        <div className="contact-links" aria-label="Social media links">
          {socialLinks.map(({ label, href, short }) => (
            <a
              key={label}
              className="social-link"
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
            >
              <span className="social-link-mark">{short}</span>
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
