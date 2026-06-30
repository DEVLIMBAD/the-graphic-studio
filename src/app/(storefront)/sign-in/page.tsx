import { Suspense } from "react";
import SignInForm from "@/components/storefront/SignInForm";

export const metadata = {
  title: "Sign In | The Graphic Studio",
};

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="py-20" />}>
      <SignInForm />
    </Suspense>
  );
}