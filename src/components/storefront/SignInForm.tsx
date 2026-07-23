"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { TextField } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";

export default function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/account";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return (
    <div className="max-w-sm mx-auto px-5 py-20">
      <h1 className="font-[var(--font-display)] text-3xl mb-2 text-center">Sign In</h1>
      <p className="text-sm text-[var(--color-bronze)] text-center mb-8">
        Welcome back to The Graphic Studio
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <TextField
          label="Email"
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex justify-end -mt-2">
          <Link
            href="/forgot-password"
            className="text-sm text-[var(--color-gold)] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Signing in…
            </>
          ) : (
            "Sign In"
          )}
        </Button>
      </form>

      <p className="text-sm text-[var(--color-bronze)] text-center mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/sign-in" className="text-[var(--color-gold)] hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}