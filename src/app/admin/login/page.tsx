"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Loader2, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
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

    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-ink)] px-5">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full border border-[var(--color-gold)]/50 flex items-center justify-center mx-auto mb-4">
            <Lock size={18} className="text-[var(--color-gold)]" />
          </div>
          <h1 className="font-[var(--font-display)] text-2xl text-[var(--color-paper)]">
            Studio Admin
          </h1>
          <p className="text-sm text-[var(--color-bronze)] mt-1">
            The Graphic Studio
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-7 space-y-5"
        >
          <div>
            <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3.5 py-3 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3.5 py-3 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none transition-colors"
            />
          </div>

          {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--color-gold)] text-[var(--color-ink)] font-medium py-3 hover:bg-[var(--color-gold-light)] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Signing in…
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
