import AdminSidebar from "./AdminSidebar";

export default function AdminShell({
  children,
  title,
  description,
  actions,
}: {
  children: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[var(--color-ink)]">
      <AdminSidebar />
      <div className="flex-1 overflow-x-hidden">
        <header className="border-b border-[var(--color-hairline)] px-8 py-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-[var(--font-display)] text-2xl text-[var(--color-paper)]">
              {title}
            </h1>
            {description && (
              <p className="text-sm text-[var(--color-bronze)] mt-1">{description}</p>
            )}
          </div>
          {actions}
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
