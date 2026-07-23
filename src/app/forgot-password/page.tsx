"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { TextField } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    setLoading(false);

    if (res.ok) {
      setSuccess(
        "If an account exists with this email, we've sent a password reset link."
      );
    }
  }

  return (
    <div className="max-w-sm mx-auto py-20 px-5">
      <h1 className="text-3xl text-center font-[var(--font-display)] mb-3">
        Forgot Password
      </h1>

      <p className="text-center text-[var(--color-bronze)] mb-8">
        Enter your email address and we'll send you a secure password reset link.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <TextField
          label="Email Address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          className="w-full"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Sending...
            </>
          ) : (
            "Send Reset Link"
          )}
        </Button>

        {success && (
          <p className="text-green-500 text-sm text-center">
            {success}
          </p>
        )}
      </form>
    </div>
  );
}