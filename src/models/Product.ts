import mongoose, { Schema, models, model } from "mongoose";

// Each ready-made product (Kankotri / Wedding Card / Invitation) can define
// which fields the customer must fill in before adding to cart, e.g.
// "Bride Name", "Groom Name", "Wedding Date", "Venue".
export interface IPersonalizationField {
  label: string; // e.g. "Bride Name"
  fieldType: "text" | "date" | "textarea";
  required: boolean;
  maxLength?: number;
}

export interface IProduct extends mongoose.Document {
  name: string;
  slug: string;
  category: "kankotri" | "wedding-card" | "invitation-card";
  description: string;
  price: number; // in INR, paise not used — store as rupees with 2 decimals
  compareAtPrice?: number; // optional "MRP" strike-through price
  images: string[]; // Cloudinary URLs
  personalizationFields: IPersonalizationField[];
  tags: string[];
  stockStatus: "in-stock" | "made-to-order" | "out-of-stock";
  status: "active" | "draft";
  createdAt: Date;
  updatedAt: Date;
}

const PersonalizationFieldSchema = new Schema<IPersonalizationField>(
  {
    label: { type: String, required: true },
    fieldType: {
      type: String,
      enum: ["text", "date", "textarea"],
      default: "text",
    },
    required: { type: Boolean, default: true },
    maxLength: { type: Number, default: 60 },
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: {
      type: String,
      enum: ["kankotri", "wedding-card", "invitation-card"],
      required: true,
    },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number },
    images: { type: [String], default: [] },
    personalizationFields: { type: [PersonalizationFieldSchema], default: [] },
    tags: { type: [String], default: [] },
    stockStatus: {
      type: String,
      enum: ["in-stock", "made-to-order", "out-of-stock"],
      default: "made-to-order",
    },
    status: { type: String, enum: ["active", "draft"], default: "draft" },
  },
  { timestamps: true }
);

ProductSchema.index({ category: 1, status: 1 });
ProductSchema.index({ name: "text", tags: "text" });

export default models.Product || model<IProduct>("Product", ProductSchema);
