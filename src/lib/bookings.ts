import type { SupabaseClient } from "@supabase/supabase-js";

/** Bookings are leads with this source. The appointment itself sits in `lead_notes`. */
export const BOOKING_SOURCE = "beryl-booking";

export const VISIT_TYPES = ["Site visit", "Consultation", "Phone call", "Video call"] as const;
export const BOOKING_STATUSES = ["requested", "confirmed", "completed", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export type BookingDetails = {
  type: "booking";
  visit: string;
  /** Nairobi date and time, e.g. 2027-01-04 and 10:00 */
  date: string;
  time: string;
  location: string;
  status: BookingStatus;
};

export type Booking = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  createdAt: string;
} & BookingDetails;

export const BOOKING_HOURS = { open: 8, close: 21 };

/** Kenya is UTC+3 all year. */
export function bookingMoment(date: string, time: string) {
  return new Date(`${date}T${time}:00+03:00`);
}

export function formatBookingTime(date: string, time: string) {
  const at = bookingMoment(date, time);
  if (Number.isNaN(at.getTime())) return `${date} ${time}`;
  return at.toLocaleString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Nairobi",
  });
}

/** Why a slot can't be booked, or null when it is fine. */
export function slotProblem(date: string, time: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return "The date or time is not clear. Ask for the exact day and time.";
  }
  const at = bookingMoment(date, time);
  if (Number.isNaN(at.getTime()) || at.toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" }) !== date) {
    return "That date does not exist. Ask for another one.";
  }
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  if (day === 0 || day === 6) return "The team works Monday to Friday. Ask for a weekday.";
  const minutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  if (minutes < BOOKING_HOURS.open * 60 || minutes > (BOOKING_HOURS.close - 1) * 60) {
    return "Visits start between 8:00 am and 8:00 pm. Ask for a time in that range.";
  }
  const hoursAhead = (at.getTime() - Date.now()) / 3_600_000;
  if (hoursAhead < 3) return "That is too soon or already past. Offer the next weekday.";
  if (hoursAhead > 24 * 120) return "That is more than four months away. Ask for an earlier date.";
  return null;
}

type LeadRow = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  service_interested: string | null;
  message: string | null;
  created_at: string;
  lead_notes: unknown;
};

export function readBooking(notes: unknown): BookingDetails | null {
  if (!Array.isArray(notes)) return null;
  return (notes.find((n) => n && typeof n === "object" && n.type === "booking") as BookingDetails) ?? null;
}

/** All bookings, soonest first. Pass a staff session, or the service client for slot checks. */
export async function listBookings(db: SupabaseClient): Promise<{ bookings: Booking[]; error: string | null }> {
  const { data, error } = await db
    .from("philgen_leads")
    .select("id, name, email, phone, service_interested, message, created_at, lead_notes")
    .eq("source", BOOKING_SOURCE)
    .order("created_at", { ascending: false })
    .limit(500);
  const bookings = ((data ?? []) as LeadRow[]).flatMap((row) => {
    const details = readBooking(row.lead_notes);
    if (!details) return [];
    return [
      {
        ...details,
        id: row.id,
        name: row.name,
        email: row.email ?? "",
        phone: row.phone ?? "",
        service: row.service_interested ?? "",
        message: row.message ?? "",
        createdAt: row.created_at,
      },
    ];
  });
  bookings.sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  return { bookings, error: error?.message ?? null };
}

export function isUpcoming(b: BookingDetails) {
  return (
    (b.status === "requested" || b.status === "confirmed") &&
    bookingMoment(b.date, b.time).getTime() > Date.now() - 3 * 3_600_000
  );
}
