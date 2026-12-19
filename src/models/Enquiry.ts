import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IEnquiry extends Document {
  fullName: string;
  mobile: string;
  email: string;
  city?: string;
  businessType?: string;
  projectBudget?: string;
  message?: string;
  source?: string;
  status: "New" | "Contacted" | "In Progress" | "Converted" | "Rejected";
  adminNotes?: string;
  ipHash?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    city: { type: String, trim: true },
    businessType: { type: String, trim: true },
    projectBudget: { type: String, trim: true },
    message: { type: String, trim: true },
    source: { type: String, trim: true, default: "website" },
    status: {
      type: String,
      enum: ["New", "Contacted", "In Progress", "Converted", "Rejected"],
      default: "New",
      index: true,
    },
    adminNotes: { type: String, trim: true, default: "" },
    ipHash: { type: String, index: true },
  },
  { timestamps: true }
);

EnquirySchema.index({ createdAt: -1, status: 1 });

const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry || mongoose.model<IEnquiry>("Enquiry", EnquirySchema);

export default Enquiry;
