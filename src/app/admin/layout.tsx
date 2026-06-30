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
  return <AdminSessionProvider>{children}</AdminSessionProvider>;
}
