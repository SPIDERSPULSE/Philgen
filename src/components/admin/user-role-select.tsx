"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function UserRoleSelect({ id, role }: { id: string; role: string }) {
  const router = useRouter();

  async function onChange(value: string) {
    const supabase = createClient();
    await supabase.from("philgen_profiles").update({ role: value }).eq("id", id);
    router.refresh();
  }

  return (
    <select
      defaultValue={role}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 rounded-md border border-line bg-white px-2 text-sm"
    >
      <option value="client">client</option>
      <option value="admin">admin</option>
      <option value="superadmin">superadmin</option>
    </select>
  );
}
