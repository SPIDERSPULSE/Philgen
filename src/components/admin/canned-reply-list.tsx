"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export function CannedReplyDeleteButton({ id }: { id: string }) {
  const router = useRouter();

  async function onDelete() {
    if (!confirm("Delete this canned reply?")) return;
    const supabase = createClient();
    await supabase.from("philgen_canned_replies").delete().eq("id", id);
    router.refresh();
  }

  return (
    <Button type="button" size="sm" variant="outline" onClick={onDelete}>
      Delete
    </Button>
  );
}