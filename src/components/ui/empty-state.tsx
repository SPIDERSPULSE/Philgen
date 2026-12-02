import type { ReactNode } from "react";

export function EmptyState({
  title = "Nothing here yet",
  description,
  action,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="admin-empty rounded-xl border border-dashed border-line bg-white p-8 text-center">
      <p className="text-base font-semibold text-navy">{title}</p>
      {description ? (
        <p className="mt-2 text-sm text-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function QueryErrorBanner({ message }: { message: string }) {
  const migrationPending =
    message.includes("does not exist") ||
    message.includes("42P01") ||
    message.includes("schema cache");

  return (
    <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      {migrationPending
        ? "This section needs the Phase 2 database migration. Run supabase migrations, then refresh."
        : `Could not load data: ${message}`}
    </div>
  );
}