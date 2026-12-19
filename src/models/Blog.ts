import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IBlog extends Document {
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
  status: "Draft" | "Published";
  publishedAt?: Date;
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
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
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    coverImage: { type: String, required: true },
    coverImagePublicId: { type: String },
    category: { type: String, required: true, trim: true, index: true },
    author: {
      name: { type: String, required: true, trim: true },
      role: { type: String, default: "Hospitality Strategist", trim: true },
      avatar: { type: String, default: "" },
    },
    tags: [{ type: String, trim: true }],
    readingTime: { type: Number, default: 5 },
    featured: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
      index: true,
    },
    publishedAt: { type: Date },
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      keywords: [{ type: String, trim: true }],
    },
  },
  { timestamps: true }
);

BlogSchema.index({ status: 1, publishedAt: -1 });
BlogSchema.index({ title: "text", excerpt: "text", content: "text", category: "text" });

const Blog: Model<IBlog> =
  mongoose.models.Blog || mongoose.model<IBlog>("Blog", BlogSchema);

export default Blog;
