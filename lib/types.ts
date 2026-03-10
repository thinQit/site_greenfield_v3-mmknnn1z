export interface CTA {
  label: string;
  href: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SectionBase {
  id: string;
  type: string;
  headline: string;
  subheadline?: string;
  primaryCta?: CTA;
  secondaryCta?: CTA;
  content?: Record<string, unknown>;
}

export interface SitePage {
  path: string;
  name: string;
  sections: SectionBase[];
}

export interface SeoMeta {
  title: string;
  description: string;
}

export interface FacultyProfile {
  name: string;
  role: string;
  bio?: string;
  education?: string;
  photo?: string;
  email?: string;
  tags?: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title?: string;
}
