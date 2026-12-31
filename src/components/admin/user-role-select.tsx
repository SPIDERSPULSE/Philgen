"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function UserRoleSelect({ id, role }: { id: string; role: string }) {
  const router = useRouter();

  async function onChange(value: string) {
    if (value !== "client" && !window.confirm(`Give this person ${value} access to every lead, client and invoice?`)) {
      router.refresh();
      return;
    }
    const supabase = createClient();
    const { data, error } = await supabase
      .from("philgen_profiles")
      .update({ role: value })
      .eq("id", id)
      .select("id");
    if (error || !data?.length) window.alert("The role was not changed. You may not have permission.");
    router.refresh();
  }

  return (
    <select
      value={role}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 rounded-md border border-line bg-white px-2 text-sm"
    >
      <option value="client">client</option>
      <option value="admin">admin</option>
      <option value="superadmin">superadmin</option>
    </select>
  );
}
