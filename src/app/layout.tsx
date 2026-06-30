import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomerSessionProvider from "@/components/storefront/CustomerSessionProvider";

export const metadata: Metadata = {
  title: "The Graphic Studio | Designing First Impressions",
  description:
    "Premium Kankotri, wedding cards, invitations, business cards, logo design, branding and print design — ready-made or fully custom.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--color-ink)] text-[var(--color-paper)]">
        <CustomerSessionProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CustomerSessionProvider>
      </body>
    </html>
  );
}
