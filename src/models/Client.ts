import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IClient extends Document {
  name: string;
  logo: string;
  logoPublicId?: string;
  website?: string;
  category: string;
  displayOrder: number;
  status: "Active" | "Inactive";
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema = new Schema<IClient>(
  {
    name: { type: String, required: true, trim: true },
    logo: { type: String, default: "", trim: true },
    logoPublicId: { type: String },
    website: { type: String, trim: true },
    category: { type: String, default: "QSR & Cafe", trim: true },
    displayOrder: { type: Number, default: 0, index: true },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
      index: true,
    },
  },
  { timestamps: true }
);

const Client: Model<IClient> =
  mongoose.models.Client || mongoose.model<IClient>("Client", ClientSchema);

export default Client;
