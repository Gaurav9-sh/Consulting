import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISiteSettings extends Document {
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
  statistics: {
    label: string;
    value: number;
    suffix: string;
  }[];
  footerContent: {
    description: string;
    copyrightText: string;
  };
  seoDefaults: {
    metaTitle: string;
    metaDescription: string;
    ogImage?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    companyName: { type: String, required: true, default: "Solis Hospitality" },
    tagline: {
      type: String,
      default: "Building, Scaling & Sustaining Profitable Food Brands",
    },
    logo: { type: String, default: "" },
    logoPublicId: { type: String },
    favicon: { type: String, default: "" },
    phone: { type: String, default: "+91 98200 45120" },
    email: { type: String, default: "hello@solishospitality.com" },
    address: {
      type: String,
      default:
        "Level 6, Peninsula Business Park, Lower Parel, Mumbai, Maharashtra 400013",
    },
    socialLinks: {
      linkedin: { type: String, default: "https://linkedin.com" },
      instagram: { type: String, default: "https://instagram.com" },
      youtube: { type: String, default: "https://youtube.com" },
      facebook: { type: String, default: "" },
      twitter: { type: String, default: "" },
    },
    heroContent: {
      badge: { type: String, default: "End-to-End F&B Consulting" },
      headline: {
        type: String,
        default: "We Build, Scale & Sustain",
      },
      highlightedText: {
        type: String,
        default: "High-Margin Food Brands.",
      },
      subheadline: {
        type: String,
        default:
          "From culinary R&D, kitchen architecture, and SOP engineering to multi-city franchise expansion, we turn ambitious restaurant concepts into resilient, system-driven enterprises.",
      },
      primaryCtaLabel: { type: String, default: "Explore Our Services" },
      secondaryCtaLabel: { type: String, default: "Let's Talk" },
      heroImage: {
        type: String,
        default:
          "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80",
      },
    },
    expertiseContent: {
      headline: {
        type: String,
        default: "We Build Brands That Scale on Systems, Not Stress.",
      },
      description: {
        type: String,
        default:
          "Most food businesses stall not from a lack of passion, but from fragile operations, inconsistent food costs, and founder-dependent workflows.",
      },
      yearsLabel: { type: String, default: "15+ Years of F&B Excellence" },
      summary: {
        type: String,
        default:
          "Our multidisciplinary team of culinary scientists, kitchen planners, unit-economics analysts, and franchise architects engineer repeatable blueprints so every outlet performs like your flagship.",
      },
    },
    clientCountLabel: { type: String, default: "550+ Brands" },
    statistics: [
      {
        label: { type: String, required: true },
        value: { type: Number, required: true },
        suffix: { type: String, default: "+" },
      },
    ],
    footerContent: {
      description: {
        type: String,
        default:
          "Strategic restaurant & F&B consulting firm empowering QSR startups, heritage eateries, cafes, and global hospitality brands to build, scale, and sustain profitable outlets.",
      },
      copyrightText: {
        type: String,
        default: "© 2026 Solis Hospitality Consulting Pvt. Ltd. All rights reserved.",
      },
    },
    seoDefaults: {
      metaTitle: {
        type: String,
        default: "Solis Hospitality | Restaurant & F&B Consulting Agency",
      },
      metaDescription: {
        type: String,
        default:
          "Full-stack hospitality consulting to build, scale, and sustain profitable restaurants, QSR chains, cafes, and global food franchises.",
      },
      ogImage: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);

export default SiteSettings;
