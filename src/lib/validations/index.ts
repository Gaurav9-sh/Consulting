import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name is too long."),
  mobile: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile number.")
    .max(20, "Mobile number is too long.")
    .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number."),
  email: z.string().trim().email("Please enter a valid email address."),
  city: z.string().trim().max(100).optional().default(""),
  businessType: z.string().trim().max(100).optional().default(""),
  projectBudget: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  source: z.string().trim().max(120).optional().default("website"),
  // Honeypot anti-spam field (must stay empty)
  website: z.string().max(0).optional().default(""),
});

export const enquiryUpdateSchema = z.object({
  status: z
    .enum(["New", "Contacted", "In Progress", "Converted", "Rejected"])
    .optional(),
  adminNotes: z.string().max(3000).optional(),
});

const seoSchema = z
  .object({
    metaTitle: z.string().trim().max(160).optional().default(""),
    metaDescription: z.string().trim().max(320).optional().default(""),
    keywords: z.array(z.string().trim()).optional().default([]),
  })
  .optional();

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(120),
  slug: z.string().trim().min(2, "Slug is required.").max(140),
  category: z.enum(["Build", "Scale", "Sustain"]),
  shortDescription: z.string().trim().min(10, "Short description is required.").max(400),
  fullDescription: z.string().trim().min(20, "Full description is required."),
  features: z.array(z.string().trim().min(1)).default([]),
  problemsSolved: z.array(z.string().trim().min(1)).default([]),
  methodology: z
    .array(
      z.object({
        step: z.string().trim().min(1),
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
      })
    )
    .default([]),
  benefits: z.array(z.string().trim().min(1)).default([]),
  coverImage: z.string().trim().url("Valid cover image URL is required."),
  coverImagePublicId: z.string().optional().default(""),
  icon: z.string().trim().optional().default("Layers"),
  displayOrder: z.number().int().min(0).default(0),
  status: z.enum(["Published", "Draft"]).default("Published"),
  seo: seoSchema,
});

export const projectSchema = z.object({
  brandName: z.string().trim().min(2, "Brand name is required.").max(120),
  slug: z.string().trim().min(2, "Slug is required.").max(140),
  description: z.string().trim().min(10, "Description is required.").max(500),
  location: z.string().trim().min(2, "Location is required.").max(120),
  category: z.string().trim().min(2, "Category is required.").max(80),
  logo: z.string().trim().optional().default(""),
  logoPublicId: z.string().optional().default(""),
  coverImage: z.string().trim().url("Valid cover image URL is required."),
  coverImagePublicId: z.string().optional().default(""),
  gallery: z.array(z.string().trim().url()).default([]),
  overview: z.string().trim().min(20, "Overview is required."),
  challenges: z.array(z.string().trim().min(1)).default([]),
  solutions: z.array(z.string().trim().min(1)).default([]),
  results: z
    .array(
      z.object({
        metric: z.string().trim().min(1),
        label: z.string().trim().min(1),
      })
    )
    .default([]),
  resultsSummary: z.string().trim().optional().default(""),
  featured: z.boolean().default(false),
  status: z.enum(["Published", "Draft"]).default("Published"),
  seo: seoSchema,
});

export const clientSchema = z.object({
  name: z.string().trim().min(2, "Client name is required.").max(120),
  logo: z.string().trim().optional().default(""),
  logoPublicId: z.string().optional().default(""),
  website: z.string().trim().optional().default(""),
  category: z.string().trim().default("QSR & Cafe"),
  displayOrder: z.number().int().min(0).default(0),
  status: z.enum(["Active", "Inactive"]).default("Active"),
});

export const testimonialSchema = z.object({
  clientName: z.string().trim().min(2, "Client name is required.").max(100),
  designation: z.string().trim().min(2, "Designation is required.").max(100),
  companyName: z.string().trim().min(2, "Company name is required.").max(120),
  location: z.string().trim().min(2, "Location is required.").max(100),
  profileImage: z.string().trim().optional().default(""),
  profileImagePublicId: z.string().optional().default(""),
  testimonial: z.string().trim().min(15, "Testimonial text is required.").max(1500),
  rating: z.number().min(1).max(5).default(5),
  status: z.enum(["Published", "Draft"]).default("Published"),
  displayOrder: z.number().int().min(0).default(0),
});

export const blogSchema = z.object({
  title: z.string().trim().min(5, "Title is required.").max(180),
  slug: z.string().trim().min(2, "Slug is required.").max(180),
  excerpt: z.string().trim().min(15, "Excerpt is required.").max(500),
  content: z.string().trim().min(40, "Article content is required."),
  coverImage: z.string().trim().url("Valid cover image URL is required."),
  coverImagePublicId: z.string().optional().default(""),
  category: z.string().trim().min(2, "Category is required.").max(80),
  author: z.object({
    name: z.string().trim().min(2, "Author name is required."),
    role: z.string().trim().default("Hospitality Strategist"),
    avatar: z.string().trim().optional().default(""),
  }),
  tags: z.array(z.string().trim()).default([]),
  readingTime: z.number().int().min(1).optional(),
  featured: z.boolean().default(false),
  status: z.enum(["Draft", "Published"]).default("Draft"),
  publishedAt: z.string().optional(),
  seo: seoSchema,
});

export const siteSettingsSchema = z.object({
  companyName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().max(200).optional().default(""),
  logo: z.string().trim().optional().default(""),
  logoPublicId: z.string().optional().default(""),
  favicon: z.string().trim().optional().default(""),
  phone: z.string().trim().min(5).max(40),
  email: z.string().trim().email(),
  address: z.string().trim().min(5).max(400),
  socialLinks: z
    .object({
      linkedin: z.string().trim().optional().default(""),
      instagram: z.string().trim().optional().default(""),
      youtube: z.string().trim().optional().default(""),
      facebook: z.string().trim().optional().default(""),
      twitter: z.string().trim().optional().default(""),
    })
    .optional(),
  heroContent: z.object({
    badge: z.string().trim().max(100),
    headline: z.string().trim().min(5).max(180),
    highlightedText: z.string().trim().min(3).max(120),
    subheadline: z.string().trim().min(10).max(500),
    primaryCtaLabel: z.string().trim().min(2).max(60),
    secondaryCtaLabel: z.string().trim().min(2).max(60),
    heroImage: z.string().trim().url(),
  }),
  expertiseContent: z.object({
    headline: z.string().trim().min(5).max(180),
    description: z.string().trim().min(10).max(500),
    yearsLabel: z.string().trim().min(2).max(80),
    summary: z.string().trim().min(10).max(600),
  }),
  clientCountLabel: z.string().trim().min(2).max(50),
  statistics: z
    .array(
      z.object({
        label: z.string().trim().min(2),
        value: z.number().min(0),
        suffix: z.string().trim().max(10).default("+"),
      })
    )
    .min(1),
  footerContent: z.object({
    description: z.string().trim().min(10).max(500),
    copyrightText: z.string().trim().min(5).max(200),
  }),
  seoDefaults: z.object({
    metaTitle: z.string().trim().min(5).max(160),
    metaDescription: z.string().trim().min(10).max(320),
    ogImage: z.string().trim().optional().default(""),
  }),
});
