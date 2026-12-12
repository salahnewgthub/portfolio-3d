/**
 * Verified contact and profile links only.
 * Email and phone come from the CV; the WhatsApp number matches
 * wa.me/923222820804 (+92 322 2820804).
 */
export const profile = {
  name: 'Salahuddin Muhammad',
  role: 'Agentic AI & Automation Developer | Creative Web Developer',
  site: 'https://portfolio-3d-opal-six.vercel.app/',
  location: 'Karachi, Pakistan',
  availability: 'Open to international freelance projects and remote AI developer roles.',
  email: 'salahsaifjalal@gmail.com',
  phone: '+92 322 2820804',
};

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/salahnewgthub', short: 'GH' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/salahuddin-muhammad', short: 'IN' },
  { label: 'WhatsApp', href: 'https://wa.me/923222820804', short: 'WA' },
  { label: 'YouTube', href: 'https://www.youtube.com/@MrSalah3', short: 'YT' },
  { label: 'Facebook', href: 'https://www.facebook.com/salahuddin.muhammad.391', short: 'FB' },
];

/**
 * Primary contact opens Gmail compose in a new tab.
 *
 * A bare mailto: link silently does nothing on a machine with no default mail
 * handler registered, which is the common case on Windows and on locked-down
 * work laptops. Gmail compose works for anyone with a Google account and needs
 * no local configuration. The mailto: link is kept on the email detail row for
 * anyone who does have a client set up.
 */
export const primaryContact = {
  label: 'Email me',
  href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Project enquiry')}`,
};

export const mailtoContact = {
  label: profile.email,
  href: `mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry')}`,
};

export const secondaryContact = {
  label: 'Message me on WhatsApp',
  href: 'https://wa.me/923222820804?text=Hi%20Salahuddin%2C%20I%27d%20like%20to%20discuss%20a%20project.',
};

/** CV downloads. Both files ship in /public/cv. */
export const cvLinks = [
  { label: 'Download CV (PDF)', href: '/cv/Salahuddin-Muhammad-CV.pdf', type: 'PDF' },
  { label: 'Download CV (Word)', href: '/cv/Salahuddin-Muhammad-CV.docx', type: 'DOCX' },
];