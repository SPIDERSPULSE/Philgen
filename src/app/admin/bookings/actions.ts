"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { BOOKING_SOURCE, BOOKING_STATUSES, readBooking, slotProblem } from "@/lib/bookings";
import { requireStaff } from "@/lib/staff";

const schema = z.object({
  id: z.uuid(),
  status: z.enum(BOOKING_STATUSES).optional(),
  date: z.string().optional(),
  time: z.string().optional(),
});

/** Changes the status or time of a booking. Returns an error message, or null when saved. */
export async function updateBooking(input: z.input<typeof schema>): Promise<string | null> {
  const { db, user } = await requireStaff();
  const parsed = schema.safeParse(input);
  if (!parsed.success) return "Please check the date and time.";
  const { id, status, date, time } = parsed.data;

  const { data: lead } = await db
    .from("philgen_leads")
    .select("lead_notes, status")
    .eq("id", id)
    .eq("source", BOOKING_SOURCE)
    .maybeSingle();
  const booking = readBooking(lead?.lead_notes);
  if (!lead || !booking) return "That booking no longer exists.";

  if (date && time) {
    const problem = slotProblem(date, time);
    // The reasons are written for Beryl, so keep only the first sentence.
    if (problem) return `${problem.split(". ")[0].replace(/\.$/, "")}.`;
  }

  const updated = {
    ...booking,
    ...(status ? { status } : {}),
    ...(date && time ? { date, time } : {}),
  };
  const notes = (lead.lead_notes as { type?: string }[]).map((n) => (n?.type === "booking" ? updated : n));
  const { data: saved, error } = await db
    .from("philgen_leads")
    .update({
      lead_notes: notes,
      // Someone has now dealt with this person, so it leaves the "new leads" list.
      ...(lead.status === "new" && status ? { status: status === "cancelled" ? "lost" : "contacted" } : {}),
    })
    .eq("id", id)
    .select("id");
  if (error || !saved?.length) {
    console.error("[bookings] update failed", error);
    return "Could not save. Please try again.";
  }
  await db.from("philgen_activity_log").insert({
    user_id: user.id,
    action: date ? "booking.rescheduled" : `booking.${status}`,
    entity: "philgen_leads",
    entity_id: id,
    meta: { date: updated.date, time: updated.time },
  });
  revalidatePath("/admin", "layout");
  return null;
}
