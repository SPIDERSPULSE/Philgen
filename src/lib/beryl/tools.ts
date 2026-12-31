import { tool } from "langchain";
import { z } from "zod";
import { getKnowledge, searchKnowledge } from "@/lib/beryl/knowledge";
import { notifyStaffAdmins } from "@/lib/notifications";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";
import { createServiceClient } from "@/lib/supabase/server";

const SQFT_PER_SQM = 10.7639;
const kes = (n: number) => `KES ${Math.round(n).toLocaleString("en-KE")}`;
const digits = (s: string) => s.replace(/\D/g, "");

export type BerylContext = {
  ip: string;
  /** Everything the visitor has typed, used to check contact details are real. */
  visitorText: string;
  /** Beryl's previous reply, used to check the details were read back first. */
  lastReply: string;
};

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
      const cleanPhone = phone.trim();
      if (!cleanEmail && !cleanPhone) {
        return "Not sent. Ask for a phone number or an email address first.";
      }
      if (cleanEmail) {
        if (!z.email().safeParse(cleanEmail).success) {
          return "Not sent. That email address is not valid. Ask the visitor to check it.";
        }
        if (!ctx.visitorText.toLowerCase().includes(cleanEmail)) {
          return "Not sent. The visitor has not typed that email address. Ask for it.";
        }
      }
      if (cleanPhone) {
        const tail = digits(cleanPhone).slice(-9);
        if (tail.length < 9 || !digits(ctx.visitorText).includes(tail)) {
          return "Not sent. The visitor has not typed that full phone number. Ask for it.";
        }
      }
      const readBack =
        (!cleanEmail || ctx.lastReply.toLowerCase().includes(cleanEmail)) &&
        (!cleanPhone || digits(ctx.lastReply).includes(digits(cleanPhone).slice(-9)));
      if (!readBack) {
        return "Not sent yet. The visitor has not approved it. Reply now with their name, exact phone or email, what they need and the location, and ask: shall I send this to the team?";
      }

      try {
        const db = createServiceClient();
        const { data: recent } = await db
          .from("philgen_leads")
          .select("id")
          .eq("source", "beryl-chat")
          .eq("email", cleanEmail)
          .eq("phone", cleanPhone.slice(0, 50))
          .eq("service_interested", service.trim().slice(0, 200) || "General enquiry")
          .gte("created_at", new Date(Date.now() - 60 * 60 * 1000).toISOString())
          .limit(1);
        if (recent?.length) return "Already sent earlier. The team has it. Do not send it again.";

        if (!rateLimit(`beryl-lead:${ctx.ip}`, 3, 60 * 60 * 1000).ok) {
          return `Not sent. Too many enquiries from this visitor. Ask them to call ${siteConfig.phoneDisplay}.`;
        }

        const { data: lead, error } = await db
          .from("philgen_leads")
          .insert({
            name: name.trim().slice(0, 200),
            email: cleanEmail,
            phone: cleanPhone.slice(0, 50),
            service_interested: service.trim().slice(0, 200) || "General enquiry",
            budget_range: budget.trim().slice(0, 100) || "Not sure yet",
            message: `[Beryl chat] ${details.trim()}\nLocation: ${location.trim() || "Not given"}`.slice(
              0,
              10_000,
            ),
            status: "new",
            internal_notes: "",
            source: "beryl-chat",
          })
          .select("id")
          .maybeSingle();
        if (error || !lead) throw new Error(error?.message ?? "No lead returned");

        await notifyStaffAdmins(
          "New lead from Beryl",
          `${name.trim()} — ${service.trim() || "General enquiry"}`,
          "/admin/leads",
        ).catch((err) => console.error("[beryl] staff notification failed", err));
        return `Sent to the Philgen team. ${siteConfig.responseTime}`;
      } catch (err) {
        console.error("[beryl] lead insert failed", err);
        return `Not sent because of a technical problem. Apologise and give the phone number ${siteConfig.phoneDisplay} and /contact?intent=quote.`;
      }
    },
    {
      name: "send_enquiry",
      description:
        "Send the visitor's enquiry (quote, site visit, callback or question) to the Philgen team. Only call after the visitor has given their name and a phone or email, you have read the details back, and they have said yes.",
      schema: z.object({
        name: z.string().min(1),
        email: z.string().describe("Exactly as typed by the visitor, or empty"),
        phone: z.string().describe("Exactly as typed by the visitor, or empty"),
        service: z.string().describe("Service title they need"),
        location: z.string().describe("Site location, or empty"),
        budget: z.string().describe("Budget if given, or empty"),
        details: z.string().min(1).describe("Summary of what they need, size and timeline"),
      }),
    },
  );

  return [search, estimate, enquiry];
}
