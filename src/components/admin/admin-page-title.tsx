import type { ReactNode } from "react";

export function AdminPageTitle({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="admin-page-head">
      <span>
        <h1 className="text-3xl font-bold text-navy">{title}</h1>
        {description ? <p className="mt-2 text-muted">{description}</p> : null}
      </span>
      {actions ? (
        <span className="admin-page-head__actions">{actions}</span>
      ) : null}
    </div>
  );
}