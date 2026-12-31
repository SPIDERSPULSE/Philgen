"use client";

import { Button } from "@/components/ui/button";

export function DeleteChatButton({ action }: { action: () => Promise<void> }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm("Delete this chat for good?")) e.preventDefault();
      }}
    >
      <Button type="submit" variant="outline">
        Delete chat
      </Button>
    </form>
  );
}
