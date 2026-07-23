import "../globals.css";
import AdminSessionProvider from "@/components/admin/AdminSessionProvider";

export const metadata = {
  title: "Admin | The Graphic Studio",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--color-ink)] text-[var(--color-paper)]">
        <AdminSessionProvider>{children}</AdminSessionProvider>
      </body>
    </html>
  );
}