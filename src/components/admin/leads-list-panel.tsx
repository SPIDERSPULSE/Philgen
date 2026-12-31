"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { LeadAssignSelect } from "@/components/admin/lead-assign-select";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/admin/format";

const statuses = ["new", "contacted", "quoted", "won", "lost"] as const;

export type LeadRow = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service_interested?: string;
  budget_range?: string;
  message: string;
  internal_notes?: string | null;
  status: string;
  source?: string;
  score?: string;
  estimated_value?: number | null;
  assigned_to?: string | null;
};

type StaffOption = { id: string; label: string };

function scoreClass(score?: string) {
  if (score === "hot") return "score-hot";
  if (score === "cold") return "score-cold";
  return "score-warm";
}

export function LeadsListPanel({
  leads,
  staff,
  assignEnabled,
}: {
  leads: LeadRow[];
  staff: StaffOption[];
  assignEnabled: boolean;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkStatus, setBulkStatus] = useState("contacted");
  const [loading, setLoading] = useState(false);

  function toggle(id: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  async function applyBulk() {
    if (selected.size === 0) return;
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("philgen_leads")
      .update({ status: bulkStatus })
      .in("id", Array.from(selected));
    setLoading(false);
    if (error) {
      window.alert(`Could not update leads: ${error.message}`);
      return;
    }
    setSelected(new Set());
    router.refresh();
  }

  if (leads.length === 0) return null;

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-white p-4">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={selected.size === leads.length}
            onChange={(e) =>
              setSelected(e.target.checked ? new Set(leads.map((l) => l.id)) : new Set())
            }
          />
          Select all
        </label>
        <select
          value={bulkStatus}
          onChange={(e) => setBulkStatus(e.target.value)}
          className="h-9 rounded-md border border-line bg-white px-2 text-sm"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <Button
          type="button"
          disabled={loading || selected.size === 0}
          onClick={applyBulk}
        >
          Update {selected.size} selected
        </Button>
      </div>

      <div className="mt-6 admin-card-list">
        {leads.map((lead) => (
          <article key={lead.id} className="admin-card-list__item">
            <div className="flex flex-wrap items-start gap-3">
              <input
                type="checkbox"
                checked={selected.has(lead.id)}
                onChange={(e) => toggle(lead.id, e.target.checked)}
                aria-label={`Select ${lead.name}`}
              />
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold">{lead.name}</h2>
                <p className="text-sm text-muted">
                  {lead.email ? (
                    <a className="underline" href={`mailto:${lead.email}`}>
                      {lead.email}
                    </a>
                  ) : (
                    "No email"
                  )}
                  {" · "}
                  {lead.phone ? (
                    <a
                      className="underline"
                      href={`tel:${lead.phone.replace(/[\s-]/g, "")}`}
                    >
                      {lead.phone}
                    </a>
                  ) : (
                    "No phone"
                  )}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {lead.email ? (
                    <a
                      className="inline-flex h-8 items-center rounded-md border border-line bg-white px-2 text-xs font-semibold"
                      href={`mailto:${lead.email}?subject=${encodeURIComponent(`Re: your Philgen enquiry`)}`}
                    >
                      Email
                    </a>
                  ) : null}
                  {lead.phone ? (
                    <a
                      className="inline-flex h-8 items-center rounded-md border border-line bg-white px-2 text-xs font-semibold"
                      href={`tel:${lead.phone.replace(/[\s-]/g, "")}`}
                    >
                      Call
                    </a>
                  ) : null}
                </div>
              </div>
              <LeadStatusSelect id={lead.id} status={lead.status} />
            </div>
            <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <span className="font-semibold">Source: </span>
                {lead.source ?? "organic"}
              </div>
              <div>
                <span className="font-semibold">Score: </span>
                <span className={scoreClass(lead.score)}>
                  {lead.score ?? "warm"}
                </span>
              </div>
              <div>
                <span className="font-semibold">Est. value: </span>
                {formatMoney(lead.estimated_value)}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">Assign:</span>
                <LeadAssignSelect
                  leadId={lead.id}
                  assignedTo={lead.assigned_to ?? null}
                  staff={staff}
                  disabled={!assignEnabled}
                />
              </div>
            </div>
            <p className="mt-2 text-sm">
              <span className="font-semibold">Service:</span>{" "}
              {lead.service_interested || "—"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Budget:</span>{" "}
              {lead.budget_range || "—"}
            </p>
            <p className="mt-2 text-sm text-muted whitespace-pre-line break-words">{lead.message}</p>
            {lead.internal_notes ? (
              <p className="mt-2 text-sm text-muted">{lead.internal_notes}</p>
            ) : null}
          </article>
        ))}
      </div>
    </>
  );
}