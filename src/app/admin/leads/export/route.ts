import { createClient } from "@/lib/supabase/server";

function csvEscape(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export async function GET() {
  const supabase = await createClient();
  const { data: leads, error } = await supabase
    .from("philgen_leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return new Response(error.message, { status: 500 });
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