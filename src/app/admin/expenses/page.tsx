import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { ExpenseCreateForm } from "@/components/admin/expense-create-form";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { formatMoney } from "@/lib/admin/format";

export default async function AdminExpensesPage() {
  const supabase = await createClient();
  const { data: expenses, error } = await supabase
    .from("philgen_expenses")
    .select("id, amount, category, note, expense_date, created_at")
    .order("expense_date", { ascending: false });

  return (
    <div>
      <AdminPageTitle title="Expenses" description="Project spend tracking." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <ExpenseCreateForm />
        <div className="admin-data-table-wrap admin-hide-mobile">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {expenses && expenses.length > 0 ? (
                expenses.map((e) => (
                  <tr key={e.id}>
                    <td>{e.expense_date}</td>
                    <td>{e.category}</td>
                    <td>{formatMoney(Number(e.amount))}</td>
                    <td>{e.note || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-muted">
                    No expenses
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="admin-card-list md:hidden">
          {expenses?.map((e) => (
            <article key={e.id} className="admin-card-list__item">
              <p className="font-semibold">{formatMoney(Number(e.amount))}</p>
              <p className="text-sm text-muted">
                {e.expense_date} · {e.category}
              </p>
              <p className="text-sm">{e.note}</p>
            </article>
          ))}
          {!error && (!expenses || expenses.length === 0) ? (
            <EmptyState title="No expenses logged" />
          ) : null}
        </div>
      </div>
    </div>
  );
}