import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { BookingCard } from "@/components/admin/booking-card";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { isUpcoming, listBookings } from "@/lib/bookings";
import { requireStaff } from "@/lib/staff";

export default async function AdminBookingsPage() {
  const { db } = await requireStaff();
  const { bookings, error } = await listBookings(db);
  const sections = [
    { title: "To confirm", items: bookings.filter((b) => b.status === "requested") },
    { title: "Confirmed", items: bookings.filter((b) => b.status === "confirmed" && isUpcoming(b)) },
    {
      title: "Past and cancelled",
      items: bookings.filter((b) => b.status !== "requested" && !(b.status === "confirmed" && isUpcoming(b))).reverse(),
    },
  ].filter((s) => s.items.length);

  return (
    <div>
      <AdminPageTitle
        title="Bookings"
        description="Site visits, consultations and calls requested through Beryl. Confirm here, then let the client know. Times are Nairobi time."
      />
      {error ? <QueryErrorBanner message={error} /> : null}
      {sections.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="admin-group-title">
            {s.title} <span>{s.items.length}</span>
          </h2>
          <div className="admin-card-list">
            {s.items.map((b) => (
              <BookingCard key={b.id} booking={b} />
            ))}
          </div>
        </section>
      ))}
      {!error && !sections.length ? (
        <div className="mt-8">
          <EmptyState
            title="No bookings yet"
            description="When a visitor asks Beryl for a site visit, consultation or call, it appears here and you get a notification."
          />
        </div>
      ) : null}
    </div>
  );
}
