export function formatMoney(amount: number | null | undefined, currency = "KES") {
  if (amount == null || Number.isNaN(Number(amount))) return "—";
  return `${currency} ${Number(amount).toLocaleString()}`;
}

export function profileName(p: {
  first_name?: string;
  last_name?: string;
  company?: string;
  id?: string;
}) {
  const name = [p.first_name, p.last_name].filter(Boolean).join(" ").trim();
  if (name) return name;
  if (p.company) return p.company;
  return p.id ? `User ${p.id.slice(0, 8)}` : "Unknown";
}