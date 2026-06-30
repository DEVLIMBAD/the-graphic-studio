import mongoose, { Schema, models, model } from "mongoose";

export interface IQuoteRequest extends mongoose.Document {
  name: string;
  email: string;
  phone: string;
  serviceType:
    | "logo-design"
    | "branding"
    | "business-cards"
    | "custom-kankotri"
    | "custom-wedding-card"
    | "custom-invitation"
    | "other";
  budgetRange?: string;
  description: string;
  referenceFiles: string[]; // Cloudinary URLs, optional attachments
  status: "new" | "contacted" | "quoted" | "closed";
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const QuoteRequestSchema = new Schema<IQuoteRequest>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    serviceType: {
      type: String,
      enum: [
        "logo-design",
        "branding",
        "business-cards",
        "custom-kankotri",
        "custom-wedding-card",
        "custom-invitation",
        "other",
      ],
      required: true,
    },
    budgetRange: { type: String },
    description: { type: String, required: true },
    referenceFiles: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["new", "contacted", "quoted", "closed"],
      default: "new",
    },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

QuoteRequestSchema.index({ status: 1, createdAt: -1 });

export default models.QuoteRequest ||
  model<IQuoteRequest>("QuoteRequest", QuoteRequestSchema);
