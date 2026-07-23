/**
 * Admin user management script.
 *
 * Create admin:
 *   node scripts/create-admin.js create "Your Name" "you@example.com" "your-password"
 *
 * Reset password:
 *   node scripts/create-admin.js reset "you@example.com" "your-new-password"
 *
 * Requires MONGODB_URI to be set in .env.local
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
  const [command, ...args] = process.argv.slice(2);

  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI not found. Make sure .env.local is set up.");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const AdminUser = mongoose.models.AdminUser || mongoose.model("AdminUser", AdminUserSchema);

  if (command === "create") {
    const [name, email, password] = args;
    if (!name || !email || !password) {
      console.error('Usage: node scripts/create-admin.js create "Your Name" "you@example.com" "password"');
      process.exit(1);
    }
    const existing = await AdminUser.findOne({ email: email.toLowerCase() });
    if (existing) {
      console.error(`An admin with email ${email} already exists. Use "reset" to change the password.`);
      await mongoose.disconnect();
      process.exit(1);
    }
    const passwordHash = await bcrypt.hash(password, 10);
    await AdminUser.create({ name, email: email.toLowerCase(), passwordHash });
    console.log(`✅ Admin user created: ${email}`);
    console.log(`   Log in at /admin/login with this email and password.`);

  } else if (command === "reset") {
    const [email, newPassword] = args;
    if (!email || !newPassword) {
      console.error('Usage: node scripts/create-admin.js reset "you@example.com" "new-password"');
      process.exit(1);
    }
    const admin = await AdminUser.findOne({ email: email.toLowerCase() });
    if (!admin) {
      console.error(`No admin found with email ${email}.`);
      console.error(`Run "node scripts/create-admin.js create" to create one first.`);
      await mongoose.disconnect();
      process.exit(1);
    }
    const passwordHash = await bcrypt.hash(newPassword, 10);
    await AdminUser.updateOne({ email: email.toLowerCase() }, { $set: { passwordHash } });
    console.log(`✅ Password reset for: ${email}`);
    console.log(`   Log in at /admin/login with your new password.`);

  } else {
    console.error("Unknown command. Use \"create\" or \"reset\".");
    console.error('  node scripts/create-admin.js create "Name" "email" "password"');
    console.error('  node scripts/create-admin.js reset "email" "new-password"');
    process.exit(1);
  }

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed:", err);
  process.exit(1);
});
