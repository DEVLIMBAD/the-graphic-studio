"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { User, Loader2 } from "lucide-react";

export default function AccountIndicator() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="w-10 h-10 flex items-center justify-center">
        <Loader2 size={16} className="animate-spin text-[var(--color-bronze)]" />
      </div>
    );
  }

  if (session) {
    return (
      <Link
        href="/account"
        aria-label="My Account"
        className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-hairline)] text-[var(--color-paper)] hover:border-[var(--color-gold)] transition-colors"
        title={session.user?.name ?? "My Account"}
      >
        <User size={17} strokeWidth={1.5} />
      </Link>
    );
  }

  return (
    <Link
      href="/sign-in"
      className="hidden sm:inline-flex items-center text-sm text-[var(--color-paper)]/85 hover:text-[var(--color-gold)] transition-colors px-2"
    >
      Sign In
    </Link>
  );
}