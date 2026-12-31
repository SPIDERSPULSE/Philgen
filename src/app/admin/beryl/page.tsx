import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { StaffBeryl } from "@/components/admin/staff-beryl";

export default function AdminBerylPage() {
  return (
    <div>
      <AdminPageTitle
        title="Ask Beryl"
        description="Live updates on leads, bookings, projects, invoices, tickets and website chats. Beryl can read records but not change them."
      />
      <StaffBeryl />
    </div>
  );
}
