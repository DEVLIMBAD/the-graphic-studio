/**
 * One-time script to create your first admin login.
 *
 * Usage:
 *   node scripts/create-admin.js "Your Name" "you@example.com" "your-password"
 *
 * Requires MONGODB_URI to be set in .env.local (this script loads it automatically).
 */
require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const AdminUserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true },
  },
  { timestamps: true }
);

async function main() {
  const [name, email, password] = process.argv.slice(2);

  if (!name || !email || !password) {
    console.error(
      'Usage: node scripts/create-admin.js "Your Name" "you@example.com" "your-password"'
    );
    process.exit(1);
  }

  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI not found. Make sure .env.local is set up.");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const AdminUser = mongoose.models.AdminUser || mongoose.model("AdminUser", AdminUserSchema);

  const existing = await AdminUser.findOne({ email: email.toLowerCase() });
  if (existing) {
    console.error(`An admin with email ${email} already exists.`);
    await mongoose.disconnect();
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await AdminUser.create({ name, email: email.toLowerCase(), passwordHash });

  console.log(`✅ Admin user created: ${email}`);
  console.log(`   Log in at /admin/login with this email and password.`);

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed to create admin:", err);
  process.exit(1);
});
