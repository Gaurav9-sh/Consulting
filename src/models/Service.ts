import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IService extends Document {
  title: string;
  slug: string;
  category: "Build" | "Scale" | "Sustain";
  shortDescription: string;
  fullDescription: string;
  features: string[];
  problemsSolved: string[];
  methodology: { step: string; title: string; description: string }[];
  benefits: string[];
  coverImage: string;
  coverImagePublicId?: string;
  icon?: string;
  displayOrder: number;
  status: "Published" | "Draft";
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    title: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      enum: ["Build", "Scale", "Sustain"],
      required: true,
      index: true,
    },
    shortDescription: { type: String, required: true, trim: true },
    fullDescription: { type: String, required: true },
    features: [{ type: String, trim: true }],
    problemsSolved: [{ type: String, trim: true }],
    methodology: [
      {
        step: { type: String, trim: true },
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    benefits: [{ type: String, trim: true }],
    coverImage: { type: String, required: true },
    coverImagePublicId: { type: String },
    icon: { type: String, default: "Layers" },
    displayOrder: { type: Number, default: 0, index: true },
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

ServiceSchema.index({ category: 1, status: 1, displayOrder: 1 });

const Service: Model<IService> =
  mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);

export default Service;
