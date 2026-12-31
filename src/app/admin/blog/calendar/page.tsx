import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";

function monthKey(year: number, month: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

export default async function AdminBlogCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const { month: monthParam } = await searchParams;
  const now = new Date();
  const [y, m] = monthParam?.split("-").map(Number) ?? [now.getFullYear(), now.getMonth() + 1];
  const year = y || now.getFullYear();
  const monthIndex = (m ? m : now.getMonth() + 1) - 1;

  const supabase = await createClient();
  const rangeStart = new Date(year, monthIndex, 1);
  const rangeEnd = new Date(year, monthIndex + 1, 0, 23, 59, 59);

  const { data: rawPosts, error } = await supabase
    .from("philgen_blog_posts")
    .select("id, title, slug, status, published_at, scheduled_for")
    .in("status", ["published", "scheduled"]);

  const posts =
    rawPosts?.filter((post) => {
      const stamp = post.status === "scheduled" ? post.scheduled_for : post.published_at;
      if (!stamp) return false;
      const d = new Date(stamp);
      return d >= rangeStart && d <= rangeEnd;
    }) ?? [];

  const byDay = new Map<number, typeof posts>();
  for (const post of posts) {
    const stamp = post.status === "scheduled" ? post.scheduled_for : post.published_at;
    if (!stamp) continue;
    const d = new Date(stamp);
    if (d.getMonth() !== monthIndex || d.getFullYear() !== year) continue;
    const day = d.getDate();
    const list = byDay.get(day) ?? [];
    list.push(post);
    byDay.set(day, list);
  }

  const totalDays = daysInMonth(year, monthIndex);
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const prevMonth = monthIndex === 0 ? [year - 1, 12] : [year, monthIndex];
  const nextMonth = monthIndex === 11 ? [year + 1, 1] : [year, monthIndex + 2];
  const prevHref = `/admin/blog/calendar?month=${monthKey(prevMonth[0], prevMonth[1] - 1)}`;
  const nextHref = `/admin/blog/calendar?month=${monthKey(nextMonth[0], nextMonth[1] - 1)}`;

  const label = rangeStart.toLocaleString(undefined, { month: "long", year: "numeric" });

  return (
    <div>
      <AdminPageTitle
        title="Blog calendar"
        description="Scheduled and published posts by day."
        actions={
          <Link href="/admin/blog" className="text-sm font-semibold underline">
            ← Blog list
          </Link>
        }
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-6 flex items-center justify-between gap-4">
        <Link href={prevHref} className="text-sm font-semibold text-navy">
          ← Previous
        </Link>
        <h2 className="text-xl font-bold">{label}</h2>
        <Link href={nextHref} className="text-sm font-semibold text-navy">
          Next →
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
      <div className="min-w-[680px]">
      <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase text-muted">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-2">
        {Array.from({ length: firstWeekday }).map((_, i) => (
          <div key={`pad-${i}`} className="min-h-24 rounded-lg bg-sand/20" />
        ))}
        {Array.from({ length: totalDays }).map((_, i) => {
          const day = i + 1;
          const items = byDay.get(day) ?? [];
          return (
            <div
              key={day}
              className="min-h-24 rounded-lg border border-line bg-white p-2 text-left text-xs"
            >
              <p className="font-bold text-navy">{day}</p>
              <ul className="mt-1 space-y-1">
                {items.map((p) => (
                  <li key={p.id} className="break-words">
                    <Badge>{p.status}</Badge>{" "}
                    <span className="line-clamp-2">{p.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      </div>
      </div>
    </div>
  );
}