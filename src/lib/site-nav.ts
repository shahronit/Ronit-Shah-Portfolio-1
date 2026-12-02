export const siteNav = [
  { href: "/", label: "Home", short: "Home", blurb: "3D portfolio hub" },
  { href: "/about", label: "About", short: "About", blurb: "Story & education" },
  { href: "/experience", label: "Experience", short: "Experience", blurb: "Employers & delivery" },
  { href: "/expertise", label: "Expertise", short: "Expertise", blurb: "Skills & certifications" },
  { href: "/work", label: "Work", short: "Work", blurb: "GitHub case studies" },
  { href: "/contact", label: "Contact", short: "Contact", blurb: "Hire & collaborate" },
] as const;

export type SiteNavItem = (typeof siteNav)[number];