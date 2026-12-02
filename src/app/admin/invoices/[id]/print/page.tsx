import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { buildInvoiceHtml } from "@/lib/pdf/invoice-html";
import { InvoicePrintActions } from "@/components/admin/invoice-print-actions";
import { QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminInvoicePrintPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: invoice, error } = await supabase
    .from("philgen_invoices")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return <QueryErrorBanner message={error.message} />;
  }
  if (!invoice) notFound();

  const [clientRes, projectRes] = await Promise.all([
    invoice.client_id
      ? supabase
          .from("philgen_profiles")
          .select("first_name, last_name, company, phone, address")
          .eq("id", invoice.client_id)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    invoice.project_id
      ? supabase
          .from("philgen_projects")
          .select("title, slug")
          .eq("id", invoice.project_id)
          .maybeSingle()
      : Promise.resolve({ data: null }),
  ]);

  const html = buildInvoiceHtml({
    invoice,
    client: clientRes.data,
    project: projectRes.data,
  });

  return (
    <div className="mx-auto max-w-3xl p-4 md:p-8">
      <InvoicePrintActions />
      <iframe
        title="Invoice preview"
        srcDoc={html}
        className="min-h-[900px] w-full rounded-xl border border-line bg-white shadow-sm"
      />
    </div>
  );
}