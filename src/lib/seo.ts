import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { getProjectBySlug } from "@/content/projects";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3847";

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageSeo = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle =
    path === "/"
      ? `${profile.siteLabel} — ${profile.designation}`
      : `${title} — ${profile.siteLabel}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      type: "website",
      siteName: profile.siteLabel,
      images: [{ url: absoluteUrl(profile.profileImage), alt: profile.fullName }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.designation,
    email: profile.email,
    telephone: profile.phone,
    sameAs: [profile.linkedIn, profile.github],
    url: siteUrl,
  };
}

export function creativeWorkJsonLd(slug: string) {
  const project = getProjectBySlug(slug);
  if (!project) return null;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    about: project.clientOrBrand,
    description: project.objective,
    url: absoluteUrl(`/work/${slug}`),
    author: {
      "@type": "Person",
      name: profile.fullName,
    },
  };
}

export { siteUrl };