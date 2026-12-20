// Navigation
export type navLinkType = {
  label: string;
  url: string;
};

const navLinks = [
  { label: 'Skills', url: '#services' },
  { label: 'Experience & Projects', url: '#works' },
  { label: 'About', url: '#about-me-section' },
  { label: 'Contact', url: '#contact-section' },
];

const navbarLinks = [
  { label: 'Home', url: '#app' },
  ...navLinks,
];

// Public contact and professional links
const socialLinks = [
  {
    label: 'Email',
    url: 'mailto:anakhas771@gmail.com',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/anakhas07',
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/_an_akha__/',
  },
];

const resourceLinks = [];

const heroText =
  'B.Tech Computer Science graduate seeking entry-level administration, office support and operations opportunities in the UAE.';

const locationPlace = 'Kerala, India';
const locationCountry = 'Open to relocate to the UAE';

export {
  socialLinks,
  resourceLinks,
  heroText,
  locationPlace,
  locationCountry,
  navLinks,
  navbarLinks,
};
