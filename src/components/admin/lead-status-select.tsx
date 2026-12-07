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
    const { error } = await supabase
      .from("philgen_leads")
      .update({ status: value })
      .eq("id", id);
    if (error) {
      window.alert(`Could not update status: ${error.message}`);
      return;
    }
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
