"use client";

import { Button } from "@/components/ui/button";

export function InvoicePrintActions() {
  return (
    <div className="no-print mb-6 flex flex-wrap gap-2">
      <Button type="button" onClick={() => window.print()}>
        Print invoice
      </Button>
    </div>
  );
}