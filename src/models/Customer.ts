import mongoose, { Schema, models, model } from "mongoose";

export interface ISavedAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface ICustomer extends mongoose.Document {
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
  savedAddress?: ISavedAddress;

  resetPasswordToken?: string;
  resetPasswordExpires?: Date;

  createdAt: Date;
}

const SavedAddressSchema = new Schema<ISavedAddress>(
  {
    line1: { type: String, required: true },
    line2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
  },
  { _id: false }
);

const CustomerSchema = new Schema<ICustomer>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    phone: { type: String },
    savedAddress: { type: SavedAddressSchema },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
  },
  { timestamps: true }
);

export default models.Customer || model<ICustomer>("Customer", CustomerSchema);
