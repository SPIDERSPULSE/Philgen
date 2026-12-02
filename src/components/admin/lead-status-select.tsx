"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const statuses = ["new", "contacted", "quoted", "won", "lost"] as const;

export function LeadStatusSelect({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const router = useRouter();

  async function onChange(value: string) {
    const supabase = createClient();
    await supabase.from("philgen_leads").update({ status: value }).eq("id", id);
    router.refresh();
  }

  return (
    <select
      defaultValue={status}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 rounded-md border border-line bg-white px-2 text-sm"
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
