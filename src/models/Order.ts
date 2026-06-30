import mongoose, { Schema, models, model } from "mongoose";

// Each order item stores a snapshot of the product (name/price/image) at
// time of purchase, plus the customer's personalization answers, so that
// later edits to the Product catalog never change historical orders.
export interface IOrderItem {
  product: mongoose.Types.ObjectId;
  name: string;
  image: string;
  price: number;
  quantity: number;
  personalization: Record<string, string>; // { "Bride Name": "Priya", ... }
}

export interface IOrder extends mongoose.Document {
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      pincode: string;
    };
  };
  items: IOrderItem[];
  totalAmount: number;
  paymentMethod: "card" | "upi" | "cod";
  paymentStatus: "pending" | "paid" | "failed";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  // Proof-approval workflow: since cards are personalized before printing,
  // we generate a text/preview proof and require explicit customer sign-off
  // before the order moves to printing. This avoids costly reprints caused
  // by typos in names/dates/venue.
  orderStatus:
    | "pending"
    | "proof-sent"
    | "proof-approved"
    | "printing"
    | "shipped"
    | "delivered"
    | "cancelled";
  proofSentAt?: Date;
  proofApprovedAt?: Date;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    personalization: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      address: {
        line1: { type: String, required: true },
        line2: { type: String },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true },
      },
    },
    items: { type: [OrderItemSchema], required: true },
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["card", "upi", "cod"], required: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    orderStatus: {
      type: String,
      enum: [
        "pending",
        "proof-sent",
        "proof-approved",
        "printing",
        "shipped",
        "delivered",
        "cancelled",
      ],
      default: "pending",
    },
    proofSentAt: { type: Date },
    proofApprovedAt: { type: Date },
    trackingNumber: { type: String },
  },
  { timestamps: true }
);

OrderSchema.index({ orderStatus: 1 });
OrderSchema.index({ "customer.email": 1 });

export default models.Order || model<IOrder>("Order", OrderSchema);
