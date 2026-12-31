import { getStaff } from "@/lib/staff";

function csvEscape(raw: string) {
  // A leading = + - @ would run as a formula when the file is opened in Excel.
  const value = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export async function GET() {
  const staff = await getStaff();
  if (!staff) return new Response("Staff only", { status: 403 });
  const { data: leads, error } = await staff.db
    .from("philgen_leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[leads export]", error);
    return new Response("Could not export leads", { status: 500 });
  }

  const headers = [
    "id",
    "name",
    "email",
    "phone",
    "status",
    "source",
    "score",
    "estimated_value",
    "service_interested",
    "budget_range",
    "created_at",
  ];

  const lines = [headers.join(",")];
  for (const lead of leads ?? []) {
    const row = headers.map((h) =>
      csvEscape(String((lead as Record<string, unknown>)[h] ?? "")),
    );
    lines.push(row.join(","));
  }

  const body = lines.join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="philgen-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}