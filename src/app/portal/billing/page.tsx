import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";

export default async function PortalBillingPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: invoices, error } = await supabase
    .from("philgen_invoices")
    .select("id, amount, currency, status, due_date, pdf_url, stripe_checkout_url, created_at")
    .eq("client_id", clientUserId)
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Billing</h1>
      <p className="mt-2 text-muted">Invoices issued to your client account.</p>

      {error ? <QueryErrorBanner message={error.message} /> : null}

      {invoices && invoices.length > 0 ? (
        <ul className="mt-8 space-y-3">
          {invoices.map((inv) => (
            <li
              key={inv.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4"
            >
              <div>
                <p className="font-semibold text-navy">
                  {inv.currency} {Number(inv.amount).toLocaleString()}
                </p>
                <p className="text-xs text-muted">
                  Issued {new Date(inv.created_at).toLocaleDateString()}
                  {inv.due_date ? ` · Due ${inv.due_date}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge>{inv.status}</Badge>
                {inv.stripe_checkout_url ? (
                  <a
                    href={inv.stripe_checkout_url}
                    className="text-sm font-semibold text-orange"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pay online
                  </a>
                ) : inv.pdf_url ? (
                  <a
                    href={inv.pdf_url}
                    className="text-sm font-semibold text-orange"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    PDF
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="No invoices yet"
            description="When Philgen sends an invoice to your account, it will show up here with status and payment links."
          />
        </div>
      )}
    </div>
  );
}