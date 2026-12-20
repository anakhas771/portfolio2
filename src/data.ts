// Navigation
export type navLinkType = {
  label: string;
  url: string;
};

const navLinks = [
  { label: 'Skills', url: '#services' },
  { label: 'Career Highlights', url: '#works' },
  { label: 'About', url: '#about-me-section' },
  { label: 'Contact', url: '#contact-section' },
];

const navbarLinks = [
  { label: 'Home', url: '#app' },
  ...navLinks,
];

// Public professional links
const socialLinks = [
  {
    label: 'GitHub',
    url: 'https://github.com/anakhas771',
  },
  {
    label: 'Portfolio',
    url: 'https://anakha-portfolio.vercel.app',
  },
];

const resourceLinks = [
  {
    label: 'GitHub Profile',
    url: 'https://github.com/anakhas771',
  },
  {
    label: 'Portfolio Website',
    url: 'https://anakha-portfolio.vercel.app',
  },
];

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
