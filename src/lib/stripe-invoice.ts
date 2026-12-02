/**
 * Creates a Stripe Checkout Session when STRIPE_SECRET_KEY is configured.
 * Does not mark invoices paid — payment completes via Stripe webhooks (not wired here).
 */
export async function createInvoiceCheckoutSession(params: {
  invoiceId: string;
  amount: number;
  currency: string;
  description: string;
  successUrl: string;
  cancelUrl: string;
}): Promise<{ url: string | null; error: string | null; configured: boolean }> {
  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secret) {
    return {
      url: null,
      error: null,
      configured: false,
    };
  }

  const currency = params.currency.toLowerCase();
  const amountMinor = Math.round(Number(params.amount) * 100);
  if (!Number.isFinite(amountMinor) || amountMinor <= 0) {
    return { url: null, error: "Invalid invoice amount", configured: true };
  }

  const body = new URLSearchParams();
  body.set("mode", "payment");
  body.set("success_url", params.successUrl);
  body.set("cancel_url", params.cancelUrl);
  body.set("client_reference_id", params.invoiceId);
  body.set("line_items[0][price_data][currency]", currency);
  body.set("line_items[0][price_data][unit_amount]", String(amountMinor));
  body.set("line_items[0][price_data][product_data][name]", params.description);
  body.set("line_items[0][quantity]", "1");
  body.set("metadata[invoice_id]", params.invoiceId);

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  const json = (await res.json()) as { url?: string; error?: { message?: string } };
  if (!res.ok) {
    return {
      url: null,
      error: json.error?.message ?? "Stripe request failed",
      configured: true,
    };
  }

  return { url: json.url ?? null, error: null, configured: true };
}