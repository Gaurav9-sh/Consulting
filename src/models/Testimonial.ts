import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ITestimonial extends Document {
  clientName: string;
  designation: string;
  companyName: string;
  location: string;
  profileImage: string;
  profileImagePublicId?: string;
  testimonial: string;
  rating: number;
  status: "Published" | "Draft";
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    clientName: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    profileImage: { type: String, default: "" },
    profileImagePublicId: { type: String },
    testimonial: { type: String, required: true, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Published",
      index: true,
    },
    displayOrder: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial ||
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);

export default Testimonial;
