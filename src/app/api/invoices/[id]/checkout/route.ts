import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createInvoiceCheckoutSession } from "@/lib/stripe-invoice";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  const isStaff =
    profile?.role === "admin" || profile?.role === "superadmin";
  if (!isStaff) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { data: invoice, error } = await supabase
    .from("philgen_invoices")
    .select("id, amount, currency, status")
    .eq("id", id)
    .maybeSingle();

  if (error || !invoice) {
    return NextResponse.json(
      { error: error?.message ?? "Invoice not found" },
      { status: 404 },
    );
  }

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3000";

  const checkout = await createInvoiceCheckoutSession({
    invoiceId: invoice.id,
    amount: Number(invoice.amount),
    currency: invoice.currency || "KES",
    description: `Philgen invoice ${invoice.id.slice(0, 8)}`,
    successUrl: `${origin}/admin/invoices?checkout=success&invoice=${invoice.id}`,
    cancelUrl: `${origin}/admin/invoices?checkout=cancel&invoice=${invoice.id}`,
  });

  if (!checkout.configured) {
    return NextResponse.json(
      {
        configured: false,
        message: "Payment links: configure STRIPE_SECRET_KEY",
      },
      { status: 200 },
    );
  }

  if (checkout.error || !checkout.url) {
    return NextResponse.json(
      { error: checkout.error ?? "Could not create checkout session" },
      { status: 400 },
    );
  }

  const paymentNote = `Stripe Checkout session created ${new Date().toISOString()}. Complete payment in Stripe; invoice status is not auto-updated yet.`;

  const { error: updateError } = await supabase
    .from("philgen_invoices")
    .update({
      stripe_checkout_url: checkout.url,
      payment_note: paymentNote,
    })
    .eq("id", invoice.id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 400 });
  }

  return NextResponse.json({
    configured: true,
    url: checkout.url,
    note: paymentNote,
  });
}