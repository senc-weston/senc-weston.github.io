// ─────────────────────────────────────────────────────────────────────────────
//  SITE SETTINGS — edit this file first. Nothing here requires code knowledge.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  // Your live address. No trailing slash. Used for RSS, sitemap and social previews.
  url: 'https://sencan.ch',

  // The whole site is you; the blog is one section of it.
  title: 'Sencan Weston',
  tagline: 'Mechanical Engineering · ETH Zürich',

  // The blog section's name and one-line description.
  blogTitle: 'RoboBlog',
  blogDescription: 'Where I post updates on my work: robots and adjacent things of a similar nature.',

  // Shown in the footer and in social preview cards.
  author: 'Sencan Weston',
  description: 'Sencan Weston, mechanical engineering student at ETH Zürich, building tendon-driven humanoid robot legs.',

  lang: 'en',

  // How dates are printed. 'en-GB' -> 13 September 2026
  dateLocale: 'en-GB',
};

// Links in the top navigation bar. Add, remove or reorder freely.
export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'RoboBlog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'CV', href: '/cv' },
];

// Project cards on the home page, in this order.
// href starting with http opens the external site; otherwise it's a page here.
export const projects = [
  {
    label: 'Focus project · 2025–26',
    title: 'ORBIT',
    text: 'Mechanical lead. Two humanoid robots, including HELIOS, four-armed and built for microgravity.',
    image: '/images/orbit-card.jpg',
    href: 'https://www.orbitrobotics.ch/',
  },
  {
    label: 'Bachelor thesis · Soft Robotics Lab',
    title: 'SPD-13',
    text: 'Legs for HELIOS, tendon-driven with a series-elastic knee.',
    image: '/images/helios-legs.jpg',
    href: '/projects/spd-13',
    fit: 'contain', // CAD render on white: show it whole, don't crop
  },
];

// Links in the footer. Delete any you don't want.
export const social = [
  { label: 'GitHub', href: 'https://github.com/senc-weston' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sencan-weston-80095b222/' },
  { label: 'Email', href: 'mailto:westons@ethz.ch' },
  { label: 'RSS', href: '/rss.xml' },
];
