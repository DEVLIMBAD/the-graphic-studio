import { connectDB } from "@/lib/db";
import Category from "@/models/Category";

const SEED_CATEGORIES = [
  { name: "Kankotri", slug: "kankotri", description: "Traditional Gujarati wedding invitation cards", deliveryType: "physical" as const, sortOrder: 1 },
  { name: "Wedding Cards", slug: "wedding-card", description: "Premium wedding invitation cards for every style", deliveryType: "physical" as const, sortOrder: 2 },
  { name: "Invitation Cards", slug: "invitation-card", description: "Invitations for all occasions", deliveryType: "physical" as const, sortOrder: 3 },
];

export async function seedCategories() {
  await connectDB();
  for (const cat of SEED_CATEGORIES) {
    await Category.updateOne(
      { slug: cat.slug },
      { $setOnInsert: cat },
      { upsert: true }
    );
  }
}
