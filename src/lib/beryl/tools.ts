import { tool } from "langchain";
import { z } from "zod";
import { getKnowledge, searchKnowledge } from "@/lib/beryl/knowledge";
import {
  BOOKING_SOURCE,
  VISIT_TYPES,
  formatBookingTime,
  isUpcoming,
  listBookings,
  slotProblem,
  type BookingDetails,
} from "@/lib/bookings";
import { notifyStaffAdmins } from "@/lib/notifications";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";
import { createServiceClient } from "@/lib/supabase/server";

const SQFT_PER_SQM = 10.7639;
const HOUR = 60 * 60 * 1000;
const kes = (n: number) => `KES ${Math.round(n).toLocaleString("en-KE")}`;
const digits = (s: string) => s.replace(/\D/g, "");

export type BerylContext = {
  ip: string;
  /** Everything the visitor has typed, used to check contact details are real. */
  visitorText: string;
  /** Beryl's previous reply, used to check the details were read back first. */
  lastReply: string;
  /** Ad campaign note saved with the lead, or empty. */
  campaign: string;
  /** Set when something reached the team. */
  outcome?: "enquiry" | "booking";
};

const contactFields = {
  name: z.string().min(1),
  email: z.string().describe("Exactly as typed by the visitor, or empty"),
  phone: z.string().describe("Exactly as typed by the visitor, or empty"),
};

/** Stops made-up contacts and anything the visitor hasn't approved. Returns the reason, or null. */
function contactProblem(ctx: BerylContext, email: string, phone: string): string | null {
  if (!email && !phone) return "Not sent. Ask for a phone number or an email address first.";
  if (email) {
    if (!z.email().safeParse(email).success) {
      return "Not sent. That email address is not valid. Ask the visitor to check it.";
    }
    if (!ctx.visitorText.toLowerCase().includes(email)) {
      return "Not sent. The visitor has not typed that email address. Ask for it.";
    }
  }
  const tail = digits(phone).slice(-9);
  if (phone && (tail.length < 9 || !digits(ctx.visitorText).includes(tail))) {
    return "Not sent. The visitor has not typed that full phone number. Ask for it.";
  }
  const readBack =
    (!email || ctx.lastReply.toLowerCase().includes(email)) &&
    (!phone || digits(ctx.lastReply).includes(tail));
  return readBack
    ? null
    : "Not sent yet. The visitor has not approved it. Reply now with every detail, including the exact phone or email, and ask: shall I send this to the team?";
}

const technicalProblem = `Not sent because of a technical problem. Apologise and give the phone number ${siteConfig.phoneDisplay} and /contact?intent=quote.`;
const tooMany = `Not sent. Too many requests from this visitor. Ask them to call ${siteConfig.phoneDisplay}.`;

export function berylTools(ctx: BerylContext) {
  const search = tool(
    async ({ query }) => {
      const results = await searchKnowledge(query);
      return results.length
        ? JSON.stringify(results)
        : "Nothing found. Say you are not sure and offer to pass the question to the team.";
    },
    {
      name: "search_philgen",
      description:
        "Search Philgen's website: service details, FAQs, team, projects, case studies, process, guarantee, careers, client portal, and construction guides for Kenya (permits, contracts, materials, defects, budgets, safety).",
      schema: z.object({
        query: z.string().describe("Short English keywords, e.g. 'permit checklist county approval'"),
      }),
    },
  );

  const estimate = tool(
    async ({ project_type, area, unit }) => {
      const { rates } = await getKnowledge();
      const rate = rates.find((r) => r.project_type === project_type);
      if (!rate) {
        return `Unknown project type. Use one of: ${rates.map((r) => r.project_type).join(", ")}.`;
      }
      const sqft = unit === "sqm" ? area * SQFT_PER_SQM : area;
      if (!(sqft >= 100 && sqft <= 500_000)) {
        return "Area must be between 100 and 500,000 sq ft. Check the size with the visitor.";
      }
      const mid = rate.base_rate_per_sqft * sqft;
      return JSON.stringify({
        type: rate.label,
        area_sqft: Math.round(sqft),
        rate: `${kes(rate.base_rate_per_sqft)} per sq ft`,
        low: kes(mid * 0.85),
        high: kes(mid * 1.2),
        note: "Indicative only, not a quote. A site visit and scope confirm the price.",
      });
    },
    {
      name: "estimate_cost",
      description:
        "Work out an indicative cost range from floor area. Always use this for cost-by-size questions instead of doing the maths yourself. Ask for the size first if it is unknown.",
      schema: z.object({
        project_type: z
          .string()
          .describe("residential (new build), renovation, commercial (fit-out) or supervision"),
        area: z.number().describe("Total floor area across all floors"),
        unit: z.enum(["sqft", "sqm"]),
      }),
    },
  );

  const enquiry = tool(
    async ({ name, email, phone, service, location, budget, details }) => {
      const cleanEmail = email.trim().toLowerCase();
      const cleanPhone = phone.trim().slice(0, 50);
      const problem = contactProblem(ctx, cleanEmail, cleanPhone);
      if (problem) return problem;

      try {
        const db = createServiceClient();
        const { data: recent } = await db
          .from("philgen_leads")
          .select("id")
          .eq("source", "beryl-chat")
          .eq("email", cleanEmail)
          .eq("phone", cleanPhone)
          .eq("service_interested", service.trim().slice(0, 200) || "General enquiry")
          .gte("created_at", new Date(Date.now() - HOUR).toISOString())
          .limit(1);
        if (recent?.length) return "Already sent earlier. The team has it. Do not send it again.";
        if (!rateLimit(`beryl-lead:${ctx.ip}`, 3, HOUR).ok) return tooMany;

        const { data: lead, error } = await db
          .from("philgen_leads")
          .insert({
            name: name.trim().slice(0, 200),
            email: cleanEmail,
            phone: cleanPhone,
            service_interested: service.trim().slice(0, 200) || "General enquiry",
            budget_range: budget.trim().slice(0, 100) || "Not sure yet",
            message: `[Beryl chat] ${details.trim()}\nLocation: ${location.trim() || "Not given"}`.slice(
              0,
              10_000,
            ),
            status: "new",
            internal_notes: ctx.campaign,
            source: "beryl-chat",
          })
          .select("id")
          .maybeSingle();
        if (error || !lead) throw new Error(error?.message ?? "No lead returned");
        ctx.outcome ??= "enquiry";

        await notifyStaffAdmins(
          "New lead from Beryl",
          `${name.trim()}: ${service.trim() || "General enquiry"}`,
          "/admin/leads",
        ).catch((err) => console.error("[beryl] staff notification failed", err));
        return `Sent to the Philgen team. ${siteConfig.responseTime}`;
      } catch (err) {
        console.error("[beryl] lead insert failed", err);
        return technicalProblem;
      }
    },
    {
      name: "send_enquiry",
      description:
        "Send a quote request, callback or question to the Philgen team when there is no fixed date and time. Only call after the visitor has given their name and a phone or email, you have read the details back, and they have said yes.",
      schema: z.object({
        ...contactFields,
        service: z.string().describe("Service title they need"),
        location: z.string().describe("Site location, or empty"),
        budget: z.string().describe("Budget if given, or empty"),
        details: z.string().min(1).describe("Summary of what they need, size and timeline"),
      }),
    },
  );

  const booking = tool(
    async ({ name, email, phone, visit, date, time, location, service, details }) => {
      const cleanEmail = email.trim().toLowerCase();
      const cleanPhone = phone.trim().slice(0, 50);
      const place = location.trim().slice(0, 300);
      const slot = slotProblem(date, time);
      if (slot) return `Not booked. ${slot}`;
      if (visit === "Site visit" && !place) return "Not booked. Ask where the site is.";
      const problem = contactProblem(ctx, cleanEmail, cleanPhone);
      if (problem) return problem;
      const when = formatBookingTime(date, time);
      if (!new RegExp(`\\b0?${Number(date.slice(8))}(?!\\d)`).test(ctx.lastReply)) {
        return `Not booked yet. Read the date and time back first (${when}) with the other details and ask: shall I send this booking request?`;
      }

      try {
        const db = createServiceClient();
        const { bookings, error: readError } = await listBookings(db);
        if (readError) throw new Error(readError);
        const same = bookings.find((b) => isUpcoming(b) && b.date === date && b.time === time);
        if (same) {
          const own = (cleanEmail && same.email === cleanEmail) || (cleanPhone && same.phone === cleanPhone);
          return own
            ? "Already requested earlier. The team has it. Do not send it again."
            : "Not booked. That time has just been taken. Offer the hour before or after.";
        }
        if (!rateLimit(`beryl-booking:${ctx.ip}`, 3, HOUR).ok) return tooMany;

        const appointment: BookingDetails = {
          type: "booking",
          visit,
          date,
          time,
          location: place,
          status: "requested",
        };
        const { data: lead, error } = await db
          .from("philgen_leads")
          .insert({
            name: name.trim().slice(0, 200),
            email: cleanEmail,
            phone: cleanPhone,
            service_interested: service.trim().slice(0, 200) || "General enquiry",
            budget_range: "Not sure yet",
            message: `[Beryl booking] ${visit}, ${when}${place ? `, ${place}` : ""}\n${details.trim()}`.slice(
              0,
              10_000,
            ),
            status: "new",
            internal_notes: ctx.campaign,
            source: BOOKING_SOURCE,
            lead_notes: [appointment],
          })
          .select("id")
          .maybeSingle();
        if (error || !lead) throw new Error(error?.message ?? "No booking returned");
        ctx.outcome = "booking";

        await notifyStaffAdmins(
          "New booking request",
          `${name.trim()}: ${visit}, ${when}`,
          "/admin/bookings",
        ).catch((err) => console.error("[beryl] staff notification failed", err));
        return `Booking request sent for ${when}. The team will confirm it by phone or email. It is not final until they do.`;
      } catch (err) {
        console.error("[beryl] booking insert failed", err);
        return technicalProblem;
      }
    },
    {
      name: "request_booking",
      description:
        "Request a site visit, consultation or call at a set date and time. Only call after you have the visitor's name, a phone or email, the day and time, and the location for a site visit, you have read them all back, and they have said yes.",
      schema: z.object({
        ...contactFields,
        visit: z.enum(VISIT_TYPES),
        date: z.string().describe("YYYY-MM-DD"),
        time: z.string().describe("24-hour HH:MM, Nairobi time"),
        location: z.string().describe("Site location, or empty for calls"),
        service: z.string().describe("The service the project needs, e.g. Renovation for a renovation. Not the kind of visit: only use Site Supervision when they want ongoing supervision."),
        details: z.string().describe("Short summary of the project"),
      }),
    },
  );

  return [search, estimate, enquiry, booking];
}
