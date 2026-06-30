export interface PersonalizationField {
  label: string;
  fieldType: "text" | "date" | "textarea";
  required: boolean;
  maxLength?: number;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  category: "kankotri" | "wedding-card" | "invitation-card";
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  personalizationFields: PersonalizationField[];
  tags: string[];
  stockStatus: "in-stock" | "made-to-order" | "out-of-stock";
  status: "active" | "draft";
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  personalization: Record<string, string>;
}

export interface ServiceInfo {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
}
