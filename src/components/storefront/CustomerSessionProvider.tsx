"use client";

import { SessionProvider } from "next-auth/react";

export default function CustomerSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // basePath points this provider at /api/customer-auth instead of NextAuth's
  // default /api/auth, which is reserved for the admin auth instance.
  return (
    <SessionProvider basePath="/api/customer-auth">{children}</SessionProvider>
  );
}
