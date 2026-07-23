import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import AdminUser from "@/models/AdminUser";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    CredentialsProvider({
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      // async authorize(credentials) {
      //   if (!credentials?.email || !credentials?.password) return null;

      //   await connectDB();
      //   const admin = await AdminUser.findOne({
      //     email: credentials.email.toLowerCase(),
      //   });
      //   if (!admin) return null;

      //   const isValid = await bcrypt.compare(
      //     credentials.password,
      //     admin.passwordHash
      //   );
      //   if (!isValid) return null;

      //   return {
      //     id: admin._id.toString(),
      //     email: admin.email,
      //     name: admin.name,
      //   };
      // },
      async authorize(credentials) {
  if (!credentials?.email || !credentials?.password) {
    console.log("Missing credentials");
    return null;
  }

  await connectDB();
  const admin = await AdminUser.findOne({
    email: credentials.email.toLowerCase(),
  });
  console.log("Found admin:", admin);

  if (!admin) {
    console.log("No admin found for email:", credentials.email);
    return null;
  }

  const isValid = await bcrypt.compare(
    credentials.password,
    admin.passwordHash
  );
  console.log("Password valid?", isValid);

  if (!isValid) return null;

  return {
    id: admin._id.toString(),
    email: admin.email,
    name: admin.name,
  };
},
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string;
      }
      return session;
    },
  },
};
