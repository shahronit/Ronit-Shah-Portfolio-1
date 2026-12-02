export const siteNav = [
  { href: "/", label: "Home", short: "Home", blurb: "Portfolio overview" },
  { href: "/about", label: "About", short: "About", blurb: "Background and education" },
  { href: "/experience", label: "Experience", short: "Experience", blurb: "Roles and employers" },
  { href: "/expertise", label: "Expertise", short: "Expertise", blurb: "Skills and certifications" },
  { href: "/work", label: "Work", short: "Work", blurb: "Open-source case studies" },
  { href: "/contact", label: "Contact", short: "Contact", blurb: "Direct contact details" },
] as const;

export type SiteNavItem = (typeof siteNav)[number];