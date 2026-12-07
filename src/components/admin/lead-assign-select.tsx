"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type StaffOption = { id: string; label: string };

export function LeadAssignSelect({
  leadId,
  assignedTo,
  staff,
  disabled,
}: {
  leadId: string;
  assignedTo: string | null;
  staff: StaffOption[];
  disabled?: boolean;
}) {
  const router = useRouter();

  if (disabled) {
    return (
      <span className="text-xs text-muted" title="Run Phase 2 migration for assignee">
        Assign (pending migration)
      </span>
    );
  }

  async function onChange(value: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("philgen_leads")
      .update({ assigned_to: value || null })
      .eq("id", leadId);
    if (error) {
      window.alert(`Could not assign lead: ${error.message}`);
      return;
    }
    router.refresh();
  }

  return (
    <select
      defaultValue={assignedTo ?? ""}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 max-w-[160px] rounded-md border border-line bg-white px-2 text-xs"
      aria-label="Assign lead"
    >
      <option value="">Unassigned</option>
      {staff.map((s) => (
        <option key={s.id} value={s.id}>
          {s.label}
        </option>
      ))}
    </select>
  );
}