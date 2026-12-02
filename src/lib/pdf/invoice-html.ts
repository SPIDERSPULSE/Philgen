import { formatMoney, profileName } from "@/lib/admin/format";

export type InvoiceLineItem = {
  description?: string;
  quantity?: number;
  unit_price?: number;
};

export type InvoiceHtmlInput = {
  invoice: {
    id: string;
    amount: number;
    currency: string;
    status: string;
    due_date?: string | null;
    created_at: string;
    payment_note?: string;
    line_items?: InvoiceLineItem[] | null;
  };
  client?: {
    first_name?: string;
    last_name?: string;
    company?: string;
    phone?: string;
    address?: string;
  } | null;
  project?: {
    title?: string;
    slug?: string;
  } | null;
  companyName?: string;
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildInvoiceHtml({
  invoice,
  client,
  project,
  companyName = "Philgen",
}: InvoiceHtmlInput): string {
  const clientLabel = client ? profileName(client) : "Client";
  const lineItems = Array.isArray(invoice.line_items) ? invoice.line_items : [];
  const rows =
    lineItems.length > 0
      ? lineItems
          .map((item) => {
            const qty = Number(item.quantity ?? 1);
            const unit = Number(item.unit_price ?? 0);
            const lineTotal = qty * unit;
            return `<tr>
              <td>${escapeHtml(String(item.description ?? "Line item"))}</td>
              <td class="num">${qty}</td>
              <td class="num">${formatMoney(unit, invoice.currency)}</td>
              <td class="num">${formatMoney(lineTotal, invoice.currency)}</td>
            </tr>`;
          })
          .join("")
      : `<tr>
          <td>Invoice total</td>
          <td class="num">1</td>
          <td class="num">${formatMoney(Number(invoice.amount), invoice.currency)}</td>
          <td class="num">${formatMoney(Number(invoice.amount), invoice.currency)}</td>
        </tr>`;

  const issued = new Date(invoice.created_at).toLocaleDateString();
  const due = invoice.due_date
    ? new Date(invoice.due_date).toLocaleDateString()
    : "On receipt";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Invoice ${escapeHtml(invoice.id.slice(0, 8))}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Georgia, "Times New Roman", serif; color: #1a2b4a; margin: 0; padding: 32px; }
    h1 { font-size: 28px; margin: 0 0 8px; }
    .muted { color: #5c6778; font-size: 13px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { border-bottom: 1px solid #e2e6ed; padding: 10px 8px; text-align: left; font-size: 14px; }
    th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: #5c6778; }
    .num { text-align: right; }
    .total { margin-top: 16px; font-size: 18px; font-weight: bold; text-align: right; }
    .note { margin-top: 24px; padding: 12px; background: #f7f4ef; border-left: 3px solid #fdbe33; font-size: 13px; }
    @media print {
      body { padding: 0; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(companyName)}</h1>
    <p class="muted">Invoice · ${escapeHtml(invoice.status)}</p>
  </header>

  <div class="grid">
    <div>
      <p class="muted">Bill to</p>
      <p><strong>${escapeHtml(clientLabel)}</strong></p>
      ${client?.company ? `<p class="muted">${escapeHtml(client.company)}</p>` : ""}
      ${client?.phone ? `<p class="muted">${escapeHtml(client.phone)}</p>` : ""}
      ${client?.address ? `<p class="muted">${escapeHtml(client.address)}</p>` : ""}
    </div>
    <div>
      <p class="muted">Details</p>
      <p>Invoice ID: <strong>${escapeHtml(invoice.id)}</strong></p>
      <p>Issued: <strong>${escapeHtml(issued)}</strong></p>
      <p>Due: <strong>${escapeHtml(due)}</strong></p>
      ${project?.title ? `<p>Project: <strong>${escapeHtml(project.title)}</strong></p>` : ""}
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Description</th>
        <th class="num">Qty</th>
        <th class="num">Unit</th>
        <th class="num">Amount</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <p class="total">Total: ${formatMoney(Number(invoice.amount), invoice.currency)}</p>

  ${
    invoice.payment_note
      ? `<div class="note"><strong>Payment note</strong><br />${escapeHtml(invoice.payment_note)}</div>`
      : ""
  }
</body>
</html>`;
}