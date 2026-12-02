import Link from "next/link";
import "@/styles/admin-mobile.css";
import { AdminBreadcrumbs } from "@/components/admin/admin-breadcrumbs";
import { AdminNav } from "@/components/admin/admin-nav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-shell philgen-panel-shell">
      <AdminNav />
      <div className="philgen-panel-main">
        <header className="philgen-panel-header">
          <div>
            <p className="philgen-panel-header__eyebrow">Admin</p>
            <h1 className="philgen-panel-header__title">Operations</h1>
          </div>
          <Link href="/" className="philgen-panel-header__link">
            View site
          </Link>
        </header>

        <div className="philgen-panel-body">
          <AdminBreadcrumbs />
          {children}
        </div>

        <footer className="philgen-panel-footer">
          <span>Philgen admin</span>
          <span>Staff only</span>
        </footer>
      </div>
    </div>
  );
}
