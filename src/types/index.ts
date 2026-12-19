export type ServiceCategory = "Build" | "Scale" | "Sustain";
export type PublishStatus = "Published" | "Draft";
export type ClientStatus = "Active" | "Inactive";
export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "In Progress"
  | "Converted"
  | "Rejected";

export interface SEOMetadata {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

export interface ServiceMethodologyStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDTO {
  _id: string;
  title: string;
  slug: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  problemsSolved: string[];
  methodology: ServiceMethodologyStep[];
  benefits: string[];
  coverImage: string;
  coverImagePublicId?: string;
  icon?: string;
  displayOrder: number;
  status: PublishStatus;
  seo?: SEOMetadata;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectResultMetric {
  metric: string;
  label: string;
}

export interface ProjectDTO {
  _id: string;
  brandName: string;
  slug: string;
  description: string;
  location: string;
  category: string;
  logo: string;
  logoPublicId?: string;
  coverImage: string;
  coverImagePublicId?: string;
  gallery: string[];
  overview: string;
  challenges: string[];
  solutions: string[];
  results: ProjectResultMetric[];
  resultsSummary?: string;
  featured: boolean;
  status: PublishStatus;
  seo?: SEOMetadata;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialDTO {
  _id: string;
  clientName: string;
  designation: string;
  companyName: string;
  location: string;
  profileImage: string;
  profileImagePublicId?: string;
  testimonial: string;
  rating: number;
  status: PublishStatus;
  displayOrder: number;
}

export interface ClientDTO {
  _id: string;
  name: string;
  logo: string;
  logoPublicId?: string;
  website?: string;
  category: string;
  displayOrder: number;
  status: ClientStatus;
}

export interface EnquiryDTO {
  _id: string;
  fullName: string;
  mobile: string;
  email: string;
  city?: string;
  businessType?: string;
  projectBudget?: string;
  message?: string;
  source?: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface BlogDTO {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverImagePublicId?: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  tags: string[];
  readingTime: number;
  featured: boolean;
  status: PublishStatus;
  publishedAt?: string;
  seo?: SEOMetadata;
  createdAt?: string;
  updatedAt?: string;
}

export interface StatisticItem {
  label: string;
  value: number;
  suffix: string;
}

export interface SiteSettingsDTO {
  _id?: string;
  companyName: string;
  tagline: string;
  logo: string;
  logoPublicId?: string;
  favicon?: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    youtube?: string;
    facebook?: string;
    twitter?: string;
  };
  heroContent: {
    badge: string;
    headline: string;
    highlightedText: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    heroImage: string;
  };
  expertiseContent: {
    headline: string;
    description: string;
    yearsLabel: string;
    summary: string;
  };
  clientCountLabel: string;
  statistics: StatisticItem[];
  footerContent: {
    description: string;
    copyrightText: string;
  };
  seoDefaults: {
    metaTitle: string;
    metaDescription: string;
    ogImage?: string;
  };
}
