import Link from "next/link";
import "@/styles/admin-mobile.css";
import { AdminBreadcrumbs } from "@/components/admin/admin-breadcrumbs";
import { AdminNav } from "@/components/admin/admin-nav";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let unreadNotifications = 0;
  if (user) {
    const { count } = await supabase
      .from("philgen_notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .is("read_at", null);
    unreadNotifications = count ?? 0;
  }

  return (
    <div className="admin-shell philgen-panel-shell">
      <AdminNav unreadNotifications={unreadNotifications} />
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
