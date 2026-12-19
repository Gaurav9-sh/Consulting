import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IProject extends Document {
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
  results: { metric: string; label: string }[];
  resultsSummary?: string;
  featured: boolean;
  status: "Published" | "Draft";
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    brandName: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    logo: { type: String, default: "" },
    logoPublicId: { type: String },
    coverImage: { type: String, required: true },
    coverImagePublicId: { type: String },
    gallery: [{ type: String }],
    overview: { type: String, required: true },
    challenges: [{ type: String, trim: true }],
    solutions: [{ type: String, trim: true }],
    results: [
      {
        metric: { type: String, trim: true },
        label: { type: String, trim: true },
      },
    ],
    resultsSummary: { type: String, trim: true },
    featured: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Published",
      index: true,
    },
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      keywords: [{ type: String, trim: true }],
    },
  },
  { timestamps: true }
);

ProjectSchema.index({ status: 1, featured: -1, createdAt: -1 });
ProjectSchema.index({ brandName: "text", description: "text", location: "text", category: "text" });

const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
